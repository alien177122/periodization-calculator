#!/usr/bin/env node
/**
 * Собирает единый Markdown-дамп всего проекта Web_Calculator («Журнал Сплит»)
 * для сквозного ревью большой LLM-моделью.
 *
 * Запуск: node scripts/build-full-project-review.mjs
 * Результат: FULL_PROJECT_REVIEW.md (в корне репозитория)
 *
 * В дамп попадает весь продуктовый код (frontend, shared, backend, tests,
 * scripts, features, bot), конфигурация сборки/CI/Docker и ключевая
 * документация. Не попадают: node_modules, архивы, релизы, бэкапы,
 * сгенерированные артефакты, бинарные ассеты, секреты/`.env` (кроме
 * примеров `.env.*.example`) и служебные файлы агентских тулов.
 */

import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT = path.join(ROOT, 'FULL_PROJECT_REVIEW.md');

const MAX_FENCE = 8;

const SECRET_PATTERNS = [
  // Telegram Bot API token: <bot_id>:<35-char secret>
  [/\b\d{6,12}:[A-Za-z0-9_-]{30,}\b/g, '[REDACTED_TELEGRAM_BOT_TOKEN]'],
  // JWT (header.payload.signature)
  [/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g, '[REDACTED_JWT]'],
  // Типовые префиксы API-ключей
  [/\b(?:sk|sk-or|ghp|gho|ghu|ghs|glpat|xoxb|xoxp)-[A-Za-z0-9_-]{20,}\b/g, '[REDACTED_API_KEY]'],
];

