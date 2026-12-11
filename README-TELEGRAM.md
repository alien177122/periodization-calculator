# Telegram Mini App — Тренировочный калькулятор

Проект создан на базе `Web_Calculator` (React 19 + Vite + Express). Интерфейс сохранён 1:1. Добавлена интеграция Telegram WebApp SDK и бот для открытия Mini App.

## Структура

- `src/telegram/initTelegram.ts` — инициализация Telegram WebApp (ready/expand/theme).
- `bot/` — Telegraf-бот, отправляющий кнопку Web App.

## Локальный запуск (web)

```sh
npm install
npm run dev
```

UI: http://localhost:5173, API: http://localhost:3002.

## Запуск в Telegram (локально через туннель)

1. Запусти web-стек: `npm run dev`.
2. Подними HTTPS-туннель на Vite (порт 5173), например:
   ```sh
   npx cloudflared tunnel --url http://localhost:5173
   ```
   или `npm run tunnel:quick` (Cloudflare quick tunnel).
3. Скопируй HTTPS URL в `bot/.env` как `WEBAPP_URL`.
4. Создай бота через @BotFather, получи токен, положи в `bot/.env` как `BOT_TOKEN`.
5. Запусти бота:
   ```sh
   cd bot && npm install && npm start
   ```
6. В Telegram открой бота и нажми «Открыть калькулятор».

> Важно: Telegram Mini App требует HTTPS. Локальный http://localhost не подойдёт.

## Деплой (прод)

1. Задеплой фронтенд (Vite build) на Vercel/Netlify/Cloudflare Pages.
2. Задеплой backend (Express + SQLite) на отдельный хост (VPS/Docker). Укажи `VITE_API_URL` во фронтенде на адрес backend.
3. Настрой CORS на backend для домена фронтенда.
4. Обнови `WEBAPP_URL` в боте на HTTPS URL фронтенда.
5. Запусти бота на сервере (pm2/systemd).

## Telegram WebApp SDK

SDK подключён в `index.html`:
```html
<script src="https://telegram.org/js/telegram-web-app.js"></script>
```
Инициализация — в `src/telegram/initTelegram.ts` (`initTelegramWebApp()`), вызывается в `index.tsx`.

## Полный rewrite под localStorage

Текущий вариант сохраняет серверную логику (auth, хранение данных) Web_Calculator. Если нужен полностью автономный Mini App без backend (данные только в Telegram WebView), потребуется:
- заменить `useAuthSession` на локальный (Telegram user + localStorage);
- заменить `saveUser`/`calculate` на локальные реализации;
- отключить billing/freemium.

Это можно сделать отдельным этапом.