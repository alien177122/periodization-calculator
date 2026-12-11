# Сервер (Express + SQLite) — полный дамп для ревью

> Файлы `server/*.js`. Исключены `db.sqlite`, node_modules.

## Назначение
- REST API: авторизация (JWT), пользовательские данные, журнал, биллинг, расчёты, файловое хранилище
- SQLite-схема и нормализация входных данных (строгий whitelist полей)

## Ключевые файлы

### server/index.js
````js
import {createApp} from './app.js';
import {getServerConfig} from './config.js';

const config = getServerConfig(process.env);
const app = createApp({env: process.env});

// Audit 2026-11-07: explicit opt-in to non-loopback bind in development.
if (config.isDevelopment && config.host === '0.0.0.0') {
  console.warn(
    'ALLOW_DEV_BIND=1 — API слушает 0.0.0.0 в development (доступен из LAN). Убери переменную, если это не нужно.',
  );
}

app.listen(config.port, config.host, () => {
  console.log(`API → http://localhost:${config.port}`);
});
````

### server/app.js
````js
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {ipKeyGenerator, rateLimit} from 'express-rate-limit';
import {existsSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {getServerConfig} from './config.js';
import {createDb} from './db.js';
import {createFileWorkspace} from './file-workspace.js';
import {normalizeStoredUserData, normalizeUserData} from './schema.js';
import {passwordPolicyError} from './passwordPolicy.js';
import {securityHeaders} from './security.js';
import {applyJournalDemoSeed} from './journalDemoSeed.js';
import {computeOneRm, mapHistoryRow, validateCalculationBody} from './calculations.js';
import {
  applyWebhookToDb,
  CHECKOUT_CLIENT_ERROR,
  createInternalPaymentId,
  createPlategaCheckout,
  parsePlategaWebhookBody,
  verifyPlategaWebhookHeaders,
} from './billing.js';

const USERNAME_MAX_LENGTH = 32;
const JWT_SIGN_OPTIONS = {algorithm: 'HS256'};
const JWT_VERIFY_OPTIONS = {algorithms: ['HS256']};

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');

function normalizedName(req) {
  return typeof req.body?.name === 'string' ? req.body.name.trim().toLowerCase() : '';
}

function isLocalProxyAddr(ip) {
  // Loopback + RFC1918/ULA: the cloudflared tunnel or a local reverse proxy
  // terminates here, so only then cf-connecting-ip may be considered.
  const normalized = String(ip || '')
    .trim()
    .toLowerCase()
    .replace(/^::ffff:/, '');
  return (
    normalized === '::1' ||
    normalized === '127.0.0.1' ||
    normalized.startsWith('fc') ||
    normalized.startsWith('fd') ||
    /^10\./.test(normalized) ||
    /^192\.168\./.test(normalized) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(normalized)
  );
}

function requestIp(req) {
  // Audit WC-13 (CWE-290): cf-connecting-ip is attacker-controlled unless the
  // direct peer is our own local/tunnel proxy. Use the raw socket address as
  // the gate; for direct clients ignore req.ip too (X-Forwarded-For could be
  // spoofed under trust proxy) and rate-limit on the real socket address.
  const socketIp = req.socket.remoteAddress || req.ip || '127.0.0.1';
  if (!req.app?.get('trust proxy') || !isLocalProxyAddr(socketIp)) return socketIp;
  const cfIp = req.headers['cf-connecting-ip'];
  if (typeof cfIp === 'string' && cfIp.trim()) return cfIp.trim();
  return req.ip || socketIp;
}

function isLoopbackIp(ip) {
  const normalized = ip.trim().toLowerCase();
  return (
    normalized === '127.0.0.1' ||
    normalized === '::1' ||
    normalized === '::ffff:127.0.0.1' ||
    normalized === 'localhost'
  );
}

function limitExceeded(_req, res) {
  return res.status(429).json({error: 'Слишком много попыток. Попробуй позже.'});
}

function makeIpLimiter(scope, limit, config) {
  return rateLimit({
    windowMs: config.authWindowMs,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    skip: req => config.isDevelopment && isLoopbackIp(requestIp(req)),
    keyGenerator: req => `${scope}:ip:${ipKeyGenerator(requestIp(req))}`,
    handler: limitExceeded,
  });
}

function makeNameLimiter(scope, limit, config) {
  return rateLimit({
    windowMs: config.authWindowMs,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    skip: req => config.isDevelopment && isLoopbackIp(requestIp(req)),
    keyGenerator: req => `${scope}:name:${normalizedName(req) || ipKeyGenerator(requestIp(req))}`,
    handler: limitExceeded,
  });
}

function resetLimiters(req, scope, ipLimiter, nameLimiter) {
  ipLimiter.resetKey(`${scope}:ip:${ipKeyGenerator(requestIp(req))}`);
  nameLimiter.resetKey(`${scope}:name:${normalizedName(req) || ipKeyGenerator(requestIp(req))}`);
}

function createCorsMiddleware(config) {
  const allowlist = config.corsOrigins;

  // Development without CORS_ORIGINS: reflect request origin (local Vite / Capacitor).
  // Non-development without allowlist: same-origin only (no Access-Control-Allow-Origin).
  if (allowlist.length === 0) {
    if (config.isDevelopment) {
      return cors({origin: true});
    }
    return cors({origin: false});
  }

  return cors({
    origin(origin, callback) {
      // Non-browser / same-origin requests often omit Origin.
      if (!origin) {
        callback(null, true);
        return;
      }
      if (allowlist.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error(`CORS blocked for origin: ${origin}`));
    },
  });
}

export function createApp({
  env = process.env,
  db = createDb({env}),
  enableStatic = existsSync(distDir),
  fetchImpl = fetch,
} = {}) {
  const config = getServerConfig(env);
  const app = express();
  app.disable('x-powered-by');

  if (env.TRUST_PROXY === '1' || env.TRUST_PROXY === 'true') {
    // Audit WC-13: trust exactly one proxy hop (the local tunnel/reverse
    // proxy), not the whole X-Forwarded-For chain.
    app.set('trust proxy', 1);
  }

  const fileWorkspace = createFileWorkspace({env});

  if (env.SEED_TEST_NAME && env.SEED_TEST_HASH) {
    db.seedUser(env.SEED_TEST_NAME, env.SEED_TEST_HASH);
  }

  // Known demo password in repo — never seed outside development (audit V-05).
  if (env.SEED_JOURNAL_DEMO === '1') {
    if (!config.isDevelopment) {
      throw new Error(
        'SEED_JOURNAL_DEMO is only allowed when NODE_ENV=development (known demo password)',
      );
    }
    void applyJournalDemoSeed(db, bcrypt);
  }

  const loginIpLimiter = makeIpLimiter('login', config.loginMaxAttempts, config);
  const loginNameLimiter = makeNameLimiter('login', config.loginMaxAttempts, config);
  const registerIpLimiter = makeIpLimiter('register', config.registerMaxAttempts, config);
  const registerNameLimiter = makeNameLimiter('register', config.registerMaxAttempts, config);

  app.use(createCorsMiddleware(config));
  app.use(express.json({limit: '256kb'}));
  app.use(securityHeaders(config));

  function authAny(req, res, next) {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({error: 'Нет токена. Войди заново.'});
    }

    try {
      const payload = jwt.verify(token, config.jwtSecret, JWT_VERIFY_OPTIONS);
      const name = typeof payload?.name === 'string' ? payload.name : '';
      if (!name) return res.status(401).json({error: 'Сессия недействительна. Войди заново.'});

      const tokenVersion = Number(payload.tv);
      const currentVersion = db.getTokenVersion(name);
      if (currentVersion === null) {
        return res.status(401).json({error: 'Сессия недействительна. Войди заново.'});
      }
      if (!Number.isFinite(tokenVersion) || tokenVersion !== currentVersion) {
        return res.status(401).json({error: 'Сессия недействительна. Войди заново.'});
      }

      req.user = {name, tv: currentVersion};
      next();
    } catch {
      res.status(401).json({error: 'Сессия недействительна. Войди заново.'});
    }
  }

  function auth(req, res, next) {
    authAny(req, res, () => {
      if (req.user.name !== req.params.name) {
        res.status(403).json({error: 'Доступ запрещён'});
        return;
      }
      next();
    });
  }

  function requireFileWorkspace(_req, res, next) {
    if (!config.enableFileWorkspace) {
      res.status(404).json({error: 'File workspace отключён'});
      return;
    }
    next();
  }

  function signAccessToken(name, tokenVersion) {
    return jwt.sign({name, tv: tokenVersion}, config.jwtSecret, {
      ...JWT_SIGN_OPTIONS,
      expiresIn: config.jwtExpiresIn,
    });
  }

  // CORS errors from the origin callback surface as Error — map to 403 JSON.
  app.use((err, _req, res, next) => {
    if (err instanceof Error && err.message.startsWith('CORS blocked')) {
      res.status(403).json({error: 'CORS: origin не разрешён'});
      return;
    }
    next(err);
  });

  app.post('/api/auth/register', registerIpLimiter, registerNameLimiter, async (req, res) => {
    const {name, password} = req.body;
    if (!name?.trim() || !password) return res.status(400).json({error: 'Заполни все поля'});
    const trimmedName = name.trim();
    if (trimmedName.length < 2) return res.status(400).json({error: 'Имя минимум 2 символа'});
    if (trimmedName.length > USERNAME_MAX_LENGTH) {
      return res.status(400).json({error: `Имя не длиннее ${USERNAME_MAX_LENGTH} символов`});
    }
    const policyError = passwordPolicyError(password);
    if (policyError) return res.status(400).json({error: policyError});
    if (db.userExists(trimmedName))
      return res.status(409).json({error: 'Такое имя уже занято. Придумай другое.'});

    const hash = await bcrypt.hash(password, 10);
    db.createUser(trimmedName, hash);
    resetLimiters(req, 'register', registerIpLimiter, registerNameLimiter);
    const token = signAccessToken(trimmedName, 0);
    res.json({token, name: trimmedName});
  });

  // Fixed bcrypt hash for timing parity when user is missing (not a real password).
  const LOGIN_DUMMY_HASH = '$2b$10$w1wsmd0bMGWpp2QdTT3Td.lADekYlXEFrxYKU39XTEk9xqWQrcrY2';
  const LOGIN_ERROR = 'Неверное имя пользователя или пароль. Проверь написание и попробуй снова.';

  app.post('/api/auth/login', loginIpLimiter, loginNameLimiter, async (req, res) => {
    const {name, password} = req.body;
    if (!name?.trim() || !password) return res.status(400).json({error: 'Заполни все поля'});
    // Same cap as register — reject before touching bcrypt (DoS via long input).
    if (name.trim().length > USERNAME_MAX_LENGTH) {
      return res.status(400).json({error: `Имя не длиннее ${USERNAME_MAX_LENGTH} символов`});
    }

    const row = db.getUserAuth(name.trim());
    const hash = row?.password_hash || LOGIN_DUMMY_HASH;
    const ok = row ? await bcrypt.compare(password, hash) : false;
    // Always run a compare against dummy when missing user (timing).
    if (!row) await bcrypt.compare(password, LOGIN_DUMMY_HASH);

    if (!row || !ok) {
      return res.status(401).json({error: LOGIN_ERROR});
    }

    resetLimiters(req, 'login', loginIpLimiter, loginNameLimiter);
    const tv = Number(row.token_version) || 0;
    const token = signAccessToken(row.name, tv);
    res.json({token, name: row.name});
  });

  app.post('/api/auth/logout', authAny, (req, res) => {
    db.bumpTokenVersion(req.user.name);
    res.json({ok: true});
  });

  app.get('/api/health', (_req, res) => {
    res.json({ok: true});
  });

  app.get('/api/users/:name', auth, (req, res) => {
    const data = db.getUser(req.params.name);
    res.json(normalizeStoredUserData(data, req.params.name));
  });

  app.put('/api/users/:name', auth, (req, res) => {
    const parsed = normalizeUserData(req.body, req.params.name);
    if (parsed.error) return res.status(400).json({error: parsed.error});

    db.putUser(req.params.name, parsed.data);
    res.json({ok: true});
  });

  app.delete('/api/users/:name', auth, (req, res) => {
    db.delUser(req.params.name);
    res.json({ok: true});
  });

  app.get('/api/billing/status', authAny, (req, res) => {
    res.json(getBillingStatusPayload(req.user.name));
  });

  app.post('/api/billing/checkout', authAny, async (req, res) => {
    if (!config.plategaEnabled) {
      return res.status(503).json({error: 'Оплата отключена в этой среде'});
    }

    try {
      const paymentId = createInternalPaymentId();
      db.createBillingPayment({
        id: paymentId,
        userName: req.user.name,
        amount: config.plategaPriceRub,
        currency: 'RUB',
        status: 'PENDING',
        providerTransactionId: null,
      });

      const checkout = await createPlategaCheckout({
        config,
        userName: req.user.name,
        paymentId,
        fetchImpl,
      });

      db.updateBillingPaymentStatus(paymentId, 'PENDING', checkout.transactionId);

      res.json({
        transactionId: checkout.transactionId,
        paymentUrl: checkout.paymentUrl,
      });
    } catch {
      res.status(502).json({error: CHECKOUT_CLIENT_ERROR});
    }
  });

  app.post('/api/billing/webhook', (req, res) => {
    if (!config.plategaEnabled) {
      return res.status(404).json({error: 'Billing disabled'});
    }
    if (!verifyPlategaWebhookHeaders(req, config)) {
      return res.status(401).json({error: 'Unauthorized webhook'});
    }

    const parsed = parsePlategaWebhookBody(req.body);
    if (parsed.error) {
      return res.status(400).json({error: parsed.error});
    }

    const result = applyWebhookToDb(db, parsed, config);
    if (!result.ok) {
      const status = result.reason === 'payment_not_found' ? 404 : 400;
      return res.status(status).json({error: result.reason});
    }
    res.json({ok: true});
  });

  app.post('/api/calculator/calculate', authAny, (req, res) => {
    const validated = validateCalculationBody(req.body);
    if (validated.error) {
      return res.status(400).json({error: validated.error});
    }

    const computed = computeOneRm(validated.payload);
    if (computed.error) {
      return res.status(400).json({error: computed.error});
    }

    const outcome = db.runConsumeCalculation(
      req.user.name,
      {...validated.payload, freeLimit: config.freeCalculationLimit},
      computed,
      !config.plategaEnabled,
    );

    if (outcome.type === 'conflict') {
      return res.status(409).json({error: 'Конфликт requestId'});
    }

    if (outcome.type === 'limit') {
      return res.status(402).json({error: 'CALCULATION_LIMIT_REACHED', remaining: 0});
    }

    res.json(outcome.result);
  });

  app.get('/api/calculator/history', authAny, (req, res) => {
    const rows = db.listCalculationHistory(req.user.name);
    res.json(rows.map(mapHistoryRow));
  });

  function getBillingStatusPayload(userName) {
    const snapshot = db.getBillingSnapshot(userName, config);
    return {
      premium: snapshot.premium,
      freeLimit: snapshot.freeLimit,
      used: snapshot.used,
      remaining: snapshot.remaining,
      price: snapshot.price,
      currency: snapshot.currency,
      pendingPayment: snapshot.pendingPayment,
    };
  }

  app.get('/api/files/workspace', authAny, requireFileWorkspace, async (req, res) => {
    res.json(await fileWorkspace.listFiles(req.user.name));
  });

  app.post('/api/files/workspace/analyze', authAny, requireFileWorkspace, async (req, res) => {
    res.json(await fileWorkspace.analyzeAllFiles(req.user.name));
  });

  app.post(
    '/api/files/workspace/analyze/:name',
    authAny,
    requireFileWorkspace,
    async (req, res) => {
      try {
        await fileWorkspace.analyzeFile(req.params.name, req.user.name);
        res.json(await fileWorkspace.listFiles(req.user.name));
      } catch (err) {
        if (err instanceof Error && err.message.includes('Access denied')) {
          res.status(400).json({error: err.message});
        } else {
          res
            .status(500)
            .json({error: 'Не удалось разобрать файл. Проверь формат и попробуй ещё раз.'});
        }
      }
    },
  );

  if (enableStatic) {
    app.use(express.static(distDir));
    app.get(/^(?!\/api(?:\/|$)).*/, (_req, res) => {
      res.sendFile(join(distDir, 'index.html'));
    });
  }

  app.locals.config = config;
  app.locals.db = db;
  return app;
}
````

