#!/usr/bin/env bash
# Поднимает (или чинит) Telegram Mini App:
# production-сборка (dist) + API на :3002 → HTTPS-туннель localhost.run → бот.
#
# Почему не Serveo: бесплатный туннель показывает в Telegram «Serveo Browser Warning»
# с кнопкой Continue to Site — лишний экран перед приложением.
# Почему не Cloudflare quick tunnel: trycloudflare.com сейчас отдаёт NXDOMAIN / 1016.
# localhost.run может тормозить первый запрос на пару секунд, зато без warning-страницы.
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="/opt/homebrew/opt/node@22/bin:/opt/homebrew/bin:$PATH"
cd "$ROOT"

say() { printf '[mini-app] %s\n' "$1"; }

# Полностью отвязать процесс от текущей оболочки (двойной fork + setsid).
detach() { # detach <cwd> <logfile> <cmd...>
  local cwd="$1" logfile="$2"
  shift 2
  python3 - "$cwd" "$logfile" "$@" <<'PY'
import os, sys
cwd, logpath, cmd = sys.argv[1], sys.argv[2], sys.argv[3:]
if os.fork() > 0:
    sys.exit(0)
os.setsid()
if os.fork() > 0:
    sys.exit(0)
os.chdir(cwd)
log = os.open(logpath, os.O_WRONLY | os.O_CREAT | os.O_APPEND, 0o644)
os.dup2(log, 1)
os.dup2(log, 2)
devnull = os.open('/dev/null', os.O_RDONLY)
os.dup2(devnull, 0)
os.execvp(cmd[0], cmd)
PY
}

# 1. API + статика (server/app.js раздаёт dist и API на одном порту :3002)
if ! curl -s --max-time 3 http://localhost:3002/api/health | grep -q '"ok":true'; then
  say "сервер :3002 не отвечает — запускаю mini-app-api.sh в фоне"
  detach "$ROOT" /tmp/mini-app-api.log /bin/bash "$ROOT/scripts/mini-app-api.sh"
  for i in $(seq 1 15); do
    curl -s --max-time 2 http://localhost:3002/api/health | grep -q '"ok":true' && break
    sleep 1
  done
fi

# 2. Свежая production-сборка (сборка быстрая, ~2 c)
if [ ! -f "$ROOT/dist/index.html" ] || [ "${REBUILD:-0}" = "1" ]; then
  say "собираю production-сборку (npm run build)"
  npm run build
fi

ENV_FILE="$ROOT/bot/.env"
CURRENT="$(grep -E '^WEBAPP_URL=' "$ENV_FILE" 2>/dev/null | cut -d= -f2-)"

healthy() { [ -n "${1:-}" ] && curl -s --max-time 20 "$1/api/health" | grep -q '"ok":true'; }
root_ok() { [ -n "${1:-}" ] && [ "$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "$1/")" = "200" ]; }

URL=""
if healthy "$CURRENT" && root_ok "$CURRENT"; then
  URL="$CURRENT"
  say "текущий туннель жив: $URL"
else
  say "туннель мёртв — поднимаю новый через localhost.run"
  pkill -f "ssh .*serveo.net" 2>/dev/null
  pkill -f "ssh .*localhost.run" 2>/dev/null
  sleep 1
  : > /tmp/lhr.log
  detach "$ROOT" /tmp/lhr.log /usr/bin/ssh \
    -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null \
    -o ServerAliveInterval=20 -o ServerAliveCountMax=3 -o ExitOnForwardFailure=yes \
    -R 80:localhost:3002 nokey@localhost.run
  for i in $(seq 1 30); do
    URL="$(sed 's/\x1b\[[0-9;]*m//g' /tmp/lhr.log | grep -oE 'https://[a-z0-9]+\.(app\.)?lhr\.life' | tail -1)"
    if [ -n "$URL" ] && healthy "$URL" && root_ok "$URL"; then break; fi
    sleep 1
  done
  if ! healthy "${URL:-}" || ! root_ok "${URL:-}"; then
    say "не удалось поднять туннель (URL=${URL:-нет}). Смотри /tmp/lhr.log"
    exit 1
  fi
fi

# 3. .env бота (+ зеркало telegram-mini-app)
python3 - "$ENV_FILE" "$URL" <<'PY'
import re, sys
p, url = sys.argv[1], sys.argv[2]
s = open(p).read()
if re.search(r'^WEBAPP_URL=', s, re.M):
    s = re.sub(r'^WEBAPP_URL=.*$', f'WEBAPP_URL={url}', s, flags=re.M)
else:
    s += f'\nWEBAPP_URL={url}\n'
open(p, 'w').write(s)
PY
MIRROR="$ROOT/../telegram-mini-app/bot/.env"
[ -d "$(dirname "$MIRROR")" ] && cp "$ENV_FILE" "$MIRROR"

# 4. Бот (только наш процесс, по pid-файлу или абсолютному пути)
if [ -f "$ROOT/bot/bot.pid" ]; then
  OLD_BOT="$(cat "$ROOT/bot/bot.pid" 2>/dev/null || true)"
  [ -n "${OLD_BOT:-}" ] && kill "$OLD_BOT" 2>/dev/null || true
fi
for pid in $(pgrep -f "node $ROOT/bot/index.js" 2>/dev/null || true); do
  kill "$pid" 2>/dev/null || true
done
sleep 1
rm -f "$ROOT/bot/bot.pid"
detach "$ROOT/bot" /tmp/bot.log node "$ROOT/bot/index.js"
for i in $(seq 1 12); do
  sleep 0.5
  BPID="$(cat "$ROOT/bot/bot.pid" 2>/dev/null || true)"
  if [ -n "${BPID:-}" ] && kill -0 "$BPID" 2>/dev/null; then break; fi
  BPID=""
done
if [ -z "${BPID:-}" ]; then
  say "бот не запустился. Лог: /tmp/bot.log"
  exit 1
fi
say "бот запущен (pid $BPID)"

say "готово. Mini App: $URL"
say "проверка: UI $(curl -s -o /dev/null -w '%{http_code}' --max-time 15 "$URL/") · API $(curl -s --max-time 15 "$URL/api/health")"
say "в Telegram отправь боту /start и нажми «Открыть калькулятор»"
