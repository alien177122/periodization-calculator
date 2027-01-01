#!/usr/bin/env bash
# Запуск production-сервера Mini App (dist + API) на фиксированном порту :3002.
# JWT_SECRET берётся из .env.public (и переопределяется .env.public.local), как в public-run.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

export PATH="/opt/homebrew/opt/node@22/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"

JWT_SECRET=""
for f in .env.public .env.public.local; do
  [ -f "$f" ] || continue
  line="$(grep -m1 -E '^[[:space:]]*JWT_SECRET=' "$f" 2>/dev/null || true)"
  if [ -n "$line" ]; then
    v="${line#*=}"
    v="$(printf '%s' "$v" | sed -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//' -e 's/^"//' -e 's/"$//' -e "s/^'//" -e "s/'$//")"
    JWT_SECRET="$v"
  fi
done

if [ -z "$JWT_SECRET" ]; then
  echo "JWT_SECRET not found in .env.public / .env.public.local" >&2
  exit 1
fi

export PORT="${MINI_APP_PORT:-3002}"
export NODE_ENV=production
export ENABLE_FILE_WORKSPACE=0
export JWT_SECRET

exec node "$ROOT/server/index.js"
