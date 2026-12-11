# Запуск Telegram Mini App на Windows

## Данные

- **Bot Token:** `9290272629:AAGbjT7DnJvqMLPxy5o9jc7dHM1Ztxet5jo`
- **Bot Username:** `@training_calc_test_bot`
- **Bot Link:** https://t.me/training_calc_test_bot

> Токен храните в безопасности. Не публикуйте в открытых репозиториях.

---

## 1. Установка зависимостей (Windows)

### Node.js
Скачайте LTS (v22) с https://nodejs.org и установите. Проверьте:
```cmd
node --version
npm --version
```

### Cloudflared (туннель)
Скачайте `cloudflared-windows-amd64.exe` с:
https://github.com/cloudflare/cloudflared/releases
Переименуйте в `cloudflared.exe` и положите в папку проекта или добавьте в PATH.

---

## 2. Подготовка проекта

Распакуйте `telegram-mini-app-release.zip` (или клонируйте проект).

```cmd
cd telegram-mini-app
npm install
```

---

## 3. Сборка

```cmd
npm run build
```

---

## 4. Запуск сервера

```cmd
npm run preview -- --port 4173 --host 127.0.0.1
```
Сервер будет доступен на http://localhost:4173

---

## 5. Запуск туннеля (Cloudflare)

В **новом терминале**:
```cmd
cloudflared tunnel --url http://localhost:4173
```
Скопируйте URL вида `https://....trycloudflare.com` — это ваш `WEBAPP_URL`.

---

## 6. Запуск бота

В **новом терминале**:
```cmd
cd bot
npm install
```

**PowerShell:**
```powershell
$env:BOT_TOKEN="9290272629:AAGbjT7DnJvqMLPxy5o9jc7dHM1Ztxet5jo"
$env:WEBAPP_URL="https://....trycloudflare.com"
npm start
```

**CMD:**
```cmd
set BOT_TOKEN=9290272629:AAGbjT7DnJvqMLPxy5o9jc7dHM1Ztxet5jo
set WEBAPP_URL=https://....trycloudflare.com
npm start
```

Бот запустится и будет слушать команды.

---

## 7. Настройка Menu Button (один раз)

Откройте PowerShell/CMD и выполните:
```cmd
curl -X POST "https://api.telegram.org/bot9290272629:AAGbjT7DnJvqMLPxy5o9jc7dHM1Ztxet5jo/setChatMenuButton" -H "Content-Type: application/json" -d "{\"menu_button\":{\"type\":\"web_app\",\"text\":\"Открыть калькулятор\",\"web_app\":{\"url\":\"https://....trycloudflare.com\"}}}"
```
Замените `https://....trycloudflare.com` на ваш реальный URL.

---

## 8. Тестирование

1. Откройте https://t.me/training_calc_test_bot в Telegram (на телефоне или desktop).
2. Нажмите «Открыть калькулятор» (кнопка слева от поля ввода).
3. Mini App должен загрузиться.

---

## Важно

- Туннель и бот должны быть запущены одновременно.
- Если закрыть терминал с туннелем — Mini App перестанет открываться.
- Для постоянной работы нужен деплой (Vercel/Netlify) и запуск бота на сервере.

## Tailscale Funnel (альтернатива cloudflared)

Если установлен Tailscale:
1. Включите Funnel: https://login.tailscale.com/f/funnel?node=ng5g2bSAWW11CNTRL
2. Запустите сервер на порту 4173.
3. Выполните: `tailscale funnel --bg 4173`
4. URL будет: `https://<имя-устройства>.<tailnet>.ts.net`