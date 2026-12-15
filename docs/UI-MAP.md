# UI Map — Журнал Сплит (Training Calculator)

Справочник по интерфейсу: вкладки, экраны, переходы, кнопки, стили.
Актуальная структура — в `src/`, стили — в `src/styles/`.

---

## 1. Верхний уровень

| Компонент | Файл | Что делает |
|---|---|---|
| `AppShell` | `src/components/app/AppShell.tsx` | Оболочка: авторизация, вкладки, `TabPanel` |
| `TabNav` | `src/components/app/TabNav.tsx` | Нижняя навигация: **Тренировка** · **Теория** |
| `TabPanel` | `src/components/app/TabPanel.tsx` | Роутинг вкладок (lazy) |
| `AccountMenu` | `src/components/app/AccountMenu.tsx` | Плавающее меню пользователя (справа сверху): аватар, имя, тема, выход |
| `TabPanelFallback` | `src/components/app/TabPanelFallback.tsx` | Заглушка при загрузке вкладки |

**Вкладки (`src/components/app/tabs.ts`):**
- `split` → **Тренировка** → `SplitTab`
- `theory` → **Теория** → `TheoryTab`

**URL:** `?tab=split&view=program&week=0..7&day=1..4`
**Сессия:** JWT в `localStorage` (`gym_token`, `gym_username`).

---

## 2. Вкладка «Тренировка» — SplitTab

Файл: `src/screens/SplitTab.tsx`

| View (URL) | Экран | Компонент | Заголовок |
|---|---|---|---|
| `program` (default) | **Тренировка дня** | `TrainingTabContainer` + `SplitWeekSection` | «Тренировка дня» |
| `constructor` | **Конструктор расчёта** | `SplitConstructorTab` | «Конструктор расчёта» |
| `base` | **База силовых** | `StrengthBasePage` | «База силовых» |
| `calculations` | **Расчёты** | `CalculationsPage` | «Расчёты» |
| `breakdown` | **Разбор** | `CalculatorTab` | «Разбор» |

**По умолчанию** открывается `program` (не конструктор).

### Шапка (TrainingPageHeader)

| Кнопка | Куда ведёт |
|---|---|
| «Назад» | `program` |
| «Тренировка дня» (в `constructor`) | `program` |

В `program` шапки нет — кнопка «К сплиту» уходит в `constructor`.

---

## 3. Экран «Тренировка дня» (`view=program`)

Состав (сверху вниз):
1. **«Тренировка дня»** — `SplitWeekSection` + `SplitPreview`:
   - недельный степпер 1–8 (клик — выбор недели);
   - кнопки дней (День 1/2/…) — выбор дня;
   - карточки упражнений (`div.stack`): название · схема · повторы · вес;
   - кнопка «Отметить неделю N пройденной»;
   - кнопки «Отметить день выполненным».
2. **Сами упражнения дня** — `TrainingDayCard`.

**Действия:**
- клик по упражнению → раскрытие: схема блинов, рабочий вес, пирамида/кластер;
- кнопка «×» на карточке упражнения → **удалить из дня**;
- режим подходов (Константа/Пирамида/Блоковая) — на карточке блока.

**Хранилище:** `userData.splits[]` + `activeSplitId`; веса в `split.oneRMs[]`;
прогресс в `split.completedDays[]` и `completedWeeks[]`.

---

## 4. Экран «Конструктор расчёта» (`view=constructor`)

Файл: `src/screens/SplitConstructorTab.tsx`

| Секция | Что внутри |
|---|---|
| 01 Конструктор сплита | Дней в неделю (2/3/4) · GlobalExerciseAdder (зона/группа/упражнение) · **«Сохранить сплит»** · **«Пересчитать и обновить»** |
| 02 Превью сплита | `SplitPreview`: недели 1–8, дни, карточки с «×», режимы подходов |

**Кнопки:**
- «Сохранить сплит» → `saveSplit` (только сплит, без расчёта);
- «Пересчитать и обновить» → `calculateSplit` → сохраняет сплит + расчёт → **переход в `program`**;
- «День 1 / День 2 …» (в аддере) → добавить упражнение в день;
- «×» в превью → удалить упражнение из дня;
- режимы (Константа / Пирамида / Блоковая) → `withBlockSetMode` → `split.setModes`.