### server/schema.js
````js
import {JOURNAL_LIMITS, pruneJournal} from './journalLimits.js';
import {
  SPLIT_LIMITS,
  isSplitMuscle,
  isWeightMode,
  normalizeLegExercisesArray,
  normalizePairsByDay,
  normalizeSchemeOverridesByDay,
  pruneSplits,
} from './splitLimits.js';

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isPositiveNumber(value) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

function isNonNegativeInteger(value) {
  return Number.isInteger(value) && value >= 0;
}

function invalid(message) {
  return {error: message};
}

function trimNote(value, maxLen = JOURNAL_LIMITS.MAX_NOTE_LENGTH) {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, maxLen);
}

function normalizeJournalSet(set, index) {
  if (!isRecord(set)) return null;

  const weight = isPositiveNumber(set.weight) ? set.weight : null;
  const reps = isNonNegativeInteger(set.reps) && set.reps >= 1 ? set.reps : null;
  if (weight === null || reps === null) return null;

  const setIndex =
    isNonNegativeInteger(set.setIndex) && set.setIndex >= 1 ? set.setIndex : index + 1;

  const normalized = {setIndex, weight, reps};

  if (set.rpe !== undefined) {
    if (!Number.isFinite(set.rpe) || set.rpe < 6 || set.rpe > 10) return null;
    normalized.rpe = set.rpe;
  }

  const note = trimNote(set.note);
  if (note) normalized.note = note;

  if (set.additionalWeight !== undefined) {
    if (!isPositiveNumber(set.additionalWeight)) return null;
    normalized.additionalWeight = set.additionalWeight;
  }

  return normalized;
}

function normalizeJournalSession(session) {
  if (!isRecord(session)) return null;

  const id = typeof session.id === 'string' ? session.id.trim() : '';
  const exerciseKey = typeof session.exerciseKey === 'string' ? session.exerciseKey.trim() : '';
  const date = typeof session.date === 'string' ? session.date.trim() : '';
  const createdAt = typeof session.createdAt === 'string' ? session.createdAt.trim() : '';

  if (!id || !exerciseKey || !date || !ISO_DATE_RE.test(date)) return null;
  if (!createdAt) return null;
  if (!Array.isArray(session.sets) || session.sets.length === 0) return null;
  if (session.sets.length > JOURNAL_LIMITS.MAX_SETS_PER_SESSION) return null;

  const sets = session.sets.map((set, index) => normalizeJournalSet(set, index)).filter(Boolean);

  if (sets.length === 0) return null;

  const normalized = {id, exerciseKey, date, sets, createdAt};

  const sessionNote = trimNote(session.sessionNote);
  if (sessionNote) normalized.sessionNote = sessionNote;

  if (typeof session.updatedAt === 'string' && session.updatedAt.trim()) {
    normalized.updatedAt = session.updatedAt.trim();
  }

  return normalized;
}

function normalizeJournalArray(input) {
  if (!Array.isArray(input)) return [];

  const sessions = [];
  const seenIds = new Set();

  for (const session of input) {
    const normalized = normalizeJournalSession(session);
    if (!normalized || seenIds.has(normalized.id)) continue;
    seenIds.add(normalized.id);
    sessions.push(normalized);
  }

  return pruneJournal(sessions);
}

function normalizeExerciseEntry(exercise) {
  if (!isRecord(exercise)) return null;

  const exerciseKey = typeof exercise.exerciseKey === 'string' ? exercise.exerciseKey.trim() : '';
  const date = typeof exercise.date === 'string' ? exercise.date.trim() : '';
  if (!exerciseKey || !date) return null;
  if (!isPositiveNumber(exercise.testWeight)) return null;
  if (!isNonNegativeInteger(exercise.testReps) || exercise.testReps < 1) return null;
  if (!isPositiveNumber(exercise.oneRM)) return null;

  const normalized = {
    exerciseKey,
    testWeight: exercise.testWeight,
    testReps: exercise.testReps,
    oneRM: exercise.oneRM,
    date,
  };

  if (exercise.bodyWeight !== undefined && isPositiveNumber(exercise.bodyWeight)) {
    normalized.bodyWeight = exercise.bodyWeight;
  }

  return normalized;
}

function normalizeSplitDay(day) {
  if (!isRecord(day)) return null;
  const dayNumber = day.dayNumber;
  if (dayNumber !== 1 && dayNumber !== 2 && dayNumber !== 3 && dayNumber !== 4) return null;
  if (!Array.isArray(day.muscles) || day.muscles.length === 0) return null;

  const muscles = [];
  for (const muscle of day.muscles) {
    if (typeof muscle !== 'string' || !isSplitMuscle(muscle.trim())) return null;
    const id = muscle.trim();
    if (muscles.includes(id)) return null;
    muscles.push(id);
  }

  const normalized = {dayNumber, muscles};
  if (typeof day.label === 'string' && day.label.trim()) {
    normalized.label = day.label.trim().slice(0, SPLIT_LIMITS.MAX_DAY_LABEL_LENGTH);
  }
  return normalized;
}

const DEFAULT_PROFILE_ID = 'profile-osnovnoy';
const DEFAULT_PROFILE_NAME = 'Основной';
const MAX_PROFILES = 50;

function cleanProfileId(value) {
  return typeof value === 'string' ? value.trim().slice(0, 80) : '';
}

function normalizeProfile(profile) {
  if (!isRecord(profile)) return null;
  const id = cleanProfileId(profile.id);
  const name = typeof profile.name === 'string' ? profile.name.trim().slice(0, 40) : '';
  const createdAt = typeof profile.createdAt === 'string' ? profile.createdAt.trim() : '';
  const updatedAt = typeof profile.updatedAt === 'string' ? profile.updatedAt.trim() : '';
  if (!id || !name || !createdAt || !updatedAt) return null;
  return {id, name, createdAt, updatedAt};
}

function normalizeProfilesArray(input) {
  if (!Array.isArray(input)) return [];
  const profiles = [];
  const seen = new Set();
  for (const entry of input) {
    const profile = normalizeProfile(entry);
    if (!profile || seen.has(profile.id)) continue;
    seen.add(profile.id);
    profiles.push(profile);
    if (profiles.length >= MAX_PROFILES) break;
  }
  return profiles;
}

function assignOrphanProfiles(profiles, splits, calculations) {
  const nextProfiles = profiles.map(profile => ({...profile}));
  const seen = new Set(nextProfiles.map(profile => profile.id));
  const nextSplits = splits.map(split => ({...split}));
  const nextCalculations = calculations.map(entry => ({...entry, split: {...entry.split}}));
  const orphans = [
    ...nextSplits.filter(split => !cleanProfileId(split.profileId)),
    ...nextCalculations.map(entry => entry.split).filter(split => !cleanProfileId(split.profileId)),
  ];

  if (orphans.length > 0) {
    let defaultProfile = nextProfiles.find(profile => profile.name === DEFAULT_PROFILE_NAME);
    if (!defaultProfile) {
      const stamp = orphans[0]?.createdAt || '1970-01-01T00:00:00.000Z';
      let id = DEFAULT_PROFILE_ID;
      if (seen.has(id)) id = `${DEFAULT_PROFILE_ID}-${orphans[0]?.id || 'split'}`;
      defaultProfile = {id, name: DEFAULT_PROFILE_NAME, createdAt: stamp, updatedAt: stamp};
      nextProfiles.unshift(defaultProfile);
      seen.add(id);
    }
    for (const split of nextSplits) {
      if (!cleanProfileId(split.profileId)) split.profileId = defaultProfile.id;
    }
    for (const entry of nextCalculations) {
      if (!cleanProfileId(entry.split.profileId)) entry.split.profileId = defaultProfile.id;
    }
  }

  for (const split of [...nextSplits, ...nextCalculations.map(entry => entry.split)]) {
    const profileId = cleanProfileId(split.profileId);
    if (profileId) split.profileId = profileId;
    if (!profileId || seen.has(profileId)) continue;
    nextProfiles.push({
      id: profileId,
      name: 'Профиль',
      createdAt: split.createdAt,
      updatedAt: split.updatedAt || split.createdAt,
    });
    seen.add(profileId);
  }

  return {profiles: nextProfiles, splits: nextSplits, calculations: nextCalculations};
}

function resolveActiveProfileId(input, profiles, activeSplitId, splits) {
  const requested = cleanProfileId(input);
  if (requested && profiles.some(profile => profile.id === requested)) return requested;
  const activeSplit = splits.find(split => split.id === activeSplitId);
  const fromSplit = cleanProfileId(activeSplit?.profileId);
  if (fromSplit && profiles.some(profile => profile.id === fromSplit)) return fromSplit;
  return profiles[0]?.id || null;
}

function normalizeSplit(split) {
  if (!isRecord(split)) return null;

  const id = typeof split.id === 'string' ? split.id.trim() : '';
  const name =
    typeof split.name === 'string' ? split.name.trim().slice(0, SPLIT_LIMITS.MAX_NAME_LENGTH) : '';
  const createdAt = typeof split.createdAt === 'string' ? split.createdAt.trim() : '';
  const updatedAt = typeof split.updatedAt === 'string' ? split.updatedAt.trim() : '';
  const daysPerWeek = split.daysPerWeek;

  if (!id || !name || !createdAt || !updatedAt) return null;
  if (daysPerWeek !== 2 && daysPerWeek !== 3 && daysPerWeek !== 4) return null;
  if (typeof split.varyIntensity !== 'boolean') return null;
  if (!isWeightMode(split.weightMode)) return null;
  if (!Array.isArray(split.days) || split.days.length !== daysPerWeek) return null;

  const days = split.days.map(normalizeSplitDay).filter(Boolean);
  if (days.length !== daysPerWeek) return null;

  const normalized = {
    id,
    name,
    daysPerWeek,
    days,
    varyIntensity: split.varyIntensity,
    weightMode: split.weightMode,
    createdAt,
    updatedAt,
  };

  const profileId = cleanProfileId(split.profileId);
  if (profileId) normalized.profileId = profileId;

  if (isRecord(split.fixedWeights)) {
    const fixedWeights = {};
    for (const [key, values] of Object.entries(split.fixedWeights)) {
      if (typeof key !== 'string' || !key.trim() || !Array.isArray(values)) continue;
      const weeks = values.filter(value => isPositiveNumber(value)).slice(0, 8);
      if (weeks.length === 8) fixedWeights[key.trim()] = weeks;
    }
    if (Object.keys(fixedWeights).length > 0) normalized.fixedWeights = fixedWeights;
  }

  if (isRecord(split.exerciseDayOverrides)) {
    const exerciseDayOverrides = {};
    for (const [key, dayNum] of Object.entries(split.exerciseDayOverrides)) {
      if (typeof key !== 'string' || !key.trim()) continue;
      if (dayNum !== 1 && dayNum !== 2 && dayNum !== 3) continue;
      exerciseDayOverrides[key.trim()] = dayNum;
    }
    if (Object.keys(exerciseDayOverrides).length > 0) {
      normalized.exerciseDayOverrides = exerciseDayOverrides;
    }
  }

  if (isRecord(split.excludedExercisesByDay)) {
    const excludedExercisesByDay = {};
    for (const dayNum of [1, 2, 3]) {
      const keys = split.excludedExercisesByDay[dayNum];
      if (!Array.isArray(keys)) continue;
      const trimmed = keys
        .filter(key => typeof key === 'string' && key.trim())
        .map(key => key.trim());
      if (trimmed.length > 0) excludedExercisesByDay[dayNum] = trimmed;
    }
    if (Object.keys(excludedExercisesByDay).length > 0) {
      normalized.excludedExercisesByDay = excludedExercisesByDay;
    }
  }

  const legExercises = normalizeLegExercisesArray(split.legExercises);
  if (legExercises) normalized.legExercises = legExercises;

  const schemeOverridesByDay = normalizeSchemeOverridesByDay(split.schemeOverridesByDay);
  if (schemeOverridesByDay) normalized.schemeOverridesByDay = schemeOverridesByDay;

  const pairsByDay = normalizePairsByDay(split.pairsByDay);
  if (pairsByDay) normalized.pairsByDay = pairsByDay;
  if (Array.isArray(split.blocksByDay)) {
    normalized.blocksByDay = split.blocksByDay;
  } else if (split.blocksByDay && typeof split.blocksByDay === 'object') {
    normalized.blocksByDay = split.blocksByDay;
  }
  if (typeof split.schemaVersion === 'number') {
    normalized.schemaVersion = split.schemaVersion;
  }
  if (typeof split.sourcePresetId === 'string' && split.sourcePresetId.trim()) {
    normalized.sourcePresetId = split.sourcePresetId.trim();
  }

  if (isRecord(split.customExercisesByDay)) {
    const customExercisesByDay = {};
    for (const dayNum of [1, 2, 3]) {
      const keys = split.customExercisesByDay[dayNum];
      if (!Array.isArray(keys)) continue;
      const trimmed = keys
        .filter(key => typeof key === 'string' && key.trim())
        .map(key => key.trim());
      if (trimmed.length > 0) customExercisesByDay[dayNum] = trimmed;
    }
    if (Object.keys(customExercisesByDay).length > 0) {
      normalized.customExercisesByDay = customExercisesByDay;
    }
  }

  if (Array.isArray(split.completedWeeks)) {
    const completedWeeks = [
      ...new Set(
        split.completedWeeks
          .filter(week => Number.isInteger(week) && week >= 0 && week <= 7)
          .map(week => Number(week)),
      ),
    ].sort((a, b) => a - b);
    if (completedWeeks.length > 0) normalized.completedWeeks = completedWeeks;
  }

  if (Array.isArray(split.completedDays)) {
    const seen = new Set();
    const completedDays = [];
    for (const entry of split.completedDays) {
      if (!isRecord(entry)) continue;
      const week = entry.week;
      const day = entry.day;
      if (!Number.isInteger(week) || week < 0 || week > 7) continue;
      if (day !== 1 && day !== 2 && day !== 3) continue;
      const key = `${week}:${day}`;
      if (seen.has(key)) continue;
      seen.add(key);
      completedDays.push({week, day});
    }
    completedDays.sort((a, b) => a.week - b.week || a.day - b.day);
    if (completedDays.length > 0) normalized.completedDays = completedDays;
  }

  return normalized;
}

function normalizeSplitsArray(input) {
  if (!Array.isArray(input)) return [];

  const splits = [];
  const seenIds = new Set();

  for (const split of input) {
    const normalized = normalizeSplit(split);
    if (!normalized || seenIds.has(normalized.id)) continue;
    seenIds.add(normalized.id);
    splits.push(normalized);
  }

  return pruneSplits(splits);
}

function normalizeSplitCalculationsArray(input) {
  if (!Array.isArray(input)) return [];

  const calculations = [];
  const seenIds = new Set();

  for (const entry of input) {
    if (!isRecord(entry)) continue;
    const id = typeof entry.id === 'string' ? entry.id.trim() : '';
    const calculatedAt = typeof entry.calculatedAt === 'string' ? entry.calculatedAt.trim() : '';
    const split = normalizeSplit(entry.split);
    if (!id || !calculatedAt || !split || seenIds.has(id)) continue;

    const exercises = Array.isArray(entry.exercises)
      ? entry.exercises.map(normalizeExerciseEntry).filter(Boolean)
      : [];
    seenIds.add(id);
    const splitId =
      typeof entry.splitId === 'string' && entry.splitId.trim() ? entry.splitId.trim() : split.id;
    calculations.push({id, splitId, calculatedAt, split, exercises});
  }

  return calculations
    .sort((a, b) => b.calculatedAt.localeCompare(a.calculatedAt))
    .slice(0, SPLIT_LIMITS.MAX_CALCULATIONS);
}

function normalizeTrainingPreferences(input) {
  if (!isRecord(input)) return undefined;

  const progressionMode = input.progressionMode === 'pyramid' ? 'pyramid' : 'linear';
  const pyramidType = 'descending';
  const rpeBase =
    typeof input.rpeBase === 'number' && input.rpeBase >= 7 && input.rpeBase <= 9
      ? Math.round(input.rpeBase)
      : 8;

  return {progressionMode, pyramidType, rpeBase};
}

const TEST_WEEKS = new Set([4, 8, 12, 16]);
const ACTIVE_PROGRAMS = new Set(['2.0', '3.0']);

function normalizeTestResultsArray(input) {
  if (!Array.isArray(input)) return [];

  const results = [];
  const seen = new Set();

  for (const entry of input) {
    if (!isRecord(entry)) continue;

    const exerciseKey = typeof entry.exerciseKey === 'string' ? entry.exerciseKey.trim() : '';
    const testWeek = entry.testWeek;
    const date = typeof entry.date === 'string' ? entry.date.trim() : '';

    if (!exerciseKey || !date) continue;
    if (!TEST_WEEKS.has(testWeek)) continue;
    if (!isPositiveNumber(entry.weight)) continue;
    if (!isNonNegativeInteger(entry.reps) || entry.reps < 1) continue;

    const dedupeKey = `${exerciseKey}:${testWeek}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    results.push({
      exerciseKey,
      testWeek,
      weight: entry.weight,
      reps: entry.reps,
      date,
    });
  }

  return results;
}

function normalizeTrainingProgressByProgram(input) {
  if (!isRecord(input)) return undefined;

  const normalized = {};
  for (const program of ['2.0', '3.0']) {
    const block = input[program];
    if (!isRecord(block)) continue;
    if (!isNonNegativeInteger(block.completedSessions)) continue;
    normalized[program] = {completedSessions: block.completedSessions};
  }

  return Object.keys(normalized).length > 0 ? normalized : undefined;
}

function normalizeExercisesByProfileId(input) {
  if (!isRecord(input)) return undefined;
  const out = {};
  for (const [key, value] of Object.entries(input)) {
    const profileId = cleanProfileId(key);
    if (!profileId || !Array.isArray(value)) continue;
    const list = value.map(normalizeExerciseEntry).filter(Boolean);
    if (list.length > 0) out[profileId] = list;
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

function buildStoredUser(
  name,
  exercises,
  trainingProgress,
  trainingPreferences,
  journal,
  splits,
  activeSplitId,
  activeProgram,
  trainingProgressByProgram,
  testResults,
  splitCalculations,
  activeSplitCalculationId,
  profiles,
  activeProfileId,
  exercisesByProfileId,
  learningProgress,
) {
  const data = {name, exercises};
  if (exercisesByProfileId) data.exercisesByProfileId = exercisesByProfileId;
  if (trainingProgress) data.trainingProgress = trainingProgress;
  if (trainingPreferences) data.trainingPreferences = trainingPreferences;
  if (journal.length > 0) data.journal = journal;
  if (splits.length > 0) data.splits = splits;
  if (profiles && profiles.length > 0) data.profiles = profiles;
  if (activeProfileId) data.activeProfileId = activeProfileId;
  if (activeSplitId) data.activeSplitId = activeSplitId;
  if (activeProgram) data.activeProgram = activeProgram;
  if (trainingProgressByProgram) data.trainingProgressByProgram = trainingProgressByProgram;
  if (testResults.length > 0) data.testResults = testResults;
  if (splitCalculations.length > 0) data.splitCalculations = splitCalculations;
  if (activeSplitCalculationId) data.activeSplitCalculationId = activeSplitCalculationId;
  if (learningProgress) data.learningProgress = learningProgress;
  return data;
}

/** Валидная отметка шага обучения: {read: boolean, checked?: 'ok'|'retry', updatedAt: string}. */
function normalizeLearningProgressItem(value) {
  if (!isRecord(value)) return null;
  const read = value.read === true;
  const updatedAt = typeof value.updatedAt === 'string' ? value.updatedAt.trim() : '';
  if (!read && value.read !== false) return null;
  if (!updatedAt) return null;
  const item = {read, updatedAt};
  if (value.checked === 'ok' || value.checked === 'retry') item.checked = value.checked;
  else if (value.checked !== undefined) return null;
  return item;
}

/**
 * Прогресс обучения (learning-track). Чтение из БД — прощающее: битые записи
 * отбрасываются, валидные сохраняются. PUT-путь — строгий: normalizeUserData.
 * Лимит 500 шагов — защита от раздувания записи пользователя.
 */
export function normalizeLearningProgressStored(input, {strict = false, message = 'Некорректный learningProgress'} = {}) {
  if (input === undefined) return undefined;
  if (!isRecord(input)) {
    if (strict) return invalid(message);
    return undefined;
  }
  const keys = Object.keys(input);
  if (keys.length > 500) {
    if (strict) return invalid('Слишком много шагов в learningProgress');
    return undefined;
  }
  const out = {};
  for (const key of keys) {
    const item = normalizeLearningProgressItem(input[key]);
    if (!item) {
      if (strict) return invalid(`${message}: шаг «${key.slice(0, 40)}»`);
      continue;
    }
    out[key] = item;
  }
  return keys.length > 0 ? out : undefined;
}

export function normalizeStoredUserData(input, fallbackName) {
  if (!isRecord(input)) {
    return {name: fallbackName, exercises: []};
  }

  const name =
    typeof input.name === 'string' && input.name.trim() ? input.name.trim() : fallbackName;

  const exercises = Array.isArray(input.exercises)
    ? input.exercises.map(normalizeExerciseEntry).filter(Boolean)
    : [];

  const journal = normalizeJournalArray(input.journal);
  const normalizedSplits = normalizeSplitsArray(input.splits);
  const normalizedCalculations = normalizeSplitCalculationsArray(input.splitCalculations);
  const assigned = assignOrphanProfiles(
    normalizeProfilesArray(input.profiles),
    normalizedSplits,
    normalizedCalculations,
  );
  const splits = assigned.splits;
  const splitCalculations = assigned.calculations;
  const profiles = assigned.profiles;
  const activeSplitId =
    typeof input.activeSplitId === 'string' && input.activeSplitId.trim()
      ? input.activeSplitId.trim()
      : null;
  const activeProfileId = resolveActiveProfileId(
    input.activeProfileId,
    profiles,
    activeSplitId,
    splits,
  );
  const activeSplitCalculationId =
    typeof input.activeSplitCalculationId === 'string' && input.activeSplitCalculationId.trim()
      ? input.activeSplitCalculationId.trim()
      : null;

  const trainingProgress =
    isRecord(input.trainingProgress) &&
    isNonNegativeInteger(input.trainingProgress.completedSessions)
      ? {completedSessions: input.trainingProgress.completedSessions}
      : undefined;

  const trainingPreferences = normalizeTrainingPreferences(input.trainingPreferences);

  const activeProgram = ACTIVE_PROGRAMS.has(input.activeProgram) ? input.activeProgram : undefined;
  const trainingProgressByProgram = normalizeTrainingProgressByProgram(
    input.trainingProgressByProgram,
  );
  const testResults = normalizeTestResultsArray(input.testResults);
  const exercisesByProfileId = normalizeExercisesByProfileId(input.exercisesByProfileId);
  const learningProgress = normalizeLearningProgressStored(input.learningProgress);

  return buildStoredUser(
    name,
    exercises,
    trainingProgress,
    trainingPreferences,
    journal,
    splits,
    activeSplitId,
    activeProgram,
    trainingProgressByProgram,
    testResults,
    splitCalculations,
    activeSplitCalculationId,
    profiles,
    activeProfileId,
    exercisesByProfileId,
    learningProgress,
  );
}

export function normalizeUserData(input, expectedName) {
  if (!isRecord(input)) return invalid('Некорректные данные пользователя');

  const name = typeof input.name === 'string' ? input.name.trim() : '';
  if (!name) return invalid('Некорректное имя пользователя');
  if (name !== expectedName) return invalid('Имя пользователя не совпадает с токеном');

  if (!Array.isArray(input.exercises)) {
    return invalid('Поле exercises должно быть массивом');
  }

  const exercises = [];
  const seenKeys = new Set();

  for (const exercise of input.exercises) {
    if (!isRecord(exercise)) return invalid('Некорректная запись упражнения');

    const exerciseKey = typeof exercise.exerciseKey === 'string' ? exercise.exerciseKey.trim() : '';
    if (!exerciseKey) return invalid('У упражнения должен быть ключ');
    if (seenKeys.has(exerciseKey)) return invalid('Упражнения не должны дублироваться');
    seenKeys.add(exerciseKey);

    if (!isPositiveNumber(exercise.testWeight)) return invalid('Некорректный testWeight');
    if (!isNonNegativeInteger(exercise.testReps) || exercise.testReps < 1)
      return invalid('Некорректный testReps');
    if (!isPositiveNumber(exercise.oneRM)) return invalid('Некорректный oneRM');

    const date = typeof exercise.date === 'string' ? exercise.date.trim() : '';
    if (!date) return invalid('У упражнения должна быть дата');

    let bodyWeight;
    if (exercise.bodyWeight !== undefined) {
      if (!isPositiveNumber(exercise.bodyWeight)) return invalid('Некорректный bodyWeight');
      bodyWeight = exercise.bodyWeight;
    }

    exercises.push(
      normalizeExerciseEntry({
        exerciseKey,
        testWeight: exercise.testWeight,
        testReps: exercise.testReps,
        oneRM: exercise.oneRM,
        date,
        ...(bodyWeight !== undefined ? {bodyWeight} : {}),
      }),
    );
  }

  let trainingProgress;
  if (input.trainingProgress !== undefined) {
    if (!isRecord(input.trainingProgress)) return invalid('Некорректный trainingProgress');
    if (!isNonNegativeInteger(input.trainingProgress.completedSessions)) {
      return invalid('completedSessions должен быть неотрицательным целым числом');
    }
    trainingProgress = {completedSessions: input.trainingProgress.completedSessions};
  }

  let trainingPreferences;
  if (input.trainingPreferences !== undefined) {
    trainingPreferences = normalizeTrainingPreferences(input.trainingPreferences);
    if (!trainingPreferences) return invalid('Некорректный trainingPreferences');
  }

  let journal = [];
  if (input.journal !== undefined) {
    if (!Array.isArray(input.journal)) return invalid('Поле journal должно быть массивом');

    const seenJournalIds = new Set();
    for (const session of input.journal) {
      if (!isRecord(session)) return invalid('Некорректная запись журнала');

      const id = typeof session.id === 'string' ? session.id.trim() : '';
      if (!id) return invalid('У сессии журнала должен быть id');
      if (seenJournalIds.has(id)) return invalid('Сессии журнала не должны дублировать id');
      seenJournalIds.add(id);

      const exerciseKey = typeof session.exerciseKey === 'string' ? session.exerciseKey.trim() : '';
      if (!exerciseKey) return invalid('У сессии журнала должен быть exerciseKey');

      const date = typeof session.date === 'string' ? session.date.trim() : '';
      if (!date || !ISO_DATE_RE.test(date)) return invalid('Некорректная дата сессии журнала');

      const createdAt = typeof session.createdAt === 'string' ? session.createdAt.trim() : '';
      if (!createdAt) return invalid('У сессии журнала должен быть createdAt');

      if (!Array.isArray(session.sets)) return invalid('У сессии журнала должен быть массив sets');
      if (session.sets.length === 0)
        return invalid('Сессия журнала должна содержать хотя бы один подход');
      if (session.sets.length > JOURNAL_LIMITS.MAX_SETS_PER_SESSION) {
        return invalid(`Не более ${JOURNAL_LIMITS.MAX_SETS_PER_SESSION} подходов в сессии`);
      }

      const sets = [];
      for (let index = 0; index < session.sets.length; index += 1) {
        const set = session.sets[index];
        if (!isRecord(set)) return invalid('Некорректный подход в журнале');
        if (!isPositiveNumber(set.weight)) return invalid('Некорректный вес подхода');
        if (!isNonNegativeInteger(set.reps) || set.reps < 1)
          return invalid('Некорректные повторения');
        if (set.rpe !== undefined && (!Number.isFinite(set.rpe) || set.rpe < 6 || set.rpe > 10)) {
          return invalid('RPE должен быть от 6 до 10');
        }
        if (set.note !== undefined && typeof set.note !== 'string') {
          return invalid('Некорректная заметка подхода');
        }
        if (
          typeof set.note === 'string' &&
          set.note.trim().length > JOURNAL_LIMITS.MAX_NOTE_LENGTH
        ) {
          return invalid('Заметка подхода слишком длинная');
        }
        if (set.additionalWeight !== undefined && !isPositiveNumber(set.additionalWeight)) {
          return invalid('Некорректный дополнительный вес');
        }

        const normalizedSet = normalizeJournalSet(set, index);
        if (!normalizedSet) return invalid('Некорректный подход в журнале');
        sets.push(normalizedSet);
      }

      const normalizedSession = {
        id,
        exerciseKey,
        date,
        sets,
        createdAt,
      };

      const sessionNote = trimNote(session.sessionNote);
      if (sessionNote) normalizedSession.sessionNote = sessionNote;

      if (typeof session.updatedAt === 'string' && session.updatedAt.trim()) {
        normalizedSession.updatedAt = session.updatedAt.trim();
      }

      journal.push(normalizedSession);
    }

    journal = pruneJournal(journal);
  }

  let splits = [];
  if (input.splits !== undefined) {
    if (!Array.isArray(input.splits)) return invalid('Поле splits должно быть массивом');

    const seenSplitIds = new Set();
    for (const split of input.splits) {
      if (!isRecord(split)) return invalid('Некорректная запись сплита');

      const id = typeof split.id === 'string' ? split.id.trim() : '';
      if (!id) return invalid('У сплита должен быть id');
      if (seenSplitIds.has(id)) return invalid('Сплиты не должны дублировать id');
      seenSplitIds.add(id);

      const normalized = normalizeSplit(split);
      if (!normalized) return invalid('Некорректная конфигурация сплита');
      splits.push(normalized);
    }

    splits = pruneSplits(splits);
  }

  let activeSplitId = null;
  if (input.activeSplitId !== undefined && input.activeSplitId !== null) {
    if (typeof input.activeSplitId !== 'string' || !input.activeSplitId.trim()) {
      return invalid('Некорректный activeSplitId');
    }
    activeSplitId = input.activeSplitId.trim();
  }

  let splitCalculations = [];
  if (input.splitCalculations !== undefined) {
    if (!Array.isArray(input.splitCalculations)) {
      return invalid('Поле splitCalculations должно быть массивом');
    }
    splitCalculations = normalizeSplitCalculationsArray(input.splitCalculations);
    if (input.splitCalculations.length > 0 && splitCalculations.length === 0) {
      return invalid('Некорректная история расчётов сплита');
    }
  }

  let profiles = [];
  if (input.profiles !== undefined) {
    if (!Array.isArray(input.profiles)) return invalid('Поле profiles должно быть массивом');
    const seenProfileIds = new Set();
    for (const entry of input.profiles) {
      const profile = normalizeProfile(entry);
      if (!profile) return invalid('Некорректный профиль');
      if (seenProfileIds.has(profile.id)) return invalid('Профили не должны дублировать id');
      seenProfileIds.add(profile.id);
      profiles.push(profile);
    }
    if (profiles.length > MAX_PROFILES) return invalid('Слишком много профилей');
  }

  const assignedProfiles = assignOrphanProfiles(profiles, splits, splitCalculations);
  profiles = assignedProfiles.profiles;
  splits = assignedProfiles.splits;
  splitCalculations = assignedProfiles.calculations;

  let activeProfileId = null;
  if (input.activeProfileId !== undefined && input.activeProfileId !== null) {
    if (typeof input.activeProfileId !== 'string' || !cleanProfileId(input.activeProfileId)) {
      return invalid('Некорректный activeProfileId');
    }
    activeProfileId = cleanProfileId(input.activeProfileId);
    if (profiles.length > 0 && !profiles.some(profile => profile.id === activeProfileId)) {
      return invalid('activeProfileId не найден среди профилей');
    }
  } else {
    activeProfileId = resolveActiveProfileId(null, profiles, activeSplitId, splits);
  }

  let activeSplitCalculationId = null;
  if (input.activeSplitCalculationId !== undefined && input.activeSplitCalculationId !== null) {
    if (
      typeof input.activeSplitCalculationId !== 'string' ||
      !input.activeSplitCalculationId.trim()
    ) {
      return invalid('Некорректный activeSplitCalculationId');
    }
    activeSplitCalculationId = input.activeSplitCalculationId.trim();
  }

  let activeProgram;
  if (input.activeProgram !== undefined) {
    if (!ACTIVE_PROGRAMS.has(input.activeProgram)) {
      return invalid('activeProgram должен быть 2.0 или 3.0');
    }
    activeProgram = input.activeProgram;
  }

  let trainingProgressByProgram;
  if (input.trainingProgressByProgram !== undefined) {
    trainingProgressByProgram = normalizeTrainingProgressByProgram(input.trainingProgressByProgram);
    if (!trainingProgressByProgram) {
      return invalid('Некорректный trainingProgressByProgram');
    }
  }

  let testResults = [];
  if (input.testResults !== undefined) {
    if (!Array.isArray(input.testResults)) return invalid('Поле testResults должно быть массивом');
    testResults = normalizeTestResultsArray(input.testResults);
    if (input.testResults.length > 0 && testResults.length === 0) {
      return invalid('Некорректные testResults');
    }
    if (testResults.length > 80) return invalid('Слишком много testResults');
  }

  let exercisesByProfileId;
  if (input.exercisesByProfileId !== undefined) {
    exercisesByProfileId = normalizeExercisesByProfileId(input.exercisesByProfileId);
    if (!isRecord(input.exercisesByProfileId)) {
      return invalid('Поле exercisesByProfileId должно быть объектом');
    }
  }

  let learningProgress;
  if (input.learningProgress !== undefined) {
    const normalizedProgress = normalizeLearningProgressStored(input.learningProgress, {
      strict: true,
    });
    if (normalizedProgress && normalizedProgress.error) {
      return invalid(normalizedProgress.error);
    }
    learningProgress = normalizedProgress;
  }

  return {
    data: buildStoredUser(
      name,
      exercises,
      trainingProgress,
      trainingPreferences,
      journal,
      splits,
      activeSplitId,
      activeProgram,
      trainingProgressByProgram,
      testResults,
      splitCalculations,
      activeSplitCalculationId,
      profiles,
      activeProfileId,
      exercisesByProfileId,
      learningProgress,
    ),
  };
}
````

### server/db.js
````js
import Database from 'better-sqlite3';
import {mkdirSync} from 'fs';
import {randomUUID} from 'node:crypto';
import {fileURLToPath} from 'url';
import {dirname, join, resolve} from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const fallbackDbPath = join(__dirname, '..', 'gym.db');

function getDefaultDbPath(env = process.env) {
  const configuredDbPath = env.DB_PATH?.trim();
  return configuredDbPath || fallbackDbPath;
}

function safeParseUserData(raw) {
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function resolveDbPath(rawPath, env = process.env) {
  const configuredPath = dbPathOrDefault(rawPath, env);
  return configuredPath === ':memory:' ? configuredPath : resolve(configuredPath);
}

function dbPathOrDefault(rawPath, env = process.env) {
  return rawPath || getDefaultDbPath(env);
}

export function createDb({dbPath, env = process.env} = {}) {
  const resolvedDbPath = resolveDbPath(dbPath, env);
  if (resolvedDbPath !== ':memory:') {
    mkdirSync(dirname(resolvedDbPath), {recursive: true});
  }

  const db = new Database(resolvedDbPath);

  db.exec(`CREATE TABLE IF NOT EXISTS users (
    name          TEXT PRIMARY KEY,
    password_hash TEXT NOT NULL,
    data          TEXT NOT NULL DEFAULT '{}'
  )`);

  // Phase 2 interim: revoke access tokens on logout via bumpable version.
  const userCols = db.prepare('PRAGMA table_info(users)').all();
  if (!userCols.some(col => col.name === 'token_version')) {
    db.exec('ALTER TABLE users ADD COLUMN token_version INTEGER NOT NULL DEFAULT 0');
  }
  if (!userCols.some(col => col.name === 'premium')) {
    db.exec('ALTER TABLE users ADD COLUMN premium INTEGER NOT NULL DEFAULT 0');
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS calculation_attempts (
      id              TEXT PRIMARY KEY,
      user_name       TEXT NOT NULL,
      request_id      TEXT NOT NULL,
      exercise_key    TEXT NOT NULL,
      test_weight     REAL NOT NULL,
      test_reps       INTEGER NOT NULL,
      body_weight     REAL,
      extra_weight    REAL,
      one_rm          REAL NOT NULL,
      created_at      TEXT NOT NULL,
      UNIQUE(user_name, request_id)
    );

    CREATE INDEX IF NOT EXISTS idx_calc_attempts_user_created
      ON calculation_attempts(user_name, created_at DESC);

    CREATE TABLE IF NOT EXISTS billing_payments (
      id                        TEXT PRIMARY KEY,
      user_name                 TEXT NOT NULL,
      provider_transaction_id   TEXT,
      amount                    INTEGER NOT NULL,
      currency                  TEXT NOT NULL DEFAULT 'RUB',
      status                    TEXT NOT NULL,
      created_at                TEXT NOT NULL,
      updated_at                TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_billing_payments_user
      ON billing_payments(user_name, created_at DESC);

    CREATE UNIQUE INDEX IF NOT EXISTS idx_billing_provider_tx
      ON billing_payments(provider_transaction_id)
      WHERE provider_transaction_id IS NOT NULL;
  `);

  function countCalculationAttempts(userName) {
    const row = db
      .prepare('SELECT COUNT(*) AS count FROM calculation_attempts WHERE user_name = ?')
      .get(userName);
    return Number(row?.count) || 0;
  }

  function getCalculationAttemptByRequestId(userName, requestId) {
    return db
      .prepare(
        `SELECT id, user_name, request_id, exercise_key, test_weight, test_reps,
                body_weight, extra_weight, one_rm, created_at
         FROM calculation_attempts
         WHERE user_name = ? AND request_id = ?`,
      )
      .get(userName, requestId);
  }

  function listCalculationHistory(userName) {
    return db
      .prepare(
        `SELECT id, exercise_key, test_weight, test_reps, body_weight, one_rm, created_at
         FROM calculation_attempts
         WHERE user_name = ?
         ORDER BY created_at DESC`,
      )
      .all(userName);
  }

  function hasPendingPayment(userName) {
    const row = db
      .prepare(
        `SELECT 1 FROM billing_payments
         WHERE user_name = ? AND status IN ('PENDING', 'CREATED')
         LIMIT 1`,
      )
      .get(userName);
    return Boolean(row);
  }

  function getUserPremiumFlag(userName) {
    const row = db.prepare('SELECT premium FROM users WHERE name = ?').get(userName);
    return row ? Number(row.premium) === 1 : false;
  }

  function setUserPremium(userName, premium) {
    db.prepare('UPDATE users SET premium = ? WHERE name = ?').run(premium ? 1 : 0, userName);
  }

  function countConfirmedPayments(userName) {
    const row = db
      .prepare(
        `SELECT COUNT(*) AS count FROM billing_payments
         WHERE user_name = ? AND status = 'CONFIRMED'`,
      )
      .get(userName);
    return Number(row?.count) || 0;
  }

  function recalculatePremiumAccess(userName) {
    const confirmed = countConfirmedPayments(userName);
    setUserPremium(userName, confirmed > 0);
    return confirmed > 0;
  }

  function createBillingPayment({id, userName, amount, currency, status, providerTransactionId}) {
    const now = new Date().toISOString();
    db.prepare(
      `INSERT INTO billing_payments
        (id, user_name, provider_transaction_id, amount, currency, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    ).run(id, userName, providerTransactionId ?? null, amount, currency, status, now, now);
  }

  function getBillingPaymentById(id) {
    return db.prepare('SELECT * FROM billing_payments WHERE id = ?').get(id);
  }

  function getBillingPaymentByProviderTransactionId(providerTransactionId) {
    return db
      .prepare('SELECT * FROM billing_payments WHERE provider_transaction_id = ?')
      .get(providerTransactionId);
  }

  function updateBillingPaymentStatus(id, status, providerTransactionId) {
    const now = new Date().toISOString();
    db.prepare(
      `UPDATE billing_payments
       SET status = ?, provider_transaction_id = COALESCE(?, provider_transaction_id), updated_at = ?
       WHERE id = ?`,
    ).run(status, providerTransactionId ?? null, now, id);
  }

  function updateBillingPaymentByProviderId(providerTransactionId, status) {
    const now = new Date().toISOString();
    db.prepare(
      `UPDATE billing_payments SET status = ?, updated_at = ? WHERE provider_transaction_id = ?`,
    ).run(status, now, providerTransactionId);
  }

  function getUserDataRaw(userName) {
    const row = db.prepare('SELECT data FROM users WHERE name = ?').get(userName);
    return row ? safeParseUserData(row.data) : null;
  }

  function mergeSavedExerciseInUserData(userName, savedExercise) {
    const data = getUserDataRaw(userName) ?? {name: userName, exercises: []};
    const exercises = Array.isArray(data.exercises) ? data.exercises : [];
    const nextExercises = [
      ...exercises.filter(item => item?.exerciseKey !== savedExercise.exerciseKey),
      savedExercise,
    ];
    const next = {...data, name: userName, exercises: nextExercises};
    db.prepare('UPDATE users SET data = ? WHERE name = ?').run(JSON.stringify(next), userName);
    return next;
  }

  const insertCalculationAttempt = db.prepare(`
    INSERT INTO calculation_attempts
      (id, user_name, request_id, exercise_key, test_weight, test_reps, body_weight, extra_weight, one_rm, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  function runConsumeCalculation(userName, payload, computed, billingDisabled) {
    return db.transaction(() => {
      const existing = getCalculationAttemptByRequestId(userName, payload.requestId);
      if (existing) {
        const sameInput =
          existing.exercise_key === payload.exerciseKey &&
          existing.test_reps === payload.testReps &&
          Math.abs(existing.test_weight - payload.testWeight) < 0.0001 &&
          (existing.body_weight ?? null) === (payload.bodyWeight ?? null) &&
          (existing.extra_weight ?? 0) === (payload.extraWeight ?? 0);

        if (!sameInput) {
          return {type: 'conflict'};
        }

        return {
          type: 'cached',
          result: {
            exerciseKey: existing.exercise_key,
            testWeight: existing.test_weight,
            testReps: existing.test_reps,
            oneRM: existing.one_rm,
            date: formatRuDate(existing.created_at),
            ...(existing.body_weight != null ? {bodyWeight: existing.body_weight} : {}),
            cached: true,
          },
        };
      }

      const premium = billingDisabled || getUserPremiumFlag(userName);
      if (!premium) {
        const used = countCalculationAttempts(userName);
        if (used >= payload.freeLimit) {
          return {type: 'limit'};
        }
      }

      const attemptId = randomUUID();
      const createdAt = new Date().toISOString();
      insertCalculationAttempt.run(
        attemptId,
        userName,
        payload.requestId,
        payload.exerciseKey,
        payload.testWeight,
        payload.testReps,
        payload.bodyWeight ?? null,
        payload.extraWeight ?? null,
        computed.oneRM,
        createdAt,
      );

      const savedExercise = {
        exerciseKey: payload.exerciseKey,
        testWeight: payload.testWeight,
        testReps: payload.testReps,
        oneRM: computed.oneRM,
        date: formatRuDate(createdAt),
        ...(payload.bodyWeight != null ? {bodyWeight: payload.bodyWeight} : {}),
      };

      mergeSavedExerciseInUserData(userName, savedExercise);

      return {
        type: 'success',
        result: {...savedExercise, cached: false},
      };
    })();
  }

  function formatRuDate(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleDateString('ru-RU');
  }

  function getBillingSnapshot(userName, config) {
    const billingDisabled = !config.plategaEnabled;
    const premium = billingDisabled || getUserPremiumFlag(userName);
    const freeLimit = config.freeCalculationLimit;
    const used = countCalculationAttempts(userName);
    const remaining = premium ? freeLimit : Math.max(0, freeLimit - used);

    return {
      premium,
      freeLimit,
      used,
      remaining: premium ? freeLimit : remaining,
      price: config.plategaPriceRub,
      currency: 'RUB',
      pendingPayment: config.plategaEnabled ? hasPendingPayment(userName) : false,
      billingDisabled,
    };
  }

  return {
    userExists: name => !!db.prepare('SELECT 1 FROM users WHERE name = ?').get(name),
    getUserAuth: name =>
      db.prepare('SELECT name, password_hash, token_version FROM users WHERE name = ?').get(name),
    createUser: (name, hash) =>
      db
        .prepare('INSERT INTO users (name, password_hash, data, token_version) VALUES (?, ?, ?, 0)')
        .run(name, hash, '{}'),
    seedUser: (name, hash) => {
      const exists = db.prepare('SELECT 1 FROM users WHERE name = ?').get(name);
      if (!exists) {
        db.prepare(
          'INSERT INTO users (name, password_hash, data, token_version) VALUES (?, ?, ?, 0)',
        ).run(name, hash, '{}');
      }
    },
    getTokenVersion: name => {
      const row = db.prepare('SELECT token_version FROM users WHERE name = ?').get(name);
      return row ? Number(row.token_version) || 0 : null;
    },
    bumpTokenVersion: name => {
      db.prepare(
        'UPDATE users SET token_version = COALESCE(token_version, 0) + 1 WHERE name = ?',
      ).run(name);
      const row = db.prepare('SELECT token_version FROM users WHERE name = ?').get(name);
      return row ? Number(row.token_version) || 0 : 0;
    },
    getUser: name => {
      const row = db.prepare('SELECT data FROM users WHERE name = ?').get(name);
      return row ? safeParseUserData(row.data) : null;
    },
    putUser: (name, data) =>
      db.prepare('UPDATE users SET data = ? WHERE name = ?').run(JSON.stringify(data), name),
    delUser: name =>
      db.transaction(() => {
        db.prepare('DELETE FROM calculation_attempts WHERE user_name = ?').run(name);
        db.prepare('DELETE FROM billing_payments WHERE user_name = ?').run(name);
        return db.prepare('DELETE FROM users WHERE name = ?').run(name);
      })(),
    countCalculationAttempts,
    getCalculationAttemptByRequestId,
    listCalculationHistory,
    hasPendingPayment,
    getUserPremiumFlag,
    setUserPremium,
    recalculatePremiumAccess,
    createBillingPayment,
    getBillingPaymentById,
    getBillingPaymentByProviderTransactionId,
    updateBillingPaymentStatus,
    updateBillingPaymentByProviderId,
    runConsumeCalculation,
    getBillingSnapshot,
    getUserDataRaw,
    close: () => db.close(),
  };
}
````

### server/config.js
````js
const DEV_JWT_SECRET = 'gym-secret-dev';

function envNumber(value, fallback, min = 0) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(min, parsed);
}

function parseCorsOrigins(env = process.env) {
  const raw = env.CORS_ORIGINS?.trim();
  if (!raw) return [];
  return raw
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean);
}

function envFlag(value) {
  if (value === undefined || value === null || value === '') return null;
  const normalized = String(value).trim().toLowerCase();
  if (normalized === '1' || normalized === 'true' || normalized === 'yes') return true;
  if (normalized === '0' || normalized === 'false' || normalized === 'no') return false;
  return null;
}

function resolvePlategaEnabled(env) {
  const flag = envFlag(env.PLATEGA_ENABLED);
  if (flag !== null) return flag;
  return false;
}

function assertBillingConfig(config) {
  if (!config.plategaEnabled) return;
  if (config.isDevelopment) return;

  const missing = [];
  if (!config.plategaMerchantId) missing.push('PLATEGA_MERCHANT_ID');
  if (!config.plategaSecret) missing.push('PLATEGA_SECRET');
  if (!config.publicAppUrl) missing.push('PUBLIC_APP_URL');

  if (missing.length > 0) {
    throw new Error(`Platega billing enabled but missing required env: ${missing.join(', ')}`);
  }
}

/**
 * File workspace is opt-in outside development.
 * Development defaults to on for local DX; set ENABLE_FILE_WORKSPACE=0 to disable.
 * API inbox is per authenticated user when enabled. Never enable on public-run.
 */
function resolveEnableFileWorkspace(env, isDevelopment) {
  const flag = envFlag(env.ENABLE_FILE_WORKSPACE);
  if (flag !== null) return flag;
  return isDevelopment;
}

export function getServerConfig(env = process.env) {
  const nodeEnv = env.NODE_ENV?.trim() || 'development';
  const isDevelopment = nodeEnv === 'development';
  const jwtSecret = env.JWT_SECRET?.trim();

  if (!isDevelopment && !jwtSecret) {
    throw new Error('JWT_SECRET is required when NODE_ENV is not development');
  }

  // Audit 2026-11-07: development binds to loopback by default; explicit
  // ALLOW_DEV_BIND=1 opts in to 0.0.0.0 (LAN exposure). Docker/public-run set
  // NODE_ENV=production and are unaffected.
  const devBindAllowed = envFlag(env.ALLOW_DEV_BIND) === true;
  const host = isDevelopment && !devBindAllowed ? '127.0.0.1' : '0.0.0.0';

  const plategaEnabled = resolvePlategaEnabled(env);

  const config = {
    nodeEnv,
    isDevelopment,
    jwtSecret: jwtSecret || DEV_JWT_SECRET,
    /** Interim access TTL (was 30d). Override with JWT_EXPIRES_IN e.g. 1h / 24h. */
    jwtExpiresIn: env.JWT_EXPIRES_IN?.trim() || '24h',
    port: envNumber(env.PORT, 3001, 1),
    host,
    authWindowMs: envNumber(env.AUTH_RATE_LIMIT_WINDOW_MS, 10 * 60 * 1000, 1000),
    loginMaxAttempts: envNumber(env.LOGIN_MAX_ATTEMPTS, 7, 1),
    registerMaxAttempts: envNumber(env.REGISTER_MAX_ATTEMPTS, 5, 1),
    corsOrigins: parseCorsOrigins(env),
    enableFileWorkspace: resolveEnableFileWorkspace(env, isDevelopment),
    plategaEnabled,
    plategaMerchantId: env.PLATEGA_MERCHANT_ID?.trim() || '',
    plategaSecret: env.PLATEGA_SECRET?.trim() || '',
    plategaPriceRub: envNumber(env.PLATEGA_PRICE_RUB, 499, 1),
    freeCalculationLimit: envNumber(env.FREE_CALCULATION_LIMIT, 3, 0),
    publicAppUrl: env.PUBLIC_APP_URL?.trim() || '',
  };

  assertBillingConfig(config);
  return config;
}

export {parseCorsOrigins, resolveEnableFileWorkspace};
````

### server/security.js
````js
export const THEME_BOOT_SCRIPT_CSP_HASH = 'sha256-SYLkwR5et8kFNQGe01wZUFHl5IghHdUH5BcISj1x6/s=';

export function securityHeaders(config) {
  return (_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

    if (!config.isDevelopment) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
      res.setHeader(
        'Content-Security-Policy',
        `default-src 'self'; script-src 'self' '${THEME_BOOT_SCRIPT_CSP_HASH}'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' https: data:; connect-src 'self'`,
      );
    }

    next();
  };
}
````

### server/billing.js
````js
import {randomUUID, timingSafeEqual} from 'node:crypto';

export const CHECKOUT_CLIENT_ERROR = 'Не удалось создать платёж. Попробуй ещё раз.';

const PLATEGA_API_URL = 'https://app.platega.io/v2/transaction/process';

function normalizePublicAppUrl(url) {
  return url.replace(/\/+$/, '');
}

export function buildPaymentReturnUrls(config) {
  const base = normalizePublicAppUrl(config.publicAppUrl || 'http://localhost:5173');
  return {
    success: `${base}/?payment=success`,
    failed: `${base}/?payment=failed`,
  };
}

export async function createPlategaCheckout({config, userName, paymentId, fetchImpl = fetch}) {
  const returnUrls = buildPaymentReturnUrls(config);

  const response = await fetchImpl(PLATEGA_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-MerchantId': config.plategaMerchantId,
      'X-Secret': config.plategaSecret,
    },
    body: JSON.stringify({
      paymentDetails: {
        amount: config.plategaPriceRub,
        currency: 'RUB',
      },
      description: 'Безлимитные расчёты 1ПМ — Training Calculator',
      return: returnUrls.success,
      failedUrl: returnUrls.failed,
      payload: paymentId,
      metadata: {
        userId: userName,
      },
    }),
  });

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      body && typeof body === 'object' && typeof body.message === 'string'
        ? body.message
        : 'Platega checkout failed';
    throw new Error(message);
  }

  const transactionId = typeof body?.transactionId === 'string' ? body.transactionId : '';
  const paymentUrl = typeof body?.url === 'string' ? body.url : (body?.redirect ?? '');

  if (!transactionId || !paymentUrl) {
    throw new Error('Platega checkout returned incomplete payload');
  }

  return {transactionId, paymentUrl};
}

function headerValue(value) {
  if (typeof value === 'string') return value;
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
  return '';
}

function timingSafeEqualString(left, right) {
  const a = Buffer.from(String(left), 'utf8');
  const b = Buffer.from(String(right), 'utf8');
  if (a.length === 0 || a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function verifyPlategaWebhookHeaders(req, config) {
  if (!config.plategaMerchantId || !config.plategaSecret) return false;
  const merchantId = headerValue(req.headers['x-merchantid']);
  const secret = headerValue(req.headers['x-secret']);
  return (
    timingSafeEqualString(merchantId, config.plategaMerchantId) &&
    timingSafeEqualString(secret, config.plategaSecret)
  );
}

export function parsePlategaWebhookBody(body) {
  if (!body || typeof body !== 'object') return {error: 'Invalid callback body'};

  const transactionId =
    typeof body.id === 'string'
      ? body.id
      : typeof body.transactionId === 'string'
        ? body.transactionId
        : typeof body.Id === 'string'
          ? body.Id
          : '';

  const status =
    typeof body.status === 'string'
      ? body.status.toUpperCase()
      : typeof body.Status === 'string'
        ? body.Status.toUpperCase()
        : '';

  const amount = Number(body.amount ?? body.Amount);
  const currency =
    typeof body.currency === 'string'
      ? body.currency
      : typeof body.Currency === 'string'
        ? body.Currency
        : '';

  const payload =
    typeof body.payload === 'string'
      ? body.payload
      : typeof body.Payload === 'string'
        ? body.Payload
        : '';

  if (!transactionId || !status) {
    return {error: 'Missing transaction id or status'};
  }

  return {
    transactionId,
    status,
    amount,
    currency,
    payload,
  };
}

export function createInternalPaymentId() {
  return randomUUID();
}

export function applyWebhookToDb(db, parsed, config) {
  const payment =
    (parsed.payload ? db.getBillingPaymentById(parsed.payload) : null) ??
    db.getBillingPaymentByProviderTransactionId(parsed.transactionId);

  if (!payment) {
    return {ok: false, reason: 'payment_not_found'};
  }

  const amountOk =
    Number.isFinite(parsed.amount) &&
    parsed.amount > 0 &&
    Number(payment.amount) === Math.round(parsed.amount);
  const currencyOk =
    typeof parsed.currency === 'string' &&
    parsed.currency.length > 0 &&
    parsed.currency === payment.currency;

  if (parsed.status === 'CONFIRMED') {
    if (!amountOk) return {ok: false, reason: 'amount_mismatch'};
    if (!currencyOk) return {ok: false, reason: 'currency_mismatch'};
    db.updateBillingPaymentStatus(payment.id, 'CONFIRMED', parsed.transactionId);
    db.setUserPremium(payment.user_name, true);
    return {ok: true, status: 'CONFIRMED'};
  }

  if (parsed.status === 'CANCELED' || parsed.status === 'CANCELLED') {
    db.updateBillingPaymentStatus(payment.id, 'CANCELED', parsed.transactionId);
    db.recalculatePremiumAccess(payment.user_name);
    return {ok: true, status: 'CANCELED'};
  }

  if (parsed.status === 'CHARGEBACKED') {
    db.updateBillingPaymentByProviderId(parsed.transactionId, 'CHARGEBACKED');
    db.recalculatePremiumAccess(payment.user_name);
    return {ok: true, status: 'CHARGEBACKED'};
  }

  db.updateBillingPaymentStatus(payment.id, parsed.status, parsed.transactionId);
  return {ok: true, status: parsed.status};
}
````

### server/calc.js
````js
/** Mirrors packages/shared/src/utils/calc.ts (epley default) — keep in sync. */
export function calc1RM(weight, reps) {
  if (weight <= 0 || reps < 1) return 0;
  if (reps < 5) return weight / (1.0278 - 0.0278 * reps * 1.3);
  if (reps <= 8) return weight / (1.0278 - 0.0278 * reps * 1.2);
  return weight * (1 + 0.0333 * reps * 1.1);
}

export function roundOneRm(value) {
  return Math.round(value * 10) / 10;
}
````

### server/calculations.js
````js
import {calc1RM, roundOneRm} from './calc.js';
import {getExerciseConfig, isKnownExerciseKey} from './exerciseCatalog.js';

const WEIGHT_MIN = 0.5;
const WEIGHT_MAX = 1000;
const REPS_MIN = 1;
const REPS_MAX = 30;

function isPositiveNumber(value) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

function isNonNegativeNumber(value) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function isPositiveInteger(value) {
  return Number.isInteger(value) && value >= REPS_MIN;
}

export function validateCalculationBody(body) {
  if (!body || typeof body !== 'object') {
    return {error: 'Некорректное тело запроса'};
  }

  const exerciseKey = typeof body.exerciseKey === 'string' ? body.exerciseKey.trim() : '';
  const requestId = typeof body.requestId === 'string' ? body.requestId.trim() : '';
  const testReps = Number(body.testReps);

  if (!exerciseKey || !isKnownExerciseKey(exerciseKey)) {
    return {error: 'Неизвестное упражнение'};
  }
  if (!requestId || requestId.length > 128) {
    return {error: 'Некорректный requestId'};
  }
  if (!isPositiveInteger(testReps) || testReps > REPS_MAX) {
    return {error: 'Некорректное число повторений'};
  }

  const config = getExerciseConfig(exerciseKey);
  let testWeight;
  let bodyWeight;
  let extraWeight = 0;

  if (config.usesBodyWeight || config.isPullup) {
    bodyWeight = Number(body.testBodyWeight);
    extraWeight = body.testExtraWeight === undefined ? 0 : Number(body.testExtraWeight);
    if (!isPositiveNumber(bodyWeight) || bodyWeight < WEIGHT_MIN || bodyWeight > WEIGHT_MAX) {
      return {error: 'Некорректный вес тела'};
    }
    if (!isNonNegativeNumber(extraWeight) || extraWeight > WEIGHT_MAX) {
      return {error: 'Некорректный дополнительный вес'};
    }
    testWeight = bodyWeight + extraWeight;
  } else {
    testWeight = Number(body.testWeight);
    if (!isPositiveNumber(testWeight) || testWeight < WEIGHT_MIN || testWeight > WEIGHT_MAX) {
      return {error: 'Некорректный рабочий вес'};
    }
  }

  return {
    payload: {
      exerciseKey,
      requestId,
      testReps,
      testWeight,
      ...(bodyWeight !== undefined ? {bodyWeight} : {}),
      ...(extraWeight !== 0 ? {extraWeight} : {}),
    },
  };
}

export function computeOneRm(payload) {
  const oneRM = roundOneRm(calc1RM(payload.testWeight, payload.testReps));
  if (!(oneRM > 0)) {
    return {error: 'Не удалось рассчитать 1ПМ'};
  }
  return {oneRM};
}

export function mapHistoryRow(row) {
  return {
    id: row.id,
    exerciseKey: row.exercise_key,
    testWeight: row.test_weight,
    testReps: row.test_reps,
    oneRM: row.one_rm,
    ...(row.body_weight != null ? {bodyWeight: row.body_weight} : {}),
    createdAt: row.created_at,
  };
}
````

### server/splitLimits.js
````js
export const SPLIT_LIMITS = {
  MAX_SPLITS: 50,
  MAX_CALCULATIONS: 50,
  MAX_NAME_LENGTH: 40,
  MAX_DAY_LABEL_LENGTH: 20,
};

export const LEG_EXERCISE_KEYS = new Set([
  'squat',
  'legPress',
  'legExt',
  'legCurl',
  'gluteBridge',
  'seatedCalfRaise',
]);

const SPLIT_MUSCLES = new Set(['chest', 'biceps', 'legs', 'shoulders', 'back', 'triceps']);
const WEIGHT_MODES = new Set(['progression', 'fixed', 'scheme_only']);

export function pruneSplits(splits) {
  return [...splits]
    .sort((a, b) => String(b.updatedAt ?? '').localeCompare(String(a.updatedAt ?? '')))
    .slice(0, SPLIT_LIMITS.MAX_SPLITS);
}

export function isSplitMuscle(value) {
  return SPLIT_MUSCLES.has(value);
}

export function isWeightMode(value) {
  return WEIGHT_MODES.has(value);
}

export function normalizeLegExercisesArray(input) {
  if (!Array.isArray(input)) return null;
  const picked = [];
  for (const key of input) {
    if (typeof key !== 'string' || !LEG_EXERCISE_KEYS.has(key.trim())) continue;
    const id = key.trim();
    if (picked.includes(id)) continue;
    picked.push(id);
    if (picked.length === 2) break;
  }
  if (picked.length !== 2) return null;
  return picked;
}

const DAY_SCHEME_LIMITS = {MIN_SETS: 1, MAX_SETS: 12, MIN_REPS: 1, MAX_REPS: 30};

const PAIR_LIMITS = {MAX_PAIRS_PER_DAY: 3, MIN_REST_SEC: 30, MAX_REST_SEC: 900};
const DEFAULT_PAIR_REST = {afterA: 180, afterB: 150};

function clampRest(value, fallback) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.min(PAIR_LIMITS.MAX_REST_SEC, Math.max(PAIR_LIMITS.MIN_REST_SEC, Math.round(value)));
}

/**
 * Связки упражнений дня (S3): {1: [{id, a, b, restAfterA, restAfterB}]}.
 * Одно упражнение — максимум в одной связке дня, битые записи отбрасываются.
 */
export function normalizePairsByDay(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return undefined;
  const result = {};
  for (const dayNum of [1, 2, 3, 4]) {
    const rawDay = input[dayNum];
    if (!Array.isArray(rawDay)) continue;
    const pairs = [];
    const used = new Set();
    for (const entry of rawDay) {
      if (pairs.length >= PAIR_LIMITS.MAX_PAIRS_PER_DAY) break;
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
      const a = typeof entry.a === 'string' ? entry.a.trim() : '';
      const b = typeof entry.b === 'string' ? entry.b.trim() : '';
      if (!a || !b || a === b) continue;
      if (used.has(a) || used.has(b)) continue;
      used.add(a);
      used.add(b);
      pairs.push({
        id:
          typeof entry.id === 'string' && entry.id.trim() ? entry.id.trim() : `${a}__${b}`,
        a,
        b,
        restAfterA: clampRest(entry.restAfterA, DEFAULT_PAIR_REST.afterA),
        restAfterB: clampRest(entry.restAfterB, DEFAULT_PAIR_REST.afterB),
      });
    }
    if (pairs.length > 0) result[dayNum] = pairs;
  }
  return Object.keys(result).length > 0 ? result : undefined;
}

/**
 * Схемы подходов конкретного дня (S1): {1: {exerciseKey: {sets, reps}}}.
 * Битые записи отбрасываются, пустой результат = undefined (поле не хранится).
 */
export function normalizeSchemeOverridesByDay(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return undefined;
  const result = {};
  for (const dayNum of [1, 2, 3, 4]) {
    const day = input[dayNum];
    if (!day || typeof day !== 'object' || Array.isArray(day)) continue;
    const schemes = {};
    for (const [exerciseKey, scheme] of Object.entries(day)) {
      if (typeof exerciseKey !== 'string' || !exerciseKey.trim()) continue;
      if (!scheme || typeof scheme !== 'object') continue;
      const {sets, reps} = scheme;
      if (!Number.isInteger(sets) || !Number.isInteger(reps)) continue;
      if (sets < DAY_SCHEME_LIMITS.MIN_SETS || sets > DAY_SCHEME_LIMITS.MAX_SETS) continue;
      if (reps < DAY_SCHEME_LIMITS.MIN_REPS || reps > DAY_SCHEME_LIMITS.MAX_REPS) continue;
      schemes[exerciseKey.trim()] = {sets, reps};
    }
    if (Object.keys(schemes).length > 0) result[dayNum] = schemes;
  }
  return Object.keys(result).length > 0 ? result : undefined;
}
````

### server/journalLimits.js
````js
export const JOURNAL_LIMITS = {
  MAX_SESSIONS: 500,
  MAX_SETS_PER_SESSION: 20,
  MAX_NOTE_LENGTH: 200,
}

export function pruneJournal(sessions) {
  return [...sessions]
    .sort((a, b) => {
      const byDate = b.date.localeCompare(a.date)
      if (byDate !== 0) return byDate
      return String(b.createdAt ?? '').localeCompare(String(a.createdAt ?? ''))
    })
    .slice(0, JOURNAL_LIMITS.MAX_SESSIONS)
}
````

### server/passwordPolicy.js
````js
const SPECIAL_CHARS = /[!@#$%^&*(),.?":{}|<>~`_+\-=[\]\\|;/']/;

export function validatePassword(pw) {
  if (!pw) {
    return {
      criteria: {
        minLength: false,
        hasUppercase: false,
        hasLowercase: false,
        hasDigit: false,
        hasSpecial: false,
      },
      score: 0,
      label: 'weak',
      isValid: false,
    };
  }

  const criteria = {
    minLength: pw.length >= 8,
    hasUppercase: /[A-Z]/.test(pw),
    hasLowercase: /[a-z]/.test(pw),
    hasDigit: /\d/.test(pw),
    hasSpecial: SPECIAL_CHARS.test(pw),
  };

  const met = Object.values(criteria).filter(Boolean).length;
  const score = Math.min(met, 4);
  const labels = {0: 'weak', 1: 'weak', 2: 'fair', 3: 'good', 4: 'strong'};
  const withinBcryptLimit = pw.length <= 72;

  return {
    criteria,
    score,
    label: labels[score],
    isValid: criteria.minLength && withinBcryptLimit && score >= 3,
  };
}

export function passwordPolicyError(pw) {
  const result = validatePassword(pw);
  if (result.isValid) return null;
  if (pw && pw.length > 72) {
    return 'Пароль не длиннее 72 символов';
  }
  if (!result.criteria.minLength) {
    return 'Пароль минимум 8 символов';
  }
  return 'Пароль слабый. Добавь заглавную и строчную буквы, цифру или спецсимвол';
}
````

### server/exerciseCatalog.js
````js
/** Whitelist aligned with packages/shared/src/data/exercises.ts EXERCISES keys. */
export const EXERCISE_CATALOG = {
  bench: {usesBodyWeight: false, isPullup: false},
  squat: {usesBodyWeight: false, isPullup: false},
  gluteBridge: {usesBodyWeight: false, isPullup: false},
  legPress: {usesBodyWeight: false, isPullup: false},
  row: {usesBodyWeight: false, isPullup: false},
  pullUp: {usesBodyWeight: true, isPullup: true},
  ohp: {usesBodyWeight: false, isPullup: false},
  curl: {usesBodyWeight: false, isPullup: false},
  dbPress: {usesBodyWeight: false, isPullup: false},
  lateralRaise: {usesBodyWeight: false, isPullup: false},
  legExt: {usesBodyWeight: false, isPullup: false},
  legCurl: {usesBodyWeight: false, isPullup: false},
  dips: {usesBodyWeight: true, isPullup: false},
  deadlift: {usesBodyWeight: false, isPullup: false},
  lyingTricepExt: {usesBodyWeight: false, isPullup: false},
  seatedCalfRaise: {usesBodyWeight: false, isPullup: false},
};

export function isKnownExerciseKey(key) {
  return Object.prototype.hasOwnProperty.call(EXERCISE_CATALOG, key);
}

export function getExerciseConfig(key) {
  return EXERCISE_CATALOG[key] ?? null;
}
````

### server/file-workspace.js
````js
import {createHash} from 'node:crypto';
import {mkdir, readdir, readFile, stat, writeFile} from 'node:fs/promises';
import {dirname, extname, isAbsolute, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {getOllamaOcrConfig, runOllamaImageOcr} from './ollama-ocr.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');

const TEXT_EXTENSIONS = new Set([
  '.txt',
  '.md',
  '.markdown',
  '.html',
  '.htm',
  '.xml',
  '.yml',
  '.yaml',
]);
const JSON_EXTENSIONS = new Set(['.json']);
const CSV_EXTENSIONS = new Set(['.csv', '.tsv']);
const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.bmp', '.tiff']);
const PDF_EXTENSIONS = new Set(['.pdf']);

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function normalizePreview(text, maxLength = 1800) {
  return text.replace(/\s+\n/g, '\n').trim().slice(0, maxLength);
}

function analysisCacheName(fileName) {
  return `${encodeURIComponent(fileName)}.json`;
}

export function workspaceUserSegment(userName) {
  const hash = createHash('sha256').update(String(userName)).digest('hex').slice(0, 16);
  const readable = String(userName)
    .normalize('NFC')
    .replace(/[^A-Za-z0-9._-]+/g, '_')
    .replace(/^\.+/g, '')
    .slice(0, 40);
  const base = readable && readable !== '.' && readable !== '..' ? readable : 'user';
  return `${base}-${hash}`;
}

function detectKind(fileName) {
  const ext = extname(fileName).toLowerCase();
  if (JSON_EXTENSIONS.has(ext)) return 'json';
  if (CSV_EXTENSIONS.has(ext)) return 'csv';
  if (TEXT_EXTENSIONS.has(ext)) return 'text';
  if (IMAGE_EXTENSIONS.has(ext)) return 'image';
  if (PDF_EXTENSIONS.has(ext)) return 'pdf';
  return 'binary';
}

function buildSuggestedUse(kind) {
  switch (kind) {
    case 'json':
      return [
        'Использовать как структурированный источник данных для сайта',
        'Превратить в карточки, таблицы или фильтруемый каталог',
      ];
    case 'csv':
      return [
        'Показать на сайте как таблицу или прайс-лист',
        'Импортировать во внутреннюю базу или витрину данных',
      ];
    case 'text':
      return [
        'Использовать как контент для страниц, FAQ или статей',
        'Собрать summary и ключевые блоки для сайта',
      ];
    case 'image':
      return [
        'Подключить OCR-движок для извлечения текста из изображения',
        'Использовать файл как сайтовый asset или превью',
      ];
    case 'pdf':
      return [
        'Подключить OCR/document parsing для извлечения структуры документа',
        'Разбить документ на секции и использовать на сайте',
      ];
    default:
      return [
        'Сохранить как исходный файл проекта',
        'Добавить отдельный обработчик под этот тип файла',
      ];
  }
}

function buildOllamaHint(config) {
  return [
    `Запусти Ollama daemon: ollama serve`,
    `Подтяни модель: ollama pull ${config.model}`,
    // No endpoint URL here — the hint is returned to the API client (audit 2026-11-07).
  ];
}

async function readCachedAnalysis(analysisDir, fileName) {
  try {
    const raw = await readFile(join(analysisDir, analysisCacheName(fileName)), 'utf8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function analyzeTextFile(filePath, kind) {
  const raw = await readFile(filePath, 'utf8');
  const preview = normalizePreview(raw);
  const lines = raw.split(/\r?\n/).length;
  const words = raw.trim() ? raw.trim().split(/\s+/).length : 0;

  if (kind === 'json') {
    try {
      const parsed = JSON.parse(raw);
      const topLevelKeys =
        parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? Object.keys(parsed) : [];
      return {
        kind,
        summary: `JSON-файл с ${topLevelKeys.length} верхнеуровневыми ключами`,
        preview,
        metadata: {
          lines,
          words,
          topLevelKeys: topLevelKeys.join(', ') || 'нет',
        },
        suggestedUse: buildSuggestedUse(kind),
      };
    } catch {
      return {
        kind: 'text',
        summary: 'Файл имеет расширение JSON, но содержит невалидный JSON',
        preview,
        metadata: {lines, words},
        suggestedUse: buildSuggestedUse('text'),
      };
    }
  }

  if (kind === 'csv') {
    const rows = raw.split(/\r?\n/).filter(line => line.trim());
    const separator = filePath.toLowerCase().endsWith('.tsv') ? '\t' : ',';
    const columns = rows[0] ? rows[0].split(separator).length : 0;
    return {
      kind,
      summary: `Табличный файл: ${Math.max(rows.length - 1, 0)} строк данных, ${columns} колонок`,
      preview,
      metadata: {
        rows: Math.max(rows.length - 1, 0),
        columns,
        separator: separator === '\t' ? 'tab' : 'comma',
      },
      suggestedUse: buildSuggestedUse(kind),
    };
  }

  return {
    kind,
    summary: `Текстовый файл: ${lines} строк, ${words} слов`,
    preview,
    metadata: {lines, words},
    suggestedUse: buildSuggestedUse(kind),
  };
}

function analyzeNonTextFile(kind) {
  if (kind === 'image') {
    return {
      kind,
      summary:
        'Изображение найдено. Для извлечения текста нужен OCR-движок, например GLM-OCR или Ollama runner.',
      preview: '',
      metadata: {ocrStatus: 'recommended'},
      suggestedUse: buildSuggestedUse(kind),
    };
  }

  if (kind === 'pdf') {
    return {
      kind,
      summary: 'PDF найден. Для полного разбора нужен OCR/document parsing pipeline.',
      preview: '',
      metadata: {ocrStatus: 'recommended'},
      suggestedUse: buildSuggestedUse(kind),
    };
  }

  return {
    kind,
    summary: 'Бинарный файл найден. Для него пока нет встроенного анализатора.',
    preview: '',
    metadata: {analyzer: 'not-configured'},
    suggestedUse: buildSuggestedUse(kind),
  };
}

async function analyzeImageFile(filePath, env, ocrRunner) {
  const config = getOllamaOcrConfig(env);

  try {
    const result = await ocrRunner(filePath, {env});
    const preview = normalizePreview(result.text, 2400);
    const lines = result.text.split(/\r?\n/).filter(Boolean).length;

    return {
      kind: 'image',
      summary: `OCR через Ollama (${result.model}) выполнен успешно`,
      preview,
      metadata: {
        ocrProvider: 'ollama',
        model: result.model,
        linesExtracted: lines,
        ocrStatus: 'completed',
      },
      suggestedUse: [
        'Использовать распознанный текст как контент для сайта',
        'Разбить вывод на блоки, карточки или статьи',
      ],
    };
  } catch (error) {
    // Audit 2026-11-07: raw Ollama error text (may include internal URL) stays
    // in the server log only; the client gets a generic message + status.
    console.warn('[file-workspace] OCR unavailable:', error);
    return {
      kind: 'image',
      summary: 'Изображение найдено, но OCR через Ollama недоступен',
      preview: 'OCR временно недоступен. Проверь, что Ollama запущена, и повтори анализ.',
      metadata: {
        ocrProvider: 'ollama',
        model: config.model,
        ocrStatus: 'unavailable',
      },
      suggestedUse: buildOllamaHint(config),
    };
  }
}

function analyzePdfFile(env) {
  const config = getOllamaOcrConfig(env);
  return {
    kind: 'pdf',
    summary: 'PDF найден. Для GLM-OCR через Ollama сначала нужен рендер PDF в изображения страниц.',
    preview:
      'Текущий pipeline OCR подключён для image-файлов. Следующий шаг: добавить конверсию PDF → PNG, затем отправлять страницы в glm-ocr.',
    metadata: {
      ocrProvider: 'ollama',
      model: config.model,
      ocrStatus: 'pdf-conversion-required',
    },
    suggestedUse: [
      'Конвертировать PDF в изображения страниц и прогнать через glm-ocr',
      'Если документ небольшой, сначала экспортировать нужные страницы в PNG/JPG',
    ],
  };
}

export function createFileWorkspace({
  rootDir = projectRoot,
  env = process.env,
  ocrRunner = runOllamaImageOcr,
} = {}) {
  const configuredRoot = env.WORKSPACE_FILES_ROOT?.trim();
  const baseDir = configuredRoot
    ? isAbsolute(configuredRoot)
      ? configuredRoot
      : resolve(rootDir, configuredRoot)
    : join(rootDir, 'workspace-files');
  function dirsFor(userName) {
    if (!userName) {
      return {
        inboxDir: join(baseDir, 'inbox'),
        analysisDir: join(baseDir, 'analysis'),
      };
    }
    const userRoot = join(baseDir, 'users', workspaceUserSegment(userName));
    return {
      inboxDir: join(userRoot, 'inbox'),
      analysisDir: join(userRoot, 'analysis'),
    };
  }

  async function ensureWorkspace(userName) {
    const {inboxDir, analysisDir} = dirsFor(userName);
    await mkdir(inboxDir, {recursive: true});
    await mkdir(analysisDir, {recursive: true});
  }

  async function analyzeFile(fileName, userName) {
    await ensureWorkspace(userName);
    const {inboxDir, analysisDir} = dirsFor(userName);
    const resolvedInboxDir = resolve(inboxDir);
    const filePath = resolve(inboxDir, fileName);
    if (dirname(filePath) !== resolvedInboxDir) {
      throw new Error('Access denied: directory traversal detected');
    }
    const fileStat = await stat(filePath);
    const kind = detectKind(fileName);
    let analysis;
    if (
      TEXT_EXTENSIONS.has(extname(fileName).toLowerCase()) ||
      JSON_EXTENSIONS.has(extname(fileName).toLowerCase()) ||
      CSV_EXTENSIONS.has(extname(fileName).toLowerCase())
    ) {
      analysis = await analyzeTextFile(filePath, kind);
    } else if (kind === 'image') {
      analysis = await analyzeImageFile(filePath, env, ocrRunner);
    } else if (kind === 'pdf') {
      analysis = analyzePdfFile(env);
    } else {
      analysis = analyzeNonTextFile(kind);
    }

    const fullAnalysis = {
      ...analysis,
      generatedAt: new Date().toISOString(),
      source: {
        name: fileName,
        relativePath: `workspace-files/inbox/${fileName}`,
        sizeBytes: fileStat.size,
        sizeLabel: formatBytes(fileStat.size),
        modifiedAt: fileStat.mtime.toISOString(),
      },
    };

    await writeFile(
      join(analysisDir, analysisCacheName(fileName)),
      JSON.stringify(fullAnalysis, null, 2),
      'utf8',
    );

    return fullAnalysis;
  }

  /** Public API paths — relative only (no absolute FS disclosure). */
  function publicPaths() {
    return {
      baseDir: 'workspace-files',
      inboxDir: 'workspace-files/inbox',
      analysisDir: 'workspace-files/analysis',
    };
  }

  async function listFiles(userName) {
    await ensureWorkspace(userName);
    const {inboxDir, analysisDir} = dirsFor(userName);
    const names = (await readdir(inboxDir))
      .filter(name => !name.startsWith('.'))
      .sort((a, b) => a.localeCompare(b));
    const files = await Promise.all(
      names.map(async fileName => {
        const filePath = join(inboxDir, fileName);
        const fileStat = await stat(filePath);
        const cached = await readCachedAnalysis(analysisDir, fileName);
        return {
          name: fileName,
          relativePath: `workspace-files/inbox/${fileName}`,
          extension: extname(fileName).toLowerCase() || 'none',
          sizeBytes: fileStat.size,
          sizeLabel: formatBytes(fileStat.size),
          modifiedAt: fileStat.mtime.toISOString(),
          hasAnalysis: !!cached,
          analysis: cached,
        };
      }),
    );

    return {
      paths: publicPaths(),
      // Audit 2026-11-07: only model + status go to the client; the internal
      // Ollama base URL must not be disclosed (server-side concern).
      ocr: {model: getOllamaOcrConfig(env).model, ocrStatus: 'configured'},
      files,
    };
  }

  async function analyzeAllFiles(userName) {
    await ensureWorkspace(userName);
    const {inboxDir} = dirsFor(userName);
    const names = (await readdir(inboxDir))
      .filter(name => !name.startsWith('.'))
      .sort((a, b) => a.localeCompare(b));
    await Promise.all(names.map(fileName => analyzeFile(fileName, userName)));
    return listFiles(userName);
  }

  return {
    getPaths: userName => {
      const {inboxDir, analysisDir} = dirsFor(userName);
      return {baseDir, inboxDir, analysisDir};
    },
    ensureWorkspace,
    listFiles,
    analyzeFile,
    analyzeAllFiles,
  };
}

const defaultWorkspace = createFileWorkspace();

export const getFileWorkspacePaths = defaultWorkspace.getPaths;
export const ensureFileWorkspace = defaultWorkspace.ensureWorkspace;
export const listWorkspaceFiles = defaultWorkspace.listFiles;
export const analyzeWorkspaceFile = defaultWorkspace.analyzeFile;
export const analyzeWorkspaceFiles = defaultWorkspace.analyzeAllFiles;
````

### server/ollama-ocr.js
````js
import { readFile } from 'node:fs/promises'

const DEFAULT_OLLAMA_URL = 'http://127.0.0.1:11434'
const DEFAULT_OLLAMA_MODEL = 'glm-ocr'

function trimTrailingSlash(value) {
  return value.endsWith('/') ? value.slice(0, -1) : value
}

export function getOllamaOcrConfig(env = process.env) {
  // Canonical name is OLLAMA_URL; OLLAMA_BASE_URL kept as legacy fallback
  // (docker-compose < 2026-11-07 and old .env files).
  const raw = env.OLLAMA_URL?.trim() || env.OLLAMA_BASE_URL?.trim() || ''
  return {
    baseUrl: trimTrailingSlash(raw || DEFAULT_OLLAMA_URL),
    model: env.OLLAMA_OCR_MODEL?.trim() || DEFAULT_OLLAMA_MODEL,
  }
}

export async function runOllamaImageOcr(filePath, {
  env = process.env,
  fetchImpl = fetch,
} = {}) {
  const config = getOllamaOcrConfig(env)
  const imageBase64 = await readFile(filePath, 'base64')

  const response = await fetchImpl(`${config.baseUrl}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: config.model,
      prompt: 'Text Recognition: Extract all visible text from the image. Preserve line breaks. Do not add explanations.',
      images: [imageBase64],
      stream: false,
    }),
  })

  if (!response.ok) {
    let details = `${response.status}`
    try {
      const body = await response.json()
      if (typeof body?.error === 'string') details = body.error
    } catch {}
    throw new Error(`Ollama OCR request failed: ${details}`)
  }

  const body = await response.json()
  const text = typeof body?.response === 'string' ? body.response.trim() : ''
  if (!text) throw new Error('Ollama OCR returned an empty response')

  return {
    text,
    model: config.model,
    baseUrl: config.baseUrl,
  }
}
````

### server/journalDemoSeed.js
````js
/** Demo account for journal UI previews and manual QA. */

export const JOURNAL_DEMO_NAME = 'JournalDemo';
export const JOURNAL_DEMO_PASSWORD = 'Squat123!';

function localDateDaysAgo(daysAgo) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - daysAgo);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isoAtNoonDaysAgo(daysAgo) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString();
}

/** @param {{ w: number; r: number; rpe?: number }[]} sets */
function mapSets(sets) {
  return sets.map((set, index) => ({
    setIndex: index + 1,
    weight: set.w,
    reps: set.r,
    ...(set.rpe != null ? {rpe: set.rpe} : {}),
  }));
}

function makeSession(exerciseKey, daysAgo, sets, sessionNote) {
  const date = localDateDaysAgo(daysAgo);
  const createdAt = isoAtNoonDaysAgo(daysAgo);
  return {
    id: `demo-${exerciseKey}-${daysAgo}`,
    exerciseKey,
    date,
    sets: mapSets(sets),
    createdAt,
    updatedAt: createdAt,
    ...(sessionNote ? {sessionNote} : {}),
  };
}

/** @param {number[]} daysAgoList @param {number[]} weights */
function liftHistory(exerciseKey, daysAgoList, weights, reps = 5) {
  return daysAgoList.map((daysAgo, index) => {
    const weight = weights[index];
    return makeSession(exerciseKey, daysAgo, [
      {w: weight, r: reps, rpe: 8},
      {w: weight, r: reps, rpe: 8},
      {w: Math.max(weight - 2.5, 1), r: reps + 1, rpe: 8.5},
    ]);
  });
}

export function buildJournalDemoUserData() {
  const seedDate = localDateDaysAgo(0);

  const exercises = [
    {exerciseKey: 'bench', testWeight: 90, testReps: 5, oneRM: 102.5, date: seedDate},
    {exerciseKey: 'squat', testWeight: 120, testReps: 5, oneRM: 136.5, date: seedDate},
    {exerciseKey: 'row', testWeight: 80, testReps: 6, oneRM: 96, date: seedDate},
    {exerciseKey: 'ohp', testWeight: 55, testReps: 6, oneRM: 66, date: seedDate},
    {exerciseKey: 'curl', testWeight: 35, testReps: 8, oneRM: 44.3, date: seedDate},
    {exerciseKey: 'dbPress', testWeight: 28, testReps: 10, oneRM: 37.3, date: seedDate},
    {exerciseKey: 'lateralRaise', testWeight: 12, testReps: 12, oneRM: 16.8, date: seedDate},
    {exerciseKey: 'legPress', testWeight: 180, testReps: 8, oneRM: 228, date: seedDate},
    {exerciseKey: 'legExt', testWeight: 55, testReps: 10, oneRM: 73.3, date: seedDate},
    {exerciseKey: 'legCurl', testWeight: 45, testReps: 10, oneRM: 60, date: seedDate},
    {exerciseKey: 'gluteBridge', testWeight: 100, testReps: 8, oneRM: 126.7, date: seedDate},
    {
      exerciseKey: 'pullUp',
      testWeight: 86,
      testReps: 6,
      oneRM: 96.3,
      bodyWeight: 80,
      date: seedDate,
    },
  ];

  const weekOffsets = [56, 49, 42, 35, 28, 21, 14, 7, 0];

  const journal = [
    ...liftHistory('bench', weekOffsets, [80, 82.5, 85, 87.5, 87.5, 90, 90, 92.5, 92.5]),
    ...liftHistory('squat', weekOffsets, [100, 105, 110, 112.5, 112.5, 115, 117.5, 120, 120]),
    ...liftHistory('row', weekOffsets, [70, 72.5, 75, 77.5, 77.5, 80, 80, 82.5, 82.5], 6),
    ...liftHistory('ohp', weekOffsets, [45, 47.5, 50, 52.5, 52.5, 55, 55, 57.5, 57.5], 6),
    ...liftHistory('curl', weekOffsets, [28, 30, 30, 32.5, 32.5, 35, 35, 37.5, 37.5], 8),
    ...liftHistory('dbPress', [42, 28, 21, 14, 7, 0], [24, 26, 27, 28, 29, 30], 10),
    ...liftHistory('legPress', [42, 28, 14, 0], [160, 170, 175, 180], 8),
    ...weekOffsets.slice(3).map((daysAgo, index) => {
      const extra = index * 2.5;
      const total = 80 + extra;
      return makeSession(
        'pullUp',
        daysAgo,
        [
          {w: total, r: 6, rpe: 8},
          {w: total, r: 5, rpe: 8.5},
          {w: total - 2.5, r: 6, rpe: 8},
        ],
        extra > 0 ? `Доп. вес +${extra} кг` : 'Собственный вес',
      );
    }),
  ];

  return {
    name: JOURNAL_DEMO_NAME,
    exercises,
    journal,
    trainingProgress: {completedSessions: 6},
    activeProgram: '2.0',
  };
}

/**
 * @param {ReturnType<import('./db.js').createDb>} db
 * @param {{ hash: (value: string, rounds: number) => Promise<string> }} bcrypt
 */
export async function applyJournalDemoSeed(db, bcrypt) {
  const hash = await bcrypt.hash(JOURNAL_DEMO_PASSWORD, 10);

  if (!db.userExists(JOURNAL_DEMO_NAME)) {
    db.createUser(JOURNAL_DEMO_NAME, hash);
  }

  db.putUser(JOURNAL_DEMO_NAME, buildJournalDemoUserData());
}
````