function redactSecrets(text) {
  let out = text;
  for (const [pattern, replacement] of SECRET_PATTERNS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

function readText(relPath) {
  const abs = path.join(ROOT, relPath);
  if (!fs.existsSync(abs)) return null;
  const buf = fs.readFileSync(abs);
  if (buf.includes(0)) return null; // бинарный файл
  return redactSecrets(buf.toString('utf8'));
}

function walkDir(relDir, {extensions, excludeDirs = [], excludeFiles = []} = {}) {
  const absDir = path.join(ROOT, relDir);
  const out = [];
  if (!fs.existsSync(absDir)) return out;
  for (const entry of fs.readdirSync(absDir, {withFileTypes: true})) {
    if (entry.name.startsWith('.')) continue;
    const rel = path.join(relDir, entry.name);
    if (entry.isDirectory()) {
      if (excludeDirs.includes(entry.name)) continue;
      out.push(...walkDir(rel, {extensions, excludeDirs, excludeFiles}));
    } else if (entry.isFile()) {
      if (excludeFiles.includes(entry.name)) continue;
      if (extensions && !extensions.includes(path.extname(entry.name).toLowerCase())) continue;
      out.push(rel);
    }
  }
  return out;
}

function listFiles(files = [], dirs = [], walkOptions = {}) {
  const result = [...files];
  for (const dir of dirs) {
    result.push(...walkDir(dir, walkOptions));
  }
  return [...new Set(result)].sort((a, b) => a.localeCompare(b, 'en'));
}

function langFor(relPath) {
  const base = path.basename(relPath).toLowerCase();
  const ext = path.extname(relPath).toLowerCase();
  if (base === 'dockerfile') return 'dockerfile';
  if (base === '.prettierrc.js') return 'js';
  if (base === '.lintstagedrc.json') return 'json';
  if (base === '.nvmrc') return 'text';
  if (ext === '.ts') return 'ts';
  if (ext === '.tsx') return 'tsx';
  if (ext === '.js' || ext === '.mjs' || ext === '.cjs') return 'js';
  if (ext === '.css') return 'css';
  if (ext === '.json' || ext === '.webmanifest') return 'json';
  if (ext === '.md') return 'md';
  if (ext === '.py') return 'python';
  if (ext === '.sh') return 'bash';
  if (ext === '.ps1') return 'powershell';
  if (ext === '.yml' || ext === '.yaml') return 'yaml';
  if (ext === '.html') return 'html';
  if (ext === '.svg') return 'xml';
  if (ext === '.feature') return 'gherkin';
  if (ext === '.txt') return 'text';
  return 'text';
}

function longestBacktickRun(text) {
  let max = 0;
  for (const match of text.matchAll(/`+/g)) {
    if (match[0].length > max) max = match[0].length;
  }
  return max;
}

function encodeFence(text) {
  const need = Math.min(MAX_FENCE, Math.max(3, longestBacktickRun(text) + 1));
  return '`'.repeat(need);
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

function countLines(text) {
  if (!text) return 0;
  let n = 0;
  for (let i = 0; i < text.length; i += 1) {
    if (text.charCodeAt(i) === 10) n += 1;
  }
  return n + (text.endsWith('\n') ? 0 : 1);
}

/* ------------------------------------------------------------------ */
/* Состав дампа                                                        */
/* ------------------------------------------------------------------ */

const sections = [
  {
    id: 'context',
    title: 'Контекст проекта: инструкции, README, статус',
    description:
      'Главные документы, задающие правила работы с репозиторием, продукт и текущее состояние.',
    files: [
      'AGENTS.md',
      'README.md',
      'README.ru.md',
      'STRUCTURE.md',
      'SECURITY.md',
      'CHANGELOG.md',
      'PLAN_WORK.md',
      'PROJECT_LOG.md',
      'BASELINE.md',
      'README-TELEGRAM.md',
      'TUNNEL_TELEGRAM.md',
      'WINDOWS_RUN.md',
      'CONTRIBUTING.md',
    ],
  },
  {
    id: 'config',
    title: 'Конфигурация, сборка, CI, Docker и точка входа',
    description:
      'package.json-манифесты, TypeScript/Vite/ESLint/Prettier/Playwright, окружения-примеры, Docker и CI.',
    files: [
      'package.json',
      'packages/shared/package.json',
      'packages/shared/tsconfig.json',
      'tsconfig.json',
      'tsconfig.base.json',
      'tsconfig.app.json',
      'tsconfig.node.json',
      'vite.config.ts',
      'vite.learn.config.ts',
      'vite.previews.config.ts',
      'eslint.config.js',
      'postcss.config.js',
      'playwright.config.ts',
      'vercel.json',
      'docker-compose.yml',
      'Dockerfile',
      'docker/agentmemory/README.md',
      'docker/agentmemory/docker-compose.yml',
      'docker/agentmemory/iii-config.docker.yaml',
      '.env.docker.example',
      '.env.production.example',
      '.env.public.example',
      '.prettierrc.js',
      '.lintstagedrc.json',
      '.nvmrc',
      'index.html',
      'index.tsx',
      'App.tsx',
      'public/manifest.webmanifest',
      '.github/workflows/ci.yml',
    ],
  },
  {
    id: 'architecture',
    title: 'Архитектурная документация и аудит',
    description:
      'Описание архитектуры, карта UI, деплой, backend/туннель, контекст проекта и аудит безопасности.',
    files: [
      'docs/ARCHITECTURE.md',
      'docs/UI-MAP.md',
      'docs/DEPLOYMENT.md',
      'docs/backend-and-tunnel-guide.md',
      'docs/project/README.md',
      'docs/project/project-context.md',
      'docs/project/security-audit.md',
      'docs/project/ui-etalon-calculator.md',
      'docs/project/internal/security-fixes-result.md',
    ],
  },
  {
    id: 'src',
    title: 'Frontend — src/',
    description:
      'React 19 + TypeScript UI: компоненты, экраны, хуки, стили, данные, утилиты, PWA/Telegram-интеграция.',
    dirs: ['src'],
  },
  {
    id: 'shared',
    title: 'Shared-пакет — packages/shared/src/',
    description:
      'Бизнес-логика и shared-хуки: расчёты 1ПМ, периодизация, сплиты, объёмы, журнал, API-клиент, типы, данные.',
    dirs: ['packages/shared/src'],
  },
  {
    id: 'server',
    title: 'Backend — server/',
    description:
      'Express 5 + SQLite (better-sqlite3) + JWT: REST API, схема и валидация, безопасность, биллинг, файловое хранилище.',
    dirs: ['server'],
  },
  {
    id: 'tests',
    title: 'Тесты — tests/',
    description: 'Vitest-тесты: расчёты, shared, фронтенд-хуки, сервер, сценарии приёмки.',
    dirs: ['tests'],
  },
  {
    id: 'scripts',
    title: 'Скрипты — scripts/',
    description:
      'Dev/ops-скрипты: запуск, туннели, деплой, генерация ассетов, quality-проверки (исключён __pycache__).',
    dirs: ['scripts'],
    walkOptions: {excludeDirs: ['__pycache__']},
  },
  {
    id: 'features',
    title: 'Gherkin-фичи — features/',
    description: 'Сценарии поведения продукта (BDD).',
    dirs: ['features'],
  },
  {
    id: 'bot',
    title: 'Telegram-бот — bot/',
    description: 'Уведомления о туннеле/событиях (Telegraf). Секреты и логи исключены.',
    files: ['bot/package.json', 'bot/index.js', 'bot/.env.example'],
  },
];

/* Исключённые материалы — перечисляем в шапке, чтобы ревьюер знал о их существовании. */
const excludedGroups = [
  ['node_modules', 'зависимости package-менеджера'],
  ['.git', 'история Git'],
  ['.arena', 'служебные файлы турнира агентов'],
  ['_archive-non-web', 'архив нативных/desktop-оболочек (не входит в web-only продукт)'],
  ['canon', 'архив/канон-материалы, 19k+ файлов'],
  ['releases', 'собранные релизы и бэкапы'],
  ['backups', 'бэкапы базы и файлов'],
  ['brag-output-*', 'артефакты генерации видео/обложек'],
  ['dist', 'сгенерированная production-сборка'],
  ['public (кроме manifest.webmanifest)', 'иконки, изображения, OG-ассеты, статические файлы'],
  ['docs/vision-2026-11', 'большие планы/исследования (12 MB)'],
  ['docs/design-standards, docs/design-reference.md', 'UI-стандарты и дизайн-эталоны (справочно, ~650 KB)'],
  ['docs/project (кроме выбранных)', 'планы релизов, runbook-и и исторические заметки'],
  ['docs/*.md (кроме выбранных)', 'исторические планы, черновики, claim-ledger-ы'],
  ['internal, data, selfstudy/content', 'исследовательские корпуса и тексты'],
  ['previews, dev, selfstudy (код)', 'вспомогательные preview/harness/обучающие мини-приложения'],
  ['workspace-files, logs, test-results, gym.db*, *.log', 'runtime-данные, БД, логи, результаты прогонов'],
  ['.claude, .cursor, .codex, .agents, .github (кроме ci.yml)', 'служебные файлы агентских тулов и шаблоны GitHub'],
  ['*.env (реальные), bot/.env, bot/chat_id.txt', 'секреты и runtime-состояние бота'],
  ['package-lock.json, skills-lock.json, snapshot.yml', 'lock-файлы и большой accessibility-снапшот'],
  ['README/REVIEW-дампы: *_REVIEW.md, TRAINING_TAB_REVIEW.md', 'предыдущие отдельные дампы для ревью'],
];

/* ------------------------------------------------------------------ */
/* Сбор данных                                                         */
/* ------------------------------------------------------------------ */

const builtSections = sections.map((section) => {
  const files = listFiles(section.files, section.dirs, section.walkOptions);
  const entries = files
    .map((relPath) => {
      const text = readText(relPath);
      if (text === null) return null;
      const bytes = Buffer.byteLength(text, 'utf8');
      return {relPath, text, bytes, lines: countLines(text)};
    })
    .filter(Boolean);
  const bytes = entries.reduce((sum, e) => sum + e.bytes, 0);
  const lines = entries.reduce((sum, e) => sum + e.lines, 0);
  return {...section, entries, bytes, lines};
});

const allEntries = builtSections.flatMap((s) => s.entries);
const totalFiles = allEntries.length;
const totalLines = allEntries.reduce((sum, e) => sum + e.lines, 0);
const totalBytes = allEntries.reduce((sum, e) => sum + e.bytes, 0);
const approxTokens = Math.round(totalBytes / 3.2);

/* ------------------------------------------------------------------ */
/* Генерация Markdown                                                  */
/* ------------------------------------------------------------------ */

const out = [];
const push = (line = '') => out.push(line);

push('# Web_Calculator «Журнал Сплит» — полный дамп проекта для ревью большой LLM');
push();
push(
  `> Сгенерировано: ${new Date().toISOString().slice(0, 10)} · скрипт: \`scripts/build-full-project-review.mjs\` · источник: \`${ROOT}\``,
);
push('>');
push(
  `> Объём: файлов — ${totalFiles}, строк — ${totalLines.toLocaleString('ru-RU')}, размер — ${formatBytes(totalBytes)} (очень грубая оценка ≈ ${approxTokens.toLocaleString('ru-RU')} токенов).`,
);
push(
  '> Внутри: весь продуктовый исходный код (frontend, shared, backend, тесты, скрипты, Gherkin, бот), конфигурация/CI/Docker и ключевая документация. Бинарные ассеты, архивы, релизы, зависимости и секреты исключены; найденные в текстах токены замаскированы (`[REDACTED_…]`). Полный список исключений — в разделе 1.',
);
push();

push('## 0. Промпт для ревьюера');
push();
push(
  'Ты — старший инженер-ревьюер и архитектор (frontend + backend + безопасность + тестирование + UX). Ниже — полный дамп проекта Web_Calculator («Журнал Сплит»): веб-приложение (PWA + Telegram Mini App) для силовой периодизации. Стек: React 19 + TypeScript + Vite 7, Express 5 + SQLite (`better-sqlite3`) + JWT, общая логика в `packages/shared`, тесты Vitest и Playwright. Данные хранятся на сервере и синхронизируются между устройствами через JWT; оплата (Platega) опциональна и по умолчанию отключена.',
);
push();
push('Проведи сквозное ревью всего проекта и выдай отчёт. Проверь:');
push();
push('1. **Архитектура и связность:** границы `src/`, `packages/shared/`, `server/`; дублирование логики; утечки серверных/доменных деталей в UI; циклические зависимости; мёртвый код и legacy-дубли.');
push('2. **Корректность расчётов:** 1ПМ (Эпли/Бжицки), 8-недельная волновая периодизация, округление до блинов, разминка, пересчёт на тестовых неделях, объёмы по мышцам, тоннаж, журнал/e1RM — крайние случаи, единицы измерения, согласованность frontend ↔ shared ↔ server.');
push('3. **Безопасность:** JWT (алгоритмы, срок жизни, хранение, отзыв), пароли/политика/rate limit, CORS/заголовки, доверие `cf-connecting-ip`/прокси, mass assignment и whitelist полей, SQL-инъекции, файловое хранилище/OCR-инбокс, статика `dist/`, обработка ошибок без утечек, секреты в репозитории и логах.');
push('4. **Надёжность и данные:** схема SQLite и миграции, нормализация/валидация входа, гонки/транзакции, потеря данных при синхронизации, offline-outbox, оптимистичные сохранения, биллинг/вебхуки и идемпотентность, лимиты журнала/сплита.');
push('5. **Frontend и производительность:** размер бандла и code-splitting (теория/графики/главы), ре-рендеры и мемоизация, утечки эффектов/таймеров, доступность и клавиатура, iPhone-first адаптация 390–430px, тёмная тема/токены, PWA/Telegram WebApp.');
push('6. **Тестирование:** покрытие критичных расчётов и API, качество тестов (изоляция, флаки), пробелы в тестах граничных случаев, соответствие `npm run typecheck && npm test && npm run lint && npm run build`.');
push('7. **Поддерживаемость и эксплуатация:** типизация (`any`, приведения), обработка ошибок, логирование, конфигурация окружений, Docker/CI/деплой, документация и расхождения кода с ней.');
push();
push('**Формат ответа:**');
push();
push('- Сначала 5–10 главных выводов (самое важное / опасное / дорогое).');
push('- Затем находки по категориям выше. Для каждой: `Severity` (Critical / High / Medium / Low), файл(ы) и конкретный фрагмент/символ, суть проблемы, последствия, конкретное исправление (подход/дифф/эскиз кода), оценка усилий (S/M/L).');
push('- Отдельно — что в проекте сделано хорошо и что не надо переписывать.');
push('- В конце — приоритизированный план: P0 (сразу), P1 (до релиза), P2 (техдолг), с оценкой рисков.');
push();
push('**Правила:** опирайся только на содержимое дампа; не выдумывай файлы, API и цифры; если вывод основан на предположении — явно помечай это и указывай, чего не хватает в дампе. Не предлагай переписать проект с нуля без веской причины.');
push();

push('## 1. Сводка и карта дампа');
push();
push('### 1.1. Разделы');
push();
push('| # | Раздел | Файлов | Строк | Размер |');
push('|---|--------|-------:|------:|-------:|');
builtSections.forEach((section, index) => {
  push(
    `| ${index + 2} | ${section.title} | ${section.entries.length} | ${section.lines.toLocaleString('ru-RU')} | ${formatBytes(section.bytes)} |`,
  );
});
push(`| — | **Итого** | **${totalFiles}** | **${totalLines.toLocaleString('ru-RU')}** | **${formatBytes(totalBytes)}** |`);
push();

push('### 1.2. Что не вошло в дамп');
push();
push('| Исключено | Причина |');
push('|-----------|---------|');
for (const [name, reason] of excludedGroups) {
  push(`| \`${name}\` | ${reason} |`);
}
push();

push('### 1.3. Дерево включённых файлов');
push();
push('```text');
for (const section of builtSections) {
  push(`# ${section.title}`);
  for (const entry of section.entries) {
    push(`${entry.relPath}  (${entry.lines.toLocaleString('ru-RU')} строк, ${formatBytes(entry.bytes)})`);
  }
  push();
}
push('```');
push();

builtSections.forEach((section, index) => {
  const number = index + 2;
  push(`## ${number}. ${section.title}`);
  push();
  push(`> ${section.description}`);
  push(`> Файлов: ${section.entries.length} · строк: ${section.lines.toLocaleString('ru-RU')} · размер: ${formatBytes(section.bytes)}. Порядок файлов — лексикографический.`);
  push();

  if (section.entries.length === 0) {
    push('_Раздел пуст._');
    push();
    return;
  }

  for (const entry of section.entries) {
    const fence = encodeFence(entry.text);
    const lang = langFor(entry.relPath);
    push(`### \`${entry.relPath}\``);
    push();
    push(`${fence}${lang}`);
    // Убираем завершающий перевод строки, чтобы не плодить пустые строки перед закрытием fence.
    const body = entry.text.endsWith('\n') ? entry.text.slice(0, -1) : entry.text;
    push(body);
    push(fence);
    push();
  }
});

const result = `${out.join('\n')}\n`;
fs.writeFileSync(OUTPUT, result, 'utf8');

console.log(
  `FULL_PROJECT_REVIEW.md: ${totalFiles} файлов, ${totalLines} строк, ${formatBytes(Buffer.byteLength(result, 'utf8'))}`,
);
for (const section of builtSections) {
  console.log(
    `  ${section.entries.length.toString().padStart(3)}  ${String(section.lines).padStart(6)} стр.  ${formatBytes(section.bytes).padStart(8)}  ${section.title}`,
  );
}
