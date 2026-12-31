require('dotenv').config();
const { Telegraf } = require('telegraf');
const https = require('https');
const http = require('http');

const token = process.env.BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN;
const webAppUrl = process.env.WEBAPP_URL;
const apiBase = process.env.API_BASE || 'http://localhost:3002';
const botPassword = process.env.BOT_PASSWORD || '';
const sttEndpoint = process.env.STT_ENDPOINT || '';

if (!token) {
  console.error('BOT_TOKEN (or TELEGRAM_BOT_TOKEN) is required');
  process.exit(1);
}
if (!webAppUrl) {
  console.error('WEBAPP_URL is required (https URL of the Mini App)');
  process.exit(1);
}

const bot = new Telegraf(token);

bot.start((ctx) => {
  ctx.reply('Тренировочный калькулятор. Открой приложение или надиктуй силовые:', {
    reply_markup: {
      inline_keyboard: [
        [{ text: 'Открыть калькулятор', web_app: { url: webAppUrl } }],
      ],
    },
  });
});

bot.command('app', (ctx) => {
  ctx.reply('Открыть приложение:', {
    reply_markup: {
      inline_keyboard: [
        [{ text: 'Открыть калькулятор', web_app: { url: webAppUrl } }],
      ],
    },
  });
});

// Voice message handler — transcribe and save strength parameters.
bot.on('voice', async (ctx) => {
  const userId = ctx.from.id;
  await ctx.reply('Распознаю голосовое сообщение...');

  if (!sttEndpoint) {
    await ctx.reply(
      'Голосовой ввод не настроен. Укажите STT_ENDPOINT в .env (например, OpenAI Whisper API).\n' +
      'Пока введите данные вручную в приложении.',
    );
    return;
  }

  try {
    const fileLink = await ctx.telegram.getFileLink(ctx.message.voice.file_id);
    const transcription = await transcribeVoice(fileLink.href, sttEndpoint);

    if (!transcription) {
      await ctx.reply('Не удалось распознать речь. Попробуйте ещё раз.');
      return;
    }

    await ctx.reply(`Распознано: «${transcription}»`);

    // Parse strength parameters from transcription.
    const parsed = parseStrengthParams(transcription);
    if (!parsed) {
      await ctx.reply(
        'Не удалось разобрать параметры. Пример фразы: «жим лёжа 100 кг на 5 повторений, вес тела 80».',
      );
      return;
    }

    // Save via API.
    const saved = await saveExercise(ctx.from.username || String(userId), parsed);
    if (saved) {
      await ctx.reply(
        `Сохранено: ${parsed.exerciseKey} — 1ПМ ${parsed.oneRM} кг (${parsed.testWeight}×${parsed.testReps}).`,
      );
    } else {
      await ctx.reply('Ошибка сохранения. Проверьте логин/пароль в настройках бота.');
    }
  } catch (err) {
    console.error('Voice handling error:', err);
    await ctx.reply('Ошибка обработки голосового сообщения.');
  }
});

// Text message handler — also accept typed strength parameters.
bot.on('text', async (ctx) => {
  const text = ctx.message.text;
  if (text.startsWith('/')) return; // skip commands

  const parsed = parseStrengthParams(text);
  if (!parsed) return; // not a strength message

  const saved = await saveExercise(ctx.from.username || String(ctx.from.id), parsed);
  if (saved) {
    await ctx.reply(
      `Сохранено: ${parsed.exerciseKey} — 1ПМ ${parsed.oneRM} кг (${parsed.testWeight}×${parsed.testReps}).`,
    );
  }
});

/**
 * Parse strength parameters from natural language.
 * Example: "жим лёжа 100 кг на 5 повторений, вес тела 80"
 */
function parseStrengthParams(text) {
  const lower = text.toLowerCase();

  // Extract numbers.
  const numbers = text.match(/\d+(?:[.,]\d+)?/g);
  if (!numbers || numbers.length < 2) return null;

  // Determine exercise key from keywords.
  const exerciseMap = {
    'жим': 'bench',
    'жим лёжа': 'bench',
    'жим лежа': 'bench',
    'присед': 'squat',
    'приседания': 'squat',
    'становая': 'deadlift',
    'становая тяга': 'deadlift',
    'тяга': 'row',
    'жим ногами': 'legpress',
  };

  let exerciseKey = null;
  for (const [keyword, key] of Object.entries(exerciseMap)) {
    if (lower.includes(keyword)) {
      exerciseKey = key;
      break;
    }
  }
  if (!exerciseKey) return null;

  const testWeight = parseFloat(numbers[0].replace(',', '.'));
  const testReps = parseInt(numbers[1], 10);
  const bodyWeight = numbers[2] ? parseFloat(numbers[2].replace(',', '.')) : 0;

  // Estimate 1RM using Epley formula.
  const oneRM = testWeight * (1 + testReps / 30);

  return {
    exerciseKey,
    oneRM: Math.round(oneRM * 10) / 10,
    testWeight,
    testReps,
    bodyWeight,
  };
}

/**
 * Transcribe voice via STT endpoint.
 * Expects STT_ENDPOINT to accept multipart/form-data with audio file.
 */
async function transcribeVoice(fileUrl, endpoint) {
  // Placeholder: download file and send to STT endpoint.
  // Implementation depends on the STT service (OpenAI Whisper, etc.).
  // For now, return null (not configured).
  return null;
}

/**
 * Save exercise to API.
 */
async function saveExercise(username, params) {
  if (!botPassword) return false;

  try {
    // Login to get token.
    const loginRes = await apiRequest('POST', '/api/auth/login', null, {
      name: username,
      password: botPassword,
    });
    if (!loginRes.token) return false;

    const token = loginRes.token;

    // Get current user data.
    const userRes = await apiRequest('GET', `/api/users/${username}`, token);
    const userData = userRes.data || { exercises: [] };

    // Update exercises.
    const exercises = userData.exercises || [];
    const idx = exercises.findIndex(e => e.exerciseKey === params.exerciseKey);
    const entry = {
      exerciseKey: params.exerciseKey,
      oneRM: params.oneRM,
      testWeight: params.testWeight,
      testReps: params.testReps,
      bodyWeight: params.bodyWeight,
    };
    if (idx >= 0) exercises[idx] = entry;
    else exercises.push(entry);

    await apiRequest('PUT', `/api/users/${username}`, token, { data: { ...userData, exercises } });
    return true;
  } catch (err) {
    console.error('Save error:', err);
    return false;
  }
}

function apiRequest(method, path, token, body) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, apiBase);
    const options = {
      method,
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    };

    const req = (url.protocol === 'https:' ? https : http).request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch {
          resolve({ raw: data });
        }
      });
    });

    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

bot.launch().then(() => {
  console.log('Bot started. WebApp URL:', webAppUrl);
  console.log('API base:', apiBase);
  console.log('STT endpoint:', sttEndpoint || '(not configured)');
});

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
MD