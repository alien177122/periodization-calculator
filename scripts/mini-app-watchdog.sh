#!/usr/bin/env bash
# Сторож Telegram Mini App:
#  - держит локальный backend :3002 (dist + API) живым;
#  - следит за HTTPS-туннелем; при падении поднимает новый (Cloudflare quick, если доступен,
#    иначе localhost.run — без Serveo и его warning-страницы);
#  - при смене URL обновляет bot/.env (+ зеркало telegram-mini-app), перезапускает бота
#    и обновляет постоянную кнопку меню в Telegram;
#  - НЕ присылает сообщения «Приложение готово» в чат (уведомления отключены, чтобы не спамить);
#  - следит, чтобы бот был запущен.
# Запускается в фоне (detached, setsid); лог: /tmp/mini-app-watchdog.log
set -u

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="/opt/homebrew/opt/node@22/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
export HOME="${HOME:-/Users/stevengord}"

LOG=/tmp/mini-app-watchdog.log
ENV_FILE="$ROOT/bot/.env"
CHAT_ID_FILE="$ROOT/bot/chat_id.txt"
BOT_PID_FILE="$ROOT/bot/bot.pid"
API_SCRIPT="$ROOT/scripts/mini-app-api.sh"
NOTIFIED_FILE=/tmp/mini-app-notified-url
FAIL_FILE=/tmp/mini-app-tunnel-fails
LOCK_DIR=/tmp/mini-app-watchdog.lock
LOCAL_HEALTH="http://localhost:3002/api/health"
CHECK_INTERVAL="${CHECK_INTERVAL:-30}"
FAIL_THRESHOLD="${FAIL_THRESHOLD:-3}"

log() { printf '[%s] %s\n' "$(date '+%F %T')" "$*" >> "$LOG"; }

# --- single instance ---
if [ -f "$LOCK_DIR/pid" ]; then
  OLD_PID="$(cat "$LOCK_DIR/pid" 2>/dev/null || true)"
  if [ -n "${OLD_PID:-}" ] && kill -0 "$OLD_PID" 2>/dev/null; then
    exit 0
  fi
fi
rm -rf "$LOCK_DIR"
mkdir -p "$LOCK_DIR"
echo $$ > "$LOCK_DIR/pid"
trap 'rm -rf "$LOCK_DIR"' EXIT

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

get_env() { # get_env KEY
  grep -E "^$1=" "$ENV_FILE" 2>/dev/null | head -1 | cut -d= -f2- | tr -d '\r'
}

set_env_url() { # set_env_url URL
  python3 - "$ENV_FILE" "$1" <<'PY'
import re, sys
p, url = sys.argv[1], sys.argv[2]
s = open(p).read()
if re.search(r'^WEBAPP_URL=', s, re.M):
    s = re.sub(r'^WEBAPP_URL=.*$', f'WEBAPP_URL={url}', s, count=1, flags=re.M)
else:
    if s and not s.endswith('\n'):
        s += '\n'
    s += f'WEBAPP_URL={url}\n'
open(p, 'w').write(s)
PY
  local mirror="$ROOT/../telegram-mini-app/bot/.env"
  if [ -d "$(dirname "$mirror")" ]; then
    cp "$ENV_FILE" "$mirror" 2>/dev/null || true
  fi
}

local_ok() { curl -s --max-time 3 "$LOCAL_HEALTH" 2>/dev/null | grep -q '"ok":true'; }
tunnel_ok() { [ -n "${1:-}" ] && curl -s --max-time 25 "$1/api/health" 2>/dev/null | grep -q '"ok":true'; }
root_ok() { [ -n "${1:-}" ] && [ "$(curl -s -o /dev/null -w '%{http_code}' --max-time 25 "$1/")" = "200" ]; }

kill_matching() { # kill_matching PATTERN
  local pat="$1" pid
  for pid in $(pgrep -f "$pat" 2>/dev/null || true); do
    [ "$pid" = "$$" ] && continue
    kill "$pid" 2>/dev/null || true
  done
}

kill_tunnels() {
  kill_matching "R 80:localhost:3002 serveo.net"
  kill_matching "R 80:localhost:3002 nokey@localhost.run"
  kill_matching "cloudflared tunnel --url http://localhost:3002"
  sleep 1
}

try_cloudflare() {
  log "trying Cloudflare quick tunnel"
  : > /tmp/mini-app-cf.log
  /opt/homebrew/bin/cloudflared tunnel --url http://localhost:3002 --no-autoupdate >> /tmp/mini-app-cf.log 2>&1 &
  local cfpid=$!
  local url="" i
  for i in $(seq 1 14); do
    url=$(grep -aoE 'https://[a-z0-9-]+\.trycloudflare\.com' /tmp/mini-app-cf.log | head -1)
    [ -n "$url" ] && break
    kill -0 "$cfpid" 2>/dev/null || break
    sleep 1
  done
  if [ -n "$url" ]; then
    for i in $(seq 1 6); do
      if tunnel_ok "$url" && root_ok "$url"; then
        log "Cloudflare quick tunnel OK: $url"
        echo "$url"
        return 0
      fi
      sleep 1
    done
    log "Cloudflare URL $url did not pass health checks"
  else
    log "Cloudflare quick tunnel unavailable: $(grep -aE 'ERR|429|1015' /tmp/mini-app-cf.log | head -1 | tr -d '\r' | cut -c1-160)"
  fi
  kill "$cfpid" 2>/dev/null || true
  kill_matching "cloudflared tunnel --url http://localhost:3002"
  return 1
}

try_localhostrun() {
  log "trying localhost.run tunnel"
  : > /tmp/lhr.log
  /usr/bin/ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null \
    -o ServerAliveInterval=20 -o ServerAliveCountMax=3 -o ExitOnForwardFailure=yes \
    -R 80:localhost:3002 nokey@localhost.run >> /tmp/lhr.log 2>&1 &
  local url="" i
  for i in $(seq 1 25); do
    url=$(sed 's/\x1b\[[0-9;]*m//g' /tmp/lhr.log | grep -aoE 'https://[a-z0-9]+\.(app\.)?lhr\.life' | tail -1)
    [ -n "$url" ] && break
    sleep 1
  done
  if [ -n "$url" ]; then
    for i in $(seq 1 10); do
      if tunnel_ok "$url" && root_ok "$url"; then
        log "localhost.run tunnel OK: $url"
        echo "$url"
        return 0
      fi
      sleep 2
    done
  fi
  log "localhost.run tunnel failed (url=${url:-none})"
  kill_matching "R 80:localhost:3002 nokey@localhost.run"
  return 1
}

rotate_tunnel() {
  kill_tunnels
  local url=""
  if [ "${TRY_CLOUDFLARE:-0}" = "1" ]; then
    url="$(try_cloudflare)" || url=""
  fi
  if [ -z "$url" ]; then
    url="$(try_localhostrun)" || url=""
  fi
  if [ -z "$url" ]; then
    log "tunnel rotation FAILED (no provider)"
    return 1
  fi
  set_env_url "$url"
  log "new tunnel URL applied: $url"
  echo "$url"
  return 0
}

is_bot_alive() {
  local pid=""
  [ -f "$BOT_PID_FILE" ] && pid="$(cat "$BOT_PID_FILE" 2>/dev/null || true)"
  if [ -n "${pid:-}" ] && kill -0 "$pid" 2>/dev/null; then
    if ps -p "$pid" -o command= 2>/dev/null | grep -q "bot/index.js"; then
      return 0
    fi
  fi
  pgrep -f "node $ROOT/bot/index.js" >/dev/null 2>&1
}

restart_bot() {
  local bpid=""
  [ -f "$BOT_PID_FILE" ] && bpid="$(cat "$BOT_PID_FILE" 2>/dev/null || true)"
  [ -n "${bpid:-}" ] && kill "$bpid" 2>/dev/null || true
  kill_matching "node $ROOT/bot/index.js"
  sleep 1
  rm -f "$BOT_PID_FILE"
  detach "$ROOT/bot" /tmp/bot.log node "$ROOT/bot/index.js"
  local i
  for i in $(seq 1 12); do
    sleep 0.5
    if is_bot_alive; then
      log "bot started (pid $(cat "$BOT_PID_FILE" 2>/dev/null || echo '?'))"
      return 0
    fi
  done
  log "bot start FAILED (see /tmp/bot.log)"
  return 1
}

