#!/usr/bin/env bash
# Поднимает (или чинит) Telegram Mini App: локальный фронт :5173 → HTTPS-туннель → бот.
# Использование: bash scripts/mini-app-up.sh
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="/opt/homebrew/opt/node@22/bin:/opt/homebrew/bin:$PATH"
cd "$ROOT"

say() { printf '[mini-app] %s\n' "$1"; }

# 1. Локальные сервисы
if ! curl -s -o /dev/null --max-time 3 http://localhost:5173/; then
  say "фронт :5173 не отвечает — запускаю npm run dev в фоне"
  nohup npm run dev > /tmp/mini-app-dev.log 2>&1 &
  for i in $(seq 1 30); do curl -s -o /dev/null --max-time 2 http://localhost:5173/ && break; sleep 1; done
fi
if ! curl -s -o /dev/null --max-time 3 http://localhost:3002/api/health; then
  say "API :3002 не отвечает — запускаю server/index.js в фоне"
  nohup node server/index.js > /tmp/mini-app-api.log 2>&1 &
  sleep 2
fi

ENV_FILE="$ROOT/bot/.env"
CURRENT="$(grep -E '^WEBAPP_URL=' "$ENV_FILE" 2>/dev/null | cut -d= -f2-)"

healthy() { [ -n "${1:-}" ] && curl -s --max-time 10 "$1/api/health" | grep -q '"ok":true'; }

URL=""
if healthy "$CURRENT"; then
  URL="$CURRENT"
  say "текущий туннель жив: $URL"
else
  say "туннель мёртв — поднимаю новый через localhost.run"
  pkill -f "ssh .*localhost.run" 2>/dev/null
  sleep 1
  nohup ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null \
    -o ServerAliveInterval=20 -o ServerAliveCountMax=3 -o ExitOnForwardFailure=yes \
    -R 80:localhost:5173 nokey@localhost.run > /tmp/lhr.log 2>&1 &
  for i in $(seq 1 25); do
    URL="$(grep -oE 'https://[a-z0-9]+\.(app\.)?lhr\.life' /tmp/lhr.log | tail -1)"
    [ -n "$URL" ] && healthy "$URL" && break
    sleep 2
  done
  if ! healthy "${URL:-}"; then
    say "не удалось поднять туннель (URL=${URL:-нет}). Смотри /tmp/lhr.log"
    exit 1
  fi
fi

# 2. .env + зеркало
python3 - "$ENV_FILE" "$URL" <<'PY'
import re, sys
p, url = sys.argv[1], sys.argv[2]
s = open(p).read() if __import__('os').path.exists(p) else ''
if re.search(r'^WEBAPP_URL=', s, re.M):
    s = re.sub(r'^WEBAPP_URL=.*$', f'WEBAPP_URL={url}', s, flags=re.M)
else:
    s += f'\nWEBAPP_URL={url}\n'
open(p, 'w').write(s)
PY
MIRROR="$ROOT/../telegram-mini-app/bot/.env"
[ -d "$(dirname "$MIRROR")" ] && cp "$ENV_FILE" "$MIRROR"

# 3. Бот
pkill -f "node index.js" 2>/dev/null
sleep 1
( cd "$ROOT/bot" && nohup node index.js > /tmp/bot.log 2>&1 & )
sleep 3
if ! pgrep -f "node index.js" > /dev/null; then
  say "бот не запустился. Лог: /tmp/bot.log"
  exit 1
fi

say "готово. Mini App: $URL"
say "проверка: UI $(curl -s -o /dev/null -w '%{http_code}' --max-time 15 "$URL/") · API $(curl -s --max-time 15 "$URL/api/health")"
