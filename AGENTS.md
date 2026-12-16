# AGENTS.md — Журнал Сплит

Единая инструкция для агентов (Cursor, Claude, Codex). Подробности: `memory-bank/ESSENTIALS.md`.

- **Продукт:** веб-приложение силовой периодизации: калькулятор нагрузок, программы v3, журнал тренировок, конструктор сплита, теория. Делается iPhone-first (PWA/WebView).
- **Код:** `src/` UI · `packages/shared/` бизнес-логика · `server/` API (Express + SQLite) · `tests/`, `features/` (Gherkin) · `docs/design-standards/` эталоны UI.
- **Навигация (после M0):** 3 вкладки — Тренировка (Программа/Разбор/Конструктор), Теория, Журнал.
- **Запуск:** `npm install` → `npm run dev` (Vite :5173, проксирует `/api` на :3002) и `npm run server`.
- **Проверки:** `npm run typecheck && npm test && npm run lint`; при изменениях расчётов в `packages/shared` ещё `npm run quality`. CI (`.github/workflows/ci.yml`) гоняет typecheck, test, lint, build.
- **Веб-гайд (опционально):** `modern-web-guidance` не зависимость и не вендоринг. Использовать on-demand: `npx modern-web-guidance@latest search|retrieve|legacy-scan`; телеметрию отключать `DISABLE_TELEMETRY=1`. Из находок сканера применимы только `dark-mode-toggle` (meta `color-scheme`) и `ime-safe-enter-submit`; `animate-to-intrinsic-sizes` и `dynamic-sibling-animations` — не для Safari/iOS.
- **Дизайн:** Quiet UI, токены `--color-*`, сетка 4px, системный шрифт. После правок UI проверять ширину 390–430px.
- **Модальные окна (эталон):** `memory-bank/reference/progression-dialog-standard.md` (PyramidHelpDialog) и `memory-bank/reference/training-load-modal-standard.md` (разбор упражнения). Канон: portal в body, backdrop z-index ≥1200, max-width 480px, Escape/backdrop close.
- **Контроль качества (gstack-методика):** перед «готово»/PR — review-проход дифа (баги, потеря данных, секреты), тесты (`typecheck/test/lint/build`), QA-сценарий в браузере при правках UI, отчёт «что проверено». Детали: `memory-bank/reference/gstack-workflow.md`.
- **Нельзя без подтверждения:** `rm -rf` вне tmp, `git push --force` в main, `git reset --hard` без бэкапа, удаление `gym.db`/бэкапов.
- **Нельзя:** коммитить без просьбы, коммитить `.env*`, `gym.db`, `workspace-files/`, трогать `_archive-non-web/`.

## Cursor — фокус

- Дизайн: правило `ui-quiet` + skill `apple-design` при Apple-стиле.
- Бэкенд: правило `backend` на `server/**` и `packages/shared/**`.
- Скорость кода: глобальное `code-efficiency` + проектное `performance`.