set_menu_button() { # set_menu_button URL
  local url="$1" token resp
  token="$(get_env BOT_TOKEN)"
  if [ -z "$token" ]; then log "no BOT_TOKEN — menu button skipped"; return 1; fi
  resp=$(curl -s --max-time 12 -H "Content-Type: application/json" \
    -d "{\"menu_button\":{\"type\":\"web_app\",\"text\":\"Открыть калькулятор\",\"web_app\":{\"url\":\"$url\"}}}" \
    "https://api.telegram.org/bot${token}/setChatMenuButton")
  if echo "$resp" | grep -q '"ok":true'; then
    log "persistent menu button set to $url"
    return 0
  fi
  log "setChatMenuButton failed: $(echo "$resp" | cut -c1-200)"
  return 1
}

maybe_notify() { # maybe_notify URL — по умолчанию выключено, чтобы не спамить в чат
  local url="$1" chat_id token prev resp
  [ "${NOTIFY_ON_READY:-0}" = "1" ] || return 0
  [ -s "$CHAT_ID_FILE" ] || return 0
  chat_id="$(tr -d '[:space:]' < "$CHAT_ID_FILE")"
  [ -n "$chat_id" ] || return 0
  prev="$(cat "$NOTIFIED_FILE" 2>/dev/null || true)"
  [ "$prev" = "$url" ] && return 0
  token="$(get_env BOT_TOKEN)"
  if [ -z "$token" ]; then log "no BOT_TOKEN — notify skipped"; return 1; fi
  resp=$(curl -s --max-time 12 -H "Content-Type: application/json" \
    -d "{\"chat_id\":\"$chat_id\",\"text\":\"Приложение готово к работе. Открой калькулятор 👇\",\"reply_markup\":{\"inline_keyboard\":[[{\"text\":\"Открыть калькулятор\",\"web_app\":{\"url\":\"$url\"}}]]}}" \
    "https://api.telegram.org/bot${token}/sendMessage")
  if echo "$resp" | grep -q '"ok":true'; then
    echo "$url" > "$NOTIFIED_FILE"
    log "sent ready message to chat $chat_id"
  else
    log "sendMessage failed: $(echo "$resp" | cut -c1-200)"
  fi
}

tick() {
  # 1. Локальный сервер (dist + API) на :3002
  if ! local_ok; then
    log "local :3002 down — starting server via mini-app-api.sh"
    detach "$ROOT" /tmp/mini-app-api.log /bin/bash "$API_SCRIPT"
    local i
    for i in $(seq 1 12); do
      sleep 1
      local_ok && break
    done
    if local_ok; then log "local server started"; else log "local server FAILED to start"; fi
  fi

  # 2. Бот
  if ! is_bot_alive; then
    log "bot not running — starting"
    restart_bot
  fi

  # 3. Туннель
  local url fails new_url
  url="$(get_env WEBAPP_URL)"
  if tunnel_ok "$url" && root_ok "$url"; then
    rm -f "$FAIL_FILE"
  else
    fails="$(cat "$FAIL_FILE" 2>/dev/null || echo 0)"
    fails=$((fails + 1))
    echo "$fails" > "$FAIL_FILE"
    log "tunnel check failed for ${url:-<empty>} ($fails/$FAIL_THRESHOLD)"
    if [ "$fails" -ge "$FAIL_THRESHOLD" ]; then
      log "tunnel looks dead — rotating"
      new_url="$(rotate_tunnel)" || new_url=""
      if [ -n "$new_url" ]; then
        url="$new_url"
        rm -f "$FAIL_FILE"
        restart_bot
        set_menu_button "$url" || true
      else
        log "rotation failed; will retry on next tick"
      fi
    fi
  fi

  # 4. Уведомление в Telegram — только при явном NOTIFY_ON_READY=1 (по умолчанию молчим)
  maybe_notify "$url" || true
}

log "watchdog started (pid $$, root=$ROOT)"
set_menu_button "$(get_env WEBAPP_URL)" || true
tick
while true; do
  sleep "$CHECK_INTERVAL"
  tick
done