---

## 5. Экран «Расчёты» (`view=calculations`)

Файл: `src/components/training/hub/CalculationsPage.tsx`

| Элемент | Действие |
|---|---|
| Карточка «Стандартный расчёт» | сброс: `activeSplitId=null`, `activeSplitCalculationId=null` → переход в `program` |
| История расчётов (`SplitCalculationHistory`) | клик → выбор расчёта → переход в `program` |
| «Удалить расчёт» | удаляет расчёт |
| «+ Добавить расчёт» | переход в `constructor` |

---

## 6. Модальные окна

| Диалог | Файл | Открытие |
|---|---|---|
| «Алгоритм подходов» (пирамида) | `src/components/training/PyramidHelpDialog.tsx` | кнопка «Алгоритм» (△) рядом с схемой подходов |
| Схема блинов (PlateDiagram) | `src/components/PlateDiagram.tsx` | клик по подходу в `TrainingDayCard` |

Эталон модалок: `memory-bank/reference/progression-dialog-standard.md`
(portal в `document.body`, backdrop z-index ≥1200, max-width 480px,
focus на «Закрыть», Escape / клик по backdrop).

---

## 7. Общие правила UI (эталоны)

- **Токены:** только `var(--color-*)` / `var(--ta-*)`, без raw hex в компонентах.
- **Тёмная тема:** фон `#0A0A0B` / `#111113`, акцент amber `#FFB020`.
- **Сетка:** шаг 4px; радиусы 6/8/12/16/20/24; шрифты 12/14/16/18/20/24/32/48.
- **Веса шрифта:** 400/500/600 (макс. 3).
- **Hit-target ≥44px** (кнопки, чипы, степперы).
- **Анимации:** только `transform` + `opacity`, 150–300ms; `prefers-reduced-motion`.
- **Мобильный:** iPhone-first 390–430px; bottom navigation; safe-area insets.
- **Эталоны:** `memory-bank/reference/`, `memory-bank/mobile-ui-reference.md`,
  `memory-bank/reference/progression-dialog-standard.md`.

### Карточка упражнения (`.stack`, `.stack__ex-row`)

```
┌──────────────────────────────────────────────┐
│ пара · 2 упр. · 76%            (центр)      │
├──────────────────────────────────────────────┤
│ ● Становая тяга        4 × 3  12 повт  142.5 │ [×]
│ ────────────────────────────────────────────│
│ ● Жим гантелей лёжа    3 × 8  24 повт   54.0 │ [×]
└──────────────────────────────────────────────┘
```

- `.stack__meta` — бейдж по центру.
- `.stack__ex-row` — flex: кнопка-строка + квадратная кнопка «×» (28–36px, border, radius 8px).
- Порядок в строке: название · схема · повторы · вес (вес справа).
- Шрифт строки: `clamp(14px, 3.4vw, 16px)`, вес 600.
- Разделители между упражнениями: тонкая линия 10% opacity.

---

## 8. Потоки данных

| Действие | Куда сохраняется |
|---|---|
| Логин / регистрация | `POST /api/register` / `login` → JWT → `localStorage` |
| Сохранение сплита | `PUT /api/users/:name` → `gym.db` (users.data) |
| Расчёт 1ПМ | локально (`calc1RM`), без сервера |
| Прогресс недели/дня | `split.completedDays` / `completedWeeks` |
| Журнал | `userData.journal` |
| Обучение (теория) | `userData.learningProgress` |

**Бэкапы:** `gym.db.backup-*`, `backups/users-*.json`, `npm run backup`.

---

## 9. Что нельзя трогать

- `.claude/`, `.codex/`, `.agents/`, `docker-data/`, `logs/`, `workspace-files/`
- `gym.db` руками (схема через `server/schema.js`)
- `_archive-non-web/`
- `.env*`

---

## 10. Проверки после правок UI

```sh
npm run typecheck && npm test && npm run lint
npm run build
npm run quality:quick   # при правках расчётов: npm run quality
```

- Проверять ширину 390–430px (обе темы).
- Все переходы — через `?tab=` и `?view=` (без роутера).
- Один активный AppSheet; вложенных листов нет.
