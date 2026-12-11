# Запуск туннеля для Telegram Mini App

## Вариант A — Tailscale Funnel (рекомендуется, стабильный URL)

### 1. Включить Funnel (один раз)
Открой: https://login.tailscale.com/f/funnel?node=ng5g2bSAWW11CNTRL  
Нажми «Enable Funnel».

### 2. Запустить сервер
```sh
cd /Users/stevengord/Desktop/Calculator/telegram-mini-app
npm run build
npm run preview -- --port 4173 --host 127.0.0.1
```

### 3. Запустить Funnel
```sh
tailscale funnel --bg 4173
```
Проверить URL:
```sh
tailscale funnel status
```
URL будет вида: `https://macbook-pro.<tailnet>.ts.net`

### 4. Запустить бота
```sh
cd bot
BOT_TOKEN="YOUR_TOKEN" WEBAPP_URL="https://macbook-pro.<tailnet>.ts.net" npm start
```

### 5. Настроить Menu Button (один раз)
```sh
curl -X POST "https://api.telegram.org/bot<TOKEN>/setChatMenuButton" \
  -H "Content-Type: application/json" \
  -d '{"menu_button":{"type":"web_app","text":"Открыть калькулятор","web_app":{"url":"https://macbook-pro.<tailnet>.ts.net"}}}'
```

---

## Вариант B — Cloudflare Quick Tunnel (без Tailscale)

### 1. Запустить сервер
```sh
npm run build
npm run preview -- --port 4173 --host 127.0.0.1
```

### 2. Запустить туннель
```sh
cloudflared tunnel --url http://localhost:4173
```
Скопируй URL `https://....trycloudflare.com`.

### 3. Запустить бота
```sh
cd bot
BOT_TOKEN="YOUR_TOKEN" WEBAPP_URL="https://....trycloudflare.com" npm start
```

---

## Остановка

```sh
# Остановить Funnel
tailscale funnel reset

# Остановить cloudflared
pkill -f "cloudflared tunnel"

# Остановить preview
pkill -f "vite preview"
```

---

## Примечания
- Туннель должен быть активен, пока вы тестируете.
- Для постоянной работы задеплой фронтенд на Vercel/Netlify и запусти бота на сервере.
- Данные хранятся в localStorage Telegram WebView — бэкенд не нужен.