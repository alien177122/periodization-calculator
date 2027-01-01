# Журнал Сплит — Backend и развёртывание через Telegram + туннель

> Дата: 2026-12-16 · Проект: `~/Desktop/Calculator/Web_Calculator` (= `telegram-mini-app`, код идентичен)

---

## 1. Как работает бекенд

### 1.1 Состав

| Часть | Технология | Где код |
|---|---|---|
| API-сервер | Node.js + **Express 5** | `server/app.js`, `server/index.js` |
| БД | **SQLite** (better-sqlite3, один файл) | `gym.db` (создаётся в рантайме, в git **не входит**) |
| Авторизация | **JWT** (HS256) + bcryptjs | `server/auth.js`-логика в `app.js`, `server/config.js` |
| Валидация | whitelist-нормализация payload | `server/schema.js`, `server/splitLimits.js`, `server/journalLimits.js` |
| Оплата (Platega) | вкл/выкл флагом | `server/billing.js`, `PLATEGA_ENABLED` |
| Файловый workspace | локальная папка + OCR (Ollama, опционально) | `server/file-workspace.js`, `server/ollama-ocr.js` |

### 1.2 Хранение данных

```
users (SQLite, таблица)
├── name            TEXT PRIMARY KEY   — имя пользователя (логин)
├── password_hash   TEXT               — bcrypt
├── data            TEXT (JSON)        — ВСЕ данные пользователя:
│     {
│ s    name, exercises[], splits[], activeSplitId,
│      splitCalculations[], activeSplitCalculationId,
│      profiles[], activeProfileId, journal[],
│      trainingProgress, learningProgress, ...
│     }
├── token_version   INTEGER            — отзыв токенов при logout
└── premium         INTEGER            — флаг оплаты
```

- **Клиент хранит только JWT** (`localStorage`: `gym_token`, `gym_username`).
- Всё остальное (сплиты, веса, отметки, журнал) — **на сервере** в `users.data`.
- БД-файл: `gym.db` (корень) или `DB_PATH` env. Бэкапы: `gym.db.backup-*`, `backups/users-*.json`, скрипт `npm run backup`.

### 1.3 API-роуты (`server/app.js`)

| Роут | Что делает |
|---|---|
| `GET /api/health` | health-check (без авторизации) |
| `POST /api/auth/register` | регистрация (bcrypt + password policy, rate-limit по IP/имени) |
| `POST /api/auth/login` | вход → `{token, name}` |
| `POST /api/auth/logout` | инкремент `token_version` — старые JWT отзываются |
| `GET /api/users/:name` | загрузить `users.data` (нормализация в `normalizeStoredUserData`) |
| `PUT /api/users/:name` | сохранить `users.data` (только свои данные; name из токена) |
| `DELETE /api/users/:name` | удалить аккаунт |
| `POST /api/calculator/calculate` | серверный расчёт 1ПМ (учёт биллинг-лимита) |
| `GET /api/calculator/history` | история расчётов |
| `GET /api/billing/status` · `POST /api/billing/checkout` · `POST /api/billing/webhook` | оплата Platega |
| `GET/POST /api/files/workspace*` | файловый workspace (dev-фича) |

### 1.4 Конфигурация (`server/config.js`, env)

| Переменная | Дефолт | Назначение |
|---|---|---|
| `PORT` | **3001** (в dev-скриптах форсируется **3002**) | порт API |
| `JWT_SECRET` | `gym-secret-dev` (только `NODE_ENV=development`) | подпись JWT. **В проде обязателен**, иначе сервер стартует с ошибкой |
| `DB_PATH` | `./gym.db` | путь к базе |
| `CORS_ORIGINS` | dev: отражать любой origin; прод: только allowlist (через запятую) | кто может ходить в API |
| `NODE_ENV` | — | `production` включает строгие проверки |
| `PLATEGA_ENABLED` | `false` | `false` → **биллинг выключен: premium у всех, лимитов нет** |
| `PUBLIC_APP_URL` | — | базовый URL приложения для вебхуков оплаты |

### 1.5 Важно знать

- **CORS:** в development без `CORS_ORIGINS` разрешены любые origin (удобно для localhost/туннелей). В production **без allowlist API отдаёт только same-origin** — для Telegram обязательно задать `CORS_ORIGINS=https://<твой-фронт>`.
- **Rate limiting** на auth (по IP и по имени), расчёт — с учётом биллинга.
- **Пароли:** min 8 символов + 3 класса из 4 (заглавные/строчные/цифры/спецсимволы), максимум 72 символа (bcrypt).
- Клиент определяет адрес API: `VITE_API_URL` (сборка) → `resolveApiBase()`; в dev Vite проксирует `/api` → `http://127.0.0.1:3002`.

---

## 2. Запуск локально (веб = мини-апп, один код)

```sh
cd ~/Desktop/Calculator/Web_Calculator
npm install

npm run dev      # Vite :5173 (проксирует /api → :3002) + API :3002
# или по отдельности:
npm run server   # только API
npm run dev:previews / npm run dev:learn  # опциональные витрины
```

- UI: **http://localhost:5173**
- API: **http://localhost:3002/api/health** → `{"ok":true}`
- Telegram WebApp SDK уже подключён (`index.tsx` → `initTelegramWebApp()`), поэтому **тот же localhost в обычном браузере = веб-версия**, а после туннеля = мини-апп.

---

## 3. Telegram + туннель: быстрый сценарий

Telegram Mini App требует **HTTPS** — localhost напрямую не подойдёт. Туннель даёт https-URL на твой Vite (:5173).

### 3.1 Туннель (два варианта)

**A. Быстрый (одноразовый URL, Cloudflare quick):**

```sh
npm run tunnel:quick
# scripts/quick-tunnel-5173.mjs
#  - поднимает cloudflared, URL пишется в .logs/quick-tunnel-url.txt
#  - caffeinate держит Mac от сна
#  - опционально шлёт URL в Telegram (notify)
```

**B. Стабильный (наш скрипт `public`):**

```sh
npm run public            # стабильный туннель + авто-обновление
npm run public:status     # текущий URL
npm run public:launchd:install   # автозапуск как сервис macOS (launchd)
```

Или вручную: `npx cloudflared tunnel --url http://localhost:5173`

### 3.2 Бот (открывает Mini App)

1. Создать бота у **@BotFather** → получить токен.
2. Заполнить `bot/.env` (в `telegram-mini-app/bot`):

```env
BOT_TOKEN=123456:ABCDEF...
WEBAPP_URL=https://<туннель-или-прод>.trycloudflare.com
```

3. Запустить бота:

```sh
cd bot && npm install && npm start
```

4. В Telegram: открыть бота → `/start` или `/app` → кнопка **«Открыть калькулятор»** (web_app).

### 3.3 Если API на другой машине/порту

Mini App — это статика + `VITE_API_URL`:
- **dev:** Vite-прокси уже тянет `/api` → `127.0.0.1:3002`, ничего настраивать не надо, если API на той же машине.
- **если API на другом хосте:** собери фронт с `VITE_API_URL=https://<api-host>/api` и добавь этот хост в `CORS_ORIGINS` API-сервера.

### 3.4 Авто-уведомление о URL (туннель меняется)

- `npm run tunnel:notify` / `--no-notify` у quick-туннеля — шлёт новый URL в Telegram (конфиг в скрипте, `TUNNEL_TELEGRAM.md` в telegram-mini-app).
- После перезапуска quick-туннеля **URL меняется** → обнови `WEBAPP_URL` в `bot/.env` и перезапусти бота.

---

## 4. Прод-развёртывание (постоянный HTTPS)

| Компонент | Куда | Что настроить |
|---|---|---|
| Фронт (Vite build) | **Vercel** (или Netlify/Pages) | `VITE_API_URL=https://api.<домен>/api` на сборке; домен → `WEBAPP_URL` |
| API + SQLite | **VPS / Docker** (`Dockerfile`, `docker-compose.yml`) | `NODE_ENV=production`, `JWT_SECRET=<длинный-секрет>`, `CORS_ORIGINS=https://<фронт>`, том для `gym.db` (`DB_PATH`), HTTPS через reverse-proxy |
| Бот | VPS (pm2/systemd) | `BOT_TOKEN`, `WEBAPP_URL=https://<фронт>` |

### Docker (API + статика в одном контейнере)

```sh
cp .env.docker.example .env.docker   # заполни JWT_SECRET и др.
npm run docker:build && npm run docker:up
npm run docker:logs / docker:status
```

Express в production умеет раздавать `dist/` (fallback-роут на не-/api пути) — можно держать всё на одном домене (тогда CORS не нужен).

### Чек-лист прод-безопасности

- [ ] `JWT_SECRET` — случайный длинный (32+ символа), не `dev`
- [ ] `CORS_ORIGINS` — только твой фронт
- [ ] `gym.db` на персистентном томе + регулярный `npm run backup`
- [ ] `PLATEGA_ENABLED=false` (пока не монетизируем) — тогда webhooks не требуются
- [ ] `WEBAPP_URL` — финальный https-адрес (не туннель)

---

## 5. Быстрая шпаргалка (частые сценарии)

| Хочу… | Команды |
|---|---|
| Посмотреть локально | `npm run dev` → :5173 |
| Открыть в Telegram «по-быстрому» | `npm run tunnel:quick` → URL в `bot/.env` → `cd bot && npm start` |
| Постоянная ссылка на Mac | `npm run public` (+ `public:launchd:install`) |
| Пересобрать фронт под прод-API | `VITE_API_URL=https://api…/api npm run build` → деплой на Vercel |
| Поднять API в Docker | `npm run docker:up` |
| Бэкап данных | `npm run backup` (+ `gym.db.backup-*`) |
| Проверить API | `curl localhost:3002/api/health` |

---

## 6. Известные особенности

- **`npm run dev` убивает занятые порты** 5173/3002 — второй экземпляр dev одновременно не запустить.
- **Токен отзывается при logout** (`token_version`) — сессия в другом устройстве вылетит.
- **Telegram хранит `localStorage` mini-аппа** — JWT живёт между сессиями, но доверять ему нельзя: сервер сам валидирует каждый запрос.
- **Быстрый туннель Cloudflare бесплатный, URL плавающий** — для постоянного Mini App используй прод-домен или `npm run public` (стабильный туннель).
- **Биллинг выключен** (`PLATEGA_ENABLED=false`): `/api/calculator/calculate` и клиент работают без лимитов; роуты оплаты спят.

---

## 7. Mini App на этом Mac: сторож и самовосстановление (2026-12-18)

| Скрипт / файл | Назначение |
|---|---|
| `scripts/mini-app-api.sh` | Поднимает `server/index.js` на `:3002` в `NODE_ENV=production`; `JWT_SECRET` читает из `.env.public` / `.env.public.local`; раздаёт `dist/` и API с одного порта |
| `scripts/mini-app-up.sh` | Ручной (пере)запуск: API :3002 → при необходимости сборка `dist` → туннель (сначала Cloudflare quick, если доступен; иначе Serveo) → `.env` бота + зеркало `telegram-mini-app/bot/.env` → бот (по pid-файлу/абсолютному пути) |
| `scripts/mini-app-watchdog.sh` | Фоновый сторож (цикл ~15 c): следит за API :3002, ботом и HTTPS-туннелем; при 2 подряд сбоях туннеля поднимает новый (Cloudflare → Serveo), обновляет `WEBAPP_URL`, перезапускает бота, обновляет постоянную кнопку меню (`setChatMenuButton`) и шлёт в чат сообщение со свежей кнопкой «Открыть калькулятор» |
| `bot/index.js` | Пишет `bot/bot.pid`, сохраняет `chat_id` в `bot/chat_id.txt`, отвечает на `/start` кнопкой web_app; `.env` читает относительно `__dirname` |
| `/tmp/mini-app-watchdog.log` | Лог сторожа (запуск, ротации URL, перезапуски бота/API, отправка сообщений) |
| `/tmp/serveo.log`, `/tmp/bot.log`, `/tmp/mini-app-api.log` | Логи туннеля, бота и API |

Запуск сторожа в фоне (переживает закрытие терминала; после перезагрузки Mac запустить заново):

```sh
cd ~/Desktop/Calculator/Web_Calculator
nohup /bin/bash scripts/mini-app-watchdog.sh >>/tmp/mini-app-watchdog.out 2>&1 &
```

Текущий туннель — Serveo (`https://<random>.serveousercontent.com`): при первом открытии в браузере/Telegram webview показывает «Serveo Browser Warning» → один тап «Continue to Site». Cloudflare quick tunnel с этого IP сейчас отвечает `429/1015`, поэтому сторож сначала пробует его, затем автоматически откатывается на Serveo. При смене URL сторож сам присылает новую кнопку в чат (chat_id сохранён) и обновляет кнопку меню. LaunchAgent для автозапуска после перезагрузки не установлен: фоновые процессы launchd не имеют доступа к папке Desktop (TCC `Operation not permitted`).
