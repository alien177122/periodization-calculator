# Вкладка «Тренировка» — структура, переходы, функционал (без теории)

> Дамп для ревью. Исключены: теория (components/theory, screens/*Theory*, styles theory), node_modules, .git, releases, brag-output, бинарные ассеты.

## Описание переходов (views)

- App tabs: «Тренировка» (id=split) и «Теория» (id=theory). Внутри split — views: program, base, calculations, constructor, breakdown.
- normalizeView default = constructor (UX-проблема: стартует конструктор).
- program: TrainingTabContainer → SplitWeekSection + TrainingTab (state router).
- base: StrengthBasePage
- calculations: CalculationsPage
- constructor: SplitConstructorTab
- breakdown: CalculatorTab (Разбор)

## Контекст
````
# AGENTS.md — Журнал Сплит

Единая инструкция для агентов (Cursor, Claude, Codex). Подробности: `memory-bank/ESSENTIALS.md`.

- **Продукт:** веб-приложение силовой периодизации: калькулятор нагрузок, программы v3, журнал тренировок, конструктор сплита, теория. Делается iPhone-first (PWA/WebView).
- **Код:** `src/` UI · `packages/shared/` бизнес-логика · `server/` API (Express + SQLite) · `tests/`, `features/` (Gherkin) · `docs/design-standards/` эталоны UI.
- **Навигация (после M0):** 3 вкладки — Тренировка (Программа/Разбор/Конструктор), Теория, Журнал.
- **Запуск:** `npm install` → `npm run dev` (Vite :5173, проксирует `/api` на :3002) и `npm run server`.
- **Проверки:** `npm run typecheck && npm test && npm run lint`; при изменениях расчётов в `packages/shared` ещё `npm run quality`. CI (`.github/workflows/ci.yml`) гоняет typecheck, test, lint, build.
- **Веб-гайд (опционально):** `modern-web-guidance` не зависимость и не вендоринг. Использовать on-demand: `npx modern-web-guidance@latest search|retrieve|legacy-scan`; телеметрию отключать `DISABLE_TELEMETRY=1`. Из находок сканера применимы только `dark-mode-toggle` (meta `color-scheme`) и `ime-safe-enter-submit`; `animate-to-intrinsic-sizes` и `dynamic-sibling-animations` — не для Safari/iOS.
- **Дизайн:** Quiet UI, токены `--color-*`, сетка 4px, системный шрифт. После правок UI проверять ширину 390–430px.
- **Мобильный UI (автоматически):** перед UI-правками читать `memory-bank/mobile-ui-reference.md` и использовать скилл `ui-ux-pro-max` (`~/.cursor/skills/ui-ux-pro-max`) для поиска стилей/палитр/UX. Схожие стили: Dark Mode (OLED), Fitness/Gym App (Vibrant & Block-based), Material 3 Expressive (Mobile).
- **Нельзя:** коммитить без просьбы, коммитить `.env*`, `gym.db`, `workspace-files/`, трогать `_archive-non-web/`.

## Cursor — фокус

- Дизайн: правило `ui-quiet` + skill `apple-design` при Apple-стиле.
- Бэкенд: правило `backend` на `server/**` и `packages/shared/**`.
- Скорость кода: глобальное `code-efficiency` + проектное `performance`.
````

## Дерево файлов (без теории)
````
src/assets/react.svg
src/components/CardioSection.tsx
src/components/ExerciseWheel.tsx
src/components/ExerciseWheelSegment.tsx
src/components/FractionalVolumeSection.tsx
src/components/MuscleMap.tsx
src/components/PeriodizationChart.tsx
src/components/PlateDiagram.tsx
src/components/PullQuote.tsx
src/components/RevealTimeline.tsx
src/components/SectionBlock.tsx
src/components/SpecsTables.tsx
src/components/StaggerGrid.tsx
src/components/StrengthFormulaSection.tsx
src/components/TendonProtocolSection.tsx
src/components/TierPyramid.tsx
src/components/TimelineConnector.tsx
src/components/Top3Podium.tsx
src/components/TrainingDayCard.tsx
src/components/VolumeDonut.tsx
src/components/VolumeDonutLazy.tsx
src/components/app/AccountMenu.tsx
src/components/app/AppAmbientBackground.tsx
src/components/app/AppShell.tsx
src/components/app/LoadingView.tsx
src/components/app/TabNav.tsx
src/components/app/TabNavIcons.tsx
src/components/app/TabPanel.tsx
src/components/app/TabPanelFallback.tsx
src/components/app/TrainingTabContainer.tsx
src/components/app/UserBar.tsx
src/components/app/tabs.ts
src/components/auth/AuthHeroDecor.tsx
src/components/auth/PasswordInput.tsx
src/components/auth/PasswordStrengthMeter.tsx
src/components/billing/BillingPanel.tsx
src/components/calculator/ExerciseDossier.tsx
src/components/calculator/ExercisePicker.tsx
src/components/calculator/LockedCalculationResult.tsx
src/components/calculator/ProgramV3ProgressChart.tsx
src/components/calculator/ProgressionPresetPicker.tsx
src/components/calculator/ProgressionPreviewChart.tsx
src/components/calculator/TestApproachMetrics.tsx
src/components/calculator/TestApproachSection.tsx
src/components/journal/JournalProgressChart.tsx
src/components/journal/JournalSessionEditor.tsx
src/components/journal/JournalSessionList.tsx
src/components/journal/JournalSetForm.tsx
src/components/seo/OpenGraph.tsx
src/components/seo/ShareButton.tsx
src/components/shared/ThemeToggle.tsx
src/components/split/GlobalExerciseAdder.tsx
src/components/split/LegExercisePicker.tsx
src/components/split/MuscleDayGrid.tsx
src/components/split/ProfileWeightBaseSheet.tsx
src/components/split/ProfilesSheet.tsx
src/components/split/SplitCalculationHistory.tsx
src/components/split/SplitCalculationPanel.tsx
src/components/split/SplitCreateDialog.tsx
src/components/split/SplitExercisePicker.tsx
src/components/split/SplitForecastChart.tsx
src/components/split/SplitHub.tsx
src/components/split/SplitPicker.tsx
src/components/split/SplitPreview.tsx
src/components/split/SplitProfilePanel.tsx
src/components/split/SplitReferenceWeightInput.tsx
src/components/split/SplitToolbar.tsx
src/components/split/splitMuscleIconMap.ts
src/components/split/splitMuscleIcons.tsx
src/components/training/ActiveDayView.tsx
src/components/training/BlockTimer.tsx
src/components/training/CycleComparison.tsx
src/components/training/DoneState.tsx
src/components/training/ExerciseTimers.tsx
src/components/training/LockedState.tsx
src/components/training/PairStack.tsx
src/components/training/ProgressionControls.tsx
src/components/training/PyramidHelpDialog.tsx
src/components/training/RestState.tsx
src/components/training/SplitWeekSection.tsx
src/components/training/TrainingStateRouter.tsx
src/components/training/hub/CalculationsPage.tsx
src/components/training/hub/StrengthBasePage.tsx
src/components/training/hub/TrainingCalculationsSection.tsx
src/components/training/hub/TrainingMenu.tsx
src/components/training/hub/TrainingPageHeader.tsx
src/components/training/trainingState.ts
src/components/ui/AppHeroDecor.tsx
src/components/ui/AppHeroRotatingBento.tsx
src/components/ui/AppSheet.tsx
src/components/ui/Button.tsx
src/components/ui/DeleteIcon.tsx
src/components/ui/EwTriggerChevron.tsx
src/components/ui/HeroSection.tsx
src/components/ui/Input.tsx
src/components/ui/PremiumInput.tsx
src/components/ui/PremiumInputMessage.tsx
src/components/ui/PremiumStepper.tsx
src/components/ui/ResultCard.tsx
src/components/ui/SceneHero.tsx
src/components/ui/Stat.tsx
src/components/ui/appHeroParsing.ts
src/components/ui/cx.ts
src/config/auth-image-phone.ts
src/data/exerciseInsights.ts
src/data/exercises.ts
src/data/hero-tips.ts
src/data/learningArticles.ts
src/data/muscleMaps.ts
src/data/muscles.ts
src/hooks/sheetPhysics.ts
src/hooks/useAuthSession.ts
src/hooks/useBilling.ts
src/hooks/useBlockTimer.ts
src/hooks/useBodyScrollLock.ts
src/hooks/useCalculatorState.ts
src/hooks/useChapterURL.ts
src/hooks/useFocusTrap.ts
src/hooks/useHaptic.ts
src/hooks/useJournal.ts
src/hooks/useJournalProgressChart.ts
src/hooks/useKeyboardAvoid.ts
src/hooks/useLearningProgress.ts
src/hooks/usePageMeta.ts
src/hooks/usePasswordStrength.ts
src/hooks/usePeriodization.ts
src/hooks/usePhaseTimer.ts
src/hooks/useProgramV3Progress.ts
src/hooks/useProgressionPreview.ts
src/hooks/useReducedMotion.ts
src/hooks/useRotatingTipIndex.ts
src/hooks/useScrollReveal.ts
src/hooks/useServerConnection.ts
src/hooks/useSheetGesture.ts
src/hooks/useSlidingIndicator.ts
src/hooks/useSplitConstructor.ts
src/hooks/useSplitExercisePicker.ts
src/hooks/useSplitForecastChart.ts
src/hooks/useStandalone.ts
src/hooks/useStepperHold.ts
src/hooks/useTheme.ts
src/hooks/useTrainingProgram.ts
src/hooks/useTrainingProgramV3.ts
src/hooks/useURLState.ts
src/hooks/useViewportHeight.ts
src/hooks/useWillChange.ts
src/lib/gsap/configureAppGsap.ts
src/lib/scroll.ts
src/platform/detectPlatform.ts
src/platform/initEruda.ts
src/platform/resolveApiBase.ts
src/screens/AuthScreen.tsx
src/screens/CalculatorTab.tsx
src/screens/JournalTab.tsx
src/screens/ProgramSelectorScreen.tsx
src/screens/SplitConstructorTab.tsx
src/screens/SplitTab.tsx
src/screens/TrainingTab.tsx
src/styles/animations.css
src/styles/base/app-root.css
src/styles/base/ios-adaptation.css
src/styles/base/light-theme.css
src/styles/base/reset.css
src/styles/base/typography.css
src/styles/base/variables.css
src/styles/classes.ts
src/styles/components/app-components.css
src/styles/components/app/app-ambient-background.css
src/styles/components/app/app-hero.css
src/styles/components/app/tab-shell.css
src/styles/components/auth/auth-canvas-lock.css
src/styles/components/auth/auth.css
src/styles/components/billing/billing-panel.css
src/styles/components/calculator/calc-test-approach.css
src/styles/components/calculator/exercise-select.css
src/styles/components/calculator/locked-calculation-result.css
src/styles/components/calculator/muscle-map.css
src/styles/components/calculator/progression-table.css
src/styles/components/calculator/volume-breakdown.css
src/styles/components/calculator/volume-colors.css
src/styles/components/journal/journal.css
src/styles/components/program-v3/program-v3.css
src/styles/components/seo/seo.css
src/styles/components/shared/buttons.css
src/styles/components/shared/files.css
src/styles/components/shared/glass-surface.css
src/styles/components/shared/hero.css
src/styles/components/shared/inputs.css
src/styles/components/shared/insight.css
src/styles/components/shared/motion-focus.css
src/styles/components/shared/note-box.css
src/styles/components/shared/premium-input.css
src/styles/components/shared/stepper.css
src/styles/components/shared/theme-toggle.css
src/styles/components/split/split-constructor.css
src/styles/components/split/split-exercise-picker.css
src/styles/components/split/split-forecast-chart.css
src/styles/components/split/split-hub.css
src/styles/components/split/split-mode.css
src/styles/components/training/complete-button.css
src/styles/components/training/cycle-comparison.css
src/styles/components/training/progression-controls.css
src/styles/components/training/rest-card.css
src/styles/components/training/stack.css
src/styles/components/training/training-day-card.css
src/styles/components/training/training-nav.css
src/styles/components/ui/app-sheet.css
src/styles/layouts/app-layout.css
src/styles/main.css
src/styles/tabs/journal-tab.css
src/styles/tabs/split-tab.css
src/styles/tabs/training-tab.css
src/theme/animations.ts
src/theme/initTheme.ts
src/theme/theme.ts
src/types/index.ts
src/types/security.ts
src/types/seo.ts
src/utils/api.ts
src/utils/calc.ts
src/utils/easings.ts
src/utils/geometry.ts
src/utils/ogMeta.ts
src/utils/passwordValidation.ts
src/utils/programV3.ts
src/utils/publicAsset.ts
src/utils/training.ts
src/utils/volume-breakdown.ts
src/utils/webTokenStorage.ts
````

## Исходники

### `src/assets/react.svg`
````
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="iconify iconify--logos" width="35.93" height="32" preserveAspectRatio="xMidYMid meet" viewBox="0 0 256 228"><path fill="#00D8FF" d="M210.483 73.824a171.49 171.49 0 0 0-8.24-2.597c.465-1.9.893-3.777 1.273-5.621c6.238-30.281 2.16-54.676-11.769-62.708c-13.355-7.7-35.196.329-57.254 19.526a171.23 171.23 0 0 0-6.375 5.848a155.866 155.866 0 0 0-4.241-3.917C100.759 3.829 77.587-4.822 63.673 3.233C50.33 10.957 46.379 33.89 51.995 62.588a170.974 170.974 0 0 0 1.892 8.48c-3.28.932-6.445 1.924-9.474 2.98C17.309 83.498 0 98.307 0 113.668c0 15.865 18.582 31.778 46.812 41.427a145.52 145.52 0 0 0 6.921 2.165a167.467 167.467 0 0 0-2.01 9.138c-5.354 28.2-1.173 50.591 12.134 58.266c13.744 7.926 36.812-.22 59.273-19.855a145.567 145.567 0 0 0 5.342-4.923a168.064 168.064 0 0 0 6.92 6.314c21.758 18.722 43.246 26.282 56.54 18.586c13.731-7.949 18.194-32.003 12.4-61.268a145.016 145.016 0 0 0-1.535-6.842c1.62-.48 3.21-.974 4.76-1.488c29.348-9.723 48.443-25.443 48.443-41.52c0-15.417-17.868-30.326-45.517-39.844Zm-6.365 70.984c-1.4.463-2.836.91-4.3 1.345c-3.24-10.257-7.612-21.163-12.963-32.432c5.106-11 9.31-21.767 12.459-31.957c2.619.758 5.16 1.557 7.61 2.4c23.69 8.156 38.14 20.213 38.14 29.504c0 9.896-15.606 22.743-40.946 31.14Zm-10.514 20.834c2.562 12.94 2.927 24.64 1.23 33.787c-1.524 8.219-4.59 13.698-8.382 15.893c-8.067 4.67-25.32-1.4-43.927-17.412a156.726 156.726 0 0 1-6.437-5.87c7.214-7.889 14.423-17.06 21.459-27.246c12.376-1.098 24.068-2.894 34.671-5.345a134.17 134.17 0 0 1 1.386 6.193ZM87.276 214.515c-7.882 2.783-14.16 2.863-17.955.675c-8.075-4.657-11.432-22.636-6.853-46.752a156.923 156.923 0 0 1 1.869-8.499c10.486 2.32 22.093 3.988 34.498 4.994c7.084 9.967 14.501 19.128 21.976 27.15a134.668 134.668 0 0 1-4.877 4.492c-9.933 8.682-19.886 14.842-28.658 17.94ZM50.35 144.747c-12.483-4.267-22.792-9.812-29.858-15.863c-6.35-5.437-9.555-10.836-9.555-15.216c0-9.322 13.897-21.212 37.076-29.293c2.813-.98 5.757-1.905 8.812-2.773c3.204 10.42 7.406 21.315 12.477 32.332c-5.137 11.18-9.399 22.249-12.634 32.792a134.718 134.718 0 0 1-6.318-1.979Zm12.378-84.26c-4.811-24.587-1.616-43.134 6.425-47.789c8.564-4.958 27.502 2.111 47.463 19.835a144.318 144.318 0 0 1 3.841 3.545c-7.438 7.987-14.787 17.08-21.808 26.988c-12.04 1.116-23.565 2.908-34.161 5.309a160.342 160.342 0 0 1-1.76-7.887Zm110.427 27.268a347.8 347.8 0 0 0-7.785-12.803c8.168 1.033 15.994 2.404 23.343 4.08c-2.206 7.072-4.956 14.465-8.193 22.045a381.151 381.151 0 0 0-7.365-13.322Zm-45.032-43.861c5.044 5.465 10.096 11.566 15.065 18.186a322.04 322.04 0 0 0-30.257-.006c4.974-6.559 10.069-12.652 15.192-18.18ZM82.802 87.83a323.167 323.167 0 0 0-7.227 13.238c-3.184-7.553-5.909-14.98-8.134-22.152c7.304-1.634 15.093-2.97 23.209-3.984a321.524 321.524 0 0 0-7.848 12.897Zm8.081 65.352c-8.385-.936-16.291-2.203-23.593-3.793c2.26-7.3 5.045-14.885 8.298-22.6a321.187 321.187 0 0 0 7.257 13.246c2.594 4.48 5.28 8.868 8.038 13.147Zm37.542 31.03c-5.184-5.592-10.354-11.779-15.403-18.433c4.902.192 9.899.29 14.978.29c5.218 0 10.376-.117 15.453-.343c-4.985 6.774-10.018 12.97-15.028 18.486Zm52.198-57.817c3.422 7.8 6.306 15.345 8.596 22.52c-7.422 1.694-15.436 3.058-23.88 4.071a382.417 382.417 0 0 0 7.859-13.026a347.403 347.403 0 0 0 7.425-13.565Zm-16.898 8.101a358.557 358.557 0 0 1-12.281 19.815a329.4 329.4 0 0 1-23.444.823c-7.967 0-15.716-.248-23.178-.732a310.202 310.202 0 0 1-12.513-19.846h.001a307.41 307.41 0 0 1-10.923-20.627a310.278 310.278 0 0 1 10.89-20.637l-.001.001a307.318 307.318 0 0 1 12.413-19.761c7.613-.576 15.42-.876 23.31-.876H128c7.926 0 15.743.303 23.354.883a329.357 329.357 0 0 1 12.335 19.695a358.489 358.489 0 0 1 11.036 20.54a329.472 329.472 0 0 1-11 20.722Zm22.56-122.124c8.572 4.944 11.906 24.881 6.52 51.026c-.344 1.668-.73 3.367-1.15 5.09c-10.622-2.452-22.155-4.275-34.23-5.408c-7.034-10.017-14.323-19.124-21.64-27.008a160.789 160.789 0 0 1 5.888-5.4c18.9-16.447 36.564-22.941 44.612-18.3ZM128 90.808c12.625 0 22.86 10.235 22.86 22.86s-10.235 22.86-22.86 22.86s-22.86-10.235-22.86-22.86s10.235-22.86 22.86-22.86Z"></path></svg>````

### `src/components/CardioSection.tsx`
````
import {CARDIO_CONCEPTS, type TheoryTextPart} from '../data/theory-cardio';
import {Stat} from './ui/Stat';

function renderTextPart(part: TheoryTextPart) {
  if (part.kind === 'stat') {
    return <Stat key={part.id}>{part.text}</Stat>;
  }

  return <span key={part.id}>{part.text}</span>;
}

export function CardioSection() {
  return (
    <div className="ta-cardio">
      <aside className="ta-cardio-note" role="note">
        Аэробная активность и регулярные нагрузки связаны со снижением смертности — это подтверждают
        крупные наблюдательные исследования. Проценты снижения риска показывают{' '}
        <strong>ассоциацию</strong>, не гарантию. Любые интенсивные нагрузки требуют учёта возраста,
        подготовки и состояния ССС.
      </aside>

      <div className="ta-cardio-grid" role="list">
        {CARDIO_CONCEPTS.map(concept => (
          <article
            key={concept.id}
            className="ta-cardio-card"
            data-variant={concept.variant ?? 'default'}
            role="listitem">
            <h3 className="ta-cardio-card__title">{concept.title}</h3>
            <div className="ta-cardio-card__body">
              {concept.paragraphs.map(paragraph => (
                <p key={paragraph.id}>{paragraph.parts.map(renderTextPart)}</p>
              ))}
            </div>
          </article>
        ))}
      </div>

      <aside className="ta-cardio-disclaimer" role="note">
        <strong>Ограничения.</strong> Особая осторожность: ССЗ, аритмии, тяжёлая гипертония,
        ожирение, беременность, послеоперационный период. Начинай с минимального объёма.
      </aside>
    </div>
  );
}
````

### `src/components/ExerciseWheel.tsx`
````
import {useMemo} from 'react';
import type {SavedExercise} from '../types';
import {EXERCISES, WHEEL_ORDER, TYPE_COLORS, TYPE_LABELS} from '../data/exercises';
import {ExercisePicker} from './calculator/ExercisePicker';

interface ExerciseWheelProps {
  value: string;
  onChange: (key: string) => void;
  savedExercises?: SavedExercise[];
  triggerId?: string;
  ariaLabelledBy?: string;
}

export default function ExerciseWheel({
  value,
  onChange,
  savedExercises = [],
  triggerId,
  ariaLabelledBy,
}: ExerciseWheelProps) {
  const items = useMemo(
    () =>
      WHEEL_ORDER.map(key => {
        const exercise = EXERCISES[key];
        return {
          key,
          name: exercise.name,
          typeLabel: TYPE_LABELS[exercise.type],
          typeColor: TYPE_COLORS[exercise.type],
        };
      }),
    [],
  );

  return (
    <ExercisePicker
      value={value}
      onChange={onChange}
      items={items}
      savedExercises={savedExercises}
      triggerId={triggerId}
      ariaLabelledBy={ariaLabelledBy}
    />
  );
}
````

### `src/components/ExerciseWheelSegment.tsx`
````
import type {KeyboardEvent} from 'react';
import type {SavedExercise} from '../types';
import {EXERCISES, SHORT_NAMES, TYPE_COLORS, TYPE_LABELS} from '../data/exercises';
import {donutArc, pol} from '../utils/geometry';

interface ExerciseWheelSegmentProps {
  exerciseKey: string;
  index: number;
  segmentDeg: number;
  gap: number;
  selectedKey: string;
  hoveredKey: string | null;
  saved?: SavedExercise;
  cx: number;
  cy: number;
  ro: number;
  ri: number;
  labelRadius: number;
  onHover: (key: string | null) => void;
  onPick: (key: string) => void;
}

export function ExerciseWheelSegment({
  exerciseKey,
  index,
  segmentDeg,
  gap,
  selectedKey,
  hoveredKey,
  saved,
  cx,
  cy,
  ro,
  ri,
  labelRadius,
  onHover,
  onPick,
}: ExerciseWheelSegmentProps) {
  const ex = EXERCISES[exerciseKey];
  const start = index * (segmentDeg + gap);
  const end = start + segmentDeg;
  const midDeg = (start + end) / 2;
  const isHovered = hoveredKey === exerciseKey;
  const isSelected = selectedKey === exerciseKey;
  const isMuted = hoveredKey && !isHovered;
  const color = TYPE_COLORS[ex.type];
  const [tx, ty] = pol(cx, cy, labelRadius, midDeg);
  const flip = midDeg > 90 && midDeg < 270;
  const rotation = flip ? midDeg + 180 : midDeg;

  const keyDown = (event: KeyboardEvent<SVGPathElement>) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    onPick(exerciseKey);
  };

  return (
    <g>
      <path
        className="ew-segment"
        d={donutArc(cx, cy, isHovered ? ro + 5 : ro, ri, start, end)}
        fill={color}
        opacity={isMuted ? 0.2 : isSelected ? 0.95 : 0.7}
        stroke={isSelected || isHovered ? 'var(--ta-calc-accent, #ffb020)' : 'transparent'}
        strokeWidth={isSelected || isHovered ? 2 : 1}
        role="button"
        tabIndex={0}
        aria-label={`${ex.name}. ${TYPE_LABELS[ex.type]}`}
        aria-current={isSelected ? 'true' : undefined}
        onMouseEnter={() => onHover(exerciseKey)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(exerciseKey)}
        onBlur={() => onHover(null)}
        onTouchStart={() => onHover(isHovered ? null : exerciseKey)}
        onClick={() => onPick(exerciseKey)}
        onKeyDown={keyDown}
      />
      <text
        x={tx}
        y={ty}
        textAnchor="middle"
        dominantBaseline="central"
        transform={`rotate(${rotation},${tx},${ty})`}
        fill={isHovered || isSelected ? '#fff' : '#bbb'}
        fontFamily="Inter,sans-serif"
        fontSize={isHovered ? '12' : '11'}
        fontWeight={isHovered || isSelected ? '600' : '400'}
        style={{pointerEvents: 'none', transition: 'fill 0.15s'}}>
        {SHORT_NAMES[exerciseKey]}
      </text>
      {saved ? (
        <SavedOneRmLabel
          saved={saved}
          color={color}
          flip={flip}
          midDeg={midDeg}
          cx={cx}
          cy={cy}
          ro={ro}
        />
      ) : null}
    </g>
  );
}

function SavedOneRmLabel({
  saved,
  color,
  flip,
  midDeg,
  cx,
  cy,
  ro,
}: {
  saved: SavedExercise;
  color: string;
  flip: boolean;
  midDeg: number;
  cx: number;
  cy: number;
  ro: number;
}) {
  const [lx, ly] = pol(cx, cy, ro + 14, midDeg);
  const rotation = flip ? midDeg + 180 : midDeg;
  return (
    <text
      x={lx}
      y={ly}
      textAnchor="middle"
      dominantBaseline="central"
      transform={`rotate(${rotation},${lx},${ly})`}
      fill={color}
      fontFamily="'Courier New',monospace"
      fontSize="9"
      fontWeight="700"
      opacity="0.85"
      style={{pointerEvents: 'none'}}>
      {saved.oneRM}
    </text>
  );
}
````

### `src/components/FractionalVolumeSection.tsx`
````
import {useId, useState} from 'react';
import {FRACTIONAL_VOLUME_GUIDE} from '../data/theory';

type LensId = (typeof FRACTIONAL_VOLUME_GUIDE.lenses)[number]['id'];

/**
 * Theory 01 volume block: definitions → rule → Сила/Гипертрофия lens → practice → dose.
 */
export function FractionalVolumeSection() {
  const guide = FRACTIONAL_VOLUME_GUIDE;
  const tabsId = useId();
  const [lensId, setLensId] = useState<LensId>('hypertrophy');
  const lens = guide.lenses.find(item => item.id === lensId) ?? guide.lenses[0];

  return (
    <section className="ta-frac" aria-labelledby="ta-frac-title">
      <header className="ta-frac__glossary">
        <p className="ta-frac__eyebrow">{guide.eyebrow}</p>
        <h3 id="ta-frac-title" className="ta-frac__terms-title">
          {guide.termsTitle}
        </h3>
        <p className="ta-frac__prose">{guide.termsIntro}</p>
        <dl className="ta-frac__terms" aria-label="Определения">
          {guide.terms.map(term => (
            <div key={term.id} className="ta-frac__term">
              <dt className="ta-frac__term-name">{term.name}</dt>
              <dd className="ta-frac__term-body">
                <span className="ta-frac__term-value">{term.value}</span>
                <span className="ta-frac__term-note">{term.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="ta-frac__section">
        <h4 className="ta-frac__block-title">{guide.overviewTitle}</h4>
        {guide.overview.map((paragraph, index) => (
          <p key={`overview-${index}`} className="ta-frac__prose">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="ta-frac__hero">
        <p className="ta-frac__figure" aria-label={guide.figureLabel}>
          {guide.figure}
        </p>
        <h4 className="ta-frac__title">{guide.title}</h4>
        <p className="ta-frac__prose ta-frac__prose--center">{guide.lede}</p>
      </div>

      <div className="ta-frac__section">
        <h4 className="ta-frac__block-title">{guide.countingTitle}</h4>
        <ul className="ta-frac__rule-list">
          {guide.counting.map(item => (
            <li key={item.id} className="ta-frac__rule">
              <p className="ta-frac__rule-title">{item.title}</p>
              <p className="ta-frac__prose ta-frac__prose--on-elev">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="ta-frac__section" aria-labelledby={`${tabsId}-try`}>
        <h4 id={`${tabsId}-try`} className="ta-frac__block-title">
          {guide.tryTitle}
        </h4>
        <p className="ta-frac__prose">{guide.tryIntro}</p>

        <div className="ta-frac__lens-tabs" role="tablist" aria-label="Цель подсчёта">
          {guide.lenses.map(item => {
            const selected = item.id === lens.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`${tabsId}-${item.id}`}
                aria-selected={selected}
                aria-controls={`${tabsId}-panel`}
                tabIndex={selected ? 0 : -1}
                className={`ta-frac__lens-tab${selected ? ' is-active' : ''}`}
                onClick={() => setLensId(item.id)}>
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          className="ta-frac__lens-panel"
          role="tabpanel"
          id={`${tabsId}-panel`}
          aria-labelledby={`${tabsId}-${lens.id}`}>
          <p className="ta-frac__lens-headline">{lens.headline}</p>
          <p className="ta-frac__lens-workout">{lens.workout}</p>
          <ul className="ta-frac__lens-rows" aria-label="Подсчёт по мышцам">
            {lens.rows.map(row => (
              <li key={row.muscle} className="ta-frac__lens-row">
                <strong>{row.muscle}</strong>
                <span className="ta-frac__lens-unit">
                  {row.value} · {row.unit}
                </span>
              </li>
            ))}
          </ul>
          <p className="ta-frac__callout">{lens.takeaway}</p>
        </div>
      </div>

      <div className="ta-frac__section">
        <h4 className="ta-frac__block-title">{guide.practiceTitle}</h4>
        <ul className="ta-frac__rule-list">
          {guide.practice.map(item => (
            <li key={item.id} className="ta-frac__rule">
              <p className="ta-frac__rule-title">{item.title}</p>
              <p className="ta-frac__prose ta-frac__prose--on-elev">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="ta-frac__dose-wrap">
        <h4 className="ta-frac__block-title">{guide.doseTitle}</h4>
        <div className="ta-frac__dose" role="list" aria-label={guide.doseTitle}>
          {guide.dose.map(item => (
            <article key={item.id} className="ta-frac__dose-card" role="listitem">
              <p className="ta-frac__dose-label">{item.label}</p>
              <p className="ta-frac__dose-value">{item.value}</p>
              <p className="ta-frac__dose-unit">{item.unit}</p>
              <p className="ta-frac__dose-detail">{item.detail}</p>
            </article>
          ))}
        </div>
        <p className="ta-frac__callout">{guide.caveat}</p>
      </div>

      <footer className="ta-frac__source">
        <span className="ta-frac__source-kind">{guide.source.kind}</span>
        <a
          className="ta-frac__source-link"
          href={guide.source.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${guide.source.citation}. Открыть обзор`}>
          {guide.source.citation}
        </a>
        <span className="ta-frac__source-title">{guide.source.title}</span>
      </footer>
    </section>
  );
}
````

### `src/components/MuscleMap.tsx`
````
import {useMemo, useState} from 'react';
import type {SVGProps} from 'react';
import {MUSCLE_META, MUSCLE_ORDER} from '@training/shared/data/muscles';
import {
  MUSCLE_MAPS,
  MUSCLE_EXTRA_LABELS,
  sourceBadge,
} from '../data/muscleMaps';
import {EXERCISE_INSIGHTS} from '../data/exerciseInsights';
import '../styles/components/calculator/muscle-map.css';

interface Zone {
  muscle: string;
  shape: 'rect' | 'ellipse';
  x: number;
  y: number;
  w?: number;
  h?: number;
  rx?: number;
  r?: number;
}

const BODY_BASE: Zone[] = [
  {muscle: '', shape: 'ellipse', x: 45, y: 14, r: 9},
  {muscle: '', shape: 'rect', x: 41, y: 23, w: 8, h: 7, rx: 2},
  {muscle: '', shape: 'rect', x: 27, y: 29, w: 36, h: 52, rx: 8},
  {muscle: '', shape: 'rect', x: 14, y: 34, w: 9, h: 44, rx: 4.5},
  {muscle: '', shape: 'rect', x: 67, y: 34, w: 9, h: 44, rx: 4.5},
  {muscle: '', shape: 'ellipse', x: 18.5, y: 82, r: 4},
  {muscle: '', shape: 'ellipse', x: 71.5, y: 82, r: 4},
  {muscle: '', shape: 'rect', x: 30, y: 80, w: 30, h: 16, rx: 6},
  {muscle: '', shape: 'rect', x: 31, y: 96, w: 11, h: 52, rx: 5.5},
  {muscle: '', shape: 'rect', x: 48, y: 96, w: 11, h: 52, rx: 5.5},
  {muscle: '', shape: 'rect', x: 31, y: 150, w: 11, h: 8, rx: 3},
  {muscle: '', shape: 'rect', x: 48, y: 150, w: 11, h: 8, rx: 3},
];

const FRONT_ZONES: Zone[] = [
  {muscle: 'chest', shape: 'rect', x: 30, y: 36, w: 14, h: 15, rx: 4},
  {muscle: 'chest', shape: 'rect', x: 46, y: 36, w: 14, h: 15, rx: 4},
  {muscle: 'front_delt', shape: 'ellipse', x: 27, y: 37, r: 5.5},
  {muscle: 'front_delt', shape: 'ellipse', x: 63, y: 37, r: 5.5},
  {muscle: 'biceps', shape: 'rect', x: 15, y: 42, w: 7, h: 16, rx: 3.5},
  {muscle: 'biceps', shape: 'rect', x: 68, y: 42, w: 7, h: 16, rx: 3.5},
  {muscle: 'quads', shape: 'rect', x: 32, y: 98, w: 9, h: 28, rx: 4.5},
  {muscle: 'quads', shape: 'rect', x: 49, y: 98, w: 9, h: 28, rx: 4.5},
  {muscle: 'calves', shape: 'rect', x: 33, y: 128, w: 8, h: 18, rx: 4},
  {muscle: 'calves', shape: 'rect', x: 49, y: 128, w: 8, h: 18, rx: 4},
];

const BACK_ZONES: Zone[] = [
  {muscle: 'traps', shape: 'rect', x: 33, y: 29, w: 24, h: 10, rx: 4},
  {muscle: 'rear_delt', shape: 'ellipse', x: 27, y: 37, r: 5.5},
  {muscle: 'rear_delt', shape: 'ellipse', x: 63, y: 37, r: 5.5},
  {muscle: 'lats', shape: 'rect', x: 29, y: 42, w: 13, h: 22, rx: 5},
  {muscle: 'lats', shape: 'rect', x: 48, y: 42, w: 13, h: 22, rx: 5},
  {muscle: 'triceps', shape: 'rect', x: 15, y: 42, w: 7, h: 18, rx: 3.5},
  {muscle: 'triceps', shape: 'rect', x: 68, y: 42, w: 7, h: 18, rx: 3.5},
  {muscle: 'glutes', shape: 'rect', x: 31, y: 82, w: 13, h: 14, rx: 5},
  {muscle: 'glutes', shape: 'rect', x: 46, y: 82, w: 13, h: 14, rx: 5},
  {muscle: 'hamstrings', shape: 'rect', x: 32, y: 98, w: 9, h: 28, rx: 4.5},
  {muscle: 'hamstrings', shape: 'rect', x: 49, y: 98, w: 9, h: 28, rx: 4.5},
  {muscle: 'calves', shape: 'rect', x: 33, y: 128, w: 8, h: 18, rx: 4},
  {muscle: 'calves', shape: 'rect', x: 49, y: 128, w: 8, h: 18, rx: 4},
];

function zoneNode(zone: Zone, props: SVGProps<SVGRectElement | SVGEllipseElement>, key: string) {
  if (zone.shape === 'ellipse') {
    return (
      <ellipse
        key={key}
        cx={zone.x}
        cy={zone.y}
        rx={zone.r}
        ry={(zone.r ?? 0) * 0.9}
        {...(props as SVGProps<SVGEllipseElement>)}
      />
    );
  }
  return (
    <rect
      key={key}
      x={zone.x}
      y={zone.y}
      width={zone.w}
      height={zone.h}
      rx={zone.rx}
      {...(props as SVGProps<SVGRectElement>)}
    />
  );
}

function Silhouette({label, zones, stimulus}: {label: string; zones: Zone[]; stimulus: Record<string, number>}) {
  return (
    <figure className="pv-bodymap__figure">
      <svg viewBox="0 0 90 180" role="img" aria-label={`Силуэт ${label}: стимул мышц`} className="pv-bodymap__svg">
        {BODY_BASE.map((zone, index) =>
          zoneNode(zone, {fill: 'var(--ta-surface-2)', stroke: 'var(--ta-border)', strokeWidth: 1}, `${label}-base-${index}`),
        )}
        {zones.map(zone => {
          const value = stimulus[zone.muscle];
          const meta = (MUSCLE_META as Record<string, {label: string; color: string}>)[zone.muscle];
          if (!meta || value === undefined || value <= 0) return null;
          return zoneNode(zone, {fill: meta.color, opacity: 0.25 + 0.75 * (value / 100)}, `${label}-${zone.muscle}-${zone.x}`);
        })}
      </svg>
      <figcaption className="pv-bodymap__caption">{label}</figcaption>
    </figure>
  );
}

const CALC_TO_MUSCLE: Record<string, string> = {
  bench: 'bench-press',
  squat: 'squat',
  row: 'barbell-row',
  ohp: 'ohp',
  curl: 'standing-curl',
  dbPress: 'db-press',
  lateralRaise: 'lateral-raise',
  legPress: 'leg-press-high-foot',
  legExt: 'leg-extension',
  legCurl: 'leg-curl',
  gluteBridge: 'glute-bridge',
  pullUp: 'pull-up',
};

export function MuscleMap({selectedExercise}: {selectedExercise?: string}) {
  const exercises = MUSCLE_MAPS.exercises;
  const mapped = selectedExercise ? CALC_TO_MUSCLE[selectedExercise] : undefined;
  const [internalId, setInternalId] = useState(exercises[0]?.id ?? '');
  const [compareId, setCompareId] = useState<string | null>(null);
  // selectedExercise takes precedence; otherwise keep the user's manual pick
  const activeId =
    mapped && exercises.some(e => e.id === mapped) ? mapped : internalId;
  const active = useMemo(() => exercises.find(e => e.id === activeId) ?? exercises[0], [exercises, activeId]);

  if (!active) return null;

  const rows = [
    ...MUSCLE_ORDER.filter(id => active.stimulus[id] !== undefined),
    ...Object.keys(active.stimulus).filter(id => !MUSCLE_ORDER.includes(id)),
  ].sort((a, b) => active.stimulus[b] - active.stimulus[a]);
  const badge = sourceBadge(active.sources);

  return (
    <div className="pv-mmap">
      <div className="pv-mmap__switch" role="tablist" aria-label="Упражнение">
        {exercises.map((ex, index) => (
          <button
            key={ex.id}
            type="button"
            role="tab"
            aria-selected={ex.id === active.id}
            aria-label={`Показать карту стимула: ${ex.name}`}
            tabIndex={ex.id === active.id ? 0 : -1}
            className={`pv-mmap__chip${ex.id === active.id ? ' pv-mmap__chip--on' : ''}`}
            onClick={() => setInternalId(ex.id)}
            onKeyDown={event => {
              if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                event.preventDefault();
                const next = exercises[(index + 1) % exercises.length];
                if (next) setInternalId(next.id);
              } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                event.preventDefault();
                const prev = exercises[(index - 1 + exercises.length) % exercises.length];
                if (prev) setInternalId(prev.id);
              }
            }}>
            {ex.name}
          </button>
        ))}
      </div>

      <div className="pv-mmap__compare">
        <label className="pv-mmap__compare-label" htmlFor="pv-mmap-compare">
          Сравнить с:
        </label>
        <select
          id="pv-mmap-compare"
          className="pv-mmap__compare-select"
          value={compareId ?? ''}
          onChange={event => setCompareId(event.target.value || null)}>
          <option value="">— не сравнивать —</option>
          {exercises
            .filter(ex => ex.id !== active.id)
            .map(ex => (
              <option key={ex.id} value={ex.id}>
                {ex.name}
              </option>
            ))}
        </select>
      </div>

      <div className="pv-mmap__head">
        <h4 className="pv-mmap__name">{active.name}</h4>
        <span className={`pv-mmap__badge${badge === 'репо' ? ' pv-mmap__badge--repo' : ''}`}>{badge}</span>
      </div>
      <p className="pv-mmap__comment">{active.comment}</p>
      {EXERCISE_INSIGHTS[active.id] && (
        <div className="pv-mmap__insight">
          <p className="pv-mmap__insight-text">{EXERCISE_INSIGHTS[active.id].insight}</p>
          <p className="pv-mmap__insight-meta">
            <b>Роль:</b> {EXERCISE_INSIGHTS[active.id].role}
            {EXERCISE_INSIGHTS[active.id].compare ? ` · ${EXERCISE_INSIGHTS[active.id].compare}` : ''}
          </p>
          {EXERCISE_INSIGHTS[active.id].norm ? (
            <p className="pv-mmap__insight-norm">{EXERCISE_INSIGHTS[active.id].norm}</p>
          ) : null}
          <p className="pv-mmap__insight-source">{EXERCISE_INSIGHTS[active.id].source}</p>
        </div>
      )}
      {active.anthropometrySensitive && (
        <p className="pv-mmap__anthro">
          Антропометрия ({MUSCLE_MAPS.anthropometry.label}): {MUSCLE_MAPS.anthropometry.note}
        </p>
      )}

      <div className="pv-bodymap">
        <Silhouette label="Фронт" zones={FRONT_ZONES} stimulus={active.stimulus} />
        <Silhouette label="Тыл" zones={BACK_ZONES} stimulus={active.stimulus} />
      </div>

      <div className="pv-bars" role="img" aria-label={`Стимул мышц: ${active.name}`}>
        {rows.map(id => {
          const value = active.stimulus[id];
          const meta = (MUSCLE_META as Record<string, {label: string; color: string}>)[id];
          const label = (MUSCLE_EXTRA_LABELS as Record<string, string>)[id] ?? meta?.label ?? id;
          return (
            <div key={id} className="pv-bars__row">
              <span className="pv-bars__label">{label}</span>
              <span className="pv-bars__track">
                <span className="pv-bars__fill" style={{width: `${Math.max(value, 2)}%`, background: meta?.color ?? 'var(--ta-sec-01)'}} />
              </span>
              <span className="pv-bars__value">{value}</span>
            </div>
          );
        })}
      </div>

      {compareId && (() => {
        const other = exercises.find(e => e.id === compareId);
        if (!other) return null;
        const muscles = Array.from(new Set([...Object.keys(active.stimulus), ...Object.keys(other.stimulus)]))
          .filter(m => (active.stimulus[m] ?? 0) > 0 || (other.stimulus[m] ?? 0) > 0)
          .sort((a, b) => (other.stimulus[b] ?? 0) + (active.stimulus[b] ?? 0) - ((other.stimulus[a] ?? 0) + (active.stimulus[a] ?? 0)));
        return (
          <div className="pv-mmap__compare-block" aria-label={`Сравнение ${active.name} и ${other.name}`}>
            <h5 className="pv-mmap__compare-title">{active.name} vs {other.name}</h5>
            <div className="pv-bars">
              {muscles.map(id => {
                const a = active.stimulus[id] ?? 0;
                const b = other.stimulus[id] ?? 0;
                const meta = (MUSCLE_META as Record<string, {label: string; color: string}>)[id];
                const label = (MUSCLE_EXTRA_LABELS as Record<string, string>)[id] ?? meta?.label ?? id;
                return (
                  <div key={id} className="pv-bars__row pv-bars__row--compare">
                    <span className="pv-bars__label">{label}</span>
                    <span className="pv-bars__track">
                      <span className="pv-bars__fill" style={{width: `${Math.max(a, 2)}%`, background: meta?.color ?? 'var(--ta-sec-01)', opacity: 0.9}} />
                    </span>
                    <span className="pv-bars__value">{a} / {b}</span>
                  </div>
                );
              })}
            </div>
            <p className="pv-mmap__compare-hint">Значения: {active.name} / {other.name} (0–100).</p>
          </div>
        );
      })()}

      <p className="pv-mmap__scale">Шкала 0–100 — степень стимула мышцы в упражнении ({MUSCLE_MAPS.scale}).</p>
    </div>
  );
}````

### `src/components/PeriodizationChart.tsx`
````
import { useState, type CSSProperties, type KeyboardEvent } from 'react'
import type { ExerciseConfig, SavedExercise } from '../types'
import { usePeriodization, type PeriodWeek } from '../hooks/usePeriodization'

function formatWeight(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

function weightLabel(config: ExerciseConfig, week: PeriodWeek): string {
  if (!config.usesBodyWeight && !config.isPullup) return `${formatWeight(week.weight)} кг`
  return `${week.weight >= 0 ? '+' : ''}${formatWeight(week.weight)} кг`
}

function phaseHint(phase: PeriodWeek['phase']): string {
  if (phase === 'Deload') return 'восстановление'
  if (phase === 'Peak') return 'пик'
  if (phase === 'Intensification') return 'интенсификация'
  return 'накопление'
}

const TIP_WIDTH = 232
const TIP_HEIGHT = 78
const TIP_MARGIN = 16
const CHART_WIDTH = 800

export default function PeriodizationChart({
  config,
  result,
}: {
  config: ExerciseConfig
  result: SavedExercise
}) {
  const { weeks, phases, linePath, areaPath, viewBox, grid } = usePeriodization(config, result)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const active = activeIndex == null ? null : weeks[activeIndex]
  const tipX = active
    ? Math.max(TIP_MARGIN, Math.min(CHART_WIDTH - TIP_WIDTH - TIP_MARGIN, active.x - TIP_WIDTH / 2))
    : TIP_MARGIN

  const keyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setActiveIndex(null)
      return
    }
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const current = activeIndex ?? 0
    const delta = event.key === 'ArrowRight' ? 1 : -1
    setActiveIndex(Math.max(0, Math.min(weeks.length - 1, current + delta)))
  }

  return (
    <section className="ta-period" aria-label={`График периодизации, ${weeks.length} недель`}>
      <div className="ta-period__phases" aria-hidden="true">
        {phases.map((phase) => (
          <span
            key={phase.label}
            className="ta-period__phase"
            style={{
              flexGrow: phase.weeks,
              '--phase-color': `var(${phase.colorVar})`,
              '--phase-bg': `var(${phase.tintVar})`,
            } as CSSProperties}
          >
            {phase.label}
          </span>
        ))}
      </div>

      <div className="ta-period__scroll">
        <svg
          className="ta-period__svg"
          viewBox={viewBox}
          preserveAspectRatio="none"
          role="img"
          aria-labelledby="period-title period-desc"
        >
          <title id="period-title">График периодизации</title>
          <desc id="period-desc">
            8 недель: интенсивность в процентах и объём в повторениях. Неделя 5 — разгрузка.
          </desc>
          {grid.map((y) => <line key={y} className="ta-period__grid" x1="56" x2="744" y1={y} y2={y} />)}
          <text className="ta-period__axis" x="12" y="34">%</text>
          <text className="ta-period__axis" x="748" y="34">повт</text>
          <path className="ta-period__area" d={areaPath} />
          <path className="ta-period__line" d={linePath} pathLength={1} />
          {weeks.map((week, index) => (
            <g key={week.week}>
              <rect
                className={`ta-period__bar${activeIndex === index ? ' is-active' : ''}`}
                x={week.barX}
                y={week.barY}
                width="40"
                height={week.barHeight}
                style={{ animationDelay: `${index * 60}ms` }}
                onPointerEnter={() => setActiveIndex(index)}
                onPointerLeave={() => setActiveIndex(null)}
              />
              <circle
                className={`ta-period__point${activeIndex === index ? ' is-active' : ''}`}
                cx={week.x}
                cy={week.y}
                r="4"
                onPointerEnter={() => setActiveIndex(index)}
                onPointerLeave={() => setActiveIndex(null)}
              />
              <text className="ta-period__week-label" x={week.x} y="264" textAnchor="middle">{week.week}</text>
            </g>
          ))}
          {active && (
            <g className="ta-period__tip" transform={`translate(${tipX}, 14)`}>
              <line className="ta-period__cursor" x1={active.x - tipX} x2={active.x - tipX} y1="0" y2="228" />
              <rect width={TIP_WIDTH} height={TIP_HEIGHT} rx="10" />
              <text x="14" y="21">Неделя {active.week} · {active.phase}</text>
              <text x="14" y="42">{weightLabel(config, active)} · {active.sets} × {active.reps}</text>
              <text x="14" y="63">{active.totalReps} повт · {phaseHint(active.phase)}</text>
            </g>
          )}
        </svg>
      </div>

      <div className="ta-period__weeks" role="listbox" aria-label="Недели периода" tabIndex={0} onKeyDown={keyDown}>
        {weeks.map((week, index) => (
          <button
            key={week.week}
            id={`period-week-${week.week}`}
            className={`ta-period-week${activeIndex === index ? ' is-active' : ''}`}
            type="button"
            role="option"
            aria-selected={activeIndex === index}
            onFocus={() => setActiveIndex(index)}
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
          >
            <span>Нед {week.week}</span>
            <strong>{weightLabel(config, week)}</strong>
            <span>{week.sets} × {week.reps}</span>
            <span>{week.totalReps} повт</span>
            <em>{week.phase}</em>
          </button>
        ))}
      </div>
    </section>
  )
}
````

### `src/components/PlateDiagram.tsx`
````
import { memo, useId, useMemo, type CSSProperties } from 'react'
import { decomposePlates } from '@training/shared/utils/plates'

interface PlateDiagramProps {
  weight: number
  barWeight?: number
}

interface PlatePiece {
  weight: number
  x: number
  y: number
  width: number
  height: number
  side: 'left' | 'right'
  delay: number
}

function formatWeight(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2).replace(/0+$/, '').replace(/\.$/, '')
}

function plateToken(weight: number): string {
  return `--plate-${String(weight).replace('.', '_')}`
}

function plateHeight(weight: number): number {
  return Math.max(20, Math.min(48, 20 + (weight / 20) * 28))
}

function plateWidth(weight: number): number {
  return Math.max(7, Math.min(16, 7 + (weight / 20) * 9))
}

function buildPieces(plates: number[], side: 'left' | 'right'): PlatePiece[] {
  let offset = 0
  const collarX = side === 'left' ? 126 : 274
  return plates.map((weight, index) => {
    const width = plateWidth(weight)
    const height = plateHeight(weight)
    const x = side === 'left' ? collarX - offset - width : collarX + offset
    offset += width
    return { weight, x, y: 60 - height / 2, width, height, side, delay: index * 80 }
  })
}

export const PlateDiagram = memo(function PlateDiagram({
  weight,
  barWeight = 20,
}: PlateDiagramProps) {
  const titleId = useId()
  const result = useMemo(() => decomposePlates(weight, barWeight), [barWeight, weight])

  const pieces = useMemo(() => {
    if (!result.ok) return []
    return [...buildPieces(result.plates, 'left'), ...buildPieces(result.plates, 'right')]
  }, [result])

  // Unique plate weights used in this decomposition, heaviest first.
  // Each entry counts how many pairs of that weight sit on the bar so the
  // legend can read "25 кг · 2×" rather than just listing the colour twice.
  const usedPlates = useMemo(() => {
    if (!result.ok) return []
    const counts = new Map<number, number>()
    for (const w of result.plates) {
      counts.set(w, (counts.get(w) ?? 0) + 1)
    }
    return [...counts.entries()]
      .map(([weight, pairs]) => ({ weight, pairs }))
      .sort((a, b) => b.weight - a.weight)
  }, [result])

  const formula = result.ok
    ? result.plates.length
      ? `${formatWeight(result.barWeight)} + 2 × (${result.plates.map(formatWeight).join(' + ')}) = ${formatWeight(result.totalWeight)} кг`
      : `Только гриф · ${formatWeight(result.barWeight)} кг`
    : `Вес ${formatWeight(weight)} кг не раскладывается. Ближайший доступный: ${formatWeight(result.suggestion)} кг`

  return (
    <figure className="ta-calc-plates">
      <svg
        className="ta-calc-plates__svg"
        viewBox="0 0 400 120"
        role="img"
        aria-labelledby={`${titleId}-title ${titleId}-desc`}
      >
        <title id={`${titleId}-title`}>Состав штанги</title>
        <desc id={`${titleId}-desc`}>{formula}</desc>
        <rect className="ta-calc-plates__bar" x="52" y="57" width="296" height="6" rx="3" />
        <rect className="ta-calc-plates__sleeve" x="112" y="52" width="10" height="16" rx="3" />
        <rect className="ta-calc-plates__sleeve" x="278" y="52" width="10" height="16" rx="3" />
        {pieces.map((piece, index) => (
          <rect
            key={`${piece.side}-${index}-${piece.weight}`}
            className="ta-calc-plates__plate"
            x={piece.x}
            y={piece.y}
            width={piece.width}
            height={piece.height}
            rx="3"
            style={{
              '--plate-color': `var(${plateToken(piece.weight)})`,
              '--plate-offset': piece.side === 'left' ? '120px' : '-120px',
              animationDelay: `${piece.delay}ms`,
            } as CSSProperties}
          />
        ))}
        <text className="ta-calc-plates__bar-label" x="200" y="82" textAnchor="middle">
          {formatWeight(barWeight)} кг
        </text>
      </svg>
      {usedPlates.length > 0 && (
        <ul className="ta-calc-plates__legend" aria-label="Цвета блинов">
          {usedPlates.map(({ weight, pairs }) => (
            <li
              key={weight}
              className="ta-calc-plates__legend-item"
              style={{ '--plate-color': `var(${plateToken(weight)})` } as CSSProperties}
            >
              <span className="ta-calc-plates__legend-swatch" aria-hidden="true" />
              <span className="ta-calc-plates__legend-weight">{formatWeight(weight)} кг</span>
              <span className="ta-calc-plates__legend-pairs">{pairs}×2</span>
            </li>
          ))}
        </ul>
      )}
      <figcaption className="ta-calc-plates__formula">{formula}</figcaption>
    </figure>
  )
})
````

### `src/components/PullQuote.tsx`
````
import type { CSSProperties } from 'react'

interface PullQuoteProps {
  eyebrow: string
  figure: string
  caption: string
  color: string
  tint: string
}

export function PullQuote({
  eyebrow,
  figure,
  caption,
  color,
  tint,
}: PullQuoteProps) {
  const style: CSSProperties = {
    ['--ta-pq-color' as string]: color,
    ['--ta-pq-tint' as string]: tint,
  }
  return (
    <aside className="ta-pullquote" style={style} aria-label={caption}>
      <div className="ta-pullquote-eyebrow">{eyebrow}</div>
      <div className="ta-pullquote-figure">{figure}</div>
      <p className="ta-pullquote-cap">{caption}</p>
    </aside>
  )
}
````

### `src/components/RevealTimeline.tsx`
````
import {useScrollReveal} from '../hooks/useScrollReveal';

export interface TimelineNode {
  id: string;
  title: string;
  definition: string;
  pattern?: string;
  bullets?: readonly string[];
}

interface RevealTimelineProps {
  items: readonly TimelineNode[];
  asideEyebrow?: string;
  asideQuote?: string;
  asideNote?: string;
}

/**
 * Sequential rounded blocks (intro + step cards). Used by mTOR + special methods + basics groups.
 * Why: vertical stack reads top→bottom; optional intro for section framing.
 */
export function RevealTimeline({items, asideEyebrow, asideQuote, asideNote}: RevealTimelineProps) {
  const {ref, isVisible} = useScrollReveal<HTMLDivElement>({
    rootMargin: '0px 0px -20% 0px',
  });
  const showIntro = Boolean(asideQuote);

  return (
    <div ref={ref} className={`ta-timeline${isVisible ? ' is-visible' : ''}`}>
      {showIntro ? (
        <header className="ta-timeline-intro">
          {asideEyebrow ? <span className="ta-timeline-intro-eyebrow">{asideEyebrow}</span> : null}
          <p className="ta-timeline-intro-quote">{asideQuote}</p>
          {asideNote ? <p className="ta-timeline-intro-note">{asideNote}</p> : null}
        </header>
      ) : null}

      <ol className="ta-timeline-list">
        {items.map((item, index) => (
          <TimelineNodeCard key={item.id} item={item} index={index} parentVisible={isVisible} />
        ))}
      </ol>
    </div>
  );
}

function TimelineNodeCard({
  item,
  index,
  parentVisible,
}: {
  item: TimelineNode;
  index: number;
  parentVisible: boolean;
}) {
  const {ref, isVisible} = useScrollReveal<HTMLLIElement>({
    rootMargin: '0px 0px -15% 0px',
  });
  const show = isVisible || parentVisible;
  const step = String(index + 1).padStart(2, '0');

  return (
    <li
      ref={ref}
      className={`ta-timeline-item${show ? ' is-visible' : ''}`}
      style={{transitionDelay: `${Math.min(index, 8) * 60}ms`}}>
      <article className="ta-timeline-card">
        <div className="ta-timeline-card-head">
          <span className="ta-timeline-step" aria-hidden="true">
            {step}
          </span>
          <h3 className="ta-timeline-card-title">{item.title}</h3>
        </div>

        <div className="ta-timeline-block">
          <p className="ta-timeline-label">Определение</p>
          <p className="ta-timeline-card-def">{item.definition}</p>
        </div>

        {item.pattern ? (
          <div className="ta-timeline-block ta-timeline-block--pattern">
            <p className="ta-timeline-label">Схема</p>
            <p className="ta-timeline-card-pattern">{item.pattern}</p>
          </div>
        ) : null}

        {item.bullets && item.bullets.length > 0 ? (
          <div className="ta-timeline-block">
            <p className="ta-timeline-label">Как применять</p>
            <ul className="ta-timeline-bullets">
              {item.bullets.map(bullet => (
                <li key={bullet} className="ta-timeline-bullet">
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </article>
    </li>
  );
}
````

### `src/components/SectionBlock.tsx`
````
import type {ReactNode} from 'react';
import {useScrollReveal} from '../hooks/useScrollReveal';

interface SectionBlockProps {
  num: string;
  title: string;
  children: ReactNode;
  variant?: 'legacy' | 'apple';
  className?: string;
  titleId?: string;
}

export function SectionBlock({
  num,
  title,
  children,
  variant = 'legacy',
  className,
  titleId,
}: SectionBlockProps) {
  const {ref, isVisible} = useScrollReveal<HTMLElement>();
  if (variant === 'apple') {
    return (
      <section
        ref={ref}
        className={`ta-section ta-calc-section reveal-section${isVisible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}>
        <div className="ta-section-inner ta-calc-section__inner">
          <header className="ta-section-head ta-calc-section__head">
            <span className="ta-section-pill ta-calc-section__pill" aria-hidden="true">
              {num}
            </span>
            <h2 id={titleId} className="ta-section-title ta-calc-section__title">
              {title}
            </h2>
          </header>
          <div className="ta-calc-section__body">{children}</div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className={`theory-section reveal-section${isVisible ? ' is-visible' : ''}`}>
      <div className="theory-section-header">
        <div className="theory-section-pill">{num}</div>
        <h2 className="theory-section-title">{title}</h2>
      </div>
      <div className="theory-section-body">{children}</div>
    </section>
  );
}

export function NoteBox({
  children,
  variant = 'legacy',
}: {
  children: ReactNode;
  variant?: 'legacy' | 'apple';
}) {
  return <div className={variant === 'apple' ? 'ta-calc-note' : 'theory-note-box'}>{children}</div>;
}
````

### `src/components/SpecsTables.tsx`
````
import type { CSSProperties } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export interface PercentRow {
  pct: string
  reps: string
  zone: string
  color: string
  /** 0–1, visual bar width */
  scale: number
}

export interface RpeRow {
  rpe: string
  reserve: string
  desc: string
  color: string
}

interface SpecsTablesProps {
  percentRows: readonly PercentRow[]
  rpeRows: readonly RpeRow[]
}

export function SpecsTables({ percentRows, rpeRows }: SpecsTablesProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({
    rootMargin: '0px 0px -15% 0px',
  })

  return (
    <div ref={ref} className={`ta-specs${isVisible ? ' is-visible' : ''}`}>
      <div className="ta-specs-card">
        <div className="ta-specs-card-head">
          <span className="ta-specs-card-eyebrow">Intensity</span>
          <h3 className="ta-specs-card-title">% от 1ПМ и зоны</h3>
        </div>

        <div
          className="ta-bar-list"
          role="table"
          aria-label="Процент от 1ПМ, повторения и зоны"
        >
          <div className="ta-bar-row" role="row" style={{ borderBottomColor: 'rgba(255,255,255,0.08)' }}>
            <span className="ta-bar-label" style={{ color: 'var(--ta-text-muted)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase' }}>% ПМ</span>
            <span style={{ color: 'var(--ta-text-muted)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Повторения
            </span>
            <span className="ta-bar-zone" style={{ color: 'var(--ta-text-muted)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Зона
            </span>
          </div>
          {percentRows.map((row) => {
            const style: CSSProperties = {
              ['--ta-bar-color' as string]: row.color,
              ['--ta-bar-scale' as string]: row.scale,
            }
            return (
              <div key={row.pct} className="ta-bar-row" role="row" style={style}>
                <span className="ta-bar-label" role="cell">{row.pct}</span>
                <div className="ta-bar-track" role="cell" aria-label={`${row.reps} повторений`}>
                  <div className="ta-bar-fill" />
                </div>
                <span className="ta-bar-zone" role="cell" aria-label={`${row.reps} повторений, ${row.zone}`}>
                  <span className="ta-bar-reps">{row.reps}</span>
                  <span className="ta-bar-zone-label">{row.zone}</span>
                </span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="ta-specs-card">
        <div className="ta-specs-card-head">
          <span className="ta-specs-card-eyebrow">Effort</span>
          <h3 className="ta-specs-card-title">Шкала RPE</h3>
        </div>

        <div className="ta-rpe" role="table" aria-label="Шкала RPE">
          {rpeRows.map((row) => {
            const style: CSSProperties = {
              ['--ta-rpe-color' as string]: row.color,
            }
            return (
              <div key={row.rpe} className="ta-rpe-row" role="row" style={style}>
                <span className="ta-rpe-num" role="cell">{row.rpe}</span>
                <span className="ta-rpe-reserve" role="cell">
                  {row.reserve}
                </span>
                <span className="ta-rpe-desc" role="cell">{row.desc}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
````

### `src/components/StaggerGrid.tsx`
````
import type { CSSProperties, ReactNode } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export interface StaggerGridProps {
  children: ReactNode
  className?: string
  threshold?: number
  rootMargin?: string
  baseDelayMs?: number
  style?: CSSProperties
}

export function StaggerGrid({
  children,
  className = '',
  threshold  = 0,
  rootMargin = '0px 0px -15% 0px',
  baseDelayMs,
  style,
}: StaggerGridProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ threshold, rootMargin })

  const mergedStyle: CSSProperties = {
    ...style,
    ...(baseDelayMs !== undefined
      ? ({ '--stagger-base-delay': `${baseDelayMs}ms` } as CSSProperties)
      : {}),
  }

  return (
    <div
      ref={ref}
      style={mergedStyle}
      className={`stagger-grid${isVisible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
    >
      {children}
    </div>
  )
}
````

### `src/components/StrengthFormulaSection.tsx`
````
import {
  PRIORITY_ORDER,
  STRENGTH_AUTOREG_CHECKLIST,
  STRENGTH_BICEPS_NOTE,
  STRENGTH_FACTOR_TIERS,
  STRENGTH_FORMULA_OVERVIEW,
  STRENGTH_PROTOCOL_STEPS,
  STRENGTH_SCIENCE_CARDS,
  STRENGTH_WARMUP_STACK,
  STRENGTH_WAVE_PHASES,
  type PriorityLevel,
  type StrengthScienceCard,
} from '@training/shared/data/strength-formula';
import type {ReactNode} from 'react';
import {TierPyramid, type TierEntry} from './TierPyramid';

const INTERNAL_NAV = [
  {id: 'principles', label: 'Принципы'},
  {id: 'wave', label: 'Волна'},
  {id: 'warmup', label: 'Разминка'},
  {id: 'autoreg', label: 'Авторегуляция'},
  {id: 'science', label: 'Наука'},
] as const;

const LEVEL_LABELS: Record<PriorityLevel, string> = {
  foundation: 'Фундамент',
  optimization: 'Оптимизация',
  tuning: 'Тюнинг',
  advanced: 'Только опытным',
  remove: 'Убрать',
};

const AUTOREG_COLUMNS = [
  {id: 'before', title: 'До', items: STRENGTH_AUTOREG_CHECKLIST.before},
  {id: 'during', title: 'Во время', items: STRENGTH_AUTOREG_CHECKLIST.during},
  {id: 'after', title: 'После', items: STRENGTH_AUTOREG_CHECKLIST.after},
] as const;

const FORMULA_OPERATORS = ['×', '×', '×', '−'] as const;

const FORMULA_PARTS = [...STRENGTH_FORMULA_OVERVIEW.formulaParts].sort(
  (a, b) => a.visualOrder - b.visualOrder,
);

const PRIORITY_FACTORS = [...STRENGTH_FACTOR_TIERS].sort(
  (a, b) => PRIORITY_ORDER[a.level] - PRIORITY_ORDER[b.level],
);

/** Same card language as Tier List: badge + chips + readable note. */
const PRIORITY_TIERS: readonly TierEntry[] = PRIORITY_FACTORS.map(tier => ({
  tier: tier.rank.replace('-TIER', ''),
  color: tier.color,
  textColor: tier.textColor,
  label: `${LEVEL_LABELS[tier.level]}: ${tier.plainLabel}`,
  items: tier.keyParameters,
  note: `${tier.detail} ${tier.action}`,
}));

const SCIENCE_CARD_GROUPS = Array.from(
  STRENGTH_SCIENCE_CARDS.reduce((groups, card) => {
    const currentGroup = groups.get(card.group) ?? [];
    currentGroup.push(card);
    groups.set(card.group, currentGroup);
    return groups;
  }, new Map<string, StrengthScienceCard[]>()),
);

function groupStorageId(group: string) {
  return (
    group
      .toLowerCase()
      .replace(/[^a-zа-я0-9]+/gi, '-')
      .replace(/^-|-$/g, '') || 'science'
  );
}

function StrengthBlock({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="ta-strength-block" aria-labelledby={`${id}-heading`}>
      <div className="ta-strength-block__head">
        <span className="ta-strength-eyebrow">{eyebrow}</span>
        <h3 id={`${id}-heading`} className="ta-strength-block__title">
          {title}
        </h3>
      </div>
      {children}
    </section>
  );
}

function InfoRow({label, value}: {label: string; value: string}) {
  return (
    <div className="ta-strength-info-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function ScienceDetailsGroup({
  group,
  cards,
}: {
  group: string;
  cards: StrengthScienceCard[];
}) {
  const contentId = `strength-science-${groupStorageId(group)}`;

  return (
    <details className="ta-strength-science-group">
      <summary
        className="ta-strength-science-group__summary"
        aria-controls={contentId}>
        <span className="ta-strength-science-group__title">{group}</span>
        <span className="ta-strength-science-group__count">
          {cards.length} {cards.length === 1 ? 'карточка' : 'карточек'}
        </span>
      </summary>

      <div id={contentId} className="ta-strength-science-group__content">
        <div className="ta-strength-science-group__inner">
          {cards.map(card => (
            <article key={card.id} className="ta-strength-science-card">
              <div className="ta-strength-science-card__meta">
                <span>{card.category}</span>
                <span>Diff {card.difficulty}/3</span>
              </div>
              <h4 className="ta-strength-science-card__question">{card.question}</h4>
              <p className="ta-strength-copy">{card.answer}</p>
              <p className="ta-strength-science-card__apply">
                <strong>Как применить:</strong> {card.application}
              </p>
              <footer className="ta-strength-science-card__source">
                <span>{card.source}</span>
                <span>{card.tags.map(tag => `#${tag}`).join(' ')}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </details>
  );
}

export function StrengthFormulaSection() {
  return (
    <div className="ta-strength">
      <section className="ta-strength-hero" aria-labelledby="strength-system-heading">
        <span className="ta-strength-eyebrow">Формула</span>
        <h3 id="strength-system-heading" className="ta-strength-title">
          Сила — это система
        </h3>
        <p className="ta-strength-lede">{STRENGTH_FORMULA_OVERVIEW.thesis}</p>

        <div
          className="ta-strength-formula"
          aria-label="Формула силы: специфичность умножить на тяжёлые экспозиции, умножить на восстановление, умножить на качество повторений, минус лишняя усталость">
          {FORMULA_PARTS.map((part, index) => (
            <span key={part.id} className="ta-strength-formula__pair">
              <span
                className="ta-strength-formula__term"
                data-part={part.id}
                data-tone={part.tone}
                title={part.hint}>
                {part.label}
              </span>
              {FORMULA_OPERATORS[index] ? (
                <span
                  className="ta-strength-formula__op"
                  data-op={FORMULA_OPERATORS[index] === '−' ? 'minus' : 'multiply'}
                  aria-hidden="true">
                  {FORMULA_OPERATORS[index]}
                </span>
              ) : null}
            </span>
          ))}
        </div>

        <div className="ta-strength-hero__footer">
          <div className="ta-strength-chip-row" aria-label="Пример исходных данных">
            {STRENGTH_FORMULA_OVERVIEW.parameters.map(item => (
              <span key={item} className="ta-strength-chip">
                {item}
              </span>
            ))}
          </div>
          <div className="ta-strength-meta-pair">
            <span>Логика</span>
            <strong>{STRENGTH_FORMULA_OVERVIEW.logic}</strong>
          </div>
        </div>
      </section>

      <nav className="ta-strength-nav" aria-label="Разделы главы Формула силы">
        {INTERNAL_NAV.map(item => (
          <a key={item.id} className="ta-strength-nav__link" href={`#${item.id}`}>
            {item.label}
          </a>
        ))}
      </nav>

      <StrengthBlock id="principles" eyebrow="Приоритеты" title="Что двигает силу первым">
        <TierPyramid tiers={PRIORITY_TIERS} />
      </StrengthBlock>

      <StrengthBlock id="wave" eyebrow="Периодизация" title="8-недельная волна">
        <div className="ta-strength-wave">
          <div className="ta-strength-wave__rail" aria-hidden="true">
            <span />
          </div>
          <ol className="ta-strength-wave__phases">
            {STRENGTH_WAVE_PHASES.map(phase => (
              <li key={phase.id} className="ta-strength-wave__phase" data-phase={phase.id}>
                <header className="ta-strength-wave__head">
                  <span className="ta-strength-wave__weeks">Недели {phase.weeks}</span>
                  <h4>{phase.phase}</h4>
                </header>
                <p className="ta-strength-wave__goal">{phase.goal}</p>
                <dl className="ta-strength-wave__meta">
                  <InfoRow label="Интенсивность" value={phase.intensity} />
                  <InfoRow label="Схема" value={phase.scheme} />
                  <InfoRow label="Объём" value={phase.volume} />
                  <InfoRow label="Стоп-правило" value={phase.stopRule} />
                </dl>
                <p className="ta-strength-copy">{phase.focus}</p>
              </li>
            ))}
          </ol>
        </div>

        <aside className="ta-strength-note" aria-label="Примечание по объёму бицепса">
          <span>Отдельно</span>
          <p>{STRENGTH_BICEPS_NOTE}</p>
        </aside>
      </StrengthBlock>

      <StrengthBlock id="warmup" eyebrow="Подготовка" title="Разминка как лестница">
        <ul className="ta-strength-ladder" role="list">
          {STRENGTH_WARMUP_STACK.map(step => (
            <li
              key={step.stage}
              className={`ta-strength-ladder__step${step.isWorkSet ? ' is-working' : ''}`}>
              <span className="ta-strength-ladder__stage">{step.stage}</span>
              <span className="ta-strength-ladder__weight">{step.weight || '\u00a0'}</span>
              <span className="ta-strength-ladder__goal">{step.goal}</span>
              <span className="ta-strength-ladder__rest">{step.rest || '\u00a0'}</span>
              <span className="ta-strength-ladder__reps">{step.reps} повт</span>
              {step.isWorkSet ? (
                <span className="ta-strength-ladder__badge">Рабочий подход</span>
              ) : null}
            </li>
          ))}
        </ul>
        <p className="ta-strength-note ta-strength-note--compact">
          Вес округляется вверх к ближайшим 2,5 кг: {STRENGTH_FORMULA_OVERVIEW.rounding}.
        </p>
        <p className="ta-strength-note ta-strength-note--compact" style={{ marginTop: '8px' }}>
          💡 За сессию обычно достаточно 1–2 качественных тяжёлых прямых подходов в упражнении;
          объём добирается back-off подходами.
        </p>
      </StrengthBlock>

      <StrengthBlock id="autoreg" eyebrow="Контроль нагрузки" title="Авторегуляция без героизма">
        <div className="ta-strength-autoreg">
          {AUTOREG_COLUMNS.map(column => (
            <section
              key={column.id}
              className="ta-strength-autoreg__column"
              aria-labelledby={`autoreg-${column.id}`}>
              <h4 id={`autoreg-${column.id}`}>{column.title}</h4>
              <ul role="list">
                {column.items.map(item => (
                  <li key={item} className="ta-strength-autoreg__item">
                    <span className="ta-strength-autoreg__check" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="ta-strength-protocol" aria-label="Протокол запуска">
          {STRENGTH_PROTOCOL_STEPS.map(step => (
            <article key={step.step} className="ta-strength-protocol__step">
              <span>{step.step}</span>
              <h4>{step.title}</h4>
              {step.description ? <p>{step.description}</p> : null}
              {step.bullets ? (
                <ul role="list">
                  {step.bullets.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </StrengthBlock>

      <StrengthBlock id="science" eyebrow="Доказательная база" title="Научные карточки">
        <div className="ta-strength-science">
          {SCIENCE_CARD_GROUPS.map(([group, cards]) => (
            <ScienceDetailsGroup
              key={group}
              group={group}
              cards={cards}
            />
          ))}
        </div>
      </StrengthBlock>
    </div>
  );
}
````

### `src/components/TendonProtocolSection.tsx`
````
import {TENDON_PROTOCOL_CONCEPTS} from '../data/theory';
import {RevealTimeline, type TimelineNode} from './RevealTimeline';

const TENDON_NODES: TimelineNode[] = TENDON_PROTOCOL_CONCEPTS.map(c => ({
  id: c.id,
  title: c.title,
  definition: c.definition,
  pattern: c.pattern,
  bullets: [...c.bullets],
}));

/**
 * Tendons protocol as sequential textbook cards (definition → scheme → practice).
 * Why: thin bullet list hid the central cue — isometric hold 3–6 s under heavy load.
 */
export function TendonProtocolSection() {
  return (
    <RevealTimeline
      items={TENDON_NODES}
      asideEyebrow="Статическая работа"
      asideQuote="Тяжёлый вес + удержание 3–6 секунд в пике момента силы."
      asideNote="Изометрия на контролируемых 85–90% ПМ даёт сухожилию рабочую деформацию. Ориентир — качество удержания и TUT, не отказ."
    />
  );
}
````

### `src/components/TierPyramid.tsx`
````
import type {CSSProperties} from 'react';
import {useScrollReveal} from '../hooks/useScrollReveal';

export interface TierEntry {
  tier: string;
  color: string;
  /** Contrast color for the badge glyph on `color` fill (see SUPPLEMENT_TIERS.textColor). */
  textColor?: string;
  label: string;
  items: readonly string[];
  note: string;
}

interface TierPyramidProps {
  tiers: readonly TierEntry[];
}

export function TierPyramid({tiers}: TierPyramidProps) {
  const {ref, isVisible} = useScrollReveal<HTMLDivElement>({
    rootMargin: '0px 0px -10% 0px',
  });

  return (
    <div
      ref={ref}
      className={`ta-pyramid stagger-grid${isVisible ? ' is-visible' : ''}`}
      style={{['--stagger-base-delay' as string]: '70ms'} as CSSProperties}>
      {tiers.map(tier => {
        const style: CSSProperties = {
          ['--ta-tier-color' as string]: tier.color,
          ['--ta-tier-tint' as string]: hexToRgba(tier.color, 0.14),
          ...(tier.textColor ? {['--ta-tier-badge-fg' as string]: tier.textColor} : {}),
        };
        return (
          <article key={tier.tier} className={`ta-tier ta-tier--${tier.tier}`} style={style}>
            <div className="ta-tier-badge" aria-hidden="true">
              {tier.tier}
            </div>
            <div className="ta-tier-content">
              <h3 className="ta-tier-label">{tier.label}</h3>
              <div className="ta-tier-chips">
                {tier.items.map(item => (
                  <span key={item} className="ta-tier-chip">
                    {item}
                  </span>
                ))}
              </div>
              <p className="ta-tier-note">{tier.note}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
````

### `src/components/TimelineConnector.tsx`
````
import type { CSSProperties, ReactNode } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export interface TimelineConnectorProps {
  children: ReactNode
  className?: string
  gradient?: string
}

export function TimelineConnector({
  children,
  className = '',
  gradient,
}: TimelineConnectorProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({
    threshold:  0,
    rootMargin: '0px 0px -20% 0px',
  })

  const style: CSSProperties | undefined = gradient
    ? ({ '--timeline-gradient': gradient } as CSSProperties)
    : undefined

  return (
    <div
      ref={ref}
      style={style}
      className={`timeline-connector${isVisible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
    >
      {children}
    </div>
  )
}
````

### `src/components/Top3Podium.tsx`
````
import type {CSSProperties} from 'react';
import {StaggerGrid} from './StaggerGrid';

export interface PodiumEntry {
  id: string;
  num: string;
  rank: 1 | 2 | 3;
  color: string;
  name: string;
  dose: string;
  definition: string;
  pattern: string;
  bullets: readonly string[];
}

interface Top3PodiumProps {
  items: readonly PodiumEntry[];
}

/**
 * Top-3 supplements as sequential textbook cards (not a decorative podium grid).
 * Why: each topic needs definition → pattern → limits, readable at ≥16px on mobile.
 */
export function Top3Podium({items}: Top3PodiumProps) {
  const ordered = [...items].sort((a, b) => a.rank - b.rank);

  return (
    <StaggerGrid className="ta-podium" baseDelayMs={80}>
      {ordered.map(item => {
        const style: CSSProperties = {
          ['--ta-podium-color' as string]: item.color,
          ['--ta-podium-tint' as string]: hexToRgba(item.color, 0.12),
        };
        return (
          <article
            key={item.id}
            className={`ta-podium-card is-rank-${item.rank}`}
            style={style}
            aria-labelledby={`podium-${item.id}-title`}>
            <span className="ta-podium-watermark" aria-hidden="true">
              {item.num}
            </span>
            <header className="ta-podium-head">
              <span className="ta-podium-rank">
                {item.num} · приоритет {item.rank}
              </span>
              <h3 id={`podium-${item.id}-title`} className="ta-podium-name">
                {item.name}
              </h3>
              <p className="ta-podium-dose">{item.dose}</p>
            </header>

            <div className="ta-podium-block">
              <p className="ta-podium-label">Основные понятия</p>
              <p className="ta-podium-def">{item.definition}</p>
            </div>

            <div className="ta-podium-block ta-podium-block--pattern">
              <p className="ta-podium-label">Суть</p>
              <p className="ta-podium-pattern">{item.pattern}</p>
            </div>

            <div className="ta-podium-block">
              <p className="ta-podium-label">Уточнения</p>
              <ul className="ta-podium-bullets">
                {item.bullets.map(bullet => (
                  <li key={bullet} className="ta-podium-bullet">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}
    </StaggerGrid>
  );
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
````

### `src/components/TrainingDayCard.tsx`
````
import {useState, type FocusEvent} from 'react';
import {CATALOG_EXERCISES, TYPE_LABELS} from '../data/exercises';
import {EXERCISES_V3} from '@training/shared/program/v3';
import {PlateDiagram} from './PlateDiagram';
import {PairStack} from './training/PairStack';
import '../styles/components/training/stack.css';
import type {ExerciseConfig, TrainingDayDef} from '../types';
import type {Block} from '@training/shared/types';
import type {TrainingExerciseRow} from '../utils/training';
import {calcWarmupSets} from '../utils/calc';
import {buildLinearWorkingSets, buildPyramid} from '@training/shared/utils/pyramid';
import {buildClusterSets} from '@training/shared/utils/cluster';
import {autoPairDay} from '@training/shared/utils/pair-engine';
import {intensityTone, clusterAllowed} from '@training/shared/utils/intensity';

/** Which working-set row currently drives the plate diagram (pyramid ≠ one static kg). */
type PlateFocus = {key: string; weight: number};

function formatWeight(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function barWeightForType(type: 'A' | 'B' | 'C' | 'D'): number {
  return type === 'B' ? 10 : 20;
}

function loadNoteForExercise(config: ExerciseConfig | undefined): string {
  if (!config) return 'Это упражнение: схема блинов не применяется.';

  if (config.usesBodyWeight) {
    return 'Для упражнений с весом тела рабочая нагрузка показана как доп. вес к весу тела.';
  }

  if (config.type === 'D') {
    return `${TYPE_LABELS[config.type]}: подбери удобное положение. Амплитуда не слишком большая и не слишком маленькая; идеально — 90–120 градусов.`;
  }

  return `${TYPE_LABELS[config.type]}: схема блинов не применяется.`;
}

function exerciseConfigForKey(key: string): ExerciseConfig | undefined {
  const catalog = CATALOG_EXERCISES[key];
  if (catalog) return catalog;

  const v3 = EXERCISES_V3[key];
  if (!v3) return undefined;

  const step = v3.step > 0 ? v3.step : 2.5;
  return {
    name: v3.name,
    type: (step >= 2.5 ? 'A' : 'C') as 'A' | 'B' | 'C' | 'D',
    step,
    warmupStep: step,
    primaryMuscle: v3.primaryMuscle,
    percentages: [],
    weekSchemes: [],
    usesBodyWeight: Boolean(v3.isPullup),
    isPullup: Boolean(v3.isPullup),
  };
}

function formatDisplayWeight(ex: TrainingExerciseRow, hideWeights: boolean): string {
  if (ex.loadHint && ex.weight <= 0) return ex.loadHint;
  if (hideWeights || ex.weight <= 0) return '—';
  if (ex.usesBodyWeight && ex.extraWeight != null) {
    return ex.extraWeight >= 0 ? `+${ex.extraWeight.toFixed(1)}` : ex.extraWeight.toFixed(1);
  }
  return ex.weight.toFixed(1);
}

function schemeLabel(ex: TrainingExerciseRow): string {
  if (ex.progressionMode === 'pyramid') {
    return '↓ пирамида';
  }
  if (ex.scheme.sets !== 4) {
    return `${ex.scheme.sets} × ${ex.scheme.reps}`;
  }
  return `${ex.scheme.sets} × ${ex.scheme.reps}`;
}

function workingSetWeightLabel(
  set: {weight: number},
  ex: TrainingExerciseRow,
  hideWeights: boolean,
): string {
  if (hideWeights) return '—';
  if (ex.usesBodyWeight && ex.extraWeight != null) {
    const extra = ex.extraWeight + (set.weight - ex.weight);
    if (!Number.isFinite(extra)) return '—';
    return extra >= 0 ? `+${extra.toFixed(1)}` : extra.toFixed(1);
  }
  if (!(set.weight > 0) || !Number.isFinite(set.weight)) return '—';
  return formatWeight(set.weight);
}

function WorkingSetItem({
  setKey,
  set,
  ex,
  hideWeights,
  interactive,
  isActive,
  onPreview,
  onClearPreview,
  onSelect,
}: {
  setKey: string;
  set: {set: number; weight: number; reps: number};
  ex: TrainingExerciseRow;
  hideWeights: boolean;
  interactive: boolean;
  isActive: boolean;
  onPreview: (focus: PlateFocus) => void;
  onClearPreview: () => void;
  onSelect: (focus: PlateFocus) => void;
}) {
  const label = workingSetWeightLabel(set, ex, hideWeights);
  const itemClass = [
    'training-working-sets__item',
    isActive ? 'is-active' : '',
    interactive ? 'is-interactive' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span className="training-working-sets__set">#{set.set}</span>
      <span className="training-working-sets__weight u-num">{label} кг</span>
      <span className="training-working-sets__reps u-num">{set.reps} повт</span>
    </>
  );

  if (!interactive) {
    return <li className={itemClass}>{content}</li>;
  }

  const focus: PlateFocus = {key: setKey, weight: set.weight};

  const clearIfLeftWorkingSets = (event: FocusEvent<HTMLButtonElement>) => {
    const related = event.relatedTarget;
    if (related instanceof HTMLElement && related.closest('.training-working-sets')) {
      return;
    }
    onClearPreview();
  };

  return (
    <li className="training-working-sets__slot">
      <button
        type="button"
        className={itemClass}
        aria-pressed={isActive}
        aria-label={`Подход ${set.set}: ${label} кг, ${set.reps} повторений. Показать схему блинов.`}
        onMouseEnter={() => onPreview(focus)}
        onFocus={() => onPreview(focus)}
        onBlur={clearIfLeftWorkingSets}
        onClick={() => onSelect(focus)}>
        {content}
      </button>
    </li>
  );
}

export default function TrainingDayCard({
  dayDef,
  weekIndex,
  exercises,
  isPreview,
  hideWeights,
  variant = 'default',
  blocks: blocksProp,
  persistedBlocks,
  onSetModeChange,
  onRemoveExercise,
}: {
  dayDef: TrainingDayDef;
  weekIndex: number;
  exercises: TrainingExerciseRow[];
  isPreview?: boolean;
  hideWeights?: boolean;
  variant?: 'default' | 'split-preview';
  blocks?: Block[];
  persistedBlocks?: Block[];
  onSetModeChange?: (dayNumber: number, blockId: string, setMode: 'linear' | 'pyramid' | 'cluster', cluster?: {miniReps: number; intraRestSec: number}) => void;
  onRemoveExercise?: (exerciseKey: string, dayNumber: number) => void;
}) {
  const [openExerciseKey, setOpenExerciseKey] = useState<string | null>(null);
  const [plateHovered, setPlateHovered] = useState<PlateFocus | null>(null);
  const [plateLocked, setPlateLocked] = useState<PlateFocus | null>(null);

  const cardClass = [
    'training-card',
    isPreview ? 'training-card-preview' : '',
    variant === 'split-preview' ? 'training-card--split-preview' : '',
  ]
    .filter(Boolean)
    .join(' ');

  // Блоки дня: готовые (blocksOfDay) или автопары + сохранённые режимы.
  const autoBlocks = autoPairDay(exercises.map(e => e.key));
  const mergedBlocks = autoBlocks.map(b => {
    const saved = persistedBlocks?.find(p => p.id === b.id);
    return saved ? {...b, setMode: saved.setMode ?? b.setMode, cluster: saved.cluster ?? b.cluster} : b;
  });
  const blocks = blocksProp ?? mergedBlocks;

  return (
    <div className={cardClass}>
      <div className="training-card-head">
        <span className="training-card-day">День {dayDef.dayNumber}</span>
        {dayDef.name.trim() !== `День ${dayDef.dayNumber}` ? (
          <span className="training-card-name">{dayDef.name}</span>
        ) : (
          <span className="training-card-name" aria-hidden="true" />
        )}
        <span className="training-card-week">Нед {weekIndex + 1}</span>
      </div>

      <div className="training-stacks">
        {blocks.map(block => {
          const blockExercises = block.exerciseKeys
            .map(k => exercises.find(e => e.key === k))
            .filter(Boolean) as TrainingExerciseRow[];

          const blockPct = blockExercises.length > 0
            ? Math.max(...blockExercises.map(e => e.intensityPct ?? 75))
            : 75;
          const tone = intensityTone(blockPct);
          const clusterOk = clusterAllowed(blockPct);
          const mode = block.setMode ?? 'linear';

          return (
            <PairStack key={block.id} block={block} tone={tone} meta={block.type === 'pair' ? `пара · ${blockExercises.length} упр. · ${Math.round(blockPct)}%` : `одиночное · ${Math.round(blockPct)}%`}>
              {blockExercises.map(ex => {
                const config = exerciseConfigForKey(ex.key);
                const isOpen = openExerciseKey === ex.key;
                const displayWeight = formatDisplayWeight(ex, !!hideWeights);
                const barWeight = config ? barWeightForType(config.type) : 20;
                const canShowPlates =
                  !!config && !config.usesBodyWeight && (config.type === 'A' || config.type === 'B');
                const warmups = config
                  ? calcWarmupSets(ex.warmupTopWeight, config).map(set => ({
                      ...set,
                      weight: canShowPlates ? Math.max(set.weight, barWeight) : set.weight,
                    }))
                  : [];
                const isPyramid = ex.progressionMode === 'pyramid';
                const computedPyramidSets = config
                  ? buildPyramid(
                      {
                        targetWeight: ex.weight,
                        targetSets: ex.scheme.sets,
                        targetReps: ex.scheme.reps,
                        type: 'descending',
                        rpeBase: 8,
                      },
                      config,
                    ).workingSets
                  : [];
                const plateFocus = plateHovered ?? plateLocked;
                const plateWeight = plateFocus?.weight ?? ex.warmupTopWeight;
                const clearPlatePreview = () => setPlateHovered(null);
                const previewPlate = (focus: PlateFocus) => setPlateHovered(focus);
                const selectPlate = (focus: PlateFocus) => {
                  setPlateLocked(focus);
                  setPlateHovered(null);
                };
                const toggleExercise = () => {
                  setOpenExerciseKey(isOpen ? null : ex.key);
                  setPlateHovered(null);
                  setPlateLocked(null);
                };
                const renderWorkingSet = (
                  set: {set: number; weight: number; reps: number},
                  setKey: string,
                ) => (
                  <WorkingSetItem
                    key={setKey}
                    setKey={setKey}
                    set={set}
                    ex={ex}
                    hideWeights={!!hideWeights}
                    interactive={canShowPlates && !hideWeights && set.weight > 0}
                    isActive={plateFocus?.key === setKey}
                    onPreview={previewPlate}
                    onClearPreview={clearPlatePreview}
                    onSelect={selectPlate}
                  />
                );

                return (
                  <div key={ex.key} className={`stack__exercise ${isOpen ? 'is-expanded' : ''}`}>
                    <button
                      type="button"
                      className="stack__ex"
                      aria-expanded={isOpen}
                      onClick={toggleExercise}>
                      <span className="stack__dot" />
                      <span className="stack__name">{ex.name}</span>
                      <span className="stack__kg u-num">{formatDisplayWeight(ex, !!hideWeights)} кг</span>
                      <span className="stack__scheme">
                        {isPyramid ? schemeLabel(ex) : `${ex.scheme.sets} × ${ex.scheme.reps}`}
                      </span>
                      <span className="stack__reps u-num">{ex.totalReps} повт</span>
                    </button>

                    {onRemoveExercise && (
                      <button
                        type="button"
                        className="stack__remove"
                        aria-label={`Удалить упражнение ${ex.name}`}
                        onClick={e => {
                          e.stopPropagation();
                          onRemoveExercise(ex.key, dayDef.dayNumber);
                        }}>
                        ×
                      </button>
                    )}

                    {isOpen && (
                      <div
                        className="ta-shell training-load-menu"
                        role="region"
                        aria-label={`Схема и разминка: ${ex.name}`}>
                        <div className="training-load-menu__head">
                          <div>
                            <div className="training-load-menu__eyebrow">
                              {isPyramid ? 'Пирамида нагрузки' : 'Схема подхода'}
                            </div>
                            <h3 className="training-load-menu__title">{ex.name}</h3>
                          </div>
                          <div className="training-load-menu__work">
                            <span>
                              {plateFocus && canShowPlates
                                ? formatWeight(plateWeight)
                                : displayWeight}
                            </span>
                            <small>
                              кг ·{' '}
                              {isPyramid
                                ? schemeLabel(ex)
                                : `${ex.scheme.sets} × ${ex.scheme.reps}`}
                            </small>
                          </div>
                        </div>

                        <div className="training-load-menu__section">
                          <div className="training-load-menu__eyebrow">Рабочие подходы</div>
                          <div className="training-setmode" role="group" aria-label="Режим подходов">
                            {(['linear', 'pyramid', 'cluster'] as const).map(m => {
                              const disabled = m === 'cluster' && !clusterOk;
                              const labels = {linear: 'Константа', pyramid: 'Пирамида', cluster: 'Блоковая'};
                              return (
                                <button
                                  key={m}
                                  type="button"
                                  className={`training-setmode__btn${mode === m ? ' is-active' : ''}`}
                                  disabled={disabled}
                                  title={disabled ? `Блоковая доступна при >80% — сейчас ${Math.round(blockPct)}%` : undefined}
                                  onClick={() => {
                                    const blockId = block.id;
                                    const clusterMiniReps = Math.max(1, Math.ceil((blockExercises[0]?.scheme.reps ?? 4) / 2));
                                    const clusterCfg = m === 'cluster' ? {miniReps: clusterMiniReps, intraRestSec: 30} : undefined;
                                    onSetModeChange?.(dayDef.dayNumber, blockId, m, clusterCfg);
                                  }}>
                                  {labels[m]}
                                </button>
                              );
                            })}
                          </div>
                          {variant === 'split-preview' ? (
                            <div className="training-load-menu__split-schemes">
                              <div className="training-load-menu__scheme-col">
                                <div className="training-load-menu__scheme-col-title">
                                  Линейная схема
                                </div>
                                <ul
                                  className="training-working-sets"
                                  aria-label={`Линейные подходы: ${ex.name}`}
                                  onMouseLeave={clearPlatePreview}>
                                  {buildLinearWorkingSets(
                                    ex.weight,
                                    ex.scheme.sets,
                                    ex.scheme.reps,
                                  ).map(set =>
                                    renderWorkingSet(set, `${ex.key}-linear-set-${set.set}`),
                                  )}
                                </ul>
                              </div>
                              <div className="training-load-menu__scheme-col">
                                <div className="training-load-menu__scheme-col-title">
                                  Пирамида нагрузки
                                </div>
                                <ul
                                  className="training-working-sets training-working-sets--pyramid"
                                  aria-label={`Пирамидальные подходы: ${ex.name}`}
                                  onMouseLeave={clearPlatePreview}>
                                  {computedPyramidSets.map(set =>
                                    renderWorkingSet(set, `${ex.key}-pyramid-set-${set.set}`),
                                  )}
                                </ul>
                              </div>
                            </div>
                          ) : mode === 'cluster' ? (
                            <ul
                              className="training-working-sets"
                              aria-label={`Блоковые подходы: ${ex.name}`}
                              onMouseLeave={clearPlatePreview}>
                              {buildClusterSets({
                                weight: ex.weight,
                                sets: ex.scheme.sets,
                                reps: ex.scheme.reps,
                                cluster: {miniReps: Math.max(1, Math.ceil(ex.scheme.reps / 2)), intraRestSec: 30},
                              }).map(cs => (
                                <li
                                  key={`${ex.key}-cluster-set-${cs.set}`}
                                  className="training-working-sets__item">
                                  <span className="training-working-sets__set">#{cs.set}</span>
                                  <span className="training-working-sets__weight u-num">
                                    {cs.mini.join(' + ')} повт
                                  </span>
                                  <span className="training-working-sets__reps u-num">
                                    {cs.intraRestSec}с отдых
                                  </span>
                                </li>
                              ))}
                            </ul>
                          ) : mode === 'pyramid' ? (
                            <ul
                              className="training-working-sets training-working-sets--pyramid"
                              aria-label={`Пирамидальные подходы: ${ex.name}`}
                              onMouseLeave={clearPlatePreview}>
                              {computedPyramidSets.map(set =>
                                renderWorkingSet(set, `${ex.key}-pyramid-set-${set.set}`),
                              )}
                            </ul>
                          ) : (
                            <ul
                              className="training-working-sets"
                              aria-label={`Рабочие подходы: ${ex.name}`}
                              onMouseLeave={clearPlatePreview}>
                              {buildLinearWorkingSets(ex.weight, ex.scheme.sets, ex.scheme.reps).map(
                                set => renderWorkingSet(set, `${ex.key}-set-${set.set}`),
                              )}
                            </ul>
                          )}
                        </div>

                        {canShowPlates ? (
                          <PlateDiagram weight={plateWeight} barWeight={barWeight} />
                        ) : (
                          <div className="training-load-menu__note">
                            {loadNoteForExercise(config)}
                          </div>
                        )}

                        <div className="training-load-menu__section">
                          <div className="training-load-menu__eyebrow">Разминочные подходы</div>
                          {warmups.length > 0 ? (
                            <ul
                              className="training-warmups"
                              aria-label={`Разминочные подходы для ${ex.name}`}>
                              {warmups.map(warmup => (
                                <li
                                  className="training-warmups__item"
                                  key={`${warmup.label}-${warmup.weight}-${warmup.reps}`}>
                                  <span className="training-warmups__label">{warmup.label}</span>
                                  <span className="training-warmups__weight u-num">
                                    {formatWeight(warmup.weight)} кг
                                  </span>
                                  <span className="training-warmups__reps u-num">
                                    {warmup.reps} повт
                                  </span>
                                  <span className="training-warmups__rest u-num">
                                    {warmup.rest}
                                  </span>
                                  <span className="training-warmups__purpose">
                                    {warmup.purpose}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <div className="training-load-menu__note">
                              Разминка: 2–3 лёгких подхода с собственным весом, затем рабочая схема.
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </PairStack>
          );
        })}
      </div>
    </div>
  );
}````

### `src/components/VolumeDonut.tsx`
````
import {useId, useMemo, useState, type CSSProperties, type KeyboardEvent} from 'react';
import {CAT_META, CAT_ORDER, MUSCLE_META, MUSCLE_ORDER} from '../data/muscles';
import {donutArc} from '../utils/geometry';
import {
  computeMuscleVolumeBreakdown,
  type MuscleBreakdown,
  type VolumeCategory,
  type VolumeSource,
} from '../utils/volume-breakdown';

type DonutSegment = {
  id: string;
  value: number;
  percent: number;
  startDeg: number;
  endDeg: number;
  catKey: VolumeCategory;
};

type CategoryArc = {
  catKey: VolumeCategory;
  startDeg: number;
  endDeg: number;
};

const SEGMENT_GAP = 1.5;
const CATEGORY_GAP = 5;
const DONUT_CENTER = 120;
const OUTER_RADIUS_OUT = 108;
const OUTER_RADIUS_IN = 96;
const INNER_RADIUS_OUT = 92;
const INNER_RADIUS_IN = 56;

function formatNumber(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function formatPercent(value: number): string {
  return Number.isInteger(value) ? `${value}%` : `${value.toFixed(1)}%`;
}

function sourceStyle(source: VolumeSource, total: number): CSSProperties {
  const width = total > 0 ? Math.max(6, (source.sets / total) * 100) : 0;
  return {'--vol-source-bar': `${width}%`} as CSSProperties;
}

function rowStyle(muscle: MuscleBreakdown, maxValue: number): CSSProperties {
  const color = MUSCLE_META[muscle.id]?.color ?? 'var(--ta-calc-accent)';
  const width = maxValue > 0 ? Math.max(8, (muscle.value / maxValue) * 100) : 0;
  return {
    '--vol-color': color,
    '--vol-bar': `${width}%`,
  } as CSSProperties;
}

function segmentStyle(muscleId: string): CSSProperties {
  return {
    '--vol-color': MUSCLE_META[muscleId]?.color ?? 'var(--ta-calc-accent)',
  } as CSSProperties;
}

function getSegmentOpacity(
  selectedId: string | null,
  segmentId: string,
  segmentCat: VolumeCategory,
): number {
  if (!selectedId) return 0.9;
  const selectedCat = MUSCLE_META[selectedId]?.catKey;
  if (selectedId === segmentId) return 0.96;
  if (selectedCat === segmentCat) return 0.48;
  return 0.2;
}

function RankedRow({
  muscle,
  isSelected,
  maxValue,
  onSelect,
  onReset,
}: {
  muscle: MuscleBreakdown;
  isSelected: boolean;
  maxValue: number;
  onSelect: (id: string) => void;
  onReset: () => void;
}) {
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    onReset();
  }

  return (
    <button
      type="button"
      className="ta-vol__row"
      style={rowStyle(muscle, maxValue)}
      aria-pressed={isSelected}
      aria-label={`${muscle.rank}. ${muscle.label}: ${formatNumber(muscle.value)} сетов, ${formatPercent(muscle.percent)} объёма`}
      onClick={() => onSelect(muscle.id)}
      onFocus={() => onSelect(muscle.id)}
      onMouseEnter={() => onSelect(muscle.id)}
      onKeyDown={handleKeyDown}>
      <span className="ta-vol__rank">{muscle.rank}</span>
      <span className="ta-vol__row-main">
        <span className="ta-vol__row-label">{muscle.label}</span>
        <span className="ta-vol__row-bar" aria-hidden="true">
          <span />
        </span>
      </span>
      <span className="ta-vol__row-value">{formatNumber(muscle.value)}</span>
      <span className="ta-vol__row-percent">{formatPercent(muscle.percent)}</span>
    </button>
  );
}

function DetailPanel({
  muscle,
  sources,
}: {
  muscle: MuscleBreakdown | null;
  sources: readonly VolumeSource[];
}) {
  if (!muscle) {
    return (
      <aside className="ta-vol__detail is-active" aria-label="Детали объёма">
        <p className="ta-vol__empty">Недостаточно данных для распределения объёма.</p>
      </aside>
    );
  }

  return (
    <aside className="ta-vol__detail is-active" aria-label={`Источники объёма: ${muscle.label}`}>
      <div className="ta-vol__detail-head">
        <span className="ta-vol__detail-eyebrow">Источник объёма</span>
        <h3>{muscle.label}</h3>
        <p>
          {formatNumber(muscle.value)} подход / цикл · {formatPercent(muscle.percent)} общего объёма
        </p>
      </div>

      <div className="ta-vol__sources" role="list">
        {sources.map(source => (
          <div
            key={source.exerciseId}
            className="ta-vol__source"
            role="listitem"
            aria-label={`${source.label}: ${formatNumber(source.sets)} сетов`}
            style={sourceStyle(source, muscle.value)}>
            <span className="ta-vol__source-name">{source.label}</span>
            <span className="ta-vol__source-bar" aria-hidden="true">
              <span />
            </span>
            <span className="ta-vol__source-value">{formatNumber(source.sets)}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default function VolumeDonut() {
  const titleId = useId();
  const descId = useId();
  const breakdown = useMemo(() => computeMuscleVolumeBreakdown(), []);
  const [selectedMuscleId, setSelectedMuscleId] = useState<string | null>(null);

  const selectedMuscle = useMemo(
    () =>
      breakdown.muscles.find(muscle => muscle.id === selectedMuscleId) ??
      breakdown.muscles[0] ??
      null,
    [breakdown.muscles, selectedMuscleId],
  );
  const selectedId = selectedMuscle?.id ?? null;
  const selectedSources = selectedId ? (breakdown.sources[selectedId] ?? []) : [];
  const maxValue = breakdown.muscles[0]?.value ?? 1;

  const {segments, categoryArcs} = useMemo(() => {
    const nextSegments: DonutSegment[] = [];
    const nextCategoryArcs: CategoryArc[] = [];
    const muscleById = new Map(breakdown.muscles.map(muscle => [muscle.id, muscle]));
    const usableDeg = 360 - CATEGORY_GAP * CAT_ORDER.length;
    let deg = -90;

    CAT_ORDER.forEach(catKey => {
      const categoryMuscles = MUSCLE_ORDER.map(muscleId => muscleById.get(muscleId)).filter(
        (muscle): muscle is MuscleBreakdown => Boolean(muscle && muscle.catKey === catKey),
      );

      const catTotal = breakdown.categories[catKey].total;
      const catDegTotal =
        breakdown.totalSets > 0 ? (catTotal / breakdown.totalSets) * usableDeg : 0;
      const muscleUsable = Math.max(
        0,
        catDegTotal - SEGMENT_GAP * Math.max(0, categoryMuscles.length - 1),
      );
      const catStart = deg;

      categoryMuscles.forEach((muscle, index) => {
        const muscleDeg = catTotal > 0 ? (muscle.value / catTotal) * muscleUsable : 0;
        nextSegments.push({
          id: muscle.id,
          value: muscle.value,
          percent: muscle.percent,
          startDeg: deg,
          endDeg: deg + muscleDeg,
          catKey,
        });
        deg += muscleDeg + (index < categoryMuscles.length - 1 ? SEGMENT_GAP : 0);
      });

      if (categoryMuscles.length > 0) {
        nextCategoryArcs.push({
          catKey,
          startDeg: catStart,
          endDeg: deg,
        });
      }

      deg += CATEGORY_GAP;
    });

    return {segments: nextSegments, categoryArcs: nextCategoryArcs};
  }, [breakdown]);

  function selectMuscle(muscleId: string) {
    setSelectedMuscleId(muscleId);
  }

  function resetSelection() {
    setSelectedMuscleId(breakdown.muscles[0]?.id ?? null);
  }

  function handleSegmentKeyDown(event: KeyboardEvent<SVGPathElement>, muscleId: string) {
    if (event.key === 'Escape') {
      event.preventDefault();
      resetSelection();
      return;
    }

    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    selectMuscle(muscleId);
  }

  return (
    <div className="ta-vol">
      <p className="ta-vol__lede">
        Показывает, какие мышечные группы получают больше всего рабочих подходов в базовом 2-дневном
        цикле.
      </p>

      <div className="ta-vol__grid">
        <div className="ta-vol__summary" aria-label="Баланс категорий объёма">
          {CAT_ORDER.map(catKey => {
            const category = breakdown.categories[catKey];
            return (
              <div
                key={catKey}
                className="ta-vol__summary-card"
                aria-label={`${CAT_META[catKey].label}: ${formatPercent(category.percent)}, ${formatNumber(category.total)} подходов`}
                style={{'--vol-color': CAT_META[catKey].color} as CSSProperties}>
                <span>{CAT_META[catKey].label}</span>
                <strong>{formatPercent(category.percent)}</strong>
                <em>{formatNumber(category.total)} подходов</em>
              </div>
            );
          })}
        </div>

        <div className="ta-vol__donut">
          <svg
            className="ta-vol__donut-svg"
            width="240"
            height="240"
            viewBox="0 0 240 240"
            role="group"
            aria-labelledby={`${titleId} ${descId}`}>
            <title id={titleId}>Распределение объёма по мышцам</title>
            <desc id={descId}>
              Внешнее кольцо показывает жим, тягу и ноги. Внутреннее кольцо выбирает отдельную
              мышцу.
            </desc>

            {categoryArcs.map(category => (
              <path
                key={category.catKey}
                className="ta-vol__donut-category"
                d={donutArc(
                  DONUT_CENTER,
                  DONUT_CENTER,
                  OUTER_RADIUS_OUT,
                  OUTER_RADIUS_IN,
                  category.startDeg,
                  category.endDeg,
                )}
                fill={CAT_META[category.catKey].color}
                aria-hidden="true"
              />
            ))}

            {segments.map(segment => {
              const muscle = MUSCLE_META[segment.id];
              const isSelected = selectedId === segment.id;
              return (
                <path
                  key={segment.id}
                  className="ta-vol__donut-segment"
                  d={donutArc(
                    DONUT_CENTER,
                    DONUT_CENTER,
                    INNER_RADIUS_OUT,
                    INNER_RADIUS_IN,
                    segment.startDeg,
                    segment.endDeg,
                  )}
                  fill={muscle.color}
                  opacity={getSegmentOpacity(selectedId, segment.id, segment.catKey)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${muscle.label}: ${formatNumber(segment.value)} сетов, ${formatPercent(segment.percent)} объёма`}
                  style={segmentStyle(segment.id)}
                  onClick={() => selectMuscle(segment.id)}
                  onFocus={() => selectMuscle(segment.id)}
                  onMouseEnter={() => selectMuscle(segment.id)}
                  onKeyDown={event => handleSegmentKeyDown(event, segment.id)}
                />
              );
            })}

            <g aria-hidden="true">
              <text
                x={DONUT_CENTER}
                y={DONUT_CENTER - 10}
                textAnchor="middle"
                className="ta-vol__center-label">
                {selectedMuscle?.label ?? 'Объём'}
              </text>
              <text
                x={DONUT_CENTER}
                y={DONUT_CENTER + 8}
                textAnchor="middle"
                className="ta-vol__center-value">
                {selectedMuscle
                  ? formatNumber(selectedMuscle.value)
                  : formatNumber(breakdown.totalSets)}
              </text>
              <text
                x={DONUT_CENTER}
                y={DONUT_CENTER + 24}
                textAnchor="middle"
                className="ta-vol__center-meta">
                {selectedMuscle ? `${formatPercent(selectedMuscle.percent)} объёма` : 'подход / цикл'}
              </text>
            </g>
          </svg>
        </div>

        <div className="ta-vol__list" role="list" aria-label="Мышцы по объёму">
          {breakdown.muscles.map(muscle => (
            <RankedRow
              key={muscle.id}
              muscle={muscle}
              isSelected={selectedId === muscle.id}
              maxValue={maxValue}
              onSelect={selectMuscle}
              onReset={resetSelection}
            />
          ))}
        </div>

        <DetailPanel muscle={selectedMuscle} sources={selectedSources} />
      </div>
    </div>
  );
}
````

### `src/components/VolumeDonutLazy.tsx`
````
import { Suspense, lazy } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const VolumeDonut = lazy(() => import('./VolumeDonut'))

function DonutSkeleton() {
  return (
    <div className="ta-vol ta-vol--skeleton" aria-hidden="true">
      <div className="ta-vol__skeleton-summary" />
      <div className="ta-vol__skeleton-grid">
        <div className="ta-vol__skeleton-donut" />
        <div className="ta-vol__skeleton-list" />
      </div>
    </div>
  )
}

export default function VolumeDonutLazy() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({
    rootMargin: '200px 0px',
  })

  return (
    <div ref={ref}>
      {isVisible
        ? (
          <Suspense fallback={<DonutSkeleton />}>
            <VolumeDonut />
          </Suspense>
        )
        : <DonutSkeleton />
      }
    </div>
  )
}
````

### `src/components/app/AccountMenu.tsx`
````
import {Button} from '../ui/Button';
import type {BillingHookState} from '@training/shared/hooks/useBilling';

interface AccountMenuProps {
  userName: string;
  billingState?: BillingHookState;
  checkoutDisabled?: boolean;
  isPolling?: boolean;
  onLogout: () => void;
  onOpenCheckout?: () => void;
  onRefreshBilling?: () => void;
}

function ExitIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10 8l-4 4 4 4M6 12h9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AccountMenu({
  userName,
  billingState,
  checkoutDisabled = false,
  isPolling = false,
  onLogout,
  onOpenCheckout,
  onRefreshBilling,
}: AccountMenuProps) {
  const billingReady = billingState?.status === 'ready' ? billingState.billing : null;
  const initial = userName.trim().charAt(0).toUpperCase() || '?';

  let billingLabel = 'Безлимит';
  let billingAction: (() => void) | undefined = onOpenCheckout;
  let billingDisabled = checkoutDisabled || isPolling;

  if (billingReady?.premium) {
    billingLabel = 'Безлимит';
    billingAction = undefined;
    billingDisabled = true;
  } else if (billingReady?.pendingPayment) {
    billingLabel = isPolling ? '…' : 'Проверить';
    billingAction = onRefreshBilling;
  }

  return (
    <div className="account-menu" role="group" aria-label="Аккаунт">
      <span className="account-menu__avatar" aria-hidden="true">
        {initial}
      </span>
      <span className="account-menu__name" title={userName}>
        {userName}
      </span>
      {billingState && billingAction ? (
        <Button
          size="sm"
          variant="ghost"
          className="account-menu__billing"
          disabled={billingDisabled}
          onClick={billingAction}
          title={billingLabel}>
          {billingLabel}
        </Button>
      ) : billingState && billingReady?.premium ? (
        <span className="account-menu__badge" title="Безлимит" aria-label="Безлимит">
          ∞
        </span>
      ) : null}
      <button
        type="button"
        className="account-menu__exit"
        onClick={onLogout}
        aria-label="Выйти"
        title="Выйти">
        <ExitIcon />
      </button>
    </div>
  );
}
````

### `src/components/app/AppAmbientBackground.tsx`
````
import type {AppTab} from './tabs';

interface AppAmbientBackgroundProps {
  /** Kept for shell API stability; logged-in shell uses CSS texture, not tab wallpapers. */
  activeTab: AppTab;
}

/**
 * Logged-in ambient layer — solid canvas + static vignette (no drifting grain).
 * Animated SVG grain + mix-blend caused scanline flicker through frosted cards.
 */
export function AppAmbientBackground({activeTab}: AppAmbientBackgroundProps) {
  void activeTab;

  return (
    <div className="app-ambient-bg app-ambient-bg--static" aria-hidden="true">
      <div className="app-ambient-bg__base" />
      <div className="app-ambient-bg__mesh" />
      <div className="app-ambient-bg__grain" />
      <div className="app-ambient-bg__vignette" />
    </div>
  );
}
````

### `src/components/app/AppShell.tsx`
````
import {lazy, Suspense, useCallback, useMemo, useState, useEffect, type CSSProperties} from 'react';
import {connectionStatusLabel, type ConnectionPhase} from '@training/shared/utils/offlineOutbox';
import {resolveProgramSettings} from '@training/shared/program/resolveProgramSettings';
import {useKeyboardAvoid} from '../../hooks/useKeyboardAvoid';
import {HeroSection} from '../ui/HeroSection';
import {OpenGraph} from '../seo/OpenGraph';
import {useAuthSession} from '../../hooks/useAuthSession';
import {useServerConnection} from '../../hooks/useServerConnection';
import {useCalculatorState} from '../../hooks/useCalculatorState';
import {useBilling} from '../../hooks/useBilling';
import {useURLState, navigateSearch} from '../../hooks/useURLState';
import {PROGRAM_DAYS_PER_WEEK} from '../../types';
import {LoadingView} from './LoadingView';
import {TabNav} from './TabNav';
import {TabPanel} from './TabPanel';
import {AccountMenu} from './AccountMenu';
import {normalizeTab, LEGACY_TRAINING_TAB, LEGACY_CALCULATOR_TAB, type AppTab} from './tabs';
import {usePageMeta} from '../../hooks/usePageMeta';
import {ThemeToggle} from '../shared/ThemeToggle';
import {AppAmbientBackground} from './AppAmbientBackground';
import '../../styles/animations.css';

const AuthScreen = lazy(() => import('../../screens/AuthScreen'));

function ConnectionStatus({phase, pending}: {phase: ConnectionPhase; pending: boolean}) {
  if (phase !== 'syncing' && phase !== 'offline') return null;

  const label = connectionStatusLabel(phase, pending);
  const tone = phase === 'syncing' ? 'syncing' : phase === 'offline' && pending ? 'pending' : phase;

  return (
    <p className={`connection-status connection-status--${tone}`} role="status" aria-live="polite">
      {label}
    </p>
  );
}

export function AppShell() {
  const pageMeta = usePageMeta();
  const auth = useAuthSession();
  const connection = useServerConnection(auth.userName ?? '');
  const [saveToast, setSaveToast] = useState('');
  const {keyboardHeight} = useKeyboardAvoid();
  const tabState = useURLState('tab');
  const {value: paymentValue, setValue: setPaymentValue} = useURLState<'success' | 'failed'>(
    'payment',
  );
  const activeTab = normalizeTab(tabState.value) ?? 'split';

  // S2: старые ссылки на отдельную вкладку «Тренировка» ведут в объединённую.
  useEffect(() => {
    if (tabState.value !== LEGACY_TRAINING_TAB) return;
    navigateSearch({tab: 'split', view: 'program'});
  }, [tabState.value]);
  // M0: старые ссылки на отдельную вкладку «Калькулятор» ведут в «Разбор».
  useEffect(() => {
    if (tabState.value !== LEGACY_CALCULATOR_TAB) return;
    navigateSearch({tab: 'split', view: 'breakdown'});
  }, [tabState.value]);
  const shellStyle = {
    '--keyboard-inset': `${keyboardHeight}px`,
  } as CSSProperties;

  const billing = useBilling(auth.token ?? '');

  const calculator = useCalculatorState({
    token: auth.token ?? '',
    userName: auth.userName ?? '',
    userData: auth.userData,
    setUserData: auth.setUserData,
    onLimitReached: () => {
      void billing.refresh();
    },
    onCalculateSuccess: () => {
      void billing.refresh();
    },
  });

  const programSettings = resolveProgramSettings(auth.userData);

  useEffect(() => {
    document.documentElement.setAttribute('data-active-tab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (!auth.token || !paymentValue) return;
    billing.handleReturnFromPayment(paymentValue);
    setPaymentValue(null);
  }, [auth.token, billing, paymentValue, setPaymentValue]);

  const billingReady = billing.state.status === 'ready' ? billing.state.billing : null;
  const billingError = billing.state.status === 'error' ? billing.state.message : null;
  const {clearPaywallLock} = calculator;

  const handleCheckout = useCallback(() => {
    void billing.openCheckout();
  }, [billing]);

  const handleRefreshBilling = useCallback(() => {
    void billing.refresh();
  }, [billing]);

  useEffect(() => {
    if (billingReady?.premium) {
      clearPaywallLock();
    }
  }, [billingReady?.premium, clearPaywallLock]);

  const heroCopy = useMemo(() => {
    switch (activeTab) {
      case 'theory':
        return {
          label: 'Справочник',
          title: 'ТЕОРИЯ ТРЕНИНГА',
          subtitle: 'Прогрессия · mTOR · ориентиры и tier-лист добавок в одном месте',
        };
      case 'split':
        return {
          label: 'Программа',
          title: 'ТРЕНИРОВКА ДНЯ',
          subtitle: 'Текущая · сплит недели · следующая',
        };
      default:
        return {
          label: 'Тренировочный калькулятор',
          title: 'ПЕРИОДИЗАЦИЯ RPE–RIR',
          subtitle: `Оптимальная · ${PROGRAM_DAYS_PER_WEEK} дня · волновая прогрессия`,
        };
    }
  }, [activeTab]);

  const handleSaveError = useCallback((message: string) => {
    setSaveToast(message || 'Не удалось сохранить данные');
    window.setTimeout(() => setSaveToast(''), 4000);
  }, []);

  function changeTab(tab: AppTab) {
    tabState.setValue(tab);
  }

  function handleLogout() {
    void auth.handleLogout();
    calculator.resetCalculatorState();
    changeTab('split');
  }

  const connectionStatus = (
    <ConnectionStatus phase={connection.phase} pending={connection.pending} />
  );
  if (auth.sessionLoading) {
    return (
      <>
        {connectionStatus}
        <AppAmbientBackground activeTab={activeTab} />
        <ThemeToggle />
        <LoadingView message="Восстанавливаем сессию…" />
      </>
    );
  }

  if (!auth.userName || !auth.token) {
    return (
      <>
        {connectionStatus}
        <ThemeToggle />
        <OpenGraph {...pageMeta} />
        <Suspense fallback={<LoadingView message="Открываем форму входа…" />}>
          <AuthScreen
            authMode={auth.authMode}
            setAuthMode={auth.setAuthMode}
            nameInput={auth.nameInput}
            setNameInput={auth.setNameInput}
            passInput={auth.passInput}
            setPassInput={auth.setPassInput}
            pass2Input={auth.pass2Input}
            setPass2Input={auth.setPass2Input}
            authError={auth.authError}
            setAuthError={auth.setAuthError}
            authLoading={auth.authLoading}
            handleAuth={auth.handleAuth}
          />
        </Suspense>
      </>
    );
  }

  if (!auth.userData) {
    return (
      <>
        {connectionStatus}
        <AppAmbientBackground activeTab={activeTab} />
        <ThemeToggle />
        <LoadingView message={auth.sessionError || 'Загружаем данные…'} />
      </>
    );
  }

  const userData = auth.userData;

  return (
    <div className="app-shell" style={shellStyle}>
      {connectionStatus}
      <AppAmbientBackground activeTab={activeTab} />
      <OpenGraph {...pageMeta} />
      <div className="app-hero-container" style={{width: '100%', overflow: 'hidden'}}>
        <div key={activeTab} className="app-hero-swap app-hero-swap--enter">
          <HeroSection
            className="app-hero"
            label={heroCopy.label}
            title={heroCopy.title}
            subtitle={heroCopy.subtitle}
            tab={activeTab}
          />
        </div>
      </div>
      <div className="app-dock" role="group" aria-label="Аккаунт и тема">
        <ThemeToggle />
        <AccountMenu
          userName={auth.userName ?? ''}
          billingState={billing.state}
          isPolling={billing.isPolling}
          checkoutDisabled={billing.state.status !== 'ready' || Boolean(billingReady?.premium)}
          onLogout={handleLogout}
          onOpenCheckout={handleCheckout}
          onRefreshBilling={handleRefreshBilling}
        />
      </div>
      <main className="app-shell__main">
        <TabPanel
          activeTab={activeTab}
          userData={userData}
          programSettings={programSettings}
          calculator={{
            ...calculator,
            token: auth.token,
            billingStatus: billingReady,
            billingLoading: billing.state.status === 'loading',
            billingError,
            billingPolling: billing.isPolling,
            checkoutDisabled: billing.state.status !== 'ready' || Boolean(billingReady?.premium),
            onCheckout: handleCheckout,
            onRefreshBilling: handleRefreshBilling,
          }}
          training={{
            token: auth.token,
            setUserData: value => auth.setUserData(value),
            onGoCalculator: () => navigateSearch({tab: 'split', view: 'breakdown'}),
            programSubtitle: `8 недель · ${PROGRAM_DAYS_PER_WEEK} дня · волновая прогрессия`,
          }}
          split={{
            setUserData: value => auth.setUserData(value),
            token: auth.token,
            onSaveError: handleSaveError,
          }}
          theory={{
            setUserData: value => auth.setUserData(value),
            token: auth.token,
            onSaveError: handleSaveError,
          }}
        />
      </main>
      <TabNav activeTab={activeTab} onTabChange={changeTab} />
      {saveToast ? (
        <p className="app-toast" role="alert">
          {saveToast}
        </p>
      ) : null}
    </div>
  );
}
````

### `src/components/app/LoadingView.tsx`
````
import {HeroSection} from '../ui/HeroSection';

interface LoadingViewProps {
  message: string;
}

export function LoadingView({message}: LoadingViewProps) {
  return (
    <>
      <HeroSection
        className="app-hero"
        label="Тренировочный калькулятор"
        title="ПЕРИОДИЗАЦИЯ RPE–RIR"
        subtitle=""
      />
      <div className="app-status" role="status" aria-live="polite">
        {message}
      </div>
    </>
  );
}
````

### `src/components/app/TabNav.tsx`
````
import type {ComponentType} from 'react';
import type {AppTab} from './tabs';
import {
  TabIconSplit,
  TabIconTheory,
} from './TabNavIcons';

const TAB_ICONS: Record<AppTab, ComponentType<{className?: string}>> = {
  split: TabIconSplit,
  theory: TabIconTheory,
};

interface TabNavProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

export function TabNav({activeTab, onTabChange}: TabNavProps) {
  return (
    <nav className="tab-bar ta-mode-nav app-shell__nav" aria-label="Разделы приложения">
      <TabButton
        label="Тренировка"
        tab="split"
        activeTab={activeTab}
        onTabChange={onTabChange}
      />
      <TabButton label="Теория" tab="theory" activeTab={activeTab} onTabChange={onTabChange} />
    </nav>
  );
}

interface TabButtonProps {
  label: string;
  tab: AppTab;
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

function TabButton({label, tab, activeTab, onTabChange}: TabButtonProps) {
  const active = activeTab === tab;
  const Icon = TAB_ICONS[tab];
  return (
    <button
      type="button"
      className={`tab-btn ta-mode-nav__item${active ? ' tab-active is-active' : ''}`}
      aria-current={active ? 'page' : undefined}
      aria-label={label}
      onClick={() => onTabChange(tab)}>
      <span className="tab-btn-stack ta-mode-nav__stack">
        <span className="tab-btn-icon ta-mode-nav__icon" aria-hidden="true">
          <Icon className="tab-btn-icon__svg" />
        </span>
        <span className="tab-btn-label ta-mode-nav__label">{label}</span>
      </span>
    </button>
  );
}
````

### `src/components/app/TabNavIcons.tsx`
````
interface TabIconProps {
  className?: string;
}

export function TabIconTraining({className}: TabIconProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true">
      <path
        d="M2.5 8h11M5.5 5.5 3 8l2.5 2.5M10.5 5.5 13 8l-2.5 2.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TabIconCalculator({className}: TabIconProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true">
      <rect
        x="2.5"
        y="1.5"
        width="11"
        height="13"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M5 4.5h6M5 7.5h2M9 7.5h2M5 10.5h2M9 10.5h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function TabIconTheory({className}: TabIconProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true">
      <path
        d="M3 2.5h7.5L13 5v8.5a.5.5 0 0 1-.74.44L8 11.5 3.74 13.94A.5.5 0 0 1 3 13.5V2.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8 2.5v9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function TabIconSplit({className}: TabIconProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true">
      <rect x="2" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2" y="9" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9" y="9" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function TabIconJournal({className}: TabIconProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true">
      <path
        d="M4.5 1.5h7a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M6 5h4M6 8h4M6 11h2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
````

### `src/components/app/TabPanel.tsx`
````
import {lazy, Suspense} from 'react';
import type {ProgramSettings, SavedExercise, UserData} from '../../types';
import type {BillingStatus} from '@training/shared/types/billing';
import type {AppTab} from './tabs';
import {TabPanelFallback} from './TabPanelFallback';

const TheoryTab = lazy(() => import('../TheoryTab'));
const SplitTab = lazy(() =>
  import('../../screens/SplitTab').then(module => ({default: module.SplitTab})),
);

interface TabPanelProps {
  activeTab: AppTab;
  userData: UserData;
  programSettings: ProgramSettings;
  split: {
    setUserData: (value: UserData) => void;
    token: string;
    onSaveError: (message: string) => void;
  };
  theory: {
    setUserData: (value: UserData) => void;
    token: string;
    onSaveError: (message: string) => void;
  };
  calculator: {
    token: string;
    billingStatus: BillingStatus | null;
    billingLoading: boolean;
    billingError?: string | null;
    billingPolling: boolean;
    checkoutDisabled?: boolean;
    onCheckout: () => void;
    onRefreshBilling: () => void;
    selectedExercise: string;
    selectExercise: (key: string) => void;
    testWeight: string;
    setTestWeight: (value: string) => void;
    testBodyWeight: string;
    setTestBodyWeight: (value: string) => void;
    testExtraWeight: string;
    setTestExtraWeight: (value: string) => void;
    testReps: string;
    setTestReps: (value: string) => void;
    activeResult: SavedExercise | null;
    isCalculating?: boolean;
    calculateError?: string | null;
    pendingLockedResult?: boolean;
    handleCalculate: () => void;
    handleDelete: (key: string) => void;
    handleSelectSaved: (saved: SavedExercise) => void;
  };
  training: {
    token: string;
    setUserData: (value: UserData | null) => void;
    onGoCalculator: () => void;
    programSubtitle?: string;
  };
}

function renderActiveTab(activeTab: AppTab, props: TabPanelProps) {
  const {userData, training, split, theory} = props;

  switch (activeTab) {
    case 'theory':
      return (
        <TheoryTab
          userData={userData}
          setUserData={theory.setUserData}
          token={theory.token}
          onSaveError={theory.onSaveError}
        />
      );
    case 'split':
      return (
        <SplitTab
          userData={userData}
          token={split.token}
          setUserData={split.setUserData}
          setTrainingUserData={training.setUserData}
          onSaveError={split.onSaveError}
          onGoCalculator={training.onGoCalculator}
          programSubtitle={training.programSubtitle}
          programSettings={props.programSettings}
          calculator={props.calculator}
        />
      );
    default:
      return null;
  }
}

export function TabPanel(props: TabPanelProps) {
  const {activeTab} = props;
  const isEagerTab = false;

  return (
    <div key={activeTab} className="tab-panel tab-panel--enter">
      {isEagerTab ? (
        renderActiveTab(activeTab, props)
      ) : (
        <Suspense fallback={<TabPanelFallback tab={activeTab} />}>
          {renderActiveTab(activeTab, props)}
        </Suspense>
      )}
    </div>
  );
}
````

### `src/components/app/TabPanelFallback.tsx`
````
import type {AppTab} from './tabs';

const TAB_LABELS: Record<AppTab, string> = {
  theory: 'Теория',
  split: 'Тренировка',
};

interface TabPanelFallbackProps {
  tab: AppTab;
}

/** Small spinning mark while a lazy tab chunk loads. */
export function TabPanelFallback({tab}: TabPanelFallbackProps) {
  return (
    <div className="tab-panel-fallback" role="status" aria-live="polite" aria-busy="true">
      <p className="tab-panel-fallback__status">Загрузка: {TAB_LABELS[tab]}</p>
      <span className="tab-panel-fallback__spinner" aria-hidden="true" />
    </div>
  );
}
````

### `src/components/app/TrainingTabContainer.tsx`
````
import {useMemo, type ReactNode} from 'react';

import '../../styles/tabs/training-tab.css';
import {useTrainingProgram} from '../../hooks/useTrainingProgram';
import {saveUser} from '../../utils/api';
import {TRAINING_DAYS} from '@training/shared/data/exercises';

import type {CustomSplit, UserData} from '../../types';
import {PROGRAM_DAYS_PER_WEEK} from '../../types';
import {withBlockSetMode} from '@training/shared/data/split-blocks';
import {SplitWeekSection} from '../training/SplitWeekSection';
import TrainingTab from '../../screens/TrainingTab';
import {buildDayPreview} from '@training/shared/utils/split-constructor';
import type {SplitDayNumber} from '@training/shared/types';

/** Сплит для показа, если у пользователя ещё нет сохранённого расчёта. */
function buildProgramFallbackSplit(daysPerWeek: number): CustomSplit {
  const days = TRAINING_DAYS.slice(0, Math.min(TRAINING_DAYS.length, Math.max(2, daysPerWeek)));
  const now = new Date().toISOString();
  return {
    id: 'program-default-split',
    name: 'Стандартный расчёт',
    daysPerWeek: days.length as 2 | 3 | 4,
    varyIntensity: true,
    weightMode: 'progression',
    days: days.map(day => ({dayNumber: day.dayNumber, muscles: []})),
    customExercisesByDay: Object.fromEntries(
      days.map(day => [day.dayNumber, [...day.exerciseKeys]]),
    ),
    createdAt: now,
    updatedAt: now,
  };
}

interface TrainingTabContainerProps {
  userData: UserData;
  token: string;
  setUserData: (value: UserData | null) => void;
  onGoCalculator: () => void;
  programSubtitle?: string;
  /** Секции под программой (расчёты), передаются из SplitTab. */
  extraSections?: ReactNode;
}

/** Lazy boundary: keeps training program logic out of the initial shell chunk. */
export default function TrainingTabContainer({
  userData,
  token,
  setUserData,
  onGoCalculator,
  programSubtitle = `8 недель · ${PROGRAM_DAYS_PER_WEEK} дня · волновая прогрессия`,
  extraSections,
}: TrainingTabContainerProps) {
  const training = useTrainingProgram({
    token,
    userData,
    setUserData,
  });

  const calculations = userData.splitCalculations ?? [];
  const activeCalculation = calculations.find(
    entry => entry.id === userData.activeSplitCalculationId,
  );
  const allSplits = userData.splits ?? [];
  // Если активный id указывает на автосгенерированный шаблон, а у пользователя
  // есть реальные сплиты — предпочитаем реальный (восстановление данных).
  const activePointsToFallback = userData.activeSplitId === 'program-default-split';
  const savedSplit =
    (!activePointsToFallback
      ? allSplits.find(s => s.id === userData.activeSplitId)
      : null) ??
    allSplits.find(s => s.id !== 'program-default-split') ??
    allSplits[0] ??
    null;
  // Запасной вариант: последний сохранённый расчёт пользователя (его реальное
  // распределение упражнений), иначе — стандартный шаблон.
  const fallbackCalculation =
    activeCalculation ??
    calculations[calculations.length - 1] ??
    calculations[0] ??
    null;
  const fallbackSplit = useMemo(
    () => fallbackCalculation?.split ?? buildProgramFallbackSplit(training.programSettings.daysPerWeek),
    [fallbackCalculation, training.programSettings.daysPerWeek],
  );
  const activeSplit = savedSplit ?? fallbackSplit;

  const splitDaysPerWeek = activeSplit.daysPerWeek;
  const splitTrainingDays = activeSplit.days.map(day => ({
    dayNumber: day.dayNumber,
    name: day.label ?? `День ${day.dayNumber}`,
    exerciseKeys: [],
  }));

  const remappedCurrentDayIdx = training.currentDayIdx % splitDaysPerWeek;
  const remappedNextDayIdx = training.nextDayIdx % splitDaysPerWeek;

  const currentTrainingExercises = useMemo(() => {
    const day = activeSplit.days[remappedCurrentDayIdx];
    if (!day) return [];
    return buildDayPreview({
      split: activeSplit,
      dayNumber: day.dayNumber as SplitDayNumber,
      weekIndex: training.currentWeekIdx,
      savedExercises: userData.exercises,
    });
  }, [activeSplit, remappedCurrentDayIdx, training.currentWeekIdx, userData.exercises]);

  const nextTrainingExercises = useMemo(() => {
    const day = activeSplit.days[remappedNextDayIdx];
    if (!day) return [];
    return buildDayPreview({
      split: activeSplit,
      dayNumber: day.dayNumber as SplitDayNumber,
      weekIndex: training.nextWeekIdx,
      savedExercises: userData.exercises,
    });
  }, [activeSplit, remappedNextDayIdx, training.nextWeekIdx, userData.exercises]);

  const persistSplit = (next: CustomSplit) => {
    const saved = userData.splits ?? [];
    const exists = saved.some(s => s.id === next.id);
    const updated: UserData = {
      ...userData,
      splits: exists ? saved.map(s => (s.id === next.id ? next : s)) : [...saved, next],
      activeSplitId: next.id,
    };
    setUserData(updated);
    void saveUser(updated, token);
  };

  const handleSetMode = (dayNumber: number, blockId: string, setMode: 'linear' | 'pyramid' | 'cluster', cluster?: {miniReps: number; intraRestSec: number}) => {
    if (!activeSplit) return;
    const dn = dayNumber as SplitDayNumber;
    const next = withBlockSetMode(activeSplit, dn, blockId, setMode, cluster);
    persistSplit(next);
  };

  return (
    <div className="ta-shell">
      <div className="ta-stack">
        <SplitWeekSection
          split={activeSplit}
          savedExercises={userData.exercises}
          initialWeek={training.currentWeekIdx}
          onSplitChange={persistSplit}
          onSetModeChange={handleSetMode}
        />
        {extraSections}
        <TrainingTab
          userData={userData}
          {...training}
          currentDayIdx={remappedCurrentDayIdx}
          currentWeekIdx={training.currentWeekIdx}
          nextDayIdx={remappedNextDayIdx}
          nextWeekIdx={training.nextWeekIdx}
          currentTrainingExercises={currentTrainingExercises}
          nextTrainingExercises={nextTrainingExercises}
          trainingDays={splitTrainingDays}
          onGoCalculator={onGoCalculator}
          totalSessions={training.totalSessions ?? 16}
          programSubtitle={programSubtitle}
          onSetModeChange={handleSetMode}
        />
      </div>
    </div>
  );
}
````

### `src/components/app/UserBar.tsx`
````
import type {ActiveProgram} from '../../types';
import type {BillingHookState} from '@training/shared/hooks/useBilling';
import {
  getPresetForActiveProgram,
  PROGRESSION_PRESET_META,
} from '@training/shared/program/progressionPresets';
import {Button} from '../ui/Button';

interface UserBarProps {
  userName: string;
  onLogout: () => void;
  activeProgram?: ActiveProgram;
  v3Enabled?: boolean;
  onChangeProgram?: () => void;
  billingState?: BillingHookState;
  isPolling?: boolean;
  checkoutDisabled?: boolean;
  onOpenCheckout?: () => void;
  onRefreshBilling?: () => void;
}

export function UserBar({
  userName,
  onLogout,
  activeProgram = '2.0',
  v3Enabled = false,
  onChangeProgram,
  billingState,
  isPolling = false,
  checkoutDisabled = false,
  onOpenCheckout,
  onRefreshBilling,
}: UserBarProps) {
  const programLabel =
    PROGRESSION_PRESET_META[getPresetForActiveProgram(activeProgram)].programLabel;

  const billingReady = billingState?.status === 'ready' ? billingState.billing : null;

  let billingLabel = 'Открыть безлимитные расчёты';
  let billingAction: (() => void) | undefined = onOpenCheckout;
  let billingDisabled = checkoutDisabled || isPolling;

  if (billingReady?.premium) {
    billingLabel = 'Безлимитные расчёты';
    billingAction = undefined;
    billingDisabled = true;
  } else if (billingReady?.pendingPayment) {
    billingLabel = isPolling ? 'Проверяем оплату…' : 'Проверить оплату';
    billingAction = onRefreshBilling;
  }

  return (
    <div className="user-bar">
      <div className="user-bar-identity">
        <span className="user-bar-label">Атлет</span>
        <span className="user-bar-name">{userName}</span>
        {v3Enabled ? <span className="user-bar__program">{programLabel}</span> : null}
      </div>
      <div className="user-bar-actions">
        {billingState && billingAction ? (
          <Button size="sm" variant="ghost" disabled={billingDisabled} onClick={billingAction}>
            {billingLabel}
          </Button>
        ) : billingState && billingReady?.premium ? (
          <span className="user-bar__billing-badge" aria-label="Безлимитные расчёты активны">
            Безлимит
          </span>
        ) : null}
        {v3Enabled && onChangeProgram ? (
          <Button size="sm" variant="ghost" onClick={onChangeProgram}>
            Сменить программу
          </Button>
        ) : null}
        <Button size="sm" variant="ghost" onClick={onLogout}>
          Выйти
        </Button>
      </div>
    </div>
  );
}
````

### `src/components/app/tabs.ts`
````
export const APP_TABS = ['split', 'theory'] as const;

export type AppTab = (typeof APP_TABS)[number];

/**
 * Старый id вкладки «Тренировка». После S2 (2026-11-14) она слита со «Сплитом».
 */
export const LEGACY_TRAINING_TAB = 'training';

/**
 * Старый id вкладки «Калькулятор». После M (2026-11-15) калькулятор стал
 * режимом «Разбор» внутри вкладки «Тренировка».
 */
export const LEGACY_CALCULATOR_TAB = 'calculator';

export function isAppTab(value: string | null): value is AppTab {
  return APP_TABS.some(tab => tab === value);
}

/** Разбирает id вкладки, включая устаревшие, в актуальный. */
export function normalizeTab(value: string | null): AppTab | null {
  if (value === LEGACY_TRAINING_TAB) return 'split';
  if (value === LEGACY_CALCULATOR_TAB) return 'split';
  return isAppTab(value) ? value : null;
}
````

### `src/components/auth/AuthHeroDecor.tsx`
````
import {AUTH_IMAGE_PHONE_SLOTS, type AuthImagePhoneSlot} from '../../config/auth-image-phone';
import {publicAsset} from '../../utils/publicAsset';

export const AUTH_WALLPAPER_SLUG = 'discipline-statue' as const;

const SLOT_PLACEMENT_CLASS: Record<AuthImagePhoneSlot['placement'], string> = {
  left: 'auth-hero-decor__slot--left',
  center: 'auth-hero-decor__slot--center',
  right: 'auth-hero-decor__slot--right',
};

interface AuthHeroDecorProps {
  reduced?: boolean;
}

function AuthHeroFigure({
  src,
  width,
  height,
  placement,
}: {
  src: string;
  width: number;
  height: number;
  placement: AuthImagePhoneSlot['placement'];
}) {
  const isCenter = placement === 'center';
  return (
    <div className="auth-hero-decor__figure-wrap">
      <img
        className="auth-hero-decor__figure"
        src={src}
        alt=""
        width={width}
        height={height}
        sizes={isCenter ? '(min-width: 768px) 360px, 280px' : '(min-width: 768px) 38vw, 26vw'}
        loading="eager"
        decoding="async"
        fetchPriority={isCenter ? 'high' : 'low'}
      />
    </div>
  );
}

/** Auth triptych — Vite public URLs from `publicAsset('imagePhone/…')`, not disk paths. */
export function AuthHeroDecor({reduced: _reduced = false}: AuthHeroDecorProps) {
  void _reduced;
  return (
    <div className="auth-hero-decor" aria-hidden="true">
      <div className="auth-hero-decor__base" />
      <div className="auth-hero-decor__stage">
        {AUTH_IMAGE_PHONE_SLOTS.map(slot => (
          <div
            key={slot.id}
            className={`auth-hero-decor__slot ${SLOT_PLACEMENT_CLASS[slot.placement]}`}>
            <AuthHeroFigure
              src={publicAsset(slot.src)}
              width={slot.width}
              height={slot.height}
              placement={slot.placement}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
````

### `src/components/auth/PasswordInput.tsx`
````
import {
  useCallback,
  useId,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type InputHTMLAttributes,
} from 'react';
import {PasswordStrengthMeter} from './PasswordStrengthMeter';
import {usePasswordStrength} from '../../hooks/usePasswordStrength';

interface PasswordInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'onChange' | 'value' | 'onBlur'
> {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  showStrength?: boolean;
  onBlurValidate?: (message: string | null) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
}

export function PasswordInput({
  label,
  value,
  onChange,
  error,
  showStrength = false,
  onBlurValidate,
  onBlur,
  id: externalId,
  autoComplete,
  placeholder = '••••••••',
  ...rest
}: PasswordInputProps) {
  const autoId = useId();
  const id = externalId ?? autoId;
  const meterId = `${id}-meter`;
  const errorId = error ? `${id}-error` : undefined;
  const [visible, setVisible] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [touched, setTouched] = useState(false);
  const strength = usePasswordStrength(value);
  const showMeter = showStrength && (visible || touched) && value.length > 0;

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onChange(event.target.value);
      if (!visible && event.target.value.length > 0) setVisible(true);
    },
    [onChange, visible],
  );

  const handleBlur = useCallback(
    (event: FocusEvent<HTMLInputElement>) => {
      setTouched(true);
      onBlur?.(event);
      if (showStrength && onBlurValidate) {
        onBlurValidate(value && !strength.isValid ? 'Пароль не соответствует требованиям' : null);
      }
    },
    [onBlur, onBlurValidate, showStrength, strength.isValid, value],
  );

  return (
    <div className={`ta-password-field${error ? ' ta-password-field--error' : ''}`}>
      <label htmlFor={id} className="ta-password-field__label">
        {label}
      </label>

      <div className="ta-password-field__row">
        <input
          {...rest}
          id={id}
          className={`ta-password-input${error ? ' ta-password-input--error' : ''}`}
          type={revealed ? 'text' : 'password'}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={
            [errorId, showMeter ? meterId : undefined].filter(Boolean).join(' ') || undefined
          }
          onChange={handleChange}
          onBlur={handleBlur}
          onFocus={event => {
            setVisible(true);
            rest.onFocus?.(event);
          }}
        />
        <button
          type="button"
          className="ta-password-toggle"
          onClick={() => setRevealed(current => !current)}
          aria-label={revealed ? 'Скрыть пароль' : 'Показать пароль'}
          aria-pressed={revealed}>
          {revealed ? 'Скрыть' : 'Показать'}
        </button>
      </div>

      {error && (
        <p id={errorId} className="ta-password-field__error" role="alert">
          {error}
        </p>
      )}

      {showStrength && (
        <PasswordStrengthMeter
          id={meterId}
          score={strength.score}
          label={strength.label}
          criteria={strength.criteria}
          visible={showMeter}
        />
      )}
    </div>
  );
}
````

### `src/components/auth/PasswordStrengthMeter.tsx`
````
import {useReducedMotion} from '../../hooks/useReducedMotion';
import type {PasswordCriteria, StrengthLabel} from '../../types/security';

const LABELS: Record<StrengthLabel, string> = {
  weak: 'Слабый',
  fair: 'Средний',
  good: 'Хороший',
  strong: 'Надёжный',
};

const CRITERIA: {key: keyof PasswordCriteria; label: string}[] = [
  {key: 'minLength', label: 'Минимум 8 символов'},
  {key: 'hasUppercase', label: 'Заглавная буква'},
  {key: 'hasLowercase', label: 'Строчная буква'},
  {key: 'hasDigit', label: 'Цифра'},
  {key: 'hasSpecial', label: 'Спецсимвол'},
];

interface PasswordStrengthMeterProps {
  score: number;
  label: StrengthLabel;
  criteria: PasswordCriteria;
  visible: boolean;
  id?: string;
}

export function PasswordStrengthMeter({
  score,
  label,
  criteria,
  visible,
  id,
}: PasswordStrengthMeterProps) {
  const reduced = useReducedMotion();

  if (!visible) return null;

  return (
    <div
      id={id}
      className="ta-password-meter"
      role="status"
      aria-live="polite"
      aria-label={`Надёжность пароля: ${LABELS[label]}`}>
      <div className="ta-password-meter__head">
        <span className="ta-password-meter__label">Надёжность</span>
        <span className={`ta-password-meter__value ta-password-meter__value--${label}`}>
          {LABELS[label]}
        </span>
      </div>

      <div className="ta-password-meter__segments" aria-hidden="true">
        {Array.from({length: 4}, (_, index) => (
          <span
            key={index}
            className={`ta-password-meter__segment${
              index < score ? ` ta-password-meter__segment--${label}` : ''
            }${reduced ? '' : ' ta-password-meter__segment--animated'}`}
            style={reduced ? undefined : {transitionDelay: `${index * 60}ms`}}
          />
        ))}
      </div>

      <ul className="ta-password-meter__criteria">
        {CRITERIA.map(({key, label: itemLabel}) => {
          const met = criteria[key];
          return (
            <li key={key} className={`ta-password-meter__criterion${met ? ' is-met' : ''}`}>
              <span className="ta-password-meter__mark" aria-hidden="true">
                {met ? '✓' : '✗'}
              </span>
              <span>{itemLabel}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
````

### `src/components/billing/BillingPanel.tsx`
````
import type {BillingStatus} from '@training/shared/types/billing';
import {Button} from '../ui/Button';

export interface BillingPanelProps {
  status: BillingStatus | null;
  loading: boolean;
  errorMessage?: string | null;
  isPolling: boolean;
  checkoutDisabled?: boolean;
  onCheckout: () => void;
  onRefresh: () => void;
}

export function BillingPanel({
  status,
  loading,
  errorMessage,
  isPolling,
  checkoutDisabled = false,
  onCheckout,
  onRefresh,
}: BillingPanelProps) {
  if (loading && !status) {
    return (
      <section className="billing-panel billing-panel--loading" aria-live="polite">
        <p className="billing-panel__meta">Загрузка статуса оплаты…</p>
      </section>
    );
  }

  if (!status) {
    return (
      <section className="billing-panel billing-panel--error" aria-live="polite">
        <p className="billing-panel__meta">{errorMessage ?? 'Статус оплаты недоступен'}</p>
        <Button size="sm" variant="ghost" type="button" onClick={onRefresh}>
          Обновить статус
        </Button>
      </section>
    );
  }

  // Premium already shown in UserBar badge — keep first viewport quiet.
  if (status.premium) {
    return null;
  }

  return (
    <section className="billing-panel" aria-label="Лимит бесплатных расчётов">
      <div className="billing-panel__header">
        <p className="billing-panel__title">Бесплатные расчёты 1ПМ</p>
        <p className="billing-panel__meta">
          Осталось {status.remaining} из {status.freeLimit}. Разовая оплата {status.price}{' '}
          {status.currency} — безлимит навсегда.
        </p>
      </div>

      {status.pendingPayment ? (
        <p className="billing-panel__notice" role="status">
          Ожидаем подтверждение оплаты{isPolling ? '…' : ''}.
        </p>
      ) : null}

      {errorMessage ? (
        <p className="billing-panel__error" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <div className="billing-panel__actions">
        <Button
          type="button"
          className="billing-panel__checkout"
          disabled={checkoutDisabled || isPolling}
          onClick={onCheckout}>
          Открыть безлимитные расчёты
        </Button>
        {status.pendingPayment ? (
          <Button type="button" size="sm" variant="ghost" disabled={isPolling} onClick={onRefresh}>
            Проверить оплату
          </Button>
        ) : null}
      </div>
    </section>
  );
}
````

### `src/components/calculator/ExerciseDossier.tsx`
````
import {MuscleMap} from '../MuscleMap';
import {EXERCISE_INSIGHTS} from '../../data/exerciseInsights';

interface ExerciseDossierProps {
  selectedExercise?: string;
}

/**
 * Фаза 5: досье упражнения — карта стимула + инсайты + роль/сравнение/норматив.
 * Обёртка над MuscleMap, чтобы вкладка «Разбор» показывала единый блок разбора.
 */
export function ExerciseDossier({selectedExercise}: ExerciseDossierProps) {
  const insight = selectedExercise
    ? EXERCISE_INSIGHTS[
        Object.keys(EXERCISE_INSIGHTS).find(k => k === selectedExercise) ?? ''
      ]
    : undefined;

  return (
    <div className="pv-dossier">
      {insight ? (
        <div className="pv-dossier__summary">
          <h4 className="pv-dossier__title">Разбор упражнения</h4>
          <p className="pv-dossier__role">{insight.role}</p>
        </div>
      ) : null}
      <MuscleMap selectedExercise={selectedExercise} />
    </div>
  );
}
````

### `src/components/calculator/ExercisePicker.tsx`
````
import {useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties} from 'react';
import type {SavedExercise} from '../../types';
import {EwTriggerChevron} from '../ui/EwTriggerChevron';

export interface ExercisePickerItem {
  key: string;
  name: string;
  typeLabel: string;
  typeColor: string;
}

export interface ExercisePickerProps {
  value: string;
  onChange: (key: string) => void;
  items: ExercisePickerItem[];
  savedExercises?: SavedExercise[];
  placeholder?: string;
  menuTitle?: string;
  triggerId?: string;
  ariaLabelledBy?: string;
}

export function ExercisePicker({
  value,
  onChange,
  items,
  savedExercises = [],
  placeholder = 'Выберите упражнение',
  menuTitle = 'Выбери упражнение',
  triggerId,
  ariaLabelledBy,
}: ExercisePickerProps) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const menuId = `${titleId}-menu`;
  const shellRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const savedByKey = useMemo(
    () => new Map(savedExercises.map(saved => [saved.exerciseKey, saved])),
    [savedExercises],
  );
  const activeItem = items.find(item => item.key === value);

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!shellRef.current?.contains(event.target as Node)) close();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      close();
      triggerRef.current?.focus({preventScroll: true});
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [close, open]);

  function pick(key: string) {
    onChange(key);
    close();
    triggerRef.current?.focus({preventScroll: true});
  }

  return (
    <div ref={shellRef} className="ew-select">
      <button
        ref={triggerRef}
        id={triggerId}
        className={`ew-trigger${activeItem ? '' : ' ew-trigger--placeholder'}`}
        onClick={() => setOpen(current => !current)}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-labelledby={ariaLabelledBy}>
        <span className="ew-trigger-copy">
          <span className="ew-trigger-name">{activeItem?.name ?? placeholder}</span>
          {activeItem ? <span className="ew-trigger-meta">{activeItem.typeLabel}</span> : null}
        </span>
        <span className={`ew-trigger-icon${open ? ' is-open' : ''}`} aria-hidden="true">
          <EwTriggerChevron />
        </span>
      </button>

      <div className={`ew-menu-panel${open ? ' is-open' : ''}`} inert={!open}>
        <div className="ew-menu-panel__clip">
          <div
            id={menuId}
            className="ew-menu"
            role="listbox"
            aria-labelledby={titleId}
            aria-hidden={!open}>
            <div id={titleId} className="ew-menu-title">
              {menuTitle}
            </div>
            <div className="ew-options">
              {items.map(item => (
                <ExercisePickerOption
                  key={item.key}
                  item={item}
                  active={item.key === value}
                  saved={savedByKey.get(item.key)}
                  onPick={pick}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExercisePickerOption({
  item,
  active,
  saved,
  onPick,
}: {
  item: ExercisePickerItem;
  active: boolean;
  saved?: SavedExercise;
  onPick: (key: string) => void;
}) {
  return (
    <button
      className={`ew-option${active ? ' is-active' : ''}`}
      type="button"
      role="option"
      aria-selected={active}
      onClick={() => onPick(item.key)}>
      <span
        className="ew-option-swatch"
        style={{'--ew-option-color': item.typeColor} as CSSProperties}
        aria-hidden="true"
      />
      <span className="ew-option-copy">
        <strong>{item.name}</strong>
        <span>{item.typeLabel}</span>
      </span>
      {saved ? <span className="ew-option-rm">{saved.oneRM} кг</span> : null}
      {active ? (
        <span className={`ew-option-check${saved ? ' has-rm' : ''}`} aria-hidden="true">
          ✓
        </span>
      ) : null}
    </button>
  );
}
````

### `src/components/calculator/LockedCalculationResult.tsx`
````
import {Button} from '../ui/Button';

export interface LockedCalculationResultProps {
  onCheckout: () => void;
  checkoutDisabled?: boolean;
}

export function LockedCalculationResult({
  onCheckout,
  checkoutDisabled = false,
}: LockedCalculationResultProps) {
  return (
    <section
      className="locked-calc-result"
      aria-label="Результат расчёта недоступен"
      aria-live="polite">
      <div className="locked-calc-result__card">
        <p className="locked-calc-result__eyebrow">Лимит бесплатных расчётов</p>
        <h3 className="locked-calc-result__title">Новый результат скрыт</h3>
        <p className="locked-calc-result__copy">
          Введённые данные сохранены. Расчётный максимум станет доступен после оплаты безлимитного
          доступа.
        </p>
        <Button
          type="button"
          className="locked-calc-result__cta"
          disabled={checkoutDisabled}
          onClick={onCheckout}>
          Оплатить безлимит
        </Button>
      </div>
    </section>
  );
}
````

### `src/components/calculator/ProgramV3ProgressChart.tsx`
````
import {useState, type CSSProperties, type KeyboardEvent} from 'react';
import {
  useProgramV3Progress,
  type ProgramV3ChartRow,
  type ProgramV3ChartWeek,
} from '../../hooks/useProgramV3Progress';

const TIP_WIDTH = 232;
const TIP_HEIGHT = 78;
const TIP_MARGIN = 16;
const CHART_WIDTH = 800;

function formatWeight(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function weightLabel(week: ProgramV3ChartWeek): string {
  if (week.weightDisplay != null) return week.weightDisplay;
  if (week.hasWeight && week.weight != null) return `${formatWeight(week.weight)} кг`;
  if (week.loadLabel) return week.loadLabel;
  return '—';
}

function schemeLabel(week: ProgramV3ChartWeek): string {
  return week.scheme;
}

function volumeLabel(week: ProgramV3ChartWeek): string {
  return `${week.totalReps} повт`;
}

function phaseHint(week: ProgramV3ChartWeek): string {
  if (week.isTestWeek && week.weightDisplay === '?') {
    return 'введите результат в тренировке';
  }
  if (week.isPrepWeek) return week.loadLabel ?? 'подготовка';
  if (week.status === 'missing_test') return 'нужен тест раньше';
  if (week.isPreviewWeight) return 'оценка по черновому 1ПМ';
  if (week.phaseLabel === 'Разгрузка') return 'восстановление';
  if (week.phaseLabel === 'Пик') return 'пик';
  if (week.phaseLabel === 'Сила') return 'интенсификация';
  if (week.phaseLabel === 'Гипертрофия') return 'гипертрофия';
  return week.phaseLabel;
}

interface ProgramV3ProgressChartProps {
  exerciseName: string;
  rows: ProgramV3ChartRow[];
}

export default function ProgramV3ProgressChart({exerciseName, rows}: ProgramV3ProgressChartProps) {
  const {listWeeks, chartWeeks, phases, linePath, areaPath, viewBox, grid} =
    useProgramV3Progress(rows);
  const [activeWeek, setActiveWeek] = useState<number | null>(null);

  const activeChart =
    activeWeek == null ? null : (chartWeeks.find(week => week.week === activeWeek) ?? null);

  const tipX = activeChart
    ? Math.max(
        TIP_MARGIN,
        Math.min(CHART_WIDTH - TIP_WIDTH - TIP_MARGIN, activeChart.x - TIP_WIDTH / 2),
      )
    : TIP_MARGIN;

  const listDesc = `${listWeeks.length} недель: рабочий вес и фаза для ${exerciseName}.`;
  const svgDesc = `${chartWeeks.length} недель на графике: интенсивность в килограммах и объём в повторениях. Подготовка (1–3) скрыта.`;

  const keyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setActiveWeek(null);
      return;
    }
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const currentIndex =
      activeWeek == null
        ? 0
        : Math.max(
            0,
            listWeeks.findIndex(week => week.week === activeWeek),
          );
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = Math.max(0, Math.min(listWeeks.length - 1, currentIndex + delta));
    setActiveWeek(listWeeks[nextIndex]?.week ?? null);
  };

  if (listWeeks.length === 0) {
    return (
      <p className="program-v3-progress__empty" role="status">
        Пока нет данных для графика. Проведи тест 1ПМ для этого упражнения — график построится.
      </p>
    );
  }

  return (
    <section
      className="program-v3-progress ta-period progression-preview"
      aria-label={`Прогрессия: ${exerciseName}`}>
      <p id="program-v3-progress-list-desc" className="progression-preview__sr-only">
        {listDesc}
      </p>

      <div className="ta-period__phases" aria-hidden="true">
        {phases.map(phase => (
          <span
            key={`${phase.label}-${phase.weeks}`}
            className="ta-period__phase"
            title={phase.title}
            style={
              {
                flexGrow: phase.weeks,
                '--phase-color': `var(${phase.colorVar})`,
                '--phase-bg': `var(${phase.tintVar})`,
              } as CSSProperties
            }>
            {phase.label}
          </span>
        ))}
      </div>

      <div className="ta-period__scroll">
        <svg
          className="ta-period__svg"
          viewBox={viewBox}
          preserveAspectRatio="none"
          role="img"
          aria-labelledby="program-v3-progress-title program-v3-progress-desc">
          <title id="program-v3-progress-title">Прогрессия по неделям</title>
          <desc id="program-v3-progress-desc">{svgDesc}</desc>
          {grid.map(y => (
            <line key={y} className="ta-period__grid" x1="56" x2="744" y1={y} y2={y} />
          ))}
          <text className="ta-period__axis" x="12" y="34">
            кг
          </text>
          <text className="ta-period__axis" x="748" y="34">
            повт
          </text>
          {linePath ? <path className="ta-period__area" d={areaPath} /> : null}
          {linePath ? <path className="ta-period__line" d={linePath} pathLength={1} /> : null}
          {chartWeeks.map((week, index) => {
            const isActive = activeWeek === week.week;
            return (
              <g key={week.week}>
                <rect
                  className={`ta-period__bar${isActive ? ' is-active' : ''}${week.isTestWeek ? ' is-test' : ''}`}
                  x={week.barX}
                  y={week.barY}
                  width="40"
                  height={week.barHeight}
                  style={{animationDelay: `${index * 60}ms`}}
                  onPointerEnter={() => setActiveWeek(week.week)}
                  onPointerLeave={() => setActiveWeek(null)}
                />
                {week.isTestWeek && week.weightDisplay === '?' ? (
                  <>
                    <circle
                      className={`ta-period__point ta-period__point--test${isActive ? ' is-active' : ''}`}
                      cx={week.x}
                      cy={week.y}
                      r="3"
                      onPointerEnter={() => setActiveWeek(week.week)}
                      onPointerLeave={() => setActiveWeek(null)}
                    />
                    <text
                      className="ta-period__test-mark"
                      x={week.x}
                      y={week.y - 10}
                      textAnchor="middle"
                      onPointerEnter={() => setActiveWeek(week.week)}
                      onPointerLeave={() => setActiveWeek(null)}>
                      ?
                    </text>
                  </>
                ) : week.hasWeight ? (
                  <circle
                    className={`ta-period__point${week.isTestWeek ? ' ta-period__point--test' : ''}${isActive ? ' is-active' : ''}`}
                    cx={week.x}
                    cy={week.y}
                    r="4"
                    onPointerEnter={() => setActiveWeek(week.week)}
                    onPointerLeave={() => setActiveWeek(null)}
                  />
                ) : (
                  <circle
                    className={`ta-period__point ta-period__point--muted${isActive ? ' is-active' : ''}`}
                    cx={week.x}
                    cy={week.y}
                    r="3"
                    onPointerEnter={() => setActiveWeek(week.week)}
                    onPointerLeave={() => setActiveWeek(null)}
                  />
                )}
                <text className="ta-period__week-label" x={week.x} y="264" textAnchor="middle">
                  {week.week}
                </text>
              </g>
            );
          })}
          {activeChart ? (
            <g className="ta-period__tip" transform={`translate(${tipX}, 14)`}>
              <line
                className="ta-period__cursor"
                x1={activeChart.x - tipX}
                x2={activeChart.x - tipX}
                y1="0"
                y2="228"
              />
              <rect width={TIP_WIDTH} height={TIP_HEIGHT} rx="10" />
              <text x="14" y="21">
                Неделя {activeChart.week} · {activeChart.phaseLabel}
              </text>
              <text x="14" y="42">
                {weightLabel(activeChart)} · {schemeLabel(activeChart)}
              </text>
              <text x="14" y="63">
                {volumeLabel(activeChart)} · {phaseHint(activeChart)}
              </text>
            </g>
          ) : null}
        </svg>
      </div>

      <div
        className="ta-period__weeks ta-period__weeks--preview"
        role="listbox"
        aria-label="Недели программы"
        aria-describedby="program-v3-progress-list-desc"
        tabIndex={0}
        onKeyDown={keyDown}>
        {listWeeks.map(week => {
          const isActive = activeWeek === week.week;
          return (
            <button
              key={week.week}
              id={`program-v3-week-${week.week}`}
              className={`ta-period-week${isActive ? ' is-active' : ''}${week.isTestWeek ? ' is-test' : ''}${week.isPrepWeek ? ' is-prep' : ''}`}
              type="button"
              role="option"
              aria-selected={isActive}
              style={
                {
                  '--phase-color': `var(${week.phaseColorVar})`,
                  '--phase-bg': `var(${week.phaseTintVar})`,
                } as CSSProperties
              }
              onFocus={() => setActiveWeek(week.week)}
              onMouseEnter={() => setActiveWeek(week.week)}
              onMouseLeave={() => setActiveWeek(null)}
              onClick={() => setActiveWeek(isActive ? null : week.week)}>
              <span>Нед {week.week}</span>
              <strong>{weightLabel(week)}</strong>
              <span>{schemeLabel(week)}</span>
              <span>{volumeLabel(week)}</span>
              <em>{week.phaseLabel}</em>
            </button>
          );
        })}
      </div>
    </section>
  );
}
````

### `src/components/calculator/ProgressionPresetPicker.tsx`
````
import type {ProgramSettings} from '../../types';
import ProgressionPreviewChart from './ProgressionPreviewChart';

interface ProgressionPresetPickerProps {
  settings: ProgramSettings;
  onChange?: (patch: Partial<ProgramSettings>) => void;
  showDaysPerWeek?: boolean;
  showPreview?: boolean;
}

/** Single optimal track · 2 days/week — no toggles; chart preview only. */
export default function ProgressionPresetPicker({
  settings,
  showPreview = true,
}: ProgressionPresetPickerProps) {
  if (!showPreview) return null;

  return (
    <div className="progression-controls program-settings">
      <ProgressionPreviewChart settings={settings} />
    </div>
  );
}
````

### `src/components/calculator/ProgressionPreviewChart.tsx`
````
import {useState, type CSSProperties, type KeyboardEvent} from 'react';
import type {ProgramSettings} from '../../types';
import {
  getProgressionPreviewMeta,
  getTestWeekExplanation,
} from '@training/shared/program/progressionPreview';
import {PROGRESSION_PRESET_META} from '@training/shared/program/progressionPresets';
import {useProgressionPreview, type PreviewChartWeek} from '../../hooks/useProgressionPreview';

const TIP_WIDTH = 232;
const TIP_HEIGHT = 78;
const TIP_MARGIN = 16;
const CHART_WIDTH = 800;

function formatWeight(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function weightLabel(week: PreviewChartWeek): string {
  if (week.weightDisplay != null) return week.weightDisplay;
  if (week.hasWeight && week.weight != null) return `${formatWeight(week.weight)} кг`;
  return week.loadLabel ?? '—';
}

function schemeLabel(week: PreviewChartWeek): string {
  return week.schemeDisplay ?? `${week.sets}×${week.reps}`;
}

function volumeLabel(week: PreviewChartWeek): string {
  if (week.repsDisplay != null) return `${week.repsDisplay} повт`;
  return `${week.totalReps} повт`;
}

function phaseHint(week: PreviewChartWeek): string {
  if (week.isTestWeek) {
    if (week.pct != null) {
      return `по программе ${week.pct}% · повторения на отказе`;
    }
    return 'введи вес × повторения после отказа';
  }
  const label = week.phaseLabel;
  if (label === 'Разгрузка') return 'восстановление';
  if (label === 'Пик') return 'пик';
  if (label === 'Сила') return 'интенсификация';
  if (label === 'Гипертрофия') return 'гипертрофия';
  return 'накопление';
}

interface ProgressionPreviewChartProps {
  settings: ProgramSettings;
}

export default function ProgressionPreviewChart({settings}: ProgressionPreviewChartProps) {
  const meta = getProgressionPreviewMeta(settings);
  const {weeks, phases, linePath, areaPath, viewBox, grid, deloadWeek} =
    useProgressionPreview(settings);
  const presetMeta = PROGRESSION_PRESET_META[settings.progressionPreset];
  const testWeekExplanation = getTestWeekExplanation(settings.progressionPreset);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);

  const [prevPreset, setPrevPreset] = useState(settings.progressionPreset);
  const [prevDays, setPrevDays] = useState(settings.daysPerWeek);

  if (settings.progressionPreset !== prevPreset || settings.daysPerWeek !== prevDays) {
    setPrevPreset(settings.progressionPreset);
    setPrevDays(settings.daysPerWeek);
    setActiveIndex(null);
    setExpanded(false);
  }

  const active = activeIndex == null ? null : weeks[activeIndex];
  const tipX = active
    ? Math.max(TIP_MARGIN, Math.min(CHART_WIDTH - TIP_WIDTH - TIP_MARGIN, active.x - TIP_WIDTH / 2))
    : TIP_MARGIN;

  const listDesc =
    deloadWeek != null
      ? `${weeks.length} недель: рабочий вес и фаза. Неделя ${deloadWeek} — разгрузка.`
      : `${weeks.length} недель: рабочий вес и фаза по неделям.`;

  const svgDesc =
    deloadWeek != null
      ? `${weeks.length} недель: интенсивность в килограммах и объём в повторениях. Неделя ${deloadWeek} — разгрузка.`
      : `${weeks.length} недель: интенсивность в килограммах и объём в повторениях.`;

  const keyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setActiveIndex(null);
      return;
    }
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const current = activeIndex ?? 0;
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    setActiveIndex(Math.max(0, Math.min(weeks.length - 1, current + delta)));
  };

  const sectionLabel = expanded
    ? `Пример прогрессии: ${meta.title}, ${presetMeta.label}`
    : `Пример прогрессии, свёрнуто: ${meta.title}`;

  return (
    <section
      key={`${settings.progressionPreset}-${settings.daysPerWeek}`}
      className="progression-preview ta-period"
      aria-label={sectionLabel}>
      <details
        className="progression-preview__details"
        open={expanded}
        onToggle={event => setExpanded(event.currentTarget.open)}>
        <summary className="progression-preview__summary">
          <span className="progression-preview__summary-text">
            <span className="progression-preview__summary-action">
              {expanded ? 'Скрыть пример прогрессии' : 'Показать пример прогрессии'}
            </span>
            <span className="progression-preview__summary-title">{meta.title}</span>
            <span className="progression-preview__summary-meta">{meta.subtitle}</span>
          </span>
        </summary>

        <div className="progression-preview__content">
          <div className="progression-preview__inner">
            <header className="progression-preview__head">
              <p className="progression-preview__note">{testWeekExplanation}</p>
            </header>

            <p id="progression-preview-list-desc" className="progression-preview__sr-only">
              {presetMeta.description}. {listDesc}
            </p>

            <div className="ta-period__phases" aria-hidden="true">
        {phases.map(phase => (
          <span
            key={`${phase.label}-${phase.weeks}`}
            className="ta-period__phase"
            style={
              {
                flexGrow: phase.weeks,
                '--phase-color': `var(${phase.colorVar})`,
                '--phase-bg': `var(${phase.tintVar})`,
              } as CSSProperties
            }>
            {phase.label}
          </span>
        ))}
      </div>

      <div className="ta-period__scroll">
        <svg
          className="ta-period__svg"
          viewBox={viewBox}
          preserveAspectRatio="none"
          role="img"
          aria-labelledby="progression-preview-title progression-preview-desc">
          <title id="progression-preview-title">Пример прогрессии по неделям</title>
          <desc id="progression-preview-desc">{svgDesc}</desc>
          {grid.map(y => (
            <line key={y} className="ta-period__grid" x1="56" x2="744" y1={y} y2={y} />
          ))}
          <text className="ta-period__axis" x="12" y="34">
            кг
          </text>
          <text className="ta-period__axis" x="748" y="34">
            повт
          </text>
          <path className="ta-period__area" d={areaPath} />
          <path className="ta-period__line" d={linePath} pathLength={1} />
          {weeks.map((week, index) => (
            <g key={week.week}>
              <rect
                className={`ta-period__bar${activeIndex === index ? ' is-active' : ''}${week.isDeload ? ' is-deload' : ''}${week.isTestWeek ? ' is-test' : ''}`}
                x={week.barX}
                y={week.barY}
                width="40"
                height={week.barHeight}
                style={{animationDelay: `${index * 60}ms`}}
                onPointerEnter={() => setActiveIndex(index)}
                onPointerLeave={() => setActiveIndex(null)}
              />
              {week.isTestWeek && !week.hasWeight ? (
                <>
                  <circle
                    className={`ta-period__point ta-period__point--test${activeIndex === index ? ' is-active' : ''}`}
                    cx={week.x}
                    cy={week.y}
                    r="3"
                    onPointerEnter={() => setActiveIndex(index)}
                    onPointerLeave={() => setActiveIndex(null)}
                  />
                  <text
                    className="ta-period__test-mark"
                    x={week.x}
                    y={week.y - 10}
                    textAnchor="middle"
                    onPointerEnter={() => setActiveIndex(index)}
                    onPointerLeave={() => setActiveIndex(null)}>
                    ?
                  </text>
                </>
              ) : week.hasWeight ? (
                <circle
                  className={`ta-period__point${week.isTestWeek ? ' ta-period__point--test' : ''}${activeIndex === index ? ' is-active' : ''}`}
                  cx={week.x}
                  cy={week.y}
                  r="4"
                  onPointerEnter={() => setActiveIndex(index)}
                  onPointerLeave={() => setActiveIndex(null)}
                />
              ) : (
                <circle
                  className={`ta-period__point ta-period__point--muted${activeIndex === index ? ' is-active' : ''}`}
                  cx={week.x}
                  cy={week.y}
                  r="3"
                  onPointerEnter={() => setActiveIndex(index)}
                  onPointerLeave={() => setActiveIndex(null)}
                />
              )}
              <text className="ta-period__week-label" x={week.x} y="264" textAnchor="middle">
                {week.week}
              </text>
            </g>
          ))}
          {active ? (
            <g className="ta-period__tip" transform={`translate(${tipX}, 14)`}>
              <line
                className="ta-period__cursor"
                x1={active.x - tipX}
                x2={active.x - tipX}
                y1="0"
                y2="228"
              />
              <rect width={TIP_WIDTH} height={TIP_HEIGHT} rx="10" />
              <text x="14" y="21">
                Неделя {active.week} · {active.phaseLabel}
              </text>
              <text x="14" y="42">
                {weightLabel(active)} · {schemeLabel(active)}
              </text>
              <text x="14" y="63">
                {volumeLabel(active)} · {phaseHint(active)}
              </text>
            </g>
          ) : null}
        </svg>
      </div>

      <div
        className="ta-period__weeks ta-period__weeks--preview"
        role="listbox"
        aria-label="Недели примера прогрессии"
        aria-describedby="progression-preview-list-desc"
        tabIndex={0}
        onKeyDown={keyDown}>
        {weeks.map((week, index) => (
          <button
            key={week.week}
            id={`progression-preview-week-${week.week}`}
            className={`ta-period-week${activeIndex === index ? ' is-active' : ''}${week.isDeload ? ' is-deload' : ''}${week.isTestWeek ? ' is-test' : ''}`}
            type="button"
            role="option"
            aria-selected={activeIndex === index}
            style={
              {
                '--phase-color': `var(${week.phaseColorVar})`,
                '--phase-bg': `var(${week.phaseTintVar})`,
              } as CSSProperties
            }
            onFocus={() => setActiveIndex(index)}
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}>
            <span>Нед {week.week}</span>
            <strong>{weightLabel(week)}</strong>
            <span>{schemeLabel(week)}</span>
            <span>{volumeLabel(week)}</span>
            <em>{week.phaseLabel}</em>
          </button>
        ))}
      </div>
          </div>
        </div>
      </details>
    </section>
  );
}
````

### `src/components/calculator/TestApproachMetrics.tsx`
````
import {EXERCISES} from '../../data/exercises';
import {PremiumInput} from '../ui/PremiumInput';

type ExerciseConfig = (typeof EXERCISES)[string];

interface TestApproachMetricsProps {
  isBodyWeightLift: boolean;
  config: ExerciseConfig;
  testWeight: string;
  setTestWeight: (value: string) => void;
  testBodyWeight: string;
  setTestBodyWeight: (value: string) => void;
  testExtraWeight: string;
  setTestExtraWeight: (value: string) => void;
  testReps: string;
  setTestReps: (value: string) => void;
}

export function TestApproachMetrics({
  isBodyWeightLift,
  config,
  testWeight,
  setTestWeight,
  testBodyWeight,
  setTestBodyWeight,
  testExtraWeight,
  setTestExtraWeight,
  testReps,
  setTestReps,
}: TestApproachMetricsProps) {
  return (
    <div className="calc-test__metrics">
      {isBodyWeightLift ? (
        <>
          <PremiumInput
            id="calc-body-weight"
            variant="stepper"
            label="Вес тела"
            type="number"
            inputMode="decimal"
            autoComplete="off"
            placeholder="80"
            unit="кг"
            step={config.step}
            value={testBodyWeight}
            onValueChange={setTestBodyWeight}
          />
          <PremiumInput
            id="calc-extra-weight"
            variant="stepper"
            label="Доп. вес"
            type="number"
            inputMode="decimal"
            autoComplete="off"
            placeholder="0"
            unit="кг"
            step={config.step}
            value={testExtraWeight}
            onValueChange={setTestExtraWeight}
          />
        </>
      ) : (
        <PremiumInput
          id="calc-weight"
          variant="stepper"
          label="Вес"
          type="number"
          inputMode="decimal"
          autoComplete="off"
          placeholder="80"
          unit="кг"
          step={config.step}
          value={testWeight}
          onValueChange={setTestWeight}
        />
      )}
      <PremiumInput
        id="calc-reps"
        variant="stepper"
        label="Повторений"
        type="number"
        inputMode="numeric"
        autoComplete="off"
        placeholder="6"
        step={1}
        value={testReps}
        onValueChange={setTestReps}
      />
    </div>
  );
}
````

### `src/components/calculator/TestApproachSection.tsx`
````
import type {CSSProperties} from 'react';
import type {UserData} from '../../types';
import {EXERCISES} from '../../data/exercises';
import ExerciseWheel from '../ExerciseWheel';
import {SectionBlock, NoteBox} from '../SectionBlock';
import {Button} from '../ui/Button';
import {TestApproachMetrics} from './TestApproachMetrics';

export interface TestApproachSectionProps {
  userData: UserData;
  selectedExercise: string;
  selectExercise: (key: string) => void;
  testWeight: string;
  setTestWeight: (value: string) => void;
  testBodyWeight: string;
  setTestBodyWeight: (value: string) => void;
  testExtraWeight: string;
  setTestExtraWeight: (value: string) => void;
  testReps: string;
  setTestReps: (value: string) => void;
  keyboardInsetPx: number;
  onCalculate: () => void;
  isCalculating?: boolean;
  calculateError?: string | null;
  freeRemaining?: number | null;
  billingPremium?: boolean;
}

function TestApproachFootnote({isBodyWeightLift}: {isBodyWeightLift: boolean}) {
  if (isBodyWeightLift) {
    return (
      <p className="calc-test__footnote">
        <span className="calc-test__footnote-lead">Упражнение с весом тела.</span> Вес тела и доп.
        вес. В таблице — только прибавка; минус — ассист.
      </p>
    );
  }
  return (
    <p className="calc-test__footnote">
      <span className="calc-test__footnote-lead">Как считать.</span> Отказ на 4–8 повторений → 1ПМ и
      веса на 8 недель. Наведи на строку — подсветка блинов.
    </p>
  );
}

export function TestApproachSection({
  userData,
  selectedExercise,
  selectExercise,
  testWeight,
  setTestWeight,
  testBodyWeight,
  setTestBodyWeight,
  testExtraWeight,
  setTestExtraWeight,
  testReps,
  setTestReps,
  keyboardInsetPx,
  onCalculate,
  isCalculating = false,
  calculateError = null,
  freeRemaining = null,
  billingPremium = false,
}: TestApproachSectionProps) {
  const config = EXERCISES[selectedExercise];
  const isBodyWeightLift = Boolean(config?.usesBodyWeight || config?.isPullup);
  const shellStyle =
    keyboardInsetPx > 0
      ? ({'--calc-test-keyboard-inset': `${keyboardInsetPx}px`} as CSSProperties)
      : undefined;

  return (
    <SectionBlock
      num="01"
      title="Тестовый подход"
      variant="apple"
      className="calc-test-section"
      titleId="calc-test-heading">
      <form
        className={`calc-test${isBodyWeightLift ? ' calc-test--pullup' : ''}`}
        style={shellStyle}
        noValidate
        onSubmit={event => {
          event.preventDefault();
          onCalculate();
        }}>
        <div className="calc-test__exercise">
          <label className="calc-test__label" htmlFor="calc-exercise-trigger">
            Упражнение
          </label>
          <div id="calc-exercise-trigger">
            <ExerciseWheel
              value={selectedExercise}
              onChange={selectExercise}
              savedExercises={userData.exercises}
            />
          </div>
        </div>

        <TestApproachMetrics
          isBodyWeightLift={isBodyWeightLift}
          config={config}
          testWeight={testWeight}
          setTestWeight={setTestWeight}
          testBodyWeight={testBodyWeight}
          setTestBodyWeight={setTestBodyWeight}
          testExtraWeight={testExtraWeight}
          setTestExtraWeight={setTestExtraWeight}
          testReps={testReps}
          setTestReps={setTestReps}
        />

        <div className="calc-test__action" role="group" aria-label="Расчёт результата">
          {!billingPremium && freeRemaining !== null ? (
            <p className="calc-test__limit" role="status">
              Осталось бесплатных расчётов: {freeRemaining}
            </p>
          ) : null}
          {calculateError ? (
            <p className="calc-test__error" role="alert">
              {calculateError}
            </p>
          ) : null}
          <div className="calc-test__action-inner">
            <Button
              type="submit"
              className="calc-test__submit"
              disabled={isCalculating}
              aria-busy={isCalculating}>
              {isCalculating ? 'Считаем…' : 'Рассчитать'}
            </Button>
            <span className="calc-test__action-hint" aria-hidden="true">
              <kbd>↵</kbd>
            </span>
          </div>
        </div>
      </form>

      <NoteBox variant="apple">
        <TestApproachFootnote isBodyWeightLift={isBodyWeightLift} />
      </NoteBox>
    </SectionBlock>
  );
}
````

### `src/components/journal/JournalProgressChart.tsx`
````
import {useState, type KeyboardEvent} from 'react';
import type {JournalSession, JournalSet} from '../../types';
import {useJournalProgressChart, type JournalChartWeek} from '../../hooks/useJournalProgressChart';

function formatDateFull(dateStr: string | null): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  return date
    .toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
    .replace(' г.', '');
}

function formatDateShort(dateStr: string | null): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    return `${parts[2]}.${parts[1]}`;
  }
  return dateStr;
}

function formatRestGap(days: number | null | undefined): string | null {
  if (days == null || days < 0) return null;
  if (days === 0) return '0 дн';
  return `+${days} дн`;
}

function getSessionSchemeSummary(sets: JournalSet[]): string {
  if (!sets || sets.length === 0) return '—';
  const firstSet = sets[0]!;
  const allSame = sets.every(s => s.weight === firstSet.weight && s.reps === firstSet.reps);
  if (allSame) {
    return `${sets.length} × ${firstSet.reps}`;
  }
  const repsList = sets.map(s => s.reps);
  const minReps = Math.min(...repsList);
  const maxReps = Math.max(...repsList);
  const repsStr = minReps === maxReps ? String(minReps) : `${minReps}-${maxReps}`;
  return `${sets.length} × ${repsStr}`;
}

function areaPath(weeks: JournalChartWeek[]): string {
  const points = weeks.filter(w => w.hasData && w.y != null) as {x: number; y: number}[];
  if (points.length === 0) return '';
  const base = 238; // VIEW.bottom
  const line = points
    .map(
      (point, index) => `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(1)} ${point.y!.toFixed(1)}`,
    )
    .join(' ');
  return `${line} L ${points[points.length - 1].x.toFixed(1)} ${base} L ${points[0].x.toFixed(1)} ${base} Z`;
}

interface JournalProgressChartProps {
  sessions: JournalSession[];
}

const TIP_WIDTH = 232;
const TIP_HEIGHT = 78;
const TIP_MARGIN = 16;
const CHART_WIDTH = 800;

export function JournalProgressChart({sessions}: JournalProgressChartProps) {
  const model = useJournalProgressChart(sessions);
  const {journalWeeks, journalLinePath, journalAdjustedLinePath, viewBox, grid, weightTicks} = model;

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex == null ? null : journalWeeks[activeIndex];

  const hasHistory = sessions.some(s => s.sets && s.sets.length > 0);

  if (!hasHistory) {
    return (
      <div className="journal-chart-empty">
        <p className="journal-chart-empty__title">Запиши первый подход</p>
        <p className="journal-chart-empty__hint">
          Сохрани подходы с весом и повторениями — тренд построится по факту, не по программе.
        </p>
      </div>
    );
  }

  const tipX = active
    ? Math.max(TIP_MARGIN, Math.min(CHART_WIDTH - TIP_WIDTH - TIP_MARGIN, active.x - TIP_WIDTH / 2))
    : TIP_MARGIN;

  const keyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setActiveIndex(null);
      return;
    }
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();

    const dataIndices = journalWeeks.reduce<number[]>((acc, w, idx) => {
      if (w.hasData) acc.push(idx);
      return acc;
    }, []);

    if (dataIndices.length === 0) return;

    const currentIdx = activeIndex ?? -1;
    const listIndex = dataIndices.indexOf(currentIdx);

    let nextListIndex = 0;
    if (listIndex !== -1) {
      const delta = event.key === 'ArrowRight' ? 1 : -1;
      nextListIndex = Math.max(0, Math.min(dataIndices.length - 1, listIndex + delta));
    }

    setActiveIndex(dataIndices[nextListIndex]);
  };

  const chartAreaPath = areaPath(journalWeeks);

  return (
    <section className="ta-period" aria-label={`График прогрессии, ${journalWeeks.length} сессий`}>
      <div className="ta-period__scroll">
        <svg
          className="ta-period__svg"
          viewBox={viewBox}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-labelledby="journal-chart-title journal-chart-desc">
          <title id="journal-chart-title">График прогрессии</title>
          <desc id="journal-chart-desc">
            История сессий: пик 1ПМ в килограммах и объем в килограмм-повторениях.
          </desc>

          {/* Grid lines */}
          {grid.map(y => (
            <line key={y} className="ta-period__grid" x1="56" x2="744" y1={y} y2={y} />
          ))}

          {/* Left Axis: Weight values */}
          {weightTicks.map(tick => (
            <text key={tick.y} className="ta-period__axis" x="12" y={tick.y + 4} textAnchor="start">
              {tick.value}
            </text>
          ))}

          {/* Right Axis: label */}
          <text className="ta-period__axis" x="748" y="34" textAnchor="end">
            объём
          </text>

          {/* Area under line */}
          {chartAreaPath && <path className="ta-period__area" d={chartAreaPath} />}

          {/* Trajectory line */}
          {journalLinePath && (
            <path className="ta-period__line" d={journalLinePath} pathLength={1} />
          )}

          {/* Adjusted trajectory (with reserve) — dashed, same color */}
          {journalAdjustedLinePath && journalAdjustedLinePath !== journalLinePath && (
            <path
              className="ta-period__line ta-period__line--adjusted"
              d={journalAdjustedLinePath}
              pathLength={1}
              strokeDasharray="6 4"
              opacity={0.6}
            />
          )}

          {/* Data points */}
          {journalWeeks.map((week, index) => {
            if (!week.hasData || week.y == null) return null;

            const isSelected = activeIndex === index;

            return (
              <g key={week.week}>
                {/* Volume Bar */}
                {week.barY != null && week.barHeight != null && (
                  <rect
                    className={`ta-period__bar${isSelected ? ' is-active' : ''}`}
                    x={week.barX}
                    y={week.barY}
                    width="40"
                    height={week.barHeight}
                    style={{animationDelay: `${index * 60}ms`}}
                    onPointerEnter={() => setActiveIndex(index)}
                    onPointerLeave={() => setActiveIndex(null)}
                  />
                )}

                {/* Point dot */}
                <circle
                  className={`ta-period__point${isSelected ? ' is-active' : ''}`}
                  cx={week.x}
                  cy={week.y}
                  r="4"
                  onPointerEnter={() => setActiveIndex(index)}
                  onPointerLeave={() => setActiveIndex(null)}
                />

                {/* Horizontal Axis: date + rest gap since previous session */}
                <text className="ta-period__week-label" x={week.x} y="258" textAnchor="middle">
                  {formatDateShort(week.date)}
                </text>
                {week.restDaysSincePrev != null ? (
                  <text
                    className="ta-period__rest-label"
                    x={week.x}
                    y="276"
                    textAnchor="middle">
                    {formatRestGap(week.restDaysSincePrev)}
                  </text>
                ) : null}
              </g>
            );
          })}

          {/* Active Tooltip Card */}
          {active && active.hasData && active.y != null && (
            <g className="ta-period__tip" transform={`translate(${tipX}, 14)`}>
              <line
                className="ta-period__cursor"
                x1={active.x - tipX}
                x2={active.x - tipX}
                y1="0"
                y2="228"
              />
              <rect width={TIP_WIDTH} height={TIP_HEIGHT} rx="10" />
              <text x="14" y="21">
                Сессия {active.week} · {formatDateShort(active.date)}
                {active.restDaysSincePrev != null
                  ? ` · ${formatRestGap(active.restDaysSincePrev)}`
                  : ''}
              </text>
              <text x="14" y="42">
                1ПМ: {active.peak?.toFixed(1)} кг · Топ: {active.topWeight?.toFixed(1)} кг
              </text>
              <text x="14" y="63">
                {active.totalReps} повт · {active.setCount} подх.
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Listbox of sessions */}
      <div
        className="ta-period__weeks"
        role="listbox"
        aria-label="История сессий"
        tabIndex={0}
        onKeyDown={keyDown}>
        {journalWeeks.reduce<React.ReactNode[]>((acc, week, index) => {
          if (week.hasData) {
            const originalIndex = index;
            const session = sessions.find(s => s.date === week.date);
            const isSelected = activeIndex === originalIndex;
            acc.push(
              <button
                key={week.week}
                id={`journal-session-${week.week}`}
                className={`ta-period-week${isSelected ? ' is-active' : ''}`}
                type="button"
                role="option"
                aria-selected={isSelected}
                onFocus={() => setActiveIndex(originalIndex)}
                onMouseEnter={() => setActiveIndex(originalIndex)}
                onMouseLeave={() => setActiveIndex(null)}
                onClick={() => setActiveIndex(isSelected ? null : originalIndex)}>
                <span className="ta-period-week__id">Сесс {week.week}</span>
                <strong className="ta-period-week__peak">
                  <span className="ta-period-week__kg">{week.peak?.toFixed(1) ?? '—'}</span>
                  <span className="ta-period-week__unit"> кг</span>
                  <span className="ta-period-week__tag"> · 1ПМ</span>
                </strong>
                <span className="ta-period-week__scheme">
                  {getSessionSchemeSummary(session?.sets ?? [])}
                </span>
                <span className="ta-period-week__reps">{week.totalReps ?? 0} повт</span>
                <em className="ta-period-week__date">
                  {formatDateFull(week.date)}
                  {week.restDaysSincePrev != null
                    ? ` · ${formatRestGap(week.restDaysSincePrev)}`
                    : ''}
                </em>
              </button>,
            );
          }
          return acc;
        }, [])}
      </div>
    </section>
  );
}
````

### `src/components/journal/JournalSessionEditor.tsx`
````
import type {DraftSet} from '@training/shared/hooks/useJournal';
import {JournalSetForm} from './JournalSetForm.tsx';

interface JournalSessionEditorProps {
  draftSets: DraftSet[];
  sessionNote: string;
  saving: boolean;
  hasHistory: boolean;
  isEditing: boolean;
  editingDate?: string;
  onSessionNoteChange: (value: string) => void;
  onAddSet: () => void;
  onUpdateSet: (index: number, patch: Partial<DraftSet>) => void;
  onRemoveSet: (index: number) => void;
  onSave: () => void;
  onCopyLast: () => void;
  onCancelEdit: () => void;
}

export function JournalSessionEditor({
  draftSets,
  sessionNote,
  saving,
  hasHistory,
  isEditing,
  onSessionNoteChange,
  onAddSet,
  onUpdateSet,
  onRemoveSet,
  onSave,
  onCopyLast,
  onCancelEdit,
}: JournalSessionEditorProps) {
  return (
    <div className="journal-form-section">
      {draftSets.length === 0 ? (
        <p className="journal-sets-empty">
          Сначала внизу в «Тренд 1ПМ» выбери упражнение — например, жим лёжа. Затем нажми
          «Добавить подход» и записывай каждый подход.
        </p>
      ) : (
        <div className="journal-sets">
          {draftSets.map((set, index) => (
            <JournalSetForm
              key={set.id}
              index={index}
              set={set}
              onChange={patch => onUpdateSet(index, patch)}
              onRemove={() => onRemoveSet(index)}
            />
          ))}
        </div>
      )}

      <div className="journal-field journal-field--session-note">
        <label htmlFor="journal-session-note">Заметка к тренировке</label>
        <input
          id="journal-session-note"
          className="journal-input journal-input--note"
          type="text"
          lang="en"
          autoCapitalize="sentences"
          autoCorrect="on"
          spellCheck={true}
          placeholder="Самочувствие, техника, сон…"
          value={sessionNote}
          onChange={event => onSessionNoteChange(event.target.value)}
        />
      </div>

      <div className="journal-actions">
        <button type="button" className="btn btn-ghost journal-actions__add" onClick={onAddSet}>
          + Добавить подход
        </button>
        <div className="journal-actions__row">
          <button
            type="button"
            className="btn calc-test__submit journal-actions__save"
            disabled={saving}
            aria-busy={saving}
            onClick={onSave}>
            {saving ? 'Сохраняем…' : 'Сохранить запись'}
          </button>
          {isEditing ? (
            <button
              type="button"
              className="btn btn-ghost journal-actions__secondary"
              onClick={onCancelEdit}>
              Отмена
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-ghost journal-actions__secondary"
              onClick={onCopyLast}
              disabled={!hasHistory}>
              Как в прошлую сессию
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
````

### `src/components/journal/JournalSessionList.tsx`
````
import {useState} from 'react';
import type {JournalSession} from '../../types';
import {
  sessionPeak,
  sessionTopWeight,
  sessionVolume,
} from '@training/shared/utils/journalMetrics';

interface JournalSessionListProps {
  sessions: JournalSession[];
  onEdit: (session: JournalSession) => void;
  onDelete: (id: string) => void;
}

export function JournalSessionList({sessions, onEdit, onDelete}: JournalSessionListProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  if (sessions.length === 0) {
    return (
      <div className="journal-history-empty">
        <p className="journal-history-empty__text">История тренировок пуста</p>
        <span className="journal-history-empty__sub">Здесь появятся прошедшие тренировки</span>
      </div>
    );
  }

  return (
    <ul className="journal-history-list">
      {sessions.map(session => {
        const expanded = openId === session.id;
        const setsLine = session.sets.map(set => `${set.weight}×${set.reps}`).join(' · ');
        const peak = sessionPeak(session.sets).toFixed(1);

        return (
          <li key={session.id} className="journal-history-item">
            <button
              type="button"
              className="journal-history-trigger"
              aria-expanded={expanded}
              onClick={() => setOpenId(expanded ? null : session.id)}>
              <time className="journal-history-date" dateTime={session.date}>
                {session.date}
              </time>
              <span className="journal-history-summary">{setsLine || 'Нет подходов'}</span>
              {setsLine ? <span className="journal-history-peak">пик {peak} кг</span> : null}
            </button>

            {expanded ? (
              <div className="journal-history-detail">
                <ol className="journal-history-sets">
                  {session.sets.map(set => (
                    <li key={set.setIndex}>
                      #{set.setIndex}: {set.weight}×{set.reps}
                      {set.rpe !== undefined ? ` @${set.rpe}` : ''}
                      {set.note ? ` — ${set.note}` : ''}
                    </li>
                  ))}
                </ol>
                <p className="journal-history-summary">
                  {sessionTopWeight(session.sets)} кг · e1RM {Math.round(sessionPeak(session.sets))}{' '}
                  · объём {Math.round(sessionVolume(session.sets))}
                </p>
                {session.sessionNote ? (
                  <p className="journal-history-summary">{session.sessionNote}</p>
                ) : null}
                <div className="journal-history-actions">
                  <button
                    type="button"
                    className="journal-btn journal-btn--edit"
                    onClick={() => onEdit(session)}>
                    Редактировать
                  </button>
                  {confirmDeleteId === session.id ? (
                    <div className="journal-history-confirm">
                      <span className="journal-history-confirm-label">Уверены?</span>
                      <button
                        type="button"
                        className="journal-btn journal-btn--danger"
                        onClick={() => {
                          void onDelete(session.id);
                          setConfirmDeleteId(null);
                          setOpenId(null);
                        }}>
                        Да
                      </button>
                      <button
                        type="button"
                        className="journal-btn journal-btn--ghost"
                        onClick={() => setConfirmDeleteId(null)}>
                        Нет
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="journal-btn journal-btn--danger"
                      onClick={() => setConfirmDeleteId(session.id)}>
                      Удалить
                    </button>
                  )}
                </div>
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
````

### `src/components/journal/JournalSetForm.tsx`
````
import type {DraftSet} from '@training/shared/hooks/useJournal';

interface JournalSetFormProps {
  index: number;
  set: DraftSet;
  onChange: (patch: Partial<DraftSet>) => void;
  onRemove: () => void;
}

export function JournalSetForm({index, set, onChange, onRemove}: JournalSetFormProps) {
  return (
    <div className="journal-set-row">
      <div className="journal-set-row__metrics">
        <div className="journal-field">
          <label htmlFor={`journal-weight-${index}`}>Вес, кг</label>
          <input
            id={`journal-weight-${index}`}
            aria-label={`Вес в килограммах для подхода ${index + 1}`}
            className="journal-input"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.5"
            value={set.weight}
            onChange={event => onChange({weight: event.target.value})}
          />
        </div>
        <div className="journal-field">
          <label htmlFor={`journal-reps-${index}`}>Повт</label>
          <input
            id={`journal-reps-${index}`}
            aria-label={`Количество повторений для подхода ${index + 1}`}
            className="journal-input"
            type="number"
            inputMode="numeric"
            min="1"
            value={set.reps}
            onChange={event => onChange({reps: event.target.value})}
          />
        </div>
        <div className="journal-field">
          <label htmlFor={`journal-rpe-${index}`}>RPE</label>
          <input
            id={`journal-rpe-${index}`}
            aria-label={`RPE интенсивность для подхода ${index + 1}`}
            className="journal-input"
            type="number"
            inputMode="decimal"
            min="6"
            max="10"
            step="0.5"
            placeholder="6–10"
            value={set.rpe}
            onChange={event => onChange({rpe: event.target.value})}
          />
        </div>
        <button
          type="button"
          className="journal-remove-set"
          onClick={onRemove}
          aria-label={`Удалить подход ${index + 1}`}>
          ×
        </button>
      </div>
      <div className="journal-field journal-field--set-note">
        <label htmlFor={`journal-note-${index}`}>Заметка к подходу</label>
        <input
          id={`journal-note-${index}`}
          aria-label={`Заметка к подходу ${index + 1}`}
          className="journal-input journal-input--note"
          type="text"
          placeholder="Техника, темп, ощущения…"
          value={set.note}
          onChange={event => onChange({note: event.target.value})}
        />
      </div>
    </div>
  );
}
````

### `src/components/seo/OpenGraph.tsx`
````
import {useEffect} from 'react';
import type {OgMeta} from '../../types/seo';

type OpenGraphProps = OgMeta;

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

export function OpenGraph({title, description, image, url, type = 'website'}: OpenGraphProps) {
  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:type', type);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);
  }, [description, image, title, type, url]);

  return null;
}
````

### `src/components/seo/ShareButton.tsx`
````
import {useCallback, useState} from 'react';
import {useReducedMotion} from '../../hooks/useReducedMotion';

interface ShareButtonProps {
  title: string;
  text: string;
  url: string;
  className?: string;
}

export function ShareButton({title, text, url, className}: ShareButtonProps) {
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();

  const handleShare = useCallback(async () => {
    const payload = {title, text, url};

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(payload);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Скопируй ссылку', url);
    }
  }, [text, title, url]);

  return (
    <button
      type="button"
      className={`ta-share-btn${className ? ` ${className}` : ''}${copied ? ' is-copied' : ''}`}
      onClick={() => void handleShare()}
      aria-live="polite">
      <span
        className="ta-share-btn__icon"
        aria-hidden="true"
        style={reduced ? undefined : {transition: 'transform 0.2s var(--ease-in-out)'}}>
        {copied ? '✓' : '↗'}
      </span>
      <span>{copied ? 'Ссылка скопирована' : 'Поделиться'}</span>
    </button>
  );
}
````

### `src/components/shared/ThemeToggle.tsx`
````
import {useCallback, useRef} from 'react';
import {useTheme} from '../../hooks/useTheme';

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21 14.5A8.5 8.5 0 1 1 9.5 3a6.5 6.5 0 0 0 11.5 11.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ThemeToggle() {
  const {theme, toggleTheme} = useTheme();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isDark = theme === 'dark';

  const handlePointerEnter = useCallback(() => {
    buttonRef.current?.style.setProperty('will-change', 'transform');
  }, []);

  const handlePointerLeave = useCallback(() => {
    buttonRef.current?.style.removeProperty('will-change');
  }, []);

  return (
    <button
      ref={buttonRef}
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Переключить на светлую тему' : 'Переключить на тёмную тему'}
      onClick={toggleTheme}
      onMouseEnter={handlePointerEnter}
      onMouseLeave={handlePointerLeave}
      onFocus={handlePointerEnter}
      onBlur={handlePointerLeave}
      className="theme-toggle">
      <span className="theme-toggle__track">
        <span className={`theme-toggle__thumb ${isDark ? 'is-dark' : 'is-light'}`}>
          {isDark ? <SunIcon /> : <MoonIcon />}
        </span>
      </span>
    </button>
  );
}
````

### `src/components/split/GlobalExerciseAdder.tsx`
````
import {useState, useMemo} from 'react';
import {CATALOG_EXERCISES} from '@training/shared/data/exercises';
import {suggestPartners, verdictPair} from '@training/shared/utils/pair-engine';
import {calc1RM} from '@training/shared/utils/calc';
import {PremiumInput} from '../ui/PremiumInput.tsx';
import {SplitExercisePicker} from './SplitExercisePicker.tsx';
import type {SavedExercise} from '../../types';

interface GlobalExerciseAdderProps {
  savedExercises: SavedExercise[];
  daysPerWeek: 2 | 3 | 4;
  onAddExercise: (exerciseKey: string, dayNumber: 1 | 2 | 3 | 4) => void;
  /** Создать связку a↔b в день dayNumber (S3). */
  onPairExercise?: (a: string, b: string, dayNumber: 1 | 2 | 3 | 4) => void;
  /** Profile strength base: hide day targets, only persist 1RM. */
  profileBaseOnly?: boolean;
  title?: string;
  onOneRMChange: (
    exerciseKey: string,
    oneRM: number,
    testWeight: number,
    testReps: number,
    bodyWeight?: number,
  ) => void;
}

export function GlobalExerciseAdder({
  savedExercises,
  daysPerWeek,
  onAddExercise,
  onPairExercise,
  onOneRMChange,
  profileBaseOnly = false,
  title = 'Добавить упражнение',
}: GlobalExerciseAdderProps) {
  const [selectedKey, setSelectedKey] = useState<string>('');
  // bodyWeight exercises: body weight + extra weight
  const [bwValue, setBwValue] = useState<string>('');
  const [extraValue, setExtraValue] = useState<string>('');
  // regular exercises: test weight
  const [weightValue, setWeightValue] = useState<string>('');
  // shared: reps to failure
  const [repsValue, setRepsValue] = useState<string>('');

  // touched states for blur validation
  const [touchedBw, setTouchedBw] = useState<boolean>(false);
  const [touchedWeight, setTouchedWeight] = useState<boolean>(false);
  const [touchedReps, setTouchedReps] = useState<boolean>(false);

  // track user modifications to avoid recalculating 1RM on pure adds
  const [isDirty, setIsDirty] = useState<boolean>(false);

  const handleBwChange = (val: string) => {
    setBwValue(val);
    setIsDirty(true);
  };
  const handleExtraChange = (val: string) => {
    setExtraValue(val);
    setIsDirty(true);
  };
  const handleWeightChange = (val: string) => {
    setWeightValue(val);
    setIsDirty(true);
  };
  const handleRepsChange = (val: string) => {
    setRepsValue(val);
    setIsDirty(true);
  };

  const savedByKey = useMemo(
    () => new Map(savedExercises.map(saved => [saved.exerciseKey, saved])),
    [savedExercises],
  );

  const selectedExercise = CATALOG_EXERCISES[selectedKey];
  const isBodyWeightLift = selectedExercise?.usesBodyWeight || selectedExercise?.isPullup;

  const [prevSelectedKey, setPrevSelectedKey] = useState<string>('');

  if (selectedKey !== prevSelectedKey) {
    setPrevSelectedKey(selectedKey);
    setTouchedBw(false);
    setTouchedWeight(false);
    setTouchedReps(false);
    setIsDirty(false);

    if (!selectedKey) {
      setBwValue('');
      setExtraValue('');
      setWeightValue('');
      setRepsValue('');
    } else {
      const saved = savedByKey.get(selectedKey);
      const isBw =
        CATALOG_EXERCISES[selectedKey]?.usesBodyWeight || CATALOG_EXERCISES[selectedKey]?.isPullup;
      if (isBw) {
        setBwValue(saved?.bodyWeight ? String(saved.bodyWeight) : '');
        if (saved?.bodyWeight && saved.testWeight && saved.testWeight > saved.bodyWeight) {
          setExtraValue(String(Math.round((saved.testWeight - saved.bodyWeight) * 10) / 10));
        } else {
          setExtraValue('');
        }
        setWeightValue('');
      } else {
        setWeightValue(saved?.testWeight ? String(saved.testWeight) : '');
        setBwValue('');
        setExtraValue('');
      }
      setRepsValue(saved?.testReps ? String(saved.testReps) : '');
    }
  }

  const bwError = useMemo(() => {
    if (!touchedBw) return undefined;
    const bw = parseFloat(bwValue.replace(',', '.'));
    if (bwValue === '' || !Number.isFinite(bw) || bw <= 0) {
      return 'Введи свой вес в кг';
    }
    return undefined;
  }, [bwValue, touchedBw]);

  const weightError = useMemo(() => {
    if (!touchedWeight) return undefined;
    const w = parseFloat(weightValue.replace(',', '.'));
    if (weightValue === '' || !Number.isFinite(w) || w <= 0) {
      return 'Введи вес в кг';
    }
    return undefined;
  }, [weightValue, touchedWeight]);

  const repsError = useMemo(() => {
    if (!touchedReps) return undefined;
    const reps = parseFloat(repsValue.replace(',', '.'));
    if (
      repsValue === '' ||
      !Number.isFinite(reps) ||
      reps < 1 ||
      reps > 30 ||
      !Number.isInteger(reps)
    ) {
      return 'Введи количество повторений';
    }
    return undefined;
  }, [repsValue, touchedReps]);

  const hasValidInput = useMemo(() => {
    if (!selectedKey) return false;
    const reps = parseFloat(repsValue.replace(',', '.'));
    if (!Number.isFinite(reps) || reps < 1 || reps > 30 || !Number.isInteger(reps)) return false;

    if (isBodyWeightLift) {
      const bw = parseFloat(bwValue.replace(',', '.'));
      return Number.isFinite(bw) && bw > 0;
    } else {
      const w = parseFloat(weightValue.replace(',', '.'));
      return Number.isFinite(w) && w > 0;
    }
  }, [selectedKey, isBodyWeightLift, bwValue, weightValue, repsValue]);

  const calculatedWeight = useMemo(() => {
    if (!hasValidInput) return {oneRM: 0};
    const reps = parseFloat(repsValue.replace(',', '.')) || 1;

    if (isBodyWeightLift) {
      const bw = parseFloat(bwValue.replace(',', '.')) || 0;
      const extra = parseFloat(extraValue.replace(',', '.')) || 0;
      const total = bw + extra;
      const oneRM = Math.round(calc1RM(total, reps) * 10) / 10;
      return {oneRM, bodyWeight: bw};
    } else {
      const w = parseFloat(weightValue.replace(',', '.')) || 0;
      const oneRM = Math.round(calc1RM(w, reps) * 10) / 10;
      return {oneRM};
    }
  }, [hasValidInput, isBodyWeightLift, bwValue, extraValue, weightValue, repsValue]);

  const hasOneRm = hasValidInput && calculatedWeight.oneRM > 0;

  function persistOneRm() {
    if (!hasValidInput || !selectedKey) return;
    const {oneRM, bodyWeight} = calculatedWeight;
    const reps = parseInt(repsValue.replace(',', '.'), 10) || 1;
    let testWeight = 0;
    if (isBodyWeightLift) {
      const bw = parseFloat(bwValue.replace(',', '.')) || 0;
      const extra = parseFloat(extraValue.replace(',', '.')) || 0;
      testWeight = bw + extra;
    } else {
      testWeight = parseFloat(weightValue.replace(',', '.')) || 0;
    }
    onOneRMChange(selectedKey, oneRM, testWeight, reps, bodyWeight);
    setIsDirty(false);
  }

  function handleAdd(dayNumber: 1 | 2 | 3 | 4) {
    if (!hasValidInput || !selectedKey) return;
    if (isDirty) persistOneRm();
    onAddExercise(selectedKey, dayNumber);
  }

  return (
    <section className="app-tab-section global-exercise-adder">
      {title ? (
        <div className="app-tab-section__head">
          <h2 className="app-tab-section__title">{title}</h2>
        </div>
      ) : null}

      <div className="global-exercise-adder__layout">
        <div className="global-exercise-adder__picker">
          <div className="calc-test">
            <div className="calc-test__exercise">
              <span id="global-exercise-picker-label" className="calc-test__label">
                Упражнение
              </span>
              <SplitExercisePicker
                value={selectedKey}
                onChange={setSelectedKey}
                savedExercises={savedExercises}
                labelledBy="global-exercise-picker-label"
              />
            </div>
          </div>
        </div>

        {selectedKey && suggestPartners(selectedKey, Object.keys(CATALOG_EXERCISES)).length > 0 ? (
          <div className="global-exercise-adder__suggestions">
            <span className="global-exercise-adder__suggestions-label">Парные (автоподбор):</span>
            {suggestPartners(selectedKey, Object.keys(CATALOG_EXERCISES)).map(partner => {
              const v = verdictPair(selectedKey, partner);
              const name = CATALOG_EXERCISES[partner]?.name ?? partner;
              return (
                <button
                  key={partner}
                  type="button"
                  className={`global-exercise-adder__suggestion${v.warn ? ' is-warn' : ''}`}
                  title={v.warn ?? 'Хорошая пара'}
                  onClick={() => {
                    onAddExercise(partner, 1);
                    onPairExercise?.(selectedKey, partner, 1);
                  }}>
                  {name}{v.warn ? ' ⚠' : ''}
                </button>
              );
            })}
          </div>
        ) : null}

        {selectedKey && (
          <div className="global-exercise-adder__weight-and-actions">
            <div className="global-exercise-adder__weight">
              {isBodyWeightLift ? (
                <>
                  <PremiumInput
                    id="global-bw-input"
                    className="split-one-rm-input"
                    variant="stepper"
                    label="Вес тела"
                    type="number"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="80"
                    unit="кг"
                    step={selectedExercise.step}
                    value={bwValue}
                    onValueChange={handleBwChange}
                    error={bwError}
                    onBlur={() => setTouchedBw(true)}
                  />
                  <PremiumInput
                    id="global-extra-input"
                    className="split-one-rm-input"
                    variant="stepper"
                    label="Доп. вес"
                    type="number"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="0"
                    unit="кг"
                    step={selectedExercise.step}
                    value={extraValue}
                    onValueChange={handleExtraChange}
                  />
                </>
              ) : (
                <PremiumInput
                  id="global-weight-input"
                  className="split-one-rm-input"
                  variant="stepper"
                  label="Вес"
                  type="number"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="—"
                  unit="кг"
                  step={selectedExercise.step}
                  min={selectedExercise.step}
                  value={weightValue}
                  onValueChange={handleWeightChange}
                  error={weightError}
                  onBlur={() => setTouchedWeight(true)}
                />
              )}
              {/* Reps to failure — same as Calculator */}
              <PremiumInput
                id="global-reps-input"
                className="split-one-rm-input"
                variant="stepper"
                label="Повторений"
                type="number"
                inputMode="numeric"
                autoComplete="off"
                placeholder="6"
                step={1}
                min={1}
                value={repsValue}
                onValueChange={handleRepsChange}
                error={repsError}
                onBlur={() => setTouchedReps(true)}
              />

              {/* OneRMDisplay — расчётный 1ПМ (read-only, matches PremiumInput stepper) */}
              <div className="pi-group one-rm-display">
                <span className="pi-label one-rm-display__label">Расчётный 1ПМ</span>
                <div
                  className={`pi-wrapper one-rm-display__card${hasOneRm ? '' : ' one-rm-display__card--empty'}`}
                  aria-live="polite"
                  aria-atomic="true">
                  <div className="one-rm-display__value-container">
                    <span
                      key={hasOneRm ? calculatedWeight.oneRM : 'empty'}
                      className={`one-rm-display__value${hasOneRm ? '' : ' one-rm-display__value--empty'}`}>
                      {hasOneRm ? calculatedWeight.oneRM : '—'}
                    </span>
                  </div>
                  <span className="pi-unit one-rm-display__unit" aria-hidden="true">
                    кг
                  </span>
                </div>
                <p className="pi-message pi-message--helper one-rm-display__formula">
                  {hasOneRm ? 'По формуле Эпли' : 'Введи вес и повторения'}
                </p>
              </div>
            </div>

            <div className="global-exercise-adder__actions">
              {profileBaseOnly ? (
                <button
                  type="button"
                  className="btn calc-test__submit split-hub__add"
                  disabled={!hasValidInput}
                  onClick={persistOneRm}>
                  Сохранить в базу профиля
                </button>
              ) : (
                <>
                  <span className="split-toolbar__label">Добавить в день:</span>
                  <div className="global-exercise-adder__buttons">
                    {([1, 2, 3, 4] as const).slice(0, daysPerWeek).map(dayNumber => (
                      <button
                        key={dayNumber}
                        type="button"
                        className="split-toolbar__action split-toolbar__action--ghost"
                        disabled={!hasValidInput}
                        onClick={() => handleAdd(dayNumber)}>
                        День {dayNumber}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
````

### `src/components/split/LegExercisePicker.tsx`
````
import {CATALOG_EXERCISES} from '@training/shared/data/exercises';
import {LEG_EXERCISE_KEYS} from '@training/shared/data/split-exercises';
import type {LegExerciseKey} from '@training/shared/data/split-exercises';

interface LegExercisePickerProps {
  selected: [string, string];
  onToggle: (key: LegExerciseKey) => void;
}

export function LegExercisePicker({selected, onToggle}: LegExercisePickerProps) {
  const selectedSet = new Set(selected);

  return (
    <section className="app-tab-section split-leg-picker" aria-labelledby="split-leg-picker-title">
      <div className="app-tab-section__head">
        <h2 id="split-leg-picker-title" className="app-tab-section__title">
          Упражнения на ноги
        </h2>
        <span className="app-tab-section__meta">Выберите 2</span>
      </div>
      <div
        className="split-leg-picker__grid"
        role="group"
        aria-label="Упражнения на ноги, максимум 2">
        {LEG_EXERCISE_KEYS.map(key => {
          const isSelected = selectedSet.has(key);
          return (
            <button
              key={key}
              type="button"
              className={`split-chip split-chip--leg${isSelected ? ' is-active' : ''}`}
              aria-pressed={isSelected}
              onClick={() => onToggle(key)}>
              {CATALOG_EXERCISES[key]?.name ?? key}
            </button>
          );
        })}
      </div>
    </section>
  );
}
````

### `src/components/split/MuscleDayGrid.tsx`
````
import {useMemo, type CSSProperties} from 'react';
import {CATALOG_EXERCISES} from '@training/shared/data/exercises';
import {exerciseKeysForDay} from '@training/shared/utils/split-constructor';
import {
  DAY_SCHEME_LIMITS,
  daySchemeOverridesFor,
  resolveDayScheme,
} from '@training/shared/data/split-schemes';
import {
  pairForExercise,
  pairLoopHint,
  pairPartner,
} from '@training/shared/data/split-pairs';
import type {
  CustomSplit,
  SavedExercise,
  SplitDayNumber,
  WeekScheme,
} from '../../types';

interface MuscleDayGridProps {
  split: CustomSplit;
  savedExercises: SavedExercise[];
  onDuplicateExercise: (exerciseKey: string, targetDay: 1 | 2 | 3 | 4) => void;
  onRemoveExercise: (exerciseKey: string, dayNumber: 1 | 2 | 3 | 4) => void;
  /** Схема подходов упражнения в дне (S1). null = вернуть схему программы. */
  onSchemeChange?: (
    exerciseKey: string,
    dayNumber: SplitDayNumber,
    scheme: WeekScheme | null,
  ) => void;
  /** Связка упражнений дня (S3). null = разорвать связь. */
  onPairChange?: (
    exerciseKey: string,
    dayNumber: SplitDayNumber,
    partnerKey: string | null,
  ) => void;
}

function exerciseCountLabel(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} упражнение`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} упражнения`;
  return `${count} упражнений`;
}

function SplitExerciseOneRMInput({
  exerciseKey,
  saved,
}: {
  exerciseKey: string;
  saved: SavedExercise | undefined;
}) {
  const config = CATALOG_EXERCISES[exerciseKey];
  const isBodyWeightLift = Boolean(
    config?.usesBodyWeight || (config as {isPullup?: boolean}).isPullup,
  );

  if (!config) return null;

  if (!saved || saved.oneRM <= 0) {
    return (
      <div className="split-exercise-card__static-rm">
        <span className="split-exercise-card__static-label">1ПМ:</span>
        <span className="split-exercise-card__static-value split-exercise-card__static-value--none">
          не задан
        </span>
      </div>
    );
  }

  if (isBodyWeightLift) {
    const extraWeight = Math.max(0, saved.oneRM - (saved.bodyWeight ?? 0));
    return (
      <div className="split-exercise-card__static-rm">
        <span className="split-exercise-card__static-label">1ПМ:</span>
        <div className="split-exercise-card__static-value-group">
          <span className="split-exercise-card__static-value">
            {saved.oneRM.toFixed(1).replace('.0', '')} кг
          </span>
          <span className="split-exercise-card__static-details">
            (вес тела + {extraWeight.toFixed(1).replace('.0', '')} кг)
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="split-exercise-card__static-rm">
      <span className="split-exercise-card__static-label">1ПМ:</span>
      <span className="split-exercise-card__static-value">
        {saved.oneRM.toFixed(1).replace('.0', '')} кг
      </span>
    </div>
  );
}

function ExerciseSchemeControl({
  scheme,
  overridden,
  onChange,
}: {
  scheme: WeekScheme | undefined;
  overridden: boolean;
  onChange: (scheme: WeekScheme | null) => void;
}) {
  if (!scheme) return null;

  const changeSets = (delta: number) =>
    onChange({
      sets: Math.min(
        DAY_SCHEME_LIMITS.MAX_SETS,
        Math.max(DAY_SCHEME_LIMITS.MIN_SETS, scheme.sets + delta),
      ),
      reps: scheme.reps,
    });
  const changeReps = (delta: number) =>
    onChange({
      sets: scheme.sets,
      reps: Math.min(
        DAY_SCHEME_LIMITS.MAX_REPS,
        Math.max(DAY_SCHEME_LIMITS.MIN_REPS, scheme.reps + delta),
      ),
    });

  return (
    <div className="split-exercise-card__scheme">
      <span className="split-exercise-card__scheme-title">Схема</span>
      <div className="split-scheme-stepper">
        <span className="split-scheme-stepper__label">подходы</span>
        <button
          type="button"
          className="split-scheme-stepper__btn"
          onClick={() => changeSets(-1)}
          disabled={scheme.sets <= DAY_SCHEME_LIMITS.MIN_SETS}
          aria-label="Меньше подходов">
          −
        </button>
        <span className="split-scheme-stepper__value">{scheme.sets}</span>
        <button
          type="button"
          className="split-scheme-stepper__btn"
          onClick={() => changeSets(1)}
          disabled={scheme.sets >= DAY_SCHEME_LIMITS.MAX_SETS}
          aria-label="Больше подходов">
          +
        </button>
      </div>
      <div className="split-scheme-stepper">
        <span className="split-scheme-stepper__label">повторы</span>
        <button
          type="button"
          className="split-scheme-stepper__btn"
          onClick={() => changeReps(-1)}
          disabled={scheme.reps <= DAY_SCHEME_LIMITS.MIN_REPS}
          aria-label="Меньше повторов">
          −
        </button>
        <span className="split-scheme-stepper__value">{scheme.reps}</span>
        <button
          type="button"
          className="split-scheme-stepper__btn"
          onClick={() => changeReps(1)}
          disabled={scheme.reps >= DAY_SCHEME_LIMITS.MAX_REPS}
          aria-label="Больше повторов">
          +
        </button>
      </div>
      {overridden ? (
        <button
          type="button"
          className="split-exercise-card__scheme-reset"
          onClick={() => onChange(null)}>
          как в программе
        </button>
      ) : null}
    </div>
  );
}

function ExercisePairControl({
  split,
  dayNumber,
  exerciseKey,
  dayKeys,
  onChange,
}: {
  split: CustomSplit;
  dayNumber: SplitDayNumber;
  exerciseKey: string;
  dayKeys: string[];
  onChange: (partnerKey: string | null) => void;
}) {
  const pair = pairForExercise(split, dayNumber, exerciseKey);
  const partnerKey = pair ? pairPartner(pair, exerciseKey) : undefined;
  const options = dayKeys.filter(key => key !== exerciseKey);
  if (options.length === 0) return null;

  const nameFor = (key: string) => CATALOG_EXERCISES[key]?.name ?? key;

  return (
    <div className="split-exercise-card__pair">
      <label className="split-exercise-card__pair-label">
        <span>Связка</span>
        <select
          className="split-exercise-card__pair-select"
          value={partnerKey ?? ''}
          aria-label={`Связка для ${nameFor(exerciseKey)}`}
          onChange={event => onChange(event.target.value || null)}>
          <option value="">нет</option>
          {options.map(key => (
            <option key={key} value={key}>
              {nameFor(key)}
            </option>
          ))}
        </select>
      </label>
      {pair && partnerKey ? (
        <span className="split-exercise-card__pair-hint">
          {nameFor(partnerKey)} · между подходами {pairLoopHint(pair)}
        </span>
      ) : null}
    </div>
  );
}

export function MuscleDayGrid({
  split,
  savedExercises,
  onDuplicateExercise,
  onRemoveExercise,
  onSchemeChange,
  onPairChange,
}: MuscleDayGridProps) {
  const savedByKey = useMemo(
    () => new Map(savedExercises.map(saved => [saved.exerciseKey, saved])),
    [savedExercises],
  );

  const keysByDay = useMemo(() => {
    const map = new Map<SplitDayNumber, string[]>();
    for (const day of split.days) {
      map.set(day.dayNumber, exerciseKeysForDay(split, day.dayNumber));
    }
    return map;
  }, [split]);

  return (
    <section className="app-tab-section split-exercises" aria-labelledby="split-exercises-title">
      <div className="app-tab-section__head">
        <h2 id="split-exercises-title" className="app-tab-section__title">
          Упражнения
        </h2>
      </div>
      <p className="split-exercises__hint">
        Укажите силовые показатели. Кнопка «+ День N» — копия на следующий день, крестик — убрать из
        дня.
      </p>

      <div
        className={`split-day-grid${split.daysPerWeek === 2 ? ' is-two-days' : ' is-three-days'}`}>
        {split.days.map((day, dayIndex) => {
          const exerciseKeys = keysByDay.get(day.dayNumber) ?? [];
          const nextDay = split.days[(dayIndex + 1) % split.days.length];
          const nextDayKeys = keysByDay.get(nextDay.dayNumber) ?? [];
          const titleId = `split-day-${day.dayNumber}-title`;

          return (
            <article
              key={day.dayNumber}
              className="split-day-card"
              data-day={day.dayNumber}
              aria-labelledby={titleId}>
              <header className="split-day-card__head">
                <span className="split-day-card__badge" aria-hidden="true">
                  {day.dayNumber}
                </span>
                <div className="split-day-card__titles">
                  <h3 id={titleId} className="split-day-card__title">
                    День {day.dayNumber}
                  </h3>
                  <span className="split-day-card__count">
                    {exerciseCountLabel(exerciseKeys.length)}
                  </span>
                </div>
              </header>

              {exerciseKeys.length === 0 ? (
                <p className="split-day-card__empty">
                  Нет упражнений. Верните из списка ниже или измените группы мышц.
                </p>
              ) : null}

              <ul className="split-day-card__list">
                {exerciseKeys.map((exerciseKey, exerciseIndex) => {
                  const config = CATALOG_EXERCISES[exerciseKey];
                  if (!config) return null;

                  const canDuplicate =
                    nextDay.dayNumber !== day.dayNumber && !nextDayKeys.includes(exerciseKey);

                  return (
                    <li
                      key={exerciseKey}
                      className="split-exercise-card"
                      style={{'--split-card-index': exerciseIndex} as CSSProperties}>
                      <div className="split-exercise-card__main">
                        <div className="split-exercise-card__headline">
                          <span className="split-exercise-card__name-text">{config.name}</span>
                          <div className="split-exercise-card__actions">
                            {canDuplicate ? (
                              <button
                                type="button"
                                className="split-exercise-card__duplicate"
                                aria-label={`Дублировать ${config.name} на день ${nextDay.dayNumber}`}
                                onClick={() => onDuplicateExercise(exerciseKey, nextDay.dayNumber)}>
                                <span
                                  className="split-exercise-card__duplicate-icon"
                                  aria-hidden="true">
                                  +
                                </span>
                                <span className="split-exercise-card__duplicate-label">
                                  День {nextDay.dayNumber}
                                </span>
                              </button>
                            ) : null}
                            <button
                              type="button"
                              className="split-exercise-card__remove"
                              aria-label={`Убрать ${config.name} из дня ${day.dayNumber}`}
                              onClick={() => onRemoveExercise(exerciseKey, day.dayNumber)}>
                              <span aria-hidden="true">×</span>
                            </button>
                          </div>
                        </div>
                        <div className="split-exercise-card__rm">
                          <SplitExerciseOneRMInput
                            exerciseKey={exerciseKey}
                            saved={savedByKey.get(exerciseKey)}
                          />
                        </div>
                        {onSchemeChange ? (
                          <ExerciseSchemeControl
                            scheme={resolveDayScheme({
                              split,
                              dayNumber: day.dayNumber,
                              exerciseKey,
                              weekIndex: 0,
                            })}
                            overridden={Boolean(
                              daySchemeOverridesFor(split, day.dayNumber)[exerciseKey],
                            )}
                            onChange={scheme => onSchemeChange(exerciseKey, day.dayNumber, scheme)}
                          />
                        ) : null}
                        {onPairChange ? (
                          <ExercisePairControl
                            split={split}
                            dayNumber={day.dayNumber}
                            exerciseKey={exerciseKey}
                            dayKeys={exerciseKeys}
                            onChange={partner => onPairChange(exerciseKey, day.dayNumber, partner)}
                          />
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
              {(() => {
                let totalSets = 0;
                let legSets = 0;
                for (const key of exerciseKeys) {
                  const cfg = CATALOG_EXERCISES[key];
                  const scheme = resolveDayScheme({
                    split,
                    dayNumber: day.dayNumber,
                    exerciseKey: key,
                    weekIndex: 0,
                  });
                  if (scheme) {
                    totalSets += scheme.sets;
                    if (cfg?.primaryMuscle === 'legs') legSets += scheme.sets;
                  }
                }
                const hints: string[] = [];
                if (totalSets >= 24) hints.push('Много на день — следи за восстановлением.');
                else if (totalSets > 0 && totalSets <= 8) hints.push('Мало объёма — добавь 1–2 упражнения.');
                if (legSets > 0 && legSets < 6) hints.push('Мало для ног — добавь подходов.');
                if (hints.length === 0) return null;
                return <p className="split-day-card__volume-hint">{hints.join(' ')}</p>;
              })()}
            </article>
          );
        })}
      </div>
    </section>
  );
}
````

### `src/components/split/ProfileWeightBaseSheet.tsx`
````
import {createPortal} from 'react-dom';
import {useBodyScrollLock} from '../../hooks/useBodyScrollLock.ts';
import {GlobalExerciseAdder} from './GlobalExerciseAdder.tsx';
import type {SavedExercise} from '../../types';

interface ProfileWeightBaseSheetProps {
  open: boolean;
  profileLabel: string;
  savedExercises: SavedExercise[];
  onClose: () => void;
  onOneRMChange: (
    exerciseKey: string,
    oneRM: number,
    testWeight: number,
    testReps: number,
    bodyWeight?: number,
  ) => void;
}

export function ProfileWeightBaseSheet({
  open,
  profileLabel,
  savedExercises,
  onClose,
  onOneRMChange,
}: ProfileWeightBaseSheetProps) {
  useBodyScrollLock(open);
  if (!open) return null;

  return createPortal(
    <>
      <button
        type="button"
        className="split-hub__sheet-backdrop"
        aria-label="Закрыть базу силовых"
        onClick={onClose}
      />
      <div className="split-hub__sheet" role="dialog" aria-labelledby="profile-weight-base-title">
        <div className="split-hub__sheet-head">
          <h3 id="profile-weight-base-title" className="split-hub__sheet-title">
            База силовых · {profileLabel}
          </h3>
          <button type="button" className="split-hub__icon-btn" onClick={onClose}>
            Закрыть
          </button>
        </div>
        <GlobalExerciseAdder
          savedExercises={savedExercises}
          daysPerWeek={2}
          onAddExercise={() => {}}
          onOneRMChange={onOneRMChange}
          profileBaseOnly
        />
      </div>
    </>,
    document.body,
  );
}
````

### `src/components/split/ProfilesSheet.tsx`
````
import type {TrainingProfile} from '../../types';
import {AppSheet} from '../ui/AppSheet.tsx';

interface ProfilesSheetProps {
  open: boolean;
  profiles: TrainingProfile[];
  activeProfileId: string;
  selectProfile: (id: string) => void;
  createProfile: () => void;
  onClose: () => void;
}

/** iOS-шит «Профили» (АppSheet): выбор активного профиля из модального окна.
 *  По клику на профиль в блоке «ПРОФИЛИ» или на «+ Профиль». */
export function ProfilesSheet({
  open,
  profiles,
  activeProfileId,
  selectProfile,
  createProfile,
  onClose,
}: ProfilesSheetProps) {
  return (
    <AppSheet open={open} onClose={onClose} title="Профили">
      <ul className="profile-sheet__list">
        {profiles.map(profile => {
          const selected = profile.id === activeProfileId;
          return (
            <li key={profile.id} className="profile-sheet__item">
              <button
                type="button"
                className="profile-sheet__row"
                onClick={() => {
                  if (!selected) selectProfile(profile.id);
                  onClose();
                }}>
                <span className="profile-sheet__name">{profile.name}</span>
                {selected ? (
                  <span className="profile-sheet__badge" aria-current="true">
                    Открыт
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
        <li className="profile-sheet__item profile-sheet__item--add">
          <button
            type="button"
            className="profile-sheet__row profile-sheet__row--add"
            onClick={() => {
              createProfile();
              onClose();
            }}>
            <span aria-hidden="true">+</span> Новый профиль
          </button>
        </li>
      </ul>
    </AppSheet>
  );
}
````

### `src/components/split/SplitCalculationHistory.tsx`
````
import {useEffect, useId, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {isWeekEffectivelyDone} from '@training/shared/utils/split-progress';
import {Button} from '../ui/Button';
import {DeleteIcon} from '../ui/DeleteIcon';
import {useBodyScrollLock} from '../../hooks/useBodyScrollLock';
import type {SplitCalculation} from '../../types';
import {CATALOG_EXERCISES} from '@training/shared/data/exercises';
import {exerciseKeysForDay} from '@training/shared/utils/split-constructor';

interface SplitCalculationHistoryProps {
  calculations: SplitCalculation[];
  activeId?: string;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void | Promise<void>;
}

const DATE_FORMAT = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
});

function formatCalculationDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const base = DATE_FORMAT.format(date);
  return date.getFullYear() === new Date().getFullYear() ? base : `${base}, ${date.getFullYear()}`;
}

function getCalculationExerciseKeys(calculation: SplitCalculation, dayNumber: 1 | 2 | 3): string[] {
  const explicitKeys = calculation.split.customExercisesByDay?.[dayNumber];
  const keys = explicitKeys ?? exerciseKeysForDay(calculation.split, dayNumber);
  return [...new Set(keys)];
}

function formatExerciseLabel(calculation: SplitCalculation, exerciseKey: string): string {
  const name = CATALOG_EXERCISES[exerciseKey]?.name ?? exerciseKey;
  const saved = calculation.exercises.find(exercise => exercise.exerciseKey === exerciseKey);
  if (!saved) return name;
  return `${name} ${saved.testWeight}×${saved.testReps}`;
}

interface DeleteConfirmDialogProps {
  calculation: SplitCalculation;
  onCancel: () => void;
  onConfirm: () => void;
}

function DeleteConfirmDialog({calculation, onCancel, onConfirm}: DeleteConfirmDialogProps) {
  const titleId = useId();
  const cancelRef = useRef<HTMLButtonElement>(null);

  useBodyScrollLock(true);

  useEffect(() => {
    cancelRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onCancel();
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onCancel]);

  return createPortal(
    <div className="split-calculation-delete-backdrop" onClick={onCancel}>
      <div
        className="split-calculation-delete-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={event => event.stopPropagation()}>
        <h2 className="split-calculation-delete-dialog__title" id={titleId}>
          Удалить расчёт?
        </h2>
        <p className="split-calculation-delete-dialog__body">
          «{calculation.split.name}» от {formatCalculationDate(calculation.calculatedAt)}. Прогресс
          по неделям будет удалён без восстановления.
        </p>
        <div className="split-calculation-delete-dialog__actions">
          <button ref={cancelRef} type="button" className="btn btn-ghost" onClick={onCancel}>
            Отмена
          </button>
          <Button type="button" variant="danger" onClick={onConfirm}>
            Удалить
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function SplitCalculationHistory({
  calculations,
  activeId,
  onSelect,
  onDelete,
}: SplitCalculationHistoryProps) {
  const [pendingDelete, setPendingDelete] = useState<SplitCalculation | null>(null);

  if (calculations.length === 0) return null;

  return (
    <div className="split-calculation-history" aria-labelledby="split-calculation-history-title">
      <div className="split-calculation-history__head">
        <h3 id="split-calculation-history-title">История расчётов</h3>
        <span>{calculations.length}</span>
      </div>
      <div className="split-calculation-history__list">
        {calculations.map(calculation => {
          const completedWeeks = Array.from({length: 8}, (_, index) => index).filter(week =>
            isWeekEffectivelyDone(calculation.split, week),
          ).length;
          const completedDays = calculation.split.completedDays?.length ?? 0;
          const selected = calculation.id === activeId;
          const dayKeys = Array.from({length: calculation.split.daysPerWeek}, (_, index) =>
            getCalculationExerciseKeys(calculation, (index + 1) as 1 | 2 | 3),
          );
          const exerciseCount = new Set(dayKeys.flat()).size;
          const progressPercent = Math.round((completedWeeks / 8) * 100);

          return (
            <article
              key={calculation.id}
              className={`split-calculation-card-wrap${selected ? ' is-active' : ''}`}>
              <button
                type="button"
                className="split-calculation-card"
                aria-pressed={selected}
                onClick={() => onSelect(calculation.id)}>
                <span className="split-calculation-card__top">
                  <span className="split-calculation-card__title">{calculation.split.name}</span>
                  <span className="split-calculation-card__metric">
                    {completedWeeks}/8
                    <span className="split-calculation-card__metric-label">нед.</span>
                  </span>
                </span>

                <span className="split-calculation-card__progress" aria-hidden="true">
                  <span
                    className="split-calculation-card__progress-fill"
                    style={{width: `${progressPercent}%`}}
                  />
                </span>

                <span className="split-calculation-card__chips">
                  <span className="split-calculation-card__chip">
                    {formatCalculationDate(calculation.calculatedAt)}
                  </span>
                  <span className="split-calculation-card__chip">
                    {calculation.split.daysPerWeek} дня
                  </span>
                  <span className="split-calculation-card__chip">{exerciseCount} упражн.</span>
                  {completedDays > 0 ? (
                    <span className="split-calculation-card__chip">
                      отмечено {completedDays} дн.
                    </span>
                  ) : null}
                  {selected ? null : (
                    <span className="split-calculation-card__chip split-calculation-card__chip--state">
                      Открыть
                    </span>
                  )}
                </span>

                <span className="split-calculation-card__program">
                  {dayKeys.map((keys, index) => {
                    const dayNumber = (index + 1) as 1 | 2 | 3;
                    return (
                      <span key={dayNumber} className="split-calculation-card__program-row">
                        <span className="split-calculation-card__program-day" aria-hidden="true">
                          Д{dayNumber}
                        </span>
                        <span className="split-calculation-card__program-copy">
                          {keys.length > 0
                            ? keys.map(key => formatExerciseLabel(calculation, key)).join(' · ')
                            : 'упражнения не заданы'}
                        </span>
                      </span>
                    );
                  })}
                </span>
              </button>
              <button
                type="button"
                className="split-calculation-card__delete"
                aria-label={`Удалить расчёт «${calculation.split.name}»`}
                onClick={() => setPendingDelete(calculation)}>
                <DeleteIcon />
              </button>
            </article>
          );
        })}
      </div>
      {pendingDelete ? (
        <DeleteConfirmDialog
          calculation={pendingDelete}
          onCancel={() => setPendingDelete(null)}
          onConfirm={() => {
            void onDelete(pendingDelete.id);
            setPendingDelete(null);
          }}
        />
      ) : null}
    </div>
  );
}
````

### `src/components/split/SplitCalculationPanel.tsx`
````
import {CATALOG_EXERCISES} from '@training/shared/data/exercises';
import {SplitPreview} from './SplitPreview.tsx';
import {SplitForecastChart} from './SplitForecastChart.tsx';
import type {CustomSplit, SavedExercise} from '../../types';
import type {SplitDayNumber} from '@training/shared/types';

interface DayPreview {
  day: {dayNumber: SplitDayNumber};
  dayDef: {dayNumber: SplitDayNumber; name: string; exerciseKeys: string[]};
  exercises: unknown[];
}

interface SplitCalculationPanelProps {
  split: CustomSplit;
  previewWeek: number;
  dayPreviews: DayPreview[];
  previewExercises: SavedExercise[];
  missingWeightKeys: string[];
  weightsReady: boolean;
  onWeekChange: (week: number) => void;
  onToggleWeekDone: (week: number) => void;
  onToggleDayDone: (week: number, day: SplitDayNumber) => void;
  onFixedWeightChange?: (exerciseKey: string, weekIndex: number, weight: number) => void;
}

export function SplitCalculationPanel({
  split,
  previewWeek,
  dayPreviews,
  previewExercises,
  missingWeightKeys,
  weightsReady,
  onWeekChange,
  onToggleWeekDone,
  onToggleDayDone,
  onFixedWeightChange,
}: SplitCalculationPanelProps) {
  const missingLabels = missingWeightKeys
    .slice(0, 3)
    .map(key => CATALOG_EXERCISES[key]?.name ?? key);
  const missingTail = missingWeightKeys.length > 3 ? ` и ещё ${missingWeightKeys.length - 3}` : '';

  return (
    <div className="split-hub__calc-panel">
      {!weightsReady ? (
        <p className="split-hub__placeholder" role="status">
          Заполни веса для: {missingLabels.join(', ')}
          {missingTail || ' — выбери упражнения в базе или в расчёте.'}
        </p>
      ) : null}
      <SplitPreview
        split={split}
        previewWeek={previewWeek}
        dayPreviews={dayPreviews as Parameters<typeof SplitPreview>[0]['dayPreviews']}
        onWeekChange={onWeekChange}
        onToggleWeekDone={onToggleWeekDone}
        onToggleDayDone={onToggleDayDone}
        onFixedWeightChange={onFixedWeightChange}
      />
      {weightsReady ? <SplitForecastChart split={split} savedExercises={previewExercises} /> : null}
    </div>
  );
}
````

### `src/components/split/SplitCreateDialog.tsx`
````
import {useState} from 'react';
import {AppSheet} from '../ui/AppSheet.tsx';
import {SPLIT_PRESETS} from '@training/shared/data/split-presets';

interface SplitCreateDialogProps {
  open: boolean;
  profileCalculationCount: number;
  rows: {id: string; name: string; daysPerWeek: 2 | 3 | 4; calculationCount: number; isActive: boolean}[];
  onClose: () => void;
  onSelectSplit: (id: string) => void;
  onCreate: (name: string, daysPerWeek: 2 | 3 | 4, presetId?: string) => void;
}

export function SplitCreateDialog({open, onClose, onCreate}: SplitCreateDialogProps) {
  const [name, setName] = useState<string>('');

  const submitName = name.trim().length > 0 ? name.trim() : 'Мой сплит';

  return (
    <AppSheet open={open} onClose={onClose} title="Новый расчёт" initialDetent="medium">
      <div className="split-create-dialog">
        <form
          className="split-create-dialog__form"
          onSubmit={event => {
            event.preventDefault();
            onCreate(submitName, 3);
          }}>
          <div className="split-create-dialog__field">
            <label className="split-create-dialog__label" htmlFor="split-create-dialog-name">
              Название
            </label>
            <input
              id="split-create-dialog-name"
              className="split-toolbar__input"
              type="text"
              maxLength={40}
              placeholder="Мой сплит"
              value={name}
              onChange={event => setName(event.target.value)}
              autoFocus
            />
          </div>
          <button type="submit" className="btn calc-test__submit split-create-dialog__submit">
            Создать свой
          </button>
        </form>

        <div className="split-create-dialog__presets">
          <p className="split-create-dialog__hint">Или начать из стандартного набора упражнений:</p>
          {SPLIT_PRESETS.map(preset => (
            <button
              key={preset.id}
              type="button"
              className="btn split-create-dialog__preset"
              onClick={() => onCreate(submitName, preset.days.length as 2 | 3 | 4, preset.id)}>
              {preset.name} — {preset.summary}
            </button>
          ))}
        </div>
      </div>
    </AppSheet>
  );
}
````

### `src/components/split/SplitExercisePicker.tsx`
````
import {useId, useMemo, useRef, type CSSProperties, type KeyboardEvent} from 'react';
import '../../styles/components/split/split-exercise-picker.css';
import {
  LOWER_BODY_MUSCLES,
  SPLIT_MUSCLE_COLORS,
  SPLIT_MUSCLE_LABELS,
  UPPER_BODY_MUSCLES,
} from '@training/shared/data/split-muscles';
import type {SavedExercise} from '../../types';
import {
  useSplitExercisePicker,
  type SplitExercisePickerItem,
} from '../../hooks/useSplitExercisePicker';
import {SplitMuscleIcon} from './splitMuscleIcons';

/** Legend order: upper groups, then legs — matches filter chip order. */
const MUSCLE_COLOR_LEGEND = [...UPPER_BODY_MUSCLES, ...LOWER_BODY_MUSCLES];

/** 1 → упражнение · 2–4 → упражнения · 5+ → упражнений */
function plural(n: number): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'упражнение';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'упражнения';
  return 'упражнений';
}

interface SplitExercisePickerProps {
  value: string;
  onChange: (key: string) => void;
  savedExercises?: SavedExercise[];
  labelledBy?: string;
  /** When false, hide calculator 1RM badges (e.g. journal trend picker). Default true. */
  showOneRM?: boolean;
}

export function SplitExercisePicker({
  value,
  onChange,
  savedExercises = [],
  labelledBy,
  showOneRM = true,
}: SplitExercisePickerProps) {
  const {
    regionFilter,
    muscleFilter,
    regionOptions,
    muscleOptions,
    filteredItems,
    selectRegion,
    selectMuscle,
  } = useSplitExercisePicker();

  const gridRef = useRef<HTMLDivElement>(null);
  const regionGroupId = useId();
  const muscleGroupId = useId();
  const gridLabelId = useId();

  const savedMap = useMemo(
    () => new Map(savedExercises.map(saved => [saved.exerciseKey, saved])),
    [savedExercises],
  );

  function handlePick(key: string) {
    onChange(key);
  }

  const handleGridKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(event.key)) return;

    const buttons = Array.from(
      gridRef.current?.querySelectorAll<HTMLButtonElement>('.split-ex-picker__card') ?? [],
    );
    if (buttons.length === 0) return;

    const currentIndex = buttons.findIndex(button => button === document.activeElement);
    if (currentIndex === -1) return;

    event.preventDefault();

    const columns = getGridColumnCount(gridRef.current);
    let nextIndex = currentIndex;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = Math.min(currentIndex + 1, buttons.length - 1);
        break;
      case 'ArrowLeft':
        nextIndex = Math.max(currentIndex - 1, 0);
        break;
      case 'ArrowDown':
        nextIndex = Math.min(currentIndex + columns, buttons.length - 1);
        break;
      case 'ArrowUp':
        nextIndex = Math.max(currentIndex - columns, 0);
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = buttons.length - 1;
        break;
    }

    buttons[nextIndex]?.focus({preventScroll: true});
  };

  return (
    <div className="split-ex-picker" aria-labelledby={labelledBy}>
      <div className="split-ex-picker__toolbar">
        <div className="split-ex-picker__filters">
          <div
            className="split-ex-picker__filter-row"
            role="group"
            aria-labelledby={`${regionGroupId}-label`}>
            <span id={`${regionGroupId}-label`} className="split-ex-picker__filter-label">
              Зона
            </span>
            <div className="split-ex-picker__chips">
              {regionOptions.map(option => (
                <button
                  key={option.value}
                  type="button"
                  className={`split-ex-picker__chip${
                    regionFilter === option.value ? ' is-active' : ''
                  }`}
                  aria-pressed={regionFilter === option.value}
                  onClick={() => selectRegion(option.value)}>
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className="split-ex-picker__filter-row"
            role="group"
            aria-labelledby={`${muscleGroupId}-label`}>
            <span id={`${muscleGroupId}-label`} className="split-ex-picker__filter-label">
              Группа
            </span>
            <div className="split-ex-picker__chips split-ex-picker__chips--wrap">
              {muscleOptions.map(option => (
                <button
                  key={option.value}
                  type="button"
                  className={`split-ex-picker__chip split-ex-picker__chip--muscle${
                    muscleFilter === option.value ? ' is-active' : ''
                  }`}
                  aria-pressed={muscleFilter === option.value}
                  onClick={() => selectMuscle(option.value)}>
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <ul className="split-ex-picker__legend" aria-label="Цвета мышечных групп">
          {MUSCLE_COLOR_LEGEND.map(muscle => (
            <li
              key={muscle}
              className="split-ex-picker__legend-item"
              style={{'--split-ex-muscle-color': SPLIT_MUSCLE_COLORS[muscle]} as CSSProperties}>
              <span className="split-ex-picker__legend-swatch" aria-hidden="true" />
              <span className="split-ex-picker__legend-label">{SPLIT_MUSCLE_LABELS[muscle]}</span>
            </li>
          ))}
        </ul>
      </div>

      <p id={gridLabelId} className="split-ex-picker__grid-hint">
        {filteredItems.length > 0
          ? `${filteredItems.length} ${plural(filteredItems.length)} — выбери карточку`
          : 'Нет упражнений для выбранных фильтров'}
      </p>

      <div
        ref={gridRef}
        className="split-ex-picker__grid"
        role="listbox"
        aria-labelledby={gridLabelId}
        aria-activedescendant={value ? `split-ex-card-${value}` : undefined}
        onKeyDown={handleGridKeyDown}>
        {filteredItems.map((item, index) => (
          <SplitExerciseCard
            key={item.key}
            item={item}
            index={index}
            selected={item.key === value}
            saved={savedMap.get(item.key)}
            showOneRM={showOneRM}
            onPick={handlePick}
          />
        ))}
      </div>
    </div>
  );
}

function SplitExerciseCard({
  item,
  index,
  selected,
  saved,
  showOneRM,
  onPick,
}: {
  item: SplitExercisePickerItem;
  index: number;
  selected: boolean;
  saved?: SavedExercise;
  showOneRM: boolean;
  onPick: (key: string) => void;
}) {
  return (
    <button
      id={`split-ex-card-${item.key}`}
      type="button"
      role="option"
      aria-selected={selected}
      aria-pressed={selected}
      aria-label={`${item.name}, ${item.muscleLabel}`}
      className={`split-ex-picker__card${selected ? ' is-selected' : ''}${
        showOneRM ? '' : ' split-ex-picker__card--no-rm'
      }`}
      style={
        {
          '--split-ex-type-color': item.typeColor,
          '--split-ex-muscle-color': item.muscleColor,
          '--split-ex-card-index': index,
        } as CSSProperties
      }
      onClick={() => onPick(item.key)}>
      <span className="split-ex-picker__card-body">
        <span className="split-ex-picker__card-copy">
          <strong className="split-ex-picker__card-name">{item.name}</strong>
          <span className="split-ex-picker__card-type">{item.typeLabel}</span>
        </span>
        {showOneRM ? (
          saved && saved.oneRM > 0 ? (
            <span className="split-ex-picker__card-rm">{saved.oneRM} кг 1ПМ</span>
          ) : (
            <span className="split-ex-picker__card-rm split-ex-picker__card-rm--empty">
              1ПМ не задан
            </span>
          )
        ) : null}
        <span className="split-ex-picker__card-aside" aria-hidden="true">
          <SplitMuscleIcon muscle={item.muscle} className="split-ex-picker__card-icon" />
          <span className="split-ex-picker__card-muscle">{item.muscleLabel}</span>
        </span>
      </span>
    </button>
  );
}

function getGridColumnCount(container: HTMLDivElement | null): number {
  /* Mobile-first list = 1 col; 600px+ = 2; 900px+ = 3 (matches CSS). */
  if (!container) return 1;
  const style = window.getComputedStyle(container);
  const template = style.gridTemplateColumns;
  if (!template || template === 'none') return 1;
  return template.split(' ').filter(Boolean).length || 1;
}
````

### `src/components/split/SplitForecastChart.tsx`
````
import {useState, type KeyboardEvent} from 'react';
import {useSplitForecastChart} from '../../hooks/useSplitForecastChart.ts';
import type {CustomSplit, SavedExercise} from '../../types';
import '../../styles/components/split/split-forecast-chart.css';

interface SplitForecastChartProps {
  split: CustomSplit;
  savedExercises: SavedExercise[];
}

const TIP_WIDTH = 232;
const TIP_HEIGHT = 56;
const TIP_MARGIN = 16;
const CHART_WIDTH = 800;

function formatTonnage(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(1)} т`;
  return `${Math.round(value)} кг·повт`;
}

/** Compact ticks for the left scale — unit lives in the «тоннаж» caption. */
function formatAxisTonnage(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(1)} т`;
  return String(Math.round(value));
}

export function SplitForecastChart({split, savedExercises}: SplitForecastChartProps) {
  const model = useSplitForecastChart(split, savedExercises);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (!model.hasExercises) {
    return (
      <p className="split-forecast-chart__empty" role="status">
        Нет упражнений для графика.
      </p>
    );
  }

  const active = activeIndex == null ? null : model.weeks[activeIndex];
  const tipX = active
    ? Math.max(TIP_MARGIN, Math.min(CHART_WIDTH - TIP_WIDTH - TIP_MARGIN, active.x - TIP_WIDTH / 2))
    : TIP_MARGIN;

  const keyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setActiveIndex(null);
      return;
    }
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const current = activeIndex ?? 0;
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    setActiveIndex(Math.max(0, Math.min(model.weeks.length - 1, current + delta)));
  };

  return (
    <section
      className="split-forecast-chart ta-period"
      aria-label="Прогноз тоннажа сплита, 8 недель">
      <p className="split-forecast-chart__hint">
        Тоннаж = кг × повторения × подходы (сумма по всем упражнениям недели).
      </p>
      <div className="ta-period__scroll">
        <svg
          className="ta-period__svg"
          viewBox={model.viewBox}
          preserveAspectRatio="none"
          role="img"
          aria-labelledby="split-forecast-title split-forecast-desc">
          <title id="split-forecast-title">Прогноз тоннажа сплита</title>
          <desc id="split-forecast-desc">
            8 недель: суммарный тоннаж столбиками. Тоннаж = кг × повторения × подходы.
          </desc>
          {model.grid.map(y => (
            <line key={y} className="ta-period__grid" x1="56" x2="744" y1={y} y2={y} />
          ))}
          <text className="ta-period__axis" x="12" y="16">
            тоннаж
          </text>
          <text className="ta-period__axis" x="12" y="32">
            {formatAxisTonnage(model.maxTonnage)}
          </text>
          <text className="ta-period__axis" x="12" y="242">
            {formatAxisTonnage(model.minTonnage)}
          </text>
          {model.areaPath ? <path className="ta-period__area" d={model.areaPath} /> : null}
          {model.linePath ? (
            <path className="ta-period__line" d={model.linePath} pathLength={1} />
          ) : null}
          {model.weeks.map((week, index) => (
            <g key={week.week}>
              <rect
                className={`ta-period__bar${activeIndex === index ? ' is-active' : ''}`}
                x={week.barX}
                y={week.barY}
                width="40"
                height={week.barHeight}
                style={{animationDelay: `${index * 60}ms`}}
                onPointerEnter={() => setActiveIndex(index)}
                onPointerLeave={() => setActiveIndex(null)}
              />
              <circle
                className={`ta-period__point${activeIndex === index ? ' is-active' : ''}`}
                cx={week.x}
                cy={week.y}
                r="4"
                onPointerEnter={() => setActiveIndex(index)}
                onPointerLeave={() => setActiveIndex(null)}
              />
              <text className="ta-period__week-label" x={week.x} y="264" textAnchor="middle">
                {week.week}
              </text>
            </g>
          ))}
          {active ? (
            <g className="ta-period__tip" transform={`translate(${tipX}, 14)`}>
              <line
                className="ta-period__cursor"
                x1={active.x - tipX}
                x2={active.x - tipX}
                y1="0"
                y2="228"
              />
              <rect width={TIP_WIDTH} height={TIP_HEIGHT} rx="8" />
              <text x="14" y="21">
                Неделя {active.week}
              </text>
              <text x="14" y="42">
                Тоннаж {formatTonnage(active.tonnage)}
              </text>
            </g>
          ) : null}
        </svg>
      </div>
      <div
        className="ta-period__weeks"
        role="listbox"
        aria-label="Недели прогноза"
        tabIndex={0}
        onKeyDown={keyDown}>
        {model.weeks.map((week, index) => (
          <button
            key={week.week}
            className={`ta-period-week${activeIndex === index ? ' is-active' : ''}`}
            type="button"
            role="option"
            aria-selected={activeIndex === index}
            onFocus={() => setActiveIndex(index)}
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}>
            <span>Нед {week.week}</span>
            <strong>{formatTonnage(week.tonnage)}</strong>
            <em>тоннаж</em>
          </button>
        ))}
      </div>
    </section>
  );
}
````

### `src/components/split/SplitHub.tsx`
````
import {useState} from 'react';
import type {SplitCalculation, TrainingProfile} from '../../types';
import type {CustomSplit} from '../../types';
import {GlobalExerciseAdder} from './GlobalExerciseAdder.tsx';
import {ProfileWeightBaseSheet} from './ProfileWeightBaseSheet.tsx';
import {SplitCalculationPanel} from './SplitCalculationPanel.tsx';
import {Button} from '../ui/Button.tsx';
import {DeleteIcon} from '../ui/DeleteIcon.tsx';
import '../../styles/components/split/split-hub.css';

type ConstructorApi = {
  profiles: TrainingProfile[];
  activeProfileId: string;
  profileName: string;
  profileExercises: import('../../types').SavedExercise[];
  savedSplits: CustomSplit[];
  selectedSplitId: string | null;
  calculations: SplitCalculation[];
  calculationsForSelectedSplit: SplitCalculation[];
  activeCalculation?: SplitCalculation;
  isDraftingNewCalculation: boolean;
  weightBaseOpen: boolean;
  setWeightBaseOpen: (open: boolean) => void;
  renameProfile: (name: string) => void;
  commitProfileName: () => void;
  selectProfile: (id: string) => void;
  createProfile: () => void;
  deleteProfileById: (id: string) => void | Promise<void>;
  selectSplit: (id: string) => void;
  createNewSplit: () => void;
  openSplitEditor: (id?: string) => void;
  deleteSplitById: (id: string) => void | Promise<void>;
  createCalculationFromBase: () => void;
  selectCalculation: (id: string) => void;
  deleteCalculation: (id: string) => void | Promise<void>;
  setExerciseOneRM: (
    exerciseKey: string,
    oneRM: number,
    testWeight?: number,
    testReps?: number,
    bodyWeight?: number,
  ) => void;
  setCalculationExerciseOneRM: (
    exerciseKey: string,
    oneRM: number,
    testWeight?: number,
    testReps?: number,
    bodyWeight?: number,
  ) => void;
  previewSplit: CustomSplit;
  previewWeek: number;
  setPreviewWeek: (week: number) => void;
  dayPreviews: Parameters<typeof SplitCalculationPanel>[0]['dayPreviews'];
  previewExercises: import('../../types').SavedExercise[];
  missingWeightKeys: string[];
  weightsReady: boolean;
  setFixedWeight: (exerciseKey: string, weekIndex: number, weight: number) => void;
  toggleCompletedWeek: (week: number) => void;
  toggleCompletedDay: (week: number, day: 1 | 2 | 3 | 4) => void;
};

interface SplitHubProps {
  constructor: ConstructorApi;
}

function daysLabel(days: number): string {
  if (days === 2) return '2 дня';
  if (days === 3) return '3 дня';
  return '4 дня';
}

export function SplitHub({constructor: c}: SplitHubProps) {
  const [renamingProfileId, setRenamingProfileId] = useState<string | null>(null);
  const activeProfile = c.profiles.find(profile => profile.id === c.activeProfileId);
  const profileLabel = activeProfile?.name ?? c.profileName;

  return (
    <div className="split-hub app-tab-section">
      <div className="split-hub__cta">
        <Button
          type="button"
          className="calc-test__submit split-hub__add"
          disabled={!c.activeProfileId}
          onClick={() => c.setWeightBaseOpen(true)}>
          База силовых профиля
        </Button>
        <p className="split-hub__cta-hint">
          Дефолтные веса для новых расчётов профиля «{profileLabel}».
        </p>
      </div>

      <ProfileWeightBaseSheet
        open={c.weightBaseOpen}
        profileLabel={profileLabel}
        savedExercises={c.profileExercises}
        onClose={() => c.setWeightBaseOpen(false)}
        onOneRMChange={c.setExerciseOneRM}
      />

      <div className="split-hub__block">
        <h3 className="split-hub__block-title">Профили</h3>
        <ul className="split-hub__list">
          {c.profiles.map(profile => {
            const selected = profile.id === c.activeProfileId;
            return (
              <li
                key={profile.id}
                className={`split-hub__row${selected ? ' split-hub__row--selected' : ''}`}>
                {renamingProfileId === profile.id ? (
                  <input
                    className="split-hub__rename-input"
                    defaultValue={profile.name}
                    autoFocus
                    onBlur={event => {
                      c.renameProfile(event.target.value);
                      c.commitProfileName();
                      setRenamingProfileId(null);
                    }}
                    onKeyDown={event => {
                      if (event.key === 'Enter') (event.target as HTMLInputElement).blur();
                    }}
                  />
                ) : (
                  <button
                    type="button"
                    className="split-hub__row-main"
                    onClick={() => c.selectProfile(profile.id)}>
                    <span className="split-hub__row-title">{profile.name}</span>
                  </button>
                )}
                <div className="split-hub__row-actions">
                  <button
                    type="button"
                    className="split-hub__icon-btn"
                    aria-label="Переименовать профиль"
                    onClick={() => setRenamingProfileId(profile.id)}>
                    ✎
                  </button>
                  <button
                    type="button"
                    className="split-hub__icon-btn"
                    aria-label="Удалить профиль"
                    onClick={() => {
                      if (window.confirm(`Удалить профиль «${profile.name}» и все его сплиты?`)) {
                        void c.deleteProfileById(profile.id);
                      }
                    }}>
                    <DeleteIcon />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          className="split-toolbar__action split-hub__add"
          onClick={c.createProfile}>
          + Профиль
        </button>
      </div>

      {c.activeProfileId ? (
        <div className="split-hub__block">
          <h3 className="split-hub__block-title">Сплиты · {profileLabel}</h3>
          {c.savedSplits.length === 0 ? (
            <p className="split-hub__placeholder">Нет сплитов — создайте первый.</p>
          ) : (
            <ul className="split-hub__list">
              {c.savedSplits.map(split => {
                const selected = split.id === c.selectedSplitId;
                const calcCount = c.calculations.filter(
                  entry => (entry.splitId ?? entry.split.id) === split.id,
                ).length;
                const meta =
                  calcCount > 0
                    ? `${daysLabel(split.daysPerWeek)} · ${calcCount} расч.`
                    : daysLabel(split.daysPerWeek);
                return (
                  <li
                    key={split.id}
                    className={`split-hub__row${selected ? ' split-hub__row--selected' : ''}`}>
                    <button
                      type="button"
                      className="split-hub__row-main"
                      onClick={() => c.selectSplit(split.id)}>
                      <span className="split-hub__row-title">{split.name}</span>
                      <span className="split-hub__row-meta">{meta}</span>
                    </button>
                    <div className="split-hub__row-actions">
                      <button
                        type="button"
                        className="split-hub__icon-btn"
                        onClick={() => c.openSplitEditor(split.id)}>
                        Ред.
                      </button>
                      <button
                        type="button"
                        className="split-hub__icon-btn"
                        onClick={() => {
                          if (window.confirm(`Удалить сплит «${split.name}»?`)) {
                            void c.deleteSplitById(split.id);
                          }
                        }}>
                        <DeleteIcon />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <button
            type="button"
            className="split-toolbar__action split-hub__add"
            onClick={c.createNewSplit}>
            + Новый сплит
          </button>
        </div>
      ) : (
        <p className="split-hub__placeholder">Выберите профиль</p>
      )}

      {c.selectedSplitId ? (
        <div className="split-hub__block">
          <h3 className="split-hub__block-title">
            Расчёты · {c.savedSplits.find(s => s.id === c.selectedSplitId)?.name ?? 'Сплит'}
          </h3>
          {c.calculationsForSelectedSplit.length === 0 ? (
            <p className="split-hub__placeholder">Выберите расчёт или создайте новый.</p>
          ) : (
            <ul className="split-hub__list">
              {c.calculationsForSelectedSplit.map(entry => {
                const selected = entry.id === c.activeCalculation?.id;
                const sample = entry.exercises[0];
                const sampleLabel = sample
                  ? `${sample.testWeight} кг × ${sample.testReps}`
                  : 'без весов';
                return (
                  <li
                    key={entry.id}
                    className={`split-hub__row${selected ? ' split-hub__row--selected' : ''}`}>
                    <button
                      type="button"
                      className="split-hub__row-main"
                      onClick={() => c.selectCalculation(entry.id)}>
                      <span className="split-hub__row-title">
                        {new Date(entry.calculatedAt).toLocaleString('ru-RU')}
                      </span>
                      <span className="split-hub__row-meta">{sampleLabel}</span>
                    </button>
                    <div className="split-hub__row-actions">
                      <button
                        type="button"
                        className="split-hub__icon-btn"
                        aria-label="Удалить расчёт"
                        onClick={() => void c.deleteCalculation(entry.id)}>
                        <DeleteIcon />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <button
            type="button"
            className="split-toolbar__action split-hub__add"
            onClick={c.createCalculationFromBase}>
            + Новый расчёт
          </button>

          {c.activeCalculation || c.isDraftingNewCalculation ? (
            <>
              {c.isDraftingNewCalculation ? (
                <GlobalExerciseAdder
                  savedExercises={c.previewExercises}
                  daysPerWeek={2}
                  onAddExercise={() => {}}
                  onOneRMChange={c.setCalculationExerciseOneRM}
                  profileBaseOnly
                />
              ) : null}
              <SplitCalculationPanel
                split={c.previewSplit}
                previewWeek={c.previewWeek}
                dayPreviews={c.dayPreviews}
                previewExercises={c.previewExercises}
                missingWeightKeys={c.missingWeightKeys}
                weightsReady={c.weightsReady}
                onWeekChange={c.setPreviewWeek}
                onToggleWeekDone={c.toggleCompletedWeek}
                onToggleDayDone={c.toggleCompletedDay}
                onFixedWeightChange={c.setFixedWeight}
              />
            </>
          ) : null}
        </div>
      ) : c.activeProfileId ? (
        <p className="split-hub__placeholder">Выберите сплит</p>
      ) : null}
    </div>
  );
}
````

### `src/components/split/SplitPicker.tsx`
````
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react';
import type {CustomSplit} from '../../types';
import {getSplitPreset} from '@training/shared/data/split-presets';
import {EwTriggerChevron} from '../ui/EwTriggerChevron';

export interface SplitPickerProps {
  value: string;
  splits: CustomSplit[];
  onChange: (id: string) => void;
  placeholder?: string;
  menuTitle?: string;
  searchPlaceholder?: string;
  triggerId?: string;
  ariaLabel?: string;
}

function daysMeta(daysPerWeek: 2 | 3 | 4): string {
  if (daysPerWeek === 2) return '2 дня в неделю';
  if (daysPerWeek === 4) return '4 дня в неделю';
  return '3 дня в неделю';
}

function normalizeQuery(value: string): string {
  return value.trim().toLocaleLowerCase('ru-RU');
}

export function SplitPicker({
  value,
  splits,
  onChange,
  placeholder = 'Выбрать…',
  menuTitle = 'Сохранённые сплиты',
  searchPlaceholder = 'Поиск по имени или фамилии',
  triggerId,
  ariaLabel = 'Сохранённые сплиты',
}: SplitPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeSelection, setActiveSelection] = useState({index: 0, query: '', value: ''});
  const titleId = useId();
  const menuId = `${titleId}-menu`;
  const searchId = `${titleId}-search`;
  const shellRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeSplit = splits.find(split => split.id === value);

  const filteredSplits = useMemo(() => {
    const needle = normalizeQuery(query);
    if (!needle) return splits;
    return splits.filter(split => normalizeQuery(split.name).includes(needle));
  }, [query, splits]);

  const selectedIndex = filteredSplits.findIndex(split => split.id === value);
  const activeIndex =
    activeSelection.query === query && activeSelection.value === value
      ? Math.min(activeSelection.index, Math.max(filteredSplits.length - 1, 0))
      : selectedIndex >= 0
        ? selectedIndex
        : 0;

  const setActiveIndex = useCallback(
    (next: number | ((current: number) => number)) => {
      setActiveSelection(previous => {
        const current =
          previous.query === query && previous.value === value ? previous.index : activeIndex;
        return {
          index: typeof next === 'function' ? next(current) : next,
          query,
          value,
        };
      });
    },
    [activeIndex, query, value],
  );

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setActiveSelection({index: 0, query: '', value: ''});
  }, []);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!shellRef.current?.contains(event.target as Node)) close();
    };
    const handleDocumentKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      close();
      triggerRef.current?.focus({preventScroll: true});
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleDocumentKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleDocumentKeyDown);
    };
  }, [close, open]);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => {
      searchRef.current?.focus({preventScroll: true});
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  function pick(id: string) {
    onChange(id);
    close();
    triggerRef.current?.focus({preventScroll: true});
  }

  function moveActive(delta: number) {
    if (filteredSplits.length === 0) return;
    setActiveIndex(current => {
      const next = (current + delta + filteredSplits.length) % filteredSplits.length;
      optionRefs.current[next]?.scrollIntoView({block: 'nearest'});
      return next;
    });
  }

  function handleSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      moveActive(1);
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      moveActive(-1);
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const target = filteredSplits[activeIndex];
      if (target) pick(target.id);
      return;
    }
    if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
      optionRefs.current[0]?.scrollIntoView({block: 'nearest'});
      return;
    }
    if (event.key === 'End') {
      event.preventDefault();
      const last = filteredSplits.length - 1;
      if (last < 0) return;
      setActiveIndex(last);
      optionRefs.current[last]?.scrollIntoView({block: 'nearest'});
    }
  }

  return (
    <div ref={shellRef} className="ew-select split-picker">
      <button
        ref={triggerRef}
        id={triggerId}
        className={`ew-trigger${activeSplit ? '' : ' ew-trigger--placeholder'}`}
        onClick={() => setOpen(current => !current)}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={ariaLabel}>
        <span className="ew-trigger-copy">
          <span className="ew-trigger-name">{activeSplit?.name ?? placeholder}</span>
          {activeSplit ? (
            <span className="ew-trigger-meta">{daysMeta(activeSplit.daysPerWeek)}</span>
          ) : null}
        </span>
        <span className={`ew-trigger-icon${open ? ' is-open' : ''}`} aria-hidden="true">
          <EwTriggerChevron />
        </span>
      </button>

      <div className={`ew-menu-panel${open ? ' is-open' : ''}`} inert={!open}>
        <div className="ew-menu-panel__clip">
          <div
            id={menuId}
            className="ew-menu"
            role="listbox"
            aria-labelledby={titleId}
            aria-activedescendant={
              filteredSplits[activeIndex]
                ? `${menuId}-opt-${filteredSplits[activeIndex].id}`
                : undefined
            }
            aria-hidden={!open}>
            <div id={titleId} className="ew-menu-title">
              {menuTitle}
            </div>

            <div className="ew-search">
              <input
                ref={searchRef}
                id={searchId}
                className="ew-search__input"
                type="search"
                value={query}
                placeholder={searchPlaceholder}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                aria-label="Поиск сплита"
                aria-autocomplete="list"
                aria-controls={menuId}
                onChange={event => setQuery(event.target.value)}
                onKeyDown={handleSearchKeyDown}
              />
            </div>

            <div className="ew-options">
              {filteredSplits.length === 0 ? (
                <p className="ew-empty" role="status">
                  Ничего не нашлось. Создай сплит или проверь поиск.
                </p>
              ) : (
                filteredSplits.map((split, index) => {
                  const selected = split.id === value;
                  const active = index === activeIndex;
                  return (
                    <button
                      key={split.id}
                      ref={node => {
                        optionRefs.current[index] = node;
                      }}
                      id={`${menuId}-opt-${split.id}`}
                      className={`ew-option${selected ? ' is-active' : ''}${active ? ' is-focused' : ''}`}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => pick(split.id)}>
                      <span
                        className="ew-option-swatch"
                        style={{'--ew-option-color': 'var(--accent, #ffb020)'} as CSSProperties}
                        aria-hidden="true"
                      />
                      <span className="ew-option-copy">
                        <strong>{split.name}</strong>
                        <span>{daysMeta(split.daysPerWeek)}</span>
                        {split.sourcePresetId ? (
                          <span className="ew-option-badge">
                            из пресета{getSplitPreset(split.sourcePresetId)?.name ? `: ${getSplitPreset(split.sourcePresetId)?.name}` : ''}
                          </span>
                        ) : null}
                      </span>
                      {selected ? (
                        <span className="ew-option-check" aria-hidden="true">
                          ✓
                        </span>
                      ) : null}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
````

### `src/components/split/SplitPreview.tsx`
````
import TrainingDayCard from '../TrainingDayCard.tsx';
import '../../styles/components/training/training-day-card.css';
import {CATALOG_EXERCISES} from '../../data/exercises.ts';
import type {CustomSplit, SplitDayConfig, TrainingDayDef} from '../../types';
import type {TrainingExerciseRow} from '../../utils/training';
import {
  countCompletedDaysInWeek,
  getWeekProgressVisual,
  isWeekEffectivelyDone,
  type WeekProgressVisual,
} from '@training/shared/utils/split-progress';
import {blocksOfDay} from '@training/shared/data/split-blocks';

interface DayPreview {
  day: SplitDayConfig;
  dayDef: TrainingDayDef;
  exercises: TrainingExerciseRow[];
}

interface SplitPreviewProps {
  split: CustomSplit;
  previewWeek: number;
  dayPreviews: DayPreview[];
  onWeekChange: (week: number) => void;
  onToggleWeekDone: (week: number) => void;
  onToggleDayDone: (week: number, day: 1 | 2 | 3 | 4) => void;
  onFixedWeightChange?: (exerciseKey: string, weekIndex: number, weight: number) => void;
  onSetModeChange?: (dayNumber: 1 | 2 | 3 | 4, blockId: string, setMode: 'linear' | 'pyramid' | 'cluster', cluster?: {miniReps: number; intraRestSec: number}) => void;
  onRemoveExercise?: (exerciseKey: string, dayNumber: number) => void;
  /** Скрыть собственный заголовок, когда блок уже вложен в SectionBlock. */
  showHead?: boolean;
}

const WEEK_COUNT = 8;

function isDayDone(split: CustomSplit, weekIndex: number, day: 1 | 2 | 3 | 4): boolean {
  return (split.completedDays ?? []).some(entry => entry.week === weekIndex && entry.day === day);
}

function getWeekStatus(
  weekIndex: number,
  previewWeek: number,
  visual: WeekProgressVisual,
): 'passed' | 'current' | 'upcoming' {
  if (visual === 'done') return 'passed';
  if (weekIndex === previewWeek) return 'current';
  return 'upcoming';
}

function getWeekStatusLabel(
  status: 'passed' | 'current' | 'upcoming',
  visual: WeekProgressVisual,
  dayDoneCount: number,
  dayTotal: number,
): string {
  if (visual === 'done') return 'выполнена';
  if (visual === 'partial') return `${dayDoneCount} из ${dayTotal} дней`;
  if (status === 'current') return 'просмотр';
  return 'впереди';
}

export function SplitPreview({
  split,
  previewWeek,
  dayPreviews,
  onWeekChange,
  onToggleWeekDone,
  onToggleDayDone,
  onFixedWeightChange,
  onSetModeChange,
  onRemoveExercise,
  showHead = true,
}: SplitPreviewProps) {
  const hideWeights = split.weightMode === 'scheme_only';
  const weekDone = isWeekEffectivelyDone(split, previewWeek);
  const doneWeekCount = Array.from({length: WEEK_COUNT}, (_, index) => index).filter(week =>
    isWeekEffectivelyDone(split, week),
  ).length;
  const daysPerWeek = split.daysPerWeek === 4 ? 4 : split.daysPerWeek === 3 ? 3 : 2;

  return (
    <section
      className="app-tab-section split-preview"
      aria-labelledby={showHead ? 'split-preview-title' : undefined}
      aria-label={showHead ? undefined : 'Сплит недели'}>
      {showHead ? (
        <div className="app-tab-section__head">
          <h2 id="split-preview-title" className="app-tab-section__title">
            Превью недели
          </h2>
          <span className="app-tab-section__meta">
            Неделя {previewWeek + 1} из {WEEK_COUNT}
            {doneWeekCount > 0 ? ` · ${doneWeekCount} пройдено` : ''}
          </span>
        </div>
      ) : null}

      <div className="split-preview__frame">
        <p className="split-preview__lede">
          Рабочий вес считается на уровне недели и не меняется внутри неё. Отмечайте пройденные дни
          — когда все дни недели отмечены, квадрат сверху становится выполненным. Отметки
          сохраняются в этом расчёте.
        </p>

        <div className="split-week-stepper" role="tablist" aria-label="Неделя">
          {Array.from({length: WEEK_COUNT}, (_, index) => {
            const visual = getWeekProgressVisual(split, index);
            const dayDoneCount = countCompletedDaysInWeek(split, index);
            const status = getWeekStatus(index, previewWeek, visual);
            const statusLabel = getWeekStatusLabel(status, visual, dayDoneCount, daysPerWeek);

            return (
              <button
                key={index}
                type="button"
                role="tab"
                className={`split-week-btn split-week-btn--${status}${
                  previewWeek === index ? ' is-active' : ''
                }${visual === 'done' ? ' is-done' : ''}${visual === 'partial' ? ' is-partial' : ''}`}
                data-status={status}
                data-progress={visual}
                aria-selected={previewWeek === index}
                aria-current={previewWeek === index ? 'step' : undefined}
                aria-label={`Неделя ${index + 1}: ${statusLabel}`}
                onClick={() => onWeekChange(index)}>
                {index + 1}
              </button>
            );
          })}
        </div>

        <div className="split-week-progress">
          <div className="split-week-progress__actions">
            <button
              type="button"
              className={`btn${weekDone ? ' btn-ghost' : ' calc-test__submit'} split-week-done-btn`}
              onClick={() => onToggleWeekDone(previewWeek)}
              aria-pressed={weekDone}>
              {weekDone
                ? `Снять отметку с недели ${previewWeek + 1}`
                : `Отметить неделю ${previewWeek + 1} пройденной`}
            </button>
          </div>

          <div className="split-week-progress__days" role="group" aria-label="Дни прогрессии">
            <p className="split-week-progress__label">Дни недели {previewWeek + 1}</p>
            {dayPreviews.map(({day, dayDef}) => {
              const dayNumber = day.dayNumber as 1 | 2 | 3;
              const done = isDayDone(split, previewWeek, dayNumber);
              return (
                <button
                  key={dayNumber}
                  type="button"
                  className={`split-day-done-btn${done ? ' is-done' : ''}`}
                  aria-pressed={done}
                  onClick={() => onToggleDayDone(previewWeek, dayNumber)}>
                  {done ? '✓ ' : ''}
                  {dayDef.name}
                </button>
              );
            })}
          </div>
        </div>

        {dayPreviews.map(({dayDef, exercises}) => (
          <TrainingDayCard
            key={dayDef.dayNumber}
            dayDef={dayDef}
            weekIndex={previewWeek}
            exercises={exercises}
            hideWeights={hideWeights}
            variant="split-preview"
            blocks={blocksOfDay(split, dayDef.dayNumber)}
            onSetModeChange={onSetModeChange ? (dayNumber, blockId, mode, cluster) => onSetModeChange(dayNumber as 1 | 2 | 3 | 4, blockId, mode, cluster) : undefined}
            onRemoveExercise={onRemoveExercise}
          />
        ))}

        {split.weightMode === 'fixed' && onFixedWeightChange ? (
          <FixedWeightsEditor
            weekIndex={previewWeek}
            dayPreviews={dayPreviews}
            fixedWeights={split.fixedWeights ?? {}}
            onChange={onFixedWeightChange}
          />
        ) : null}
      </div>
    </section>
  );
}

function FixedWeightsEditor({
  weekIndex,
  dayPreviews,
  fixedWeights,
  onChange,
}: {
  weekIndex: number;
  dayPreviews: DayPreview[];
  fixedWeights: Record<string, number[]>;
  onChange: (exerciseKey: string, weekIndex: number, weight: number) => void;
}) {
  const keys = [...new Set(dayPreviews.flatMap(day => day.exercises.map(row => row.key)))];

  return (
    <div className="split-fixed-weights">
      <p className="split-section-label">Фиксированные веса (неделя {weekIndex + 1})</p>
      {keys.map(key => (
        <div key={key} className="split-fixed-row">
          <span>{CATALOG_EXERCISES[key]?.name ?? key}</span>
          <input
            className="split-input"
            aria-label={`Фиксированный вес для ${CATALOG_EXERCISES[key]?.name ?? key}`}
            type="number"
            min="0"
            step="0.5"
            value={fixedWeights[key]?.[weekIndex] ?? ''}
            onChange={event => onChange(key, weekIndex, parseFloat(event.target.value) || 0)}
          />
        </div>
      ))}
    </div>
  );
}
````

### `src/components/split/SplitProfilePanel.tsx`
````
import {useState} from 'react';
import type {TrainingProfile} from '../../types';
import {Button} from '../ui/Button.tsx';
import {DeleteIcon} from '../ui/DeleteIcon.tsx';
import {ProfilesSheet} from './ProfilesSheet.tsx';
import {ProfileWeightBaseSheet} from './ProfileWeightBaseSheet.tsx';
import '../../styles/components/split/split-hub.css';

interface SplitProfilePanelProps {
  profiles: TrainingProfile[];
  activeProfileId: string;
  profileName: string;
  profileExercises: import('../../types').SavedExercise[];
  weightBaseOpen: boolean;
  setWeightBaseOpen: (open: boolean) => void;
  renameProfile: (name: string) => void;
  commitProfileName: () => void;
  selectProfile: (id: string) => void;
  createProfile: () => void;
  deleteProfileById: (id: string) => void | Promise<void>;
  setExerciseOneRM: (
    exerciseKey: string,
    oneRM: number,
    testWeight?: number,
    testReps?: number,
    bodyWeight?: number,
  ) => void;
}

export function SplitProfilePanel({
  profiles,
  activeProfileId,
  profileName,
  profileExercises,
  weightBaseOpen,
  setWeightBaseOpen,
  renameProfile,
  commitProfileName,
  selectProfile,
  createProfile,
  deleteProfileById,
  setExerciseOneRM,
}: SplitProfilePanelProps) {
  const [renamingProfileId, setRenamingProfileId] = useState<string | null>(null);
  const [profilesSheetOpen, setProfilesSheetOpen] = useState(false);
  const activeProfile = profiles.find(profile => profile.id === activeProfileId);
  const profileLabel = activeProfile?.name ?? profileName;

  return (
    <div className="split-hub split-hub--profile-only">
      <div className="split-hub__cta">
        <Button
          type="button"
          className="calc-test__submit split-hub__add"
          disabled={!activeProfileId}
          onClick={() => setWeightBaseOpen(true)}>
          База силовых профиля
        </Button>
        <p className="split-hub__cta-hint">
          Дефолтные веса для новых расчётов профиля «{profileLabel}».
        </p>
      </div>

      <ProfileWeightBaseSheet
        open={weightBaseOpen}
        profileLabel={profileLabel}
        savedExercises={profileExercises}
        onClose={() => setWeightBaseOpen(false)}
        onOneRMChange={setExerciseOneRM}
      />

      <div className="split-hub__block split-hub__block--profiles">
        <h3 className="split-hub__block-title">Профили</h3>
        <ul className="split-hub__list">
          {profiles.map(profile => {
            const selected = profile.id === activeProfileId;
            return (
              <li
                key={profile.id}
                className={`split-hub__row${selected ? ' split-hub__row--selected' : ''}`}>
                {renamingProfileId === profile.id ? (
                  <input
                    className="split-hub__rename-input"
                    defaultValue={profile.name}
                    autoFocus
                    onBlur={event => {
                      renameProfile(event.target.value);
                      commitProfileName();
                      setRenamingProfileId(null);
                    }}
                    onKeyDown={event => {
                      if (event.key === 'Enter') (event.target as HTMLInputElement).blur();
                    }}
                  />
                ) : (
                  <button
                    type="button"
                    className="split-hub__row-main"
                    onClick={() => setProfilesSheetOpen(true)}>
                    <span className="split-hub__row-title">{profile.name}</span>
                  </button>
                )}
                <div className="split-hub__row-actions">
                  <button
                    type="button"
                    className="split-hub__icon-btn"
                    aria-label="Переименовать профиль"
                    onClick={() => setRenamingProfileId(profile.id)}>
                    ✎
                  </button>
                  <button
                    type="button"
                    className="split-hub__icon-btn"
                    aria-label="Удалить профиль"
                    onClick={() => {
                      if (window.confirm(`Удалить профиль «${profile.name}» и все его сплиты?`)) {
                        void deleteProfileById(profile.id);
                      }
                    }}>
                    <DeleteIcon />
                  </button>
                </div>
              </li>
            );
          })}
          <li className="split-hub__list-item--add">
            <button
              type="button"
              className="split-toolbar__action split-hub__add"
              onClick={() => setProfilesSheetOpen(true)}>
              + Профиль
            </button>
          </li>
        </ul>
      </div>

      <ProfilesSheet
        open={profilesSheetOpen}
        profiles={profiles}
        activeProfileId={activeProfileId}
        selectProfile={selectProfile}
        createProfile={createProfile}
        onClose={() => setProfilesSheetOpen(false)}
      />
    </div>
  );
}
````

### `src/components/split/SplitReferenceWeightInput.tsx`
````
import {useId, useState} from 'react';

interface SplitReferenceWeightInputProps {
  exerciseKey: string;
  exerciseName: string;
  referenceWeight?: number;
  workingWeightLabel?: string;
  onChange: (exerciseKey: string, weight: number | null) => void;
}

function parseWeight(raw: string): number | null {
  const trimmed = raw.trim().replace(',', '.');
  if (!trimmed) return null;
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value <= 0) return null;
  return value;
}

function SplitReferenceWeightFields({
  exerciseKey,
  exerciseName,
  referenceWeight,
  workingWeightLabel,
  onChange,
}: SplitReferenceWeightInputProps) {
  const id = useId();
  const [draft, setDraft] = useState(() =>
    referenceWeight != null && referenceWeight > 0 ? String(referenceWeight) : '',
  );

  const commit = () => {
    onChange(exerciseKey, parseWeight(draft));
  };

  return (
    <div className="split-ref-weight">
      <label className="split-ref-weight__label" htmlFor={id}>
        База, кг — {exerciseName}
      </label>
      <input
        id={id}
        className="split-ref-weight__input"
        type="number"
        inputMode="decimal"
        min={0}
        step={0.5}
        autoComplete="off"
        placeholder="—"
        aria-describedby={workingWeightLabel ? `${id}-hint` : undefined}
        value={draft}
        onChange={event => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={event => {
          if (event.key === 'Enter') {
            event.preventDefault();
            commit();
            event.currentTarget.blur();
          }
        }}
      />
      {workingWeightLabel ? (
        <span id={`${id}-hint`} className="split-ref-weight__hint">
          → {workingWeightLabel}
        </span>
      ) : (
        <span className="split-ref-weight__hint split-ref-weight__hint--muted">
          Для расчёта по %
        </span>
      )}
    </div>
  );
}

export function SplitReferenceWeightInput(props: SplitReferenceWeightInputProps) {
  const {exerciseKey, referenceWeight} = props;
  return (
    <SplitReferenceWeightFields key={`${exerciseKey}-${referenceWeight ?? 'none'}`} {...props} />
  );
}
````

### `src/components/split/SplitToolbar.tsx`
````
import type {CustomSplit} from '../../types';
import {SplitPicker} from './SplitPicker.tsx';
import {DeleteIcon} from '../ui/DeleteIcon.tsx';

interface SplitToolbarProps {
  draft: CustomSplit;
  savedSplits: CustomSplit[];
  selectedSplitId: string | null;
  onNameChange: (name: string) => void;
  onSelectSplit: (id: string) => void;
  onEditSelected: () => void;
  onDeleteSelected: () => void;
  onDaysPerWeek: (days: 2 | 3 | 4) => void;
  onDuplicateLast: () => void;
  onSave: () => void;
  onCreateNew: () => void;
  onMakeOwn?: () => void;
}

export function SplitToolbar({
  draft,
  savedSplits,
  selectedSplitId,
  onNameChange,
  onSelectSplit,
  onEditSelected,
  onDeleteSelected,
  onDaysPerWeek,
  onDuplicateLast,
  onSave,
  onCreateNew,
  onMakeOwn,
}: SplitToolbarProps) {
  return (
    <header className="app-tab-section split-toolbar">
      <div className="split-toolbar__layout">
        <div className="split-toolbar__field split-toolbar__field--grow">
          <label className="split-toolbar__label" htmlFor="split-name">
            Название сплита
          </label>
          <p className="split-toolbar__help" id="split-name-help">
            Программа внутри активного профиля. Сплиты других профилей здесь не показываются.
          </p>
          <input
            id="split-name"
            className="split-toolbar__input"
            type="text"
            maxLength={40}
            aria-describedby="split-name-help"
            placeholder="Мой сплит"
            value={draft.name}
            onChange={event => onNameChange(event.target.value)}
          />
        </div>

        <div className="split-toolbar__days">
          <span className="split-toolbar__label">Дней в неделю</span>
          <div className="split-segment" role="radiogroup" aria-label="Дней в неделю">
            {([2, 3, 4] as const).map(days => (
              <button
                key={days}
                type="button"
                role="radio"
                className="split-segment__btn"
                aria-checked={draft.daysPerWeek === days}
                onClick={() => onDaysPerWeek(days)}>
                {days} дня
              </button>
            ))}
          </div>
        </div>

        <div className="split-toolbar__splits">
          <label
            className="split-toolbar__label split-toolbar__splits-title"
            htmlFor="split-picker">
            Сплиты профиля
          </label>
          <div className="split-toolbar__split-line">
            {/* Выбранный сплит — «карточкой» в строке, как профиль в блоке «ПРОФИЛИ»:
                триггер меню растворяется в плоскости ряда, ✎/«Удалить» — на его правом краю. */}
            <div className="split-toolbar__split-inline">
              <SplitPicker
                triggerId="split-picker"
                value={draft.id}
                splits={savedSplits}
                onChange={onSelectSplit}
                placeholder="Выбрать…"
                menuTitle="Сплиты профиля"
                searchPlaceholder="Поиск по названию"
              />
              <button
                type="button"
                className="split-hub__icon-btn"
                aria-label="Редактировать выбранный сплит"
                disabled={!selectedSplitId}
                onClick={onEditSelected}>
                Ред.
              </button>
              <button
                type="button"
                className="split-hub__icon-btn"
                aria-label="Удалить выбранный сплит"
                disabled={!selectedSplitId}
                onClick={() => {
                  const selected = savedSplits.find(split => split.id === selectedSplitId);
                  if (selected && window.confirm(`Удалить сплит «${selected.name}»?`)) {
                    onDeleteSelected();
                  }
                }}>
                <DeleteIcon />
              </button>
            </div>
            <button
              type="button"
              className="split-toolbar__action split-toolbar__action--primary"
              onClick={onCreateNew}>
              <span className="split-toolbar__action-icon" aria-hidden="true">
                +
              </span>
              <span className="split-toolbar__action-text">Новый сплит</span>
            </button>
          </div>

          {/* Повторить/Сохранить — отдельный ряд действий под строкой сплита. */}
          <div className="split-toolbar__actions">
            <button
              type="button"
              className="split-toolbar__action split-toolbar__action--muted"
              onClick={onDuplicateLast}
              disabled={savedSplits.length === 0}>
              <span className="split-toolbar__action-text">
                <span className="split-toolbar__action-text-full">Повторить</span>
                <span className="split-toolbar__action-text-short">Повт.</span>
              </span>
            </button>
            <button
              type="button"
              className="split-toolbar__action split-toolbar__action--save"
              onClick={onSave}>
              Сохранить
            </button>
            {onMakeOwn ? (
              <button
                type="button"
                className="split-toolbar__action split-toolbar__action--muted"
                onClick={onMakeOwn}>
                Сделать своим
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
````

### `src/components/split/splitMuscleIconMap.ts`
````
import type {LucideIcon} from 'lucide-react';
import {
  ArrowBigUp,
  BicepsFlexed,
  Footprints,
  GripVertical,
  Heart,
  Rows3,
} from 'lucide-react';
import type {SplitMuscleId} from '@training/shared/types';

/** Lucide pictogram per split muscle group — decorative; labels carry a11y text. */
export const SPLIT_MUSCLE_ICONS: Record<SplitMuscleId, LucideIcon> = {
  chest: Heart,
  back: Rows3,
  legs: Footprints,
  shoulders: ArrowBigUp,
  biceps: BicepsFlexed,
  triceps: GripVertical,
};
````

### `src/components/split/splitMuscleIcons.tsx`
````
import type {SplitMuscleId} from '@training/shared/types';
import {SPLIT_MUSCLE_ICONS} from './splitMuscleIconMap';

interface SplitMuscleIconProps {
  muscle: SplitMuscleId;
  className?: string;
}

export function SplitMuscleIcon({muscle, className}: SplitMuscleIconProps) {
  const Icon = SPLIT_MUSCLE_ICONS[muscle];
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}
````

### `src/components/training/ActiveDayView.tsx`
````
import {TRAINING_DAYS} from '../../data/exercises';
import type {Block, TrainingDayDef, TrainingPreferences} from '../../types';
import type {TrainingExerciseRow} from '../../utils/training';
import {ExerciseTimers} from './ExerciseTimers';
import {BlockTimer} from './BlockTimer';
import {SectionBlock} from '../SectionBlock';
import ProgressionControls from './ProgressionControls';

interface ActiveDayViewProps {
  currentDayIdx: number;
  currentWeekIdx: number;
  currentExercises: TrainingExerciseRow[];
  nextSessions: number;
  nextDayIdx: number;
  nextWeekIdx: number;
  nextExercises: TrainingExerciseRow[];
  trainingPreferences: TrainingPreferences;
  onPreferencesChange: (patch: Partial<TrainingPreferences>) => void;
  onComplete: () => void;
  totalSessions?: number;
  trainingDays?: TrainingDayDef[];
  currentBlocks?: Block[];
  nextBlocks?: Block[];
  onSetModeChange?: (dayNumber: number, blockId: string, setMode: 'linear' | 'pyramid' | 'cluster', cluster?: {miniReps: number; intraRestSec: number}) => void;
}

export default function ActiveDayView({
  currentDayIdx,
  currentExercises,
  trainingPreferences,
  onPreferencesChange,
  trainingDays = TRAINING_DAYS,
}: ActiveDayViewProps) {
  const currentDay = trainingDays[currentDayIdx];

  return (
    <>
      <SectionBlock num="01" title="Текущая тренировка" variant="apple" className="training-section">
        <ProgressionControls preferences={trainingPreferences} onChange={onPreferencesChange} />
        {currentDay ? (
          <>
            <BlockTimer />
            <ExerciseTimers exercises={currentExercises} />
          </>
        ) : null}
        {/* Кнопка «Завершить тренировку» убрана по просьбе пользователя. */}
      </SectionBlock>
    </>
  );
}
````

### `src/components/training/BlockTimer.tsx`
````
import {useBlockTimer} from '../../hooks/useBlockTimer';
import {usePhaseTimer, type Phase} from '../../hooks/usePhaseTimer';

function formatMs(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

interface BlockTimerProps {
  /** Если переданы фазы — таймер исполняет их по очереди (Phase 5). */
  phases?: Phase[];
  muted?: boolean;
}

export function BlockTimer({phases, muted: mutedProp = false}: BlockTimerProps) {
  const simple = useBlockTimer();
  const phase = usePhaseTimer(phases ?? [], mutedProp);

  if (phases && phases.length > 0) {
    const current = phases[phase.phaseIndex];
    return (
      <div className="block-timer" aria-label="Таймер блока">
        <div className="block-timer__row">
          <span className="block-timer__label">{current?.label ?? 'Блок'}</span>
          <span className="block-timer__value u-num">
            {formatMs(phase.phaseDurationMs - phase.phaseElapsedMs)}
          </span>
          <span className="block-timer__sep">·</span>
          <span className="block-timer__label">Всего</span>
          <span className="block-timer__value u-num">{formatMs(phase.totalElapsedMs)}</span>
        <span className="block-timer__actions">
          <button type="button" className="block-timer__btn" onClick={phase.toggle}>
            {phase.running ? 'Стоп' : 'Старт'}
          </button>
          <button type="button" className="block-timer__btn block-timer__btn--ghost" onClick={phase.reset}>
            Сброс
          </button>
          {phase.done ? <span className="block-timer__done">Готово ✓</span> : null}
        </span>
        </div>
      </div>
    );
  }

  return (
    <div className="block-timer" aria-label="Таймер блока">
      <div className="block-timer__row">
        <span className="block-timer__label">Блок</span>
        <span className="block-timer__value u-num">{formatMs(simple.elapsedMs)}</span>
        <span className="block-timer__sep">·</span>
        <span className="block-timer__label">Сессия</span>
        <span className="block-timer__value u-num">{formatMs(simple.totalMs)}</span>
      <span className="block-timer__actions">
        <button type="button" className="block-timer__btn" onClick={simple.toggle}>
          {simple.running ? 'Стоп' : 'Старт'}
        </button>
        <button type="button" className="block-timer__btn block-timer__btn--ghost" onClick={simple.reset}>
          Сброс
        </button>
        <button
          type="button"
          className="block-timer__btn block-timer__btn--ghost"
          onClick={() => simple.setMuted(!simple.muted)}
          aria-pressed={simple.muted}>
          {simple.muted ? '🔇' : '🔊'}
        </button>
      </span>
      </div>
    </div>
  );
}
````

### `src/components/training/CycleComparison.tsx`
````
import type {JournalSession} from '../../types';
import {buildCycleSeries} from '@training/shared/utils/cycles';

interface CycleComparisonProps {
  sessions: JournalSession[];
  exerciseKey: string;
}

export function CycleComparison({sessions, exerciseKey}: CycleComparisonProps) {
  const filtered = sessions.filter(s => s.exerciseKey === exerciseKey);
  const series = buildCycleSeries(filtered);

  if (series.length < 2) {
    return (
      <div className="cycle-comparison cycle-comparison--empty">
        <p>Нужны тесты в двух циклах — запиши тестовый подход.</p>
      </div>
    );
  }

  return (
    <div className="cycle-comparison">
      <div className="cycle-comparison__row">
        {series.map(point => (
          <div key={point.cycle} className="cycle-comparison__cell">
            <div className="cycle-comparison__delta">
              {point.deltaRaw != null ? `${point.deltaRaw > 0 ? '+' : ''}${point.deltaRaw}` : '—'}
            </div>
            <div className="cycle-comparison__values">
              <span className="cycle-comparison__raw">{point.raw}</span>
              {point.adjusted != null ? (
                <span className="cycle-comparison__adjusted">/{point.adjusted}</span>
              ) : (
                <span className="cycle-comparison__no-rpe">без RPE</span>
              )}
            </div>
            <div className="cycle-comparison__label">цикл {point.cycle}</div>
          </div>
        ))}
      </div>
      <p className="cycle-comparison__note">
        Оценка по Epley, не измеренный максимум. Слева — факт, справа — с учётом запаса.
      </p>
    </div>
  );
}````

### `src/components/training/DoneState.tsx`
````
import {SectionBlock} from '../SectionBlock';
import {Button} from '../ui/Button';

interface DoneStateProps {
  completedSessions: number;
  onReset: () => void;
}

export default function DoneState({completedSessions, onReset}: DoneStateProps) {
  return (
    <SectionBlock num="01" title="Программа завершена" variant="apple" className="training-section">
      <div className="program-complete">
        <div className="program-complete-icon" aria-hidden="true">
          &#127942;
        </div>
        <div className="program-complete-title">8 недель пройдено!</div>
        <div className="program-complete-stat">
          {completedSessions} тренировок · 8 недель · 2 дня
        </div>
        <p className="program-complete-desc">
          Пересчитай 1ПМ по контрольным подходам и начни новый цикл.
        </p>
        <Button style={{marginTop: 20}} onClick={onReset}>
          Начать новый цикл
        </Button>
      </div>
    </SectionBlock>
  );
}
````

### `src/components/training/ExerciseTimers.tsx`
````
import {useEffect, useState} from 'react';
import {SHORT_NAMES} from '../../data/exercises';
import type {TrainingExerciseRow} from '../../utils/training';

/** Авто-стоп: таймер не считает бесконечно (решение владельца 2026-11-12). */
export const TIMER_MAX_MS = 10 * 60 * 1000;

/** Текущее время: вынесено из компонента, чтобы не нарушать react-hooks/purity. */
function nowMs(): number {
  return Date.now();
}

function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

interface ExerciseTimersProps {
  exercises: TrainingExerciseRow[];
}

/**
 * Индивидуальные таймеры упражнений в выполнении (S3).
 *
 * Счётчика подходов нет: человек сам решает, когда подходить. Тап по чипу
 * запускает таймер, повторный тап останавливает; через 10 минут — авто-стоп.
 */
export function ExerciseTimers({exercises}: ExerciseTimersProps) {
  const [startedAt, setStartedAt] = useState<Record<string, number>>({});
  const [now, setNow] = useState(() => nowMs());

  // Истёкшие таймеры отбрасываются при рендере: без setState в эффекте.
  const activeTimers: Record<string, number> = {};
  for (const [key, start] of Object.entries(startedAt)) {
    if (now - start < TIMER_MAX_MS) activeTimers[key] = start;
  }
  const activeCount = Object.keys(activeTimers).length;

  useEffect(() => {
    if (activeCount === 0) return;
    const interval = window.setInterval(() => setNow(nowMs()), 1000);
    return () => window.clearInterval(interval);
  }, [activeCount]);

  if (exercises.length === 0) return null;

  const toggle = (key: string) => {
    const timestamp = nowMs();
    setNow(timestamp);
    setStartedAt(previous => {
      const previousStart = previous[key];
      const wasRunning =
        previousStart !== undefined && timestamp - previousStart < TIMER_MAX_MS;

      // Заодно чистим истёкшие записи — они больше не отображаются.
      const next: Record<string, number> = {};
      for (const [otherKey, start] of Object.entries(previous)) {
        if (otherKey !== key && timestamp - start < TIMER_MAX_MS) next[otherKey] = start;
      }
      if (!wasRunning) next[key] = timestamp;
      return next;
    });
  };

  return (
    <div className="exercise-timers" aria-label="Таймеры упражнений">
      <p className="exercise-timers__hint">
        Таймер упражнения: тапнул — пошёл. Сам останавливается через 10 минут.
      </p>
      <ul className="exercise-timers__list">
        {exercises.map(exercise => {
          const start = activeTimers[exercise.key];
          const running = start !== undefined;
          const label = SHORT_NAMES[exercise.key] ?? exercise.name;
          return (
            <li key={exercise.key}>
              <button
                type="button"
                className={`exercise-timers__chip${running ? ' is-running' : ''}`}
                aria-pressed={running}
                aria-label={
                  running
                    ? `Остановить таймер: ${exercise.name}`
                    : `Запустить таймер: ${exercise.name}`
                }
                onClick={() => toggle(exercise.key)}>
                <span className="exercise-timers__name">{label}</span>
                <span className="exercise-timers__time u-num">
                  {running ? formatElapsed(now - start) : '▶'}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
````

### `src/components/training/LockedState.tsx`
````
import { EX_COUNT } from '../../data/exercises'
import { Button } from '../ui/Button'
import { ContextTheoryLink } from '../theory/ContextTheoryLink'

interface LockedStateProps {
  missingExercises: string[]
  onGoCalculator: () => void
}

import { SectionBlock } from '../SectionBlock'

export default function LockedState({ missingExercises, onGoCalculator }: LockedStateProps) {
  return (
    <SectionBlock num="01" title="Доступ закрыт" variant="apple" className="training-section">
      <div className="locked-view">
        <div className="locked-icon" aria-hidden="true">&#128274;</div>
        <div className="locked-title">Введи 1ПМ для всех упражнений</div>
        <div className="locked-desc">
          Вкладка «Тренировка» станет доступна, когда рассчитаны 1ПМ для всех {EX_COUNT} упражнений.
        </div>
        <div className="locked-missing">
          {missingExercises.map((name) => (
            <span key={name} className="locked-missing-item">— {name}</span>
          ))}
        </div>
        <Button style={{ marginTop: 24 }} onClick={onGoCalculator}>
          Перейти в калькулятор
        </Button>
        <ContextTheoryLink chapterId="basics" className="locked-theory-link">
          Как считается 1ПМ →
        </ContextTheoryLink>
      </div>
    </SectionBlock>
  )
}
````

### `src/components/training/PairStack.tsx`
````
import type {Block} from '@training/shared/types';

/**
 * Один стек выполнения: прямоугольник, внутри 1–2 упражнения,
 * соединённые вертикальной связкой (rail). Тон — по intensityTone (через data-tone).
 *
 * Визуальный эталон: превью B (карточка упражнения) + план training-minimal Фаза 3.
 */
interface PairStackProps {
  block: Block;
  tone?: 'light' | 'medium' | 'peak';
  children: React.ReactNode;
  meta?: string;
}

export function PairStack({block, tone = 'light', children, meta}: PairStackProps) {
  return (
    <div className="stack" data-tone={tone} data-type={block.type}>
      {meta ? <div className="stack__meta">{meta}</div> : null}
      <div className="stack__rail" aria-hidden="true" />
      <div className="stack__body">{children}</div>
    </div>
  );
}````

### `src/components/training/ProgressionControls.tsx`
````
import type {TrainingPreferences} from '../../types';
import PyramidHelpDialog from './PyramidHelpDialog';

interface ProgressionControlsProps {
  preferences: TrainingPreferences;
  onChange: (patch: Partial<TrainingPreferences>) => void;
}

export default function ProgressionControls({preferences, onChange}: ProgressionControlsProps) {
  const isPyramid = preferences.progressionMode === 'pyramid';

  return (
    <div className="progression-controls">
      <div className="progression-controls__row">
        <span className="progression-controls__label">Схема подходов</span>
        <div className="progression-controls__actions">
          <div className="progression-controls__segmented" role="group" aria-label="Схема подходов">
            <button
              type="button"
              className={`progression-controls__option${preferences.progressionMode === 'linear' ? ' is-active' : ''}`}
              aria-pressed={preferences.progressionMode === 'linear'}
              onClick={() => onChange({progressionMode: 'linear'})}>
              Постоянная
            </button>
            <button
              type="button"
              className={`progression-controls__option${isPyramid ? ' is-active' : ''}`}
              aria-pressed={isPyramid}
              onClick={() => onChange({progressionMode: 'pyramid', pyramidType: 'descending'})}>
              ↓ Пирамида
            </button>
          </div>
          {isPyramid ? <PyramidHelpDialog /> : null}
        </div>
      </div>
    </div>
  );
}
````

### `src/components/training/PyramidHelpDialog.tsx`
````
import {useEffect, useId, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {useBodyScrollLock} from '../../hooks/useBodyScrollLock';
import {ContextTheoryLink} from '../theory/ContextTheoryLink';

const PYRAMID_STEPS = [
  {
    title: 'Вход',
    body: 'Вес и схема из программы (например 100 кг × 4×4). Целевой RPE 7–9.',
  },
  {
    title: 'Нисходящая ↓',
    body: 'Вес ходит в пределах ±3% от целевого (один шаг вверх / один вниз). Пример с 150 кг: 155×3 → 150×4 → 150×4 → 145×5. Лишние подходы держат середину, без второго провала.',
  },
  {
    title: 'Разминка',
    body: 'От топ-веса рабочих подходов: 50%, 65%, 80%, 90% с убыванием повторений. Шаг блинов — из типа упражнения.',
  },
  {
    title: 'Отдых',
    body: '3–5 мин между рабочими. Техника важнее веса; если последний подход с запасом больше 2 повторений — +2,5% в следующем цикле.',
  },
] as const;

export default function PyramidHelpDialog() {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // Portal to body: .reveal-section keeps transform:translate3d even when visible,
  // so nested position:fixed binds to the tall section and docks off-screen.
  const dialog =
    open && typeof document !== 'undefined'
      ? createPortal(
          <div className="progression-dialog-backdrop" onClick={() => setOpen(false)}>
            <div
              className="progression-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              onClick={event => event.stopPropagation()}>
              <header className="progression-dialog__head">
                <div>
                  <p className="progression-dialog__eyebrow">Пирамида нагрузки</p>
                  <h2 className="progression-dialog__title" id={titleId}>
                    Алгоритм подходов
                  </h2>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  className="progression-dialog__close"
                  onClick={() => setOpen(false)}>
                  Закрыть
                </button>
              </header>

              <ol className="progression-dialog__steps">
                {PYRAMID_STEPS.map((step, index) => (
                  <li key={step.title} className="progression-dialog__step">
                    <span className="progression-dialog__step-num">{index + 1}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="progression-dialog__note">
                Расчёты — ориентиры. Корректируйте по технике и RPE в зале.
              </p>
              <ContextTheoryLink chapterId="specs" className="progression-dialog__theory-link">
                Что такое RPE 7–9 →
              </ContextTheoryLink>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <button
        type="button"
        className="progression-pyramid-help"
        aria-label="Алгоритм пирамиды нагрузки"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}>
        <span className="progression-pyramid-help__icon" aria-hidden="true">
          △
        </span>
        <span className="progression-pyramid-help__text">Алгоритм</span>
      </button>
      {dialog}
    </>
  );
}
````

### `src/components/training/RestState.tsx`
````
import {useId, useRef, useState, type KeyboardEvent} from 'react';
import {SectionBlock} from '../SectionBlock';
import {Button} from '../ui/Button';

interface RestStateProps {
  onDismiss: () => void;
}

const REST_FEELINGS = [
  {id: 'ready', label: 'Отлично, готов продолжать', tone: 'green'},
  {id: 'tired', label: 'Нормально, но устал', tone: 'yellow'},
  {id: 'need-rest', label: 'Нужно ещё отдохнуть', tone: 'red'},
] as const;

type RestFeelingId = (typeof REST_FEELINGS)[number]['id'];

export default function RestState({
  onDismiss,
}: RestStateProps) {
  const feelingLabelId = useId();
  const [feeling, setFeeling] = useState<RestFeelingId | null>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function moveFeeling(index: number, delta: number) {
    const next = (index + delta + REST_FEELINGS.length) % REST_FEELINGS.length;
    setFeeling(REST_FEELINGS[next].id);
    optionRefs.current[next]?.focus();
  }

  function onFeelingKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      moveFeeling(index, 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      moveFeeling(index, -1);
    }
  }

  return (
    <SectionBlock num="01" title="Отдых" variant="apple" className="training-section">
      <div className="rest-card">
        <header className="rest-card-head">
          <span className="rest-card-icon" aria-hidden="true">
            &#127881;
          </span>
          <div className="rest-card-head-copy">
            <h3 className="rest-card-title">Праздник! Время отдохнуть</h3>
            <p className="rest-card-subtitle">
              Отдохни 4–8 дней, затем продолжай программу
            </p>
          </div>
        </header>
        <div className="rest-card-rec">
          <p className="rest-card-rec-title">Рекомендации на 4–8 дней</p>
          <ul className="rest-card-list">
            <li>Полный отдых от силовых тренировок — дай ЦНС восстановиться</li>
            <li>Поддерживай аэробные нагрузки: бег, плавание, велосипед, ходьба</li>
            <li>Следи за сном (7–9 часов) и питанием (достаточно белка)</li>
            <li>Растяжка и мобильность — без фанатизма, лёгко</li>
          </ul>
        </div>
        <div className="rest-card-question">
          <p className="rest-card-q-title" id={feelingLabelId}>
            Как ты себя чувствуешь?
          </p>
          <div className="rest-card-q-options" role="radiogroup" aria-labelledby={feelingLabelId}>
            {REST_FEELINGS.map((option, index) => {
              const selected = feeling === option.id;
              return (
                <button
                  key={option.id}
                  ref={node => {
                    optionRefs.current[index] = node;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  tabIndex={selected || (feeling === null && index === 0) ? 0 : -1}
                  className={`rest-card-q-opt rest-card-q-${option.tone}${selected ? ' is-selected' : ''}`}
                  onClick={() => setFeeling(option.id)}
                  onKeyDown={event => onFeelingKeyDown(event, index)}>
                  {option.label}
                </button>
              );
            })}
          </div>
          <p className="rest-card-q-hint">
            Если чувствуешь усталость или боль в суставах — отдохни полные 8 дней. Если всё хорошо —
            4 дня достаточно. Пауза сейчас = прогресс потом.
          </p>
        </div>
        </div>
      <div className="rest-card-actions">
        <Button className="calc-test__submit" onClick={onDismiss}>
          Начать следующий микроцикл
        </Button>
      </div>
    </SectionBlock>
  );
}
````

### `src/components/training/SplitWeekSection.tsx`
````
import { useEffect, useMemo, useState } from 'react';
import type { CustomSplit, SavedExercise, SplitDayNumber } from '../../types';
import type { TrainingExerciseRow } from '../../utils/training';
import type { TrainingDayDef } from '../../types';
import { SectionBlock } from '../SectionBlock';
import { SplitPreview } from '../split/SplitPreview';
import { buildDayPreview } from '@training/shared/utils/split-constructor';
import {
  applyToggleCompletedDay,
  applyToggleCompletedWeek,
} from '@training/shared/utils/split-progress';

const WEEK_COUNT = 8;

interface SplitWeekSectionProps {
  split: CustomSplit;
  savedExercises: SavedExercise[];
  /** Текущая неделя программы — стартовая точка просмотра. */
  initialWeek: number;
  onSplitChange: (next: CustomSplit) => void;
  onSetModeChange?: (
    dayNumber: 1 | 2 | 3 | 4,
    blockId: string,
    setMode: 'linear' | 'pyramid' | 'cluster',
    cluster?: { miniReps: number; intraRestSec: number },
  ) => void;
}

function clampWeek(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(WEEK_COUNT - 1, Math.max(0, Math.round(value)));
}

/**
 * Сплит недели на главном экране «Тренировки»: недельный степпер,
 * отметки дней и те же контейнеры дней, что в конструкторе расчёта.
 */
export function SplitWeekSection({
  split,
  savedExercises,
  initialWeek,
  onSplitChange,
  onSetModeChange,
}: SplitWeekSectionProps) {
  const [previewWeek, setPreviewWeek] = useState(() => clampWeek(initialWeek));

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPreviewWeek(clampWeek(initialWeek));
  }, [initialWeek]);

  const dayPreviews = useMemo(() => {
    return split.days.map(day => {
      const exercises: TrainingExerciseRow[] = buildDayPreview({
        split,
        dayNumber: day.dayNumber,
        weekIndex: previewWeek,
        savedExercises,
      });
      const dayDef: TrainingDayDef = {
        dayNumber: day.dayNumber,
        name: day.label ?? `День ${day.dayNumber}`,
        exerciseKeys: exercises.map(row => row.key),
      };
      return { day, dayDef, exercises };
    });
  }, [previewWeek, savedExercises, split]);

  const handleToggleWeek = (weekIndex: number) => {
    onSplitChange(applyToggleCompletedWeek(split, weekIndex));
  };

  const handleToggleDay = (weekIndex: number, day: SplitDayNumber) => {
    onSplitChange(applyToggleCompletedDay(split, weekIndex, day));
  };

  const handleFixedWeight = (exerciseKey: string, weekIndex: number, weight: number) => {
    const weeks = [...(split.fixedWeights?.[exerciseKey] ?? Array(WEEK_COUNT).fill(0))];
    weeks[weekIndex] = weight;
    onSplitChange({
      ...split,
      weightMode: 'fixed',
      fixedWeights: {...split.fixedWeights, [exerciseKey]: weeks},
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <SectionBlock num="03" title="Сплит недели" variant="apple" className="training-section">
      <SplitPreview
        split={split}
        previewWeek={previewWeek}
        dayPreviews={dayPreviews}
        onWeekChange={setPreviewWeek}
        onToggleWeekDone={handleToggleWeek}
        onToggleDayDone={handleToggleDay}
        onFixedWeightChange={handleFixedWeight}
        onSetModeChange={onSetModeChange}
        showHead={false}
      />
    </SectionBlock>
  );
}
````

### `src/components/training/TrainingStateRouter.tsx`
````
import type {Block, TrainingDayDef, TrainingPreferences} from '../../types';
import type {TrainingState} from './trainingState';
import LockedState from './LockedState';
import ActiveDayView from './ActiveDayView';
import RestState from './RestState';
import DoneState from './DoneState';

interface Handlers {
  onGoCalculator: () => void;
  onComplete: () => void;
  onDismissBreak: () => void;
  onReset: () => void;
  onPreferencesChange: (patch: Partial<TrainingPreferences>) => void;
  onSetModeChange?: (dayNumber: number, blockId: string, setMode: 'linear' | 'pyramid' | 'cluster', cluster?: {miniReps: number; intraRestSec: number}) => void;
}

interface TrainingStateRouterProps {
  state: TrainingState;
  handlers: Handlers;
  trainingPreferences: TrainingPreferences;
  totalSessions?: number;
  trainingDays?: TrainingDayDef[];
  currentBlocks?: Block[];
  nextBlocks?: Block[];
}

export default function TrainingStateRouter({
  state,
  handlers,
  trainingPreferences,
  totalSessions = 24,
  trainingDays,
  currentBlocks,
  nextBlocks,
}: TrainingStateRouterProps) {
  switch (state.kind) {
    case 'locked':
      return (
        <LockedState
          missingExercises={state.missingExercises}
          onGoCalculator={handlers.onGoCalculator}
        />
      );
    case 'active':
      return (
        <>
          <ActiveDayView
            currentDayIdx={state.currentDayIdx}
            currentWeekIdx={state.currentWeekIdx}
            currentExercises={state.currentExercises}
            nextSessions={state.nextSessions}
            nextDayIdx={state.nextDayIdx}
            nextWeekIdx={state.nextWeekIdx}
            nextExercises={state.nextExercises}
            trainingPreferences={trainingPreferences}
            onPreferencesChange={handlers.onPreferencesChange}
            onComplete={handlers.onComplete}
            totalSessions={totalSessions}
            trainingDays={trainingDays}
            currentBlocks={currentBlocks}
            nextBlocks={nextBlocks}
            onSetModeChange={handlers.onSetModeChange}
          />
        </>
      );
    case 'break':
      return (
        <>
          <RestState
            onDismiss={handlers.onDismissBreak}
          />
        </>
      );
    case 'done':
      return <DoneState completedSessions={state.completedSessions} onReset={handlers.onReset} />;
    default: {
      const _exhaustive: never = state;
      return _exhaustive;
    }
  }
}
````

### `src/components/training/hub/CalculationsPage.tsx`
````
import {useSplitConstructor} from '../../../hooks/useSplitConstructor';
import {SplitCalculationHistory} from '../../split/SplitCalculationHistory';
import {Button} from '../../ui/Button';
import {saveUser} from '../../../utils/api';
import type {UserData} from '../../../types';

interface CalculationsPageProps {
  userData: UserData;
  setUserData: (value: UserData) => void;
  token: string;
  onSaveError?: (message: string) => void;
  onOpenWorkout: () => void;
  onOpenConstructor: () => void;
}

export function CalculationsPage({
  userData,
  setUserData,
  token,
  onSaveError,
  onOpenWorkout,
  onOpenConstructor,
}: CalculationsPageProps) {
  const constructor = useSplitConstructor({
    userData,
    setUserData,
    saveUser,
    token,
    onSaveError,
  });

  const activeId = userData.activeSplitCalculationId ?? undefined;

  function handleStandard() {
    const updated: UserData = {
      ...userData,
      activeSplitId: null,
      activeSplitCalculationId: null,
    };
    setUserData(updated);
    void saveUser(updated, token);
    onOpenWorkout();
  }

  return (
    <div className="training-calculations">
      <button
        type="button"
        className={`training-calculation-card training-calculation-card--standard${!activeId ? ' is-active' : ''}`}
        onClick={handleStandard}>
        <span className="training-calculation-card__eyebrow">Стандарт</span>
        <span className="training-calculation-card__title">Стандартный расчёт</span>
        <span className="training-calculation-card__meta">Базовые 8 недель · 3 дня</span>
      </button>

      {constructor.calculations.length > 0 ? (
        <SplitCalculationHistory
          calculations={constructor.calculations}
          activeId={activeId}
          onSelect={id => {
            constructor.selectCalculation(id);
            onOpenWorkout();
          }}
          onDelete={id => void constructor.deleteCalculation(id)}
        />
      ) : (
        <p className="training-calculations__empty">
          Пока нет расчётов. Добавь новый — посчитаются веса на 8 недель.
        </p>
      )}

      <div className="training-calculations__actions">
        <Button type="button" className="calc-test__submit" onClick={onOpenConstructor}>
          + Добавить расчёт
        </Button>
      </div>
    </div>
  );
}````

### `src/components/training/hub/StrengthBasePage.tsx`
````
import {useSplitConstructor} from '../../../hooks/useSplitConstructor';
import {GlobalExerciseAdder} from '../../split/GlobalExerciseAdder';
import {saveUser} from '../../../utils/api';
import type {UserData} from '../../../types';

interface StrengthBasePageProps {
  userData: UserData;
  setUserData: (value: UserData) => void;
  token: string;
  onSaveError?: (message: string) => void;
}

export function StrengthBasePage({userData, setUserData, token, onSaveError}: StrengthBasePageProps) {
  const constructor = useSplitConstructor({
    userData,
    setUserData,
    saveUser,
    token,
    onSaveError,
  });

  return (
    <div className="training-base">
      <GlobalExerciseAdder
        savedExercises={constructor.profileExercises}
        daysPerWeek={2}
        title="Внести в базу"
        onAddExercise={() => {}}
        onOneRMChange={constructor.setExerciseOneRM}
        profileBaseOnly
      />
    </div>
  );
}````

### `src/components/training/hub/TrainingCalculationsSection.tsx`
````
import type { UserData } from '../../../types';
import { SectionBlock } from '../../SectionBlock';
import { SplitCalculationHistory } from '../../split/SplitCalculationHistory';
import { Button } from '../../ui/Button';

interface TrainingCalculationsSectionProps {
  userData: UserData;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onCreate: () => void;
  onOpenBase: () => void;
  onOpenBreakdown: () => void;
}

/**
 * Контейнеры расчётов на главном экране тренировки: активный расчёт,
 * история и входы в базу/конструктор/разбор. Раньше это жило за «Меню».
 */
export function TrainingCalculationsSection({
  userData,
  onSelect,
  onDelete,
  onCreate,
  onOpenBase,
  onOpenBreakdown,
}: TrainingCalculationsSectionProps) {
  const calculations = userData.splitCalculations ?? [];
  const activeId = userData.activeSplitCalculationId ?? undefined;

  return (
    <SectionBlock num="02" title="Расчёты" variant="apple" className="training-section">
      {calculations.length > 0 ? (
        <SplitCalculationHistory
          calculations={calculations}
          activeId={activeId}
          onSelect={onSelect}
          onDelete={onDelete}
        />
      ) : (
        <p className="training-calculations__empty">
          Пока один стандартный расчёт. Добавь свой — рассчитаются веса на 8 недель.
        </p>
      )}

      <Button type="button" className="calc-test__submit" onClick={onCreate}>
        + Новый расчёт
      </Button>
      <div className="training-section-actions">
        <button type="button" className="training-section-link" onClick={onOpenBase}>
          База силовых
        </button>
        <button type="button" className="training-section-link" onClick={onOpenBreakdown}>
          Разбор
        </button>
      </div>
    </SectionBlock>
  );
}
````

### `src/components/training/hub/TrainingMenu.tsx`
````
interface TrainingMenuProps {
  workoutName: string;
  calculationsCount: number;
  onOpenWorkout: () => void;
  onOpenCalculations: () => void;
  onOpenBase: () => void;
  onOpenBreakdown: () => void;
}

function pluralCalculations(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} расчёт`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} расчёта`;
  return `${count} расчётов`;
}

export function TrainingMenu({
  workoutName,
  calculationsCount,
  onOpenWorkout,
  onOpenCalculations,
  onOpenBase,
  onOpenBreakdown,
}: TrainingMenuProps) {
  return (
    <div className="training-menu">
      <div className="training-menu__grid training-menu__grid--four">
        <button type="button" className="training-menu__tile" onClick={onOpenWorkout}>
          <span className="training-menu__tile-title">Последний расчёт</span>
          <span className="training-menu__tile-meta">{workoutName}</span>
        </button>
        <button type="button" className="training-menu__tile" onClick={onOpenCalculations}>
          <span className="training-menu__tile-title">Расчёты</span>
          <span className="training-menu__tile-meta">{pluralCalculations(calculationsCount)}</span>
        </button>
        <button type="button" className="training-menu__tile" onClick={onOpenBase}>
          <span className="training-menu__tile-title">База силовых</span>
          <span className="training-menu__tile-meta">1ПМ · веса</span>
        </button>
        <button type="button" className="training-menu__tile" onClick={onOpenBreakdown}>
          <span className="training-menu__tile-title">Разбор</span>
          <span className="training-menu__tile-meta">Калькулятор</span>
        </button>
      </div>
    </div>
  );
}````

### `src/components/training/hub/TrainingPageHeader.tsx`
````
import type {ReactNode} from 'react';

interface TrainingPageHeaderProps {
  title: string;
  backLabel?: string;
  onBack?: () => void;
  trailing?: ReactNode;
}

export function TrainingPageHeader({title, backLabel = 'Назад', onBack, trailing}: TrainingPageHeaderProps) {
  return (
    <header className="training-page-header">
      <div className="training-page-header__inner">
        {onBack ? (
          <button
            type="button"
            className="training-page-header__back"
            onClick={onBack}
            aria-label={backLabel}>
            <svg className="training-page-header__chevron" width="10" height="16" viewBox="0 0 10 16" aria-hidden="true">
              <path d="M8.5 1.5 L1.5 8 L8.5 14.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{backLabel}</span>
          </button>
        ) : (
          <span className="training-page-header__spacer" aria-hidden="true" />
        )}
        <h1 className="training-page-header__title">{title}</h1>
        <div className="training-page-header__trailing">{trailing}</div>
      </div>
    </header>
  );
}````

### `src/components/training/trainingState.ts`
````
import type { TrainingExerciseRow } from '../../utils/training'

export type TrainingState =
  | { kind: 'locked'; missingExercises: string[] }
  | {
      kind: 'active'
      completedSessions: number
      currentDayIdx: number
      currentWeekIdx: number
      currentExercises: TrainingExerciseRow[]
      nextSessions: number
      nextDayIdx: number
      nextWeekIdx: number
      nextExercises: TrainingExerciseRow[]
    }
  | {
      kind: 'break'
      completedSessions: number
      completedMicrocycle: number
    }
  | { kind: 'done'; completedSessions: number }

export interface DeriveInput {
  allSaved: boolean
  missingExercises: string[]
  programDone: boolean
  isMicrocycleBreak: boolean
  completedSessions: number
  completedMicrocycle: number
  currentDayIdx: number
  currentWeekIdx: number
  currentTrainingExercises: TrainingExerciseRow[]
  nextSessions: number
  nextDayIdx: number
  nextWeekIdx: number
  nextTrainingExercises: TrainingExerciseRow[]
}

export function deriveTrainingState(input: DeriveInput): TrainingState {
  if (!input.allSaved) {
    return { kind: 'locked', missingExercises: input.missingExercises }
  }
  if (input.programDone) {
    return { kind: 'done', completedSessions: input.completedSessions }
  }
  // Микроцикл-отдых убран по просьбе пользователя: сразу показываем следующую тренировку.
  return {
    kind: 'active',
    completedSessions: input.completedSessions,
    currentDayIdx: input.currentDayIdx,
    currentWeekIdx: input.currentWeekIdx,
    currentExercises: input.currentTrainingExercises,
    nextSessions: input.nextSessions,
    nextDayIdx: input.nextDayIdx,
    nextWeekIdx: input.nextWeekIdx,
    nextExercises: input.nextTrainingExercises,
  }
}
````

### `src/components/ui/AppHeroDecor.tsx`
````
import type {AppTab} from '../app/tabs';
import {parseAppHeroTitle} from './appHeroParsing';
import {AppHeroRotatingBento} from './AppHeroRotatingBento';

interface AppHeroAmbientProps {
  className?: string;
}

/** Minimal ambient wash — ambient shell orbs carry depth; hero stays frosted, not glowy. */
export function AppHeroAmbient({className}: AppHeroAmbientProps) {
  return (
    <div className={`app-hero__ambient${className ? ` ${className}` : ''}`} aria-hidden="true">
      <div className="app-hero__ambient-wash app-hero__ambient-wash--enter" />
    </div>
  );
}

type TitleElementProps = React.HTMLAttributes<HTMLHeadingElement> & {
  title: string;
};

function AppHeroTitleContent({title, className, ...rest}: TitleElementProps) {
  const parsed = parseAppHeroTitle(title);

  if (!parsed.num) {
    return (
      <h1 id="app-hero-title" className={className} {...rest}>
        {title}
      </h1>
    );
  }

  return (
    <h1 id="app-hero-title" className={`${className ?? ''} app-hero__title`} {...rest}>
      <span className="app-hero__title-lead">{parsed.lead}</span>
      <span className="app-hero__title-accent app-hero__title-accent--enter">{parsed.num}</span>
      {parsed.tail ? <span className="app-hero__title-tail">{parsed.tail}</span> : null}
    </h1>
  );
}

interface AppHeroBodyProps {
  label: string;
  title: string;
  subtitle: string;
  tab?: AppTab;
  onTitleClick?: () => void;
}

export function AppHeroBody({label, title, subtitle, tab, onTitleClick}: AppHeroBodyProps) {
  const parsed = parseAppHeroTitle(title);
  const isInteractive = Boolean(onTitleClick);
  // Calculator first viewport: title + one subtitle line, no tip cards / aside chrome.
  const compact = false;
  const showAside = Boolean(parsed.ringLabel) && !compact;
  const showBento = Boolean(tab) && !compact;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && onTitleClick) {
      e.preventDefault();
      onTitleClick();
    }
  };

  const titleClass = `theory-hero-title app-hero__title-block${
    isInteractive ? ' theory-hero-title--interactive' : ''
  }`;

  const titleProps = {
    title,
    className: titleClass,
    onClick: onTitleClick,
    onKeyDown: handleKeyDown,
    role: isInteractive ? ('button' as const) : undefined,
    tabIndex: isInteractive ? 0 : undefined,
    style: isInteractive ? {cursor: 'pointer' as const} : undefined,
  };

  return (
    <>
      <AppHeroAmbient />
      <div className={`app-hero__glass${compact ? ' app-hero__glass--compact' : ''}`}>
        <div
          className={`app-hero__editorial app-hero__editorial--enter${
            compact ? ' app-hero__editorial--compact' : ''
          }`}>
          {showAside ? (
            <aside className="app-hero__aside app-hero__stagger-1" aria-hidden="true">
              <span className="app-hero__aside-kicker">{label}</span>
              <span className="app-hero__aside-value">{parsed.ringLabel}</span>
            </aside>
          ) : null}

          <span className="app-hero__label app-hero__stagger-2">{label}</span>

          <AppHeroTitleContent {...titleProps} />

          {showBento ? (
            <AppHeroRotatingBento key={tab} tab={tab!} />
          ) : subtitle ? (
            <p
              className={`theory-hero-subtitle app-hero__subtitle app-hero__stagger-4${
                compact
                  ? ' app-hero__subtitle--compact'
                  : ' app-hero__bento-cell app-hero__bento-cell--wide'
              }`}>
              {subtitle}
            </p>
          ) : null}

          <div
            className="theory-hero-line app-hero__line app-hero__line--enter"
            aria-hidden="true"
          />
        </div>
      </div>
    </>
  );
}
````

### `src/components/ui/AppHeroRotatingBento.tsx`
````
import {HERO_BENTO_CELL_COUNT, HERO_TIP_INTERVAL_MS, heroTipsForTab} from '../../data/hero-tips';
import {useRotatingTipIndex} from '../../hooks/useRotatingTipIndex';
import {useReducedMotion} from '../../hooks/useReducedMotion';
import type {AppTab} from '../app/tabs';

interface AppHeroRotatingBentoProps {
  tab: AppTab;
}

function tipAt(tips: readonly string[], tick: number, cellIndex: number): string {
  if (tips.length === 0) return '';
  return tips[(tick + cellIndex) % tips.length];
}

interface RotatingCellProps {
  tip: string;
  accent?: boolean;
  animateTips: boolean;
}

function RotatingCell({tip, accent, animateTips}: RotatingCellProps) {
  return (
    <div
      className={`app-hero__bento-cell app-hero__bento-cell--rotating${
        accent ? ' app-hero__bento-cell--accent' : ''
      }`}
      role="listitem">
      <span className="app-hero__bento-cell-inner">
        <span
          key={animateTips ? tip : undefined}
          className={`app-hero__bento-tip${animateTips ? ' app-hero__bento-tip--swap' : ''}`}>
          {tip}
        </span>
      </span>
    </div>
  );
}

/** Three frosted bento cells cycling tab-specific tips with CSS crossfade. */
export function AppHeroRotatingBento({tab}: AppHeroRotatingBentoProps) {
  const tips = heroTipsForTab(tab);
  const tick = useRotatingTipIndex(tips.length, HERO_TIP_INTERVAL_MS);
  const reduced = useReducedMotion();
  const animateTips = tips.length > 1 && !reduced;

  return (
    <div
      className="app-hero__bento app-hero__stagger-3"
      role="list"
      aria-label="Подсказки"
      aria-live="polite"
      aria-atomic="false">
      {Array.from({length: HERO_BENTO_CELL_COUNT}, (_, cellIndex) => (
        <RotatingCell
          key={cellIndex}
          tip={tipAt(tips, tick, cellIndex)}
          accent={cellIndex === 0}
          animateTips={animateTips}
        />
      ))}
    </div>
  );
}
````

### `src/components/ui/AppSheet.tsx`
````
import {useCallback, useEffect, useId, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {createPortal} from 'react-dom';
import {useBodyScrollLock} from '../../hooks/useBodyScrollLock.ts';
import {useSheetGesture} from '../../hooks/useSheetGesture.ts';
import type {SheetDetent} from '../../hooks/sheetPhysics.ts';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const DEFAULT_DETENTS = ['medium', 'large'] as const;

export interface AppSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  ariaLabel?: string;
  detents?: readonly SheetDetent[];
  initialDetent?: SheetDetent;
  dismissOnScrim?: boolean;
  children: ReactNode;
}

function focusableIn(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    node => node.tabIndex >= 0 && !node.closest('[aria-hidden="true"]'),
  );
}

export function AppSheet({
  open,
  onClose,
  title,
  ariaLabel,
  detents = DEFAULT_DETENTS,
  initialDetent = 'medium',
  children,
}: AppSheetProps) {
  const titleId = useId();
  const sheetRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const grabberRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(open);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  if (open && !mounted) {
    setMounted(true);
  }

  const onExited = useCallback(() => {
    setMounted(false);
  }, []);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (open) {
      restoreFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      return;
    }
    if (!mounted) restoreFocusRef.current?.focus();
  }, [mounted, open]);

  const gesture = useSheetGesture({
    open,
    detents,
    initialDetent,
    reducedMotion,
    sheetRef,
    headerRef,
    bodyRef,
    grabberRef,
    onDismiss: onClose,
    onExited,
  });

  useBodyScrollLock(mounted);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!mounted || !open) return;
    const sheet = sheetRef.current;
    if (!sheet) return;
    const nodes = focusableIn(sheet);
    const initial =
      sheet.querySelector<HTMLElement>('input, textarea, select') ?? nodes[0] ?? sheet;
    initial.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = focusableIn(sheet);
      if (focusable.length === 0) {
        event.preventDefault();
        sheet.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !sheet.contains(active))) {
        event.preventDefault();
        last.focus();
        return;
      }
      if (!event.shiftKey && (active === last || !sheet.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mounted, open]);

  if (!mounted || typeof document === 'undefined') return null;

  const labelProps = title ? {'aria-labelledby': titleId} : {'aria-label': ariaLabel ?? 'Диалог'};
  const travel = gesture.motionMode === 'travel';

  return createPortal(
    <div className={`app-sheet-root${open ? ' is-open' : ''}`} data-reduced-motion={reducedMotion}>
      <div
        className="app-sheet-backdrop app-sheet-backdrop--transparent"
        aria-hidden="true"
      />
      <section
        ref={sheetRef}
        className={`app-sheet${gesture.dragging ? ' is-dragging' : ''}`}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        data-detent={gesture.detent}
        style={{
          height: `${gesture.maxHeight}px`,
          transform: travel ? `translate3d(0, ${gesture.y}px, 0)` : 'none',
        }}
        onPointerDown={gesture.onPointerDown}
        onPointerMove={gesture.onPointerMove}
        onPointerUp={gesture.onPointerUp}
        onPointerCancel={gesture.onPointerCancel}
        {...labelProps}>
        <button
          ref={grabberRef}
          type="button"
          className="app-sheet__grabber"
          aria-label="Закрыть"
          onKeyDown={event => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onClose();
            }
          }}>
          <span className="app-sheet__grabber-bar" />
        </button>
        <header ref={headerRef} className="app-sheet__header">
          {title ? (
            <h2 id={titleId} className="app-sheet__title">
              {title}
            </h2>
          ) : (
            <span className="app-sheet__title" />
          )}
          <button type="button" className="app-sheet__close" onClick={onClose}>
            Закрыть
          </button>
        </header>
        <div ref={bodyRef} className="app-sheet__body">
          {children}
        </div>
      </section>
    </div>,
    document.body,
  );
}
````

### `src/components/ui/Button.tsx`
````
import { cx } from './cx'

type ButtonVariant = 'primary' | 'ghost' | 'danger' | 'complete'
type ButtonSize = 'md' | 'sm'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  const base = size === 'sm'
    ? 'btn-sm'
    : 'btn'

  const variantClass =
    variant === 'ghost'
      ? 'btn-ghost'
      : variant === 'danger'
        ? 'btn-danger'
        : variant === 'complete'
          ? 'btn-complete'
          : ''

  return (
    <button
      {...props}
      className={cx(base, variantClass, className)}
    />
  )
}

````

### `src/components/ui/DeleteIcon.tsx`
````
/** Trash icon — same stroke as split calculation history delete control. */
export function DeleteIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 4.5h9M6.25 4.5V3.25a.75.75 0 0 1 .75-.75h2a.75.75 0 0 1 .75.75V4.5m1.5 0V12a1 1 0 0 1-1 1H5.75a1 1 0 0 1-1-1V4.5h7.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
````

### `src/components/ui/EwTriggerChevron.tsx`
````
interface EwTriggerChevronProps {
  className?: string;
}

/** Decorative chevron for `.ew-select` triggers — Lucide-style stroke, quiet UI gray via `currentColor`. */
export function EwTriggerChevron({className}: EwTriggerChevronProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true">
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
````

### `src/components/ui/HeroSection.tsx`
````
import {memo} from 'react';
import type {AppTab} from '../app/tabs';
import {AppHeroBody} from './AppHeroDecor.tsx';

export interface HeroSectionProps {
  label: string;
  title: string;
  subtitle: string;
  tab?: AppTab;
  onTitleClick?: () => void;
  className?: string;
}

/** App shell hero — CSS-only entrance (no framer-motion in eager chunk). */
export const HeroSection = memo(function HeroSection({
  label,
  title,
  subtitle,
  tab,
  onTitleClick,
  className,
}: HeroSectionProps) {
  const compact = false;
  const headerClass = `theory-hero app-hero app-hero--live app-hero--enter${
    compact ? ' app-hero--compact' : ''
  }${className ? ` ${className}` : ''}`;

  return (
    <header className={headerClass} role="region" aria-labelledby="app-hero-title">
      <AppHeroBody
        label={label}
        title={title}
        subtitle={subtitle}
        tab={tab}
        onTitleClick={onTitleClick}
      />
    </header>
  );
});
````

### `src/components/ui/Input.tsx`
````
import { cx } from './cx'

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>

export function Input({ className, ...props }: InputProps) {
  return <input {...props} className={cx('input-field', className)} />
}

````

### `src/components/ui/PremiumInput.tsx`
````
import {
  forwardRef,
  useCallback,
  useId,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type FocusEvent,
  type InputHTMLAttributes,
} from 'react';
import {useStepperHold} from '../../hooks/useStepperHold';
import {PremiumInputMessage} from './PremiumInputMessage';
import {PremiumStepper} from './PremiumStepper';

type Variant = 'default' | 'stepper';

export interface PremiumInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  unit?: string;
  error?: string;
  helper?: string;
  variant?: Variant;
  step?: number;
  onValueChange?: (next: string) => void;
  status?: 'idle' | 'loading';
}

function getStep(step: number | undefined): number {
  return Number.isFinite(step) && step && step > 0 ? step : 1;
}

export const PremiumInput = forwardRef<HTMLInputElement, PremiumInputProps>((props, ref) => {
  const {
    label,
    unit,
    error,
    helper,
    id: externalId,
    className,
    variant = 'default',
    step,
    onValueChange,
    status = 'idle',
    value,
    onChange,
    onFocus,
    onBlur,
    autoCapitalize = 'none',
    autoCorrect = 'off',
    spellCheck = false,
    min,
    max,
    disabled,
    'aria-describedby': ariaDescribedBy,
    ...rest
  } = props;

  const autoId = useId();
  const id = externalId ?? autoId;
  const [focused, setFocused] = useState(false);
  const isStepper = variant === 'stepper';
  const isLoading = status === 'loading';
  const isDisabled = Boolean(disabled || isLoading);
  const state = error ? 'error' : focused ? 'focused' : 'idle';
  const message = error ?? helper;
  const messageId = message ? `${id}-message` : undefined;
  const describedBy = [ariaDescribedBy, messageId].filter(Boolean).join(' ') || undefined;
  const stepSize = getStep(step);

  const stepper = useStepperHold({
    value,
    min,
    max,
    disabled,
    loading: isLoading,
    onCommit: onValueChange,
  });

  const handleFocus = useCallback(
    (event: FocusEvent<HTMLInputElement>) => {
      setFocused(true);
      onFocus?.(event);
    },
    [onFocus],
  );

  const handleBlur = useCallback(
    (event: FocusEvent<HTMLInputElement>) => {
      setFocused(false);
      if (isStepper && event.currentTarget.value !== '') {
        const parsed = Number(event.currentTarget.value);
        if (Number.isFinite(parsed)) stepper.commitValue(parsed);
      }
      onBlur?.(event);
    },
    [isStepper, onBlur, stepper],
  );

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onChange?.(event);
      if (isStepper) onValueChange?.(event.currentTarget.value);
    },
    [isStepper, onChange, onValueChange],
  );

  const inputEl = (
    <input
      {...rest}
      ref={ref}
      id={id}
      className={`pi-input${className ? ` ${className}` : ''}`}
      style={unit && !isStepper ? ({'--pi-pl': '32px', '--pi-pr': '48px'} as CSSProperties) : undefined}
      value={value}
      min={isStepper ? undefined : min}
      max={isStepper ? undefined : max}
      step={isStepper ? 'any' : step}
      disabled={isDisabled}
      autoCapitalize={autoCapitalize}
      autoCorrect={autoCorrect}
      spellCheck={spellCheck}
      aria-busy={isLoading || undefined}
      aria-invalid={Boolean(error) || undefined}
      aria-describedby={describedBy}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onChange={handleChange}
    />
  );

  return (
    <div className="pi-group" data-status={isLoading ? 'loading' : state}>
      <label htmlFor={id} className={`pi-label pi-label--${state}`}>
        {label}
      </label>

      {isStepper ? (
        <PremiumStepper
          label={label}
          state={state}
          unit={unit}
          isDisabled={isDisabled}
          stepSize={stepSize}
          stepper={stepper}>
          {inputEl}
        </PremiumStepper>
      ) : (
        <div className={`pi-wrapper pi-wrapper--${state}`}>
          {inputEl}
          {unit && (
            <span className="pi-unit" aria-hidden="true">
              {unit}
            </span>
          )}
        </div>
      )}

      <PremiumInputMessage id={messageId} message={message} error={Boolean(error)} />
    </div>
  );
});

PremiumInput.displayName = 'PremiumInput';
````

### `src/components/ui/PremiumInputMessage.tsx`
````
interface PremiumInputMessageProps {
  id?: string;
  message?: string;
  error?: boolean;
}

export function PremiumInputMessage({id, message, error}: PremiumInputMessageProps) {
  if (!message) return null;

  const className = `pi-message pi-message--${error ? 'error' : 'helper'} pi-message--enter`;
  const liveProps = {
    id,
    className,
    role: error ? 'alert' : 'status',
    'aria-live': 'polite',
  } as const;

  return (
    <p key={message} {...liveProps}>
      {message}
    </p>
  );
}
````

### `src/components/ui/PremiumStepper.tsx`
````
import { useRef, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import type { StepperHold } from '../../hooks/useStepperHold'

interface PremiumStepperProps {
  label: string
  state: string
  unit?: string
  isDisabled: boolean
  stepSize: number
  stepper: StepperHold
  children: ReactNode
}

export function PremiumStepper({
  label,
  state,
  unit,
  isDisabled,
  stepSize,
  stepper,
  children,
}: PremiumStepperProps) {
  const suppressClickRef = useRef(false)

  const pointerDown = (event: PointerEvent<HTMLButtonElement>, delta: number) => {
    event.preventDefault()
    suppressClickRef.current = true
    try { event.currentTarget.setPointerCapture(event.pointerId) } catch { /* best effort */ }
    stepper.start(event.currentTarget, delta)
  }

  const pointerCancel = () => {
    suppressClickRef.current = false
    stepper.stop()
  }

  const click = (event: MouseEvent<HTMLButtonElement>, delta: number) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      return
    }
    stepper.stepOnce(delta, event.currentTarget)
  }

  return (
    <div className={`pi-stepper pi-stepper--${state}${isDisabled ? ' is-disabled' : ''}`}>
      <button
        type="button"
        className="pi-stepper__btn"
        aria-label={`Уменьшить ${label}`}
        disabled={stepper.decrementDisabled}
        onPointerDown={(event) => pointerDown(event, -stepSize)}
        onPointerUp={stepper.stop}
        onPointerCancel={pointerCancel}
        onPointerLeave={pointerCancel}
        onClick={(event) => click(event, -stepSize)}
      >
        −
      </button>
      <div className={`pi-wrapper pi-wrapper--${state} pi-wrapper--stepper`}>
        {children}
        {unit && <span className="pi-unit" aria-hidden="true">{unit}</span>}
      </div>
      <button
        type="button"
        className="pi-stepper__btn"
        aria-label={`Увеличить ${label}`}
        disabled={stepper.incrementDisabled}
        onPointerDown={(event) => pointerDown(event, stepSize)}
        onPointerUp={stepper.stop}
        onPointerCancel={pointerCancel}
        onPointerLeave={pointerCancel}
        onClick={(event) => click(event, stepSize)}
      >
        +
      </button>
    </div>
  )
}
````

### `src/components/ui/ResultCard.tsx`
````
import { memo, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export interface ResultCardProps {
  /** Primary display number (calculated 1RM in kg). */
  oneRM: number
  /** Meta chips. Render order is preserved. */
  chips: string[]
  /** Screen-reader label. Should include units so VoiceOver reads "88 kg". */
  ariaLabel: string
}

const COUNT_UP_MS = 250

function useCountUp(target: number): number {
  const reduced = useReducedMotion()
  const [value, setValue] = useState(0)
  const previousRef = useRef(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (reduced) {
      previousRef.current = target
      return
    }
    const from = previousRef.current
    previousRef.current = target
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_UP_MS)
      const eased = 1 - Math.pow(1 - t, 4)
      const next = from + (target - from) * eased
      setValue(Math.round(next * 10) / 10)
      if (t < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [target, reduced])

  return reduced ? target : value
}

function formatKg(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, '')
}

/**
 * Apple-style result card for the Calculator scene.
 *
 * - Entrance is handled by the parent `.ta-stack` on first mount.
 * - `role="status" aria-live="polite"` announces the final value via
 *   `ariaLabel` (screen readers ignore the animated digit updates).
 * - Count-up restarts on `oneRM` change to make re-calculation feel
 *   responsive without unmounting the card.
 */
export const ResultCard = memo(function ResultCard({
  oneRM,
  chips,
  ariaLabel,
}: ResultCardProps) {
  const displayed = useCountUp(oneRM)
  return (
    <div
      className="ta-result-card"
      role="status"
      aria-live="polite"
      aria-atomic="true"
      aria-label={ariaLabel}
    >
      <div className="ta-result-card__label">Расчётный 1ПМ</div>
      <div className="ta-result-card__value" aria-hidden="true">
        {formatKg(displayed)}
        <span className="ta-result-card__unit">кг</span>
      </div>
      <ul className="ta-result-card__chips" aria-hidden="true">
        {chips.map((chip) => (
          <li key={chip} className="ta-result-card__chip">{chip}</li>
        ))}
      </ul>
    </div>
  )
})
````

### `src/components/ui/SceneHero.tsx`
````
import { memo, useEffect, useId, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { addPassiveScroll } from '../../lib/scroll'

export interface SceneHeroProps {
  /** Small label above the title (e.g. "Calculator", "Theory · 8 глав"). */
  eyebrow: string
  /** Main heading. */
  title: string
  /** Secondary copy below the title. */
  subtitle: string
  /**
   * CSS color reference for the accent word. Usually a `var(--ta-*)`
   * string. Defaults to the calc accent.
   */
  accent?: string
  /**
   * If provided, the first occurrence of this substring inside `title`
   * is wrapped in an accent span. Use for short, visually loud words
   * like "1ПМ". Case-sensitive.
   */
  accentWord?: string
}

/**
 * Unified hero for Apple-style scenes (Calculator first, Theory later).
 *
 * Parallax
 * ────────
 * A decorative glow layer is translated vertically based on scroll
 * position via a CSS custom property (`--scene-hero-y`). The scroll
 * listener is gated by an IntersectionObserver so it is only attached
 * while the hero is in the viewport — no wasted work on other tabs.
 * The handler coalesces scroll events through a single `rAF` frame so
 * we get at most one DOM write per frame even on iOS Safari's 120Hz
 * scrollers.
 *
 * Reduced motion
 * ──────────────
 * No observer, no scroll listener, no parallax — the hero renders
 * static and the glow layer is invisible via CSS.
 */
export const SceneHero = memo(function SceneHero({
  eyebrow,
  title,
  subtitle,
  accent = 'var(--ta-calc-accent)',
  accentWord,
}: SceneHeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const titleId = useId()

  useEffect(() => {
    if (reduced) return
    if (typeof window === 'undefined') return
    if (!('IntersectionObserver' in window)) return

    const el = sectionRef.current
    if (!el) return

    let rafId = 0
    let active = false
    let removeScroll: (() => void) | null = null

    const tick = () => {
      rafId = 0
      const top = el.getBoundingClientRect().top
      el.style.setProperty('--scene-hero-y', `${-top * 0.08}px`)
    }

    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !active) {
          active = true
          removeScroll = addPassiveScroll(window, onScroll)
          tick()
        } else if (!entry.isIntersecting && active) {
          active = false
          removeScroll?.()
          removeScroll = null
          if (rafId) cancelAnimationFrame(rafId)
          rafId = 0
        }
      },
      { threshold: 0 },
    )

    io.observe(el)
    return () => {
      io.disconnect()
      if (active) removeScroll?.()
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      className="ta-scene-hero"
      role="region"
      aria-labelledby={titleId}
      style={{ '--scene-hero-accent': accent } as React.CSSProperties}
    >
      <div className="ta-scene-hero__glow" aria-hidden="true" />

      <div className="ta-scene-hero__content">
        <span className="ta-scene-hero__eyebrow">{eyebrow}</span>
        <h1 id={titleId} className="ta-scene-hero__title">
          {renderTitle(title, accentWord)}
        </h1>
        <p className="ta-scene-hero__subtitle">{subtitle}</p>
      </div>
    </section>
  )
})

function renderTitle(title: string, accentWord?: string) {
  if (!accentWord) return title
  const idx = title.indexOf(accentWord)
  if (idx === -1) return title
  return (
    <>
      {title.slice(0, idx)}
      <span className="ta-scene-hero__accent">{accentWord}</span>
      {title.slice(idx + accentWord.length)}
    </>
  )
}
````

### `src/components/ui/Stat.tsx`
````
import type { ReactNode } from 'react'

interface StatProps {
  children: ReactNode
}

export function Stat({ children }: StatProps) {
  return <span className="ta-stat">{children}</span>
}
````

### `src/components/ui/appHeroParsing.ts`
````
/** Parses hero titles for editorial kinetic emphasis (RPE–RIR, week count, or trailing word). */
export function parseAppHeroTitle(title: string): {
  lead: string;
  num: string | null;
  tail: string | null;
  ringLabel: string | null;
} {
  const rpeMatch = title.match(/^(.+?)\s+(RPE[–-]RIR)$/iu);
  if (rpeMatch) {
    return {
      lead: rpeMatch[1].trim(),
      num: rpeMatch[2].replace('-', '–'),
      tail: null,
      ringLabel: 'RPE·RIR',
    };
  }

  const weekMatch = title.match(/^(.+?)\s+(\d+)\s+(.+)$/u);
  if (weekMatch) {
    return {
      lead: weekMatch[1].trim(),
      num: weekMatch[2],
      tail: weekMatch[3].trim(),
      ringLabel: weekMatch[2],
    };
  }

  const trailingAccent = title.match(/^(.+?)\s+(\S+)$/u);
  if (trailingAccent && trailingAccent[1].trim() !== trailingAccent[2].trim()) {
    const tail = trailingAccent[2].trim();
    // Full word in aside — never truncate to "ТРЕ" / "СПЛ".
    return {
      lead: trailingAccent[1].trim(),
      num: tail,
      tail: null,
      ringLabel: tail.toUpperCase(),
    };
  }

  return {lead: title, num: null, tail: null, ringLabel: null};
}

export function appHeroChipsFromSubtitle(subtitle: string): string[] | null {
  if (!subtitle.includes('·')) return null;
  const chips = subtitle
    .split('·')
    .map(part => part.trim())
    .filter(Boolean);
  return chips.length > 0 ? chips : null;
}
````

### `src/components/ui/cx.ts`
````
export function cx(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(' ')
}

````

### `src/config/auth-image-phone.ts`
````
/** Auth triptych — runtime assets live in `public/imagePhone/` (Vite public URLs). */
export interface AuthImagePhoneSlot {
  id: string;
  placement: 'left' | 'center' | 'right';
  /** Vite public URL (`/imagePhone/…webp`). Not a Mac or Windows filesystem path. */
  src: string;
  width: number;
  height: number;
}

/**
 * Pixel sizes are intrinsic source dimensions (unchanged after WebP).
 * Browser `src` is `/imagePhone/*.webp`. Vite serves `public/imagePhone/`. PNG originals stay in `imagePhone/`.
 * Authoring originals may live in repo `imagePhone/`; sync with `npm run auth:triptych:sync`.
 * Do not point center at `_.png` (433×758) — it upscales and looks compressed on Windows.
 */
export const AUTH_IMAGE_PHONE_SLOTS: AuthImagePhoneSlot[] = [
  {
    id: 'hammer',
    placement: 'left',
    src: '/imagePhone/one.webp',
    width: 1446,
    height: 2709,
  },
  {
    id: 'discipline',
    placement: 'center',
    src: '/imagePhone/main.webp',
    width: 1193,
    height: 1918,
  },
  {
    id: 'manga-back',
    placement: 'right',
    /* Cutout with real alpha — opaque black plate caused visible rectangle on #0a0a0b */
    src: '/imagePhone/jkhkjh.webp',
    width: 1845,
    height: 3072,
  },
];
````

### `src/data/exerciseInsights.ts`
````
/**
 * Инсайты по упражнениям для вкладки «Калькулятор» (этап C1 плана
 * docs/calculator-exercise-breakdown-plan-2026-11-14.md).
 *
 * Текст — 1–2 предложения в стиле avoid-ai-writing: конкретные числа и источники,
 * без оценочных штампов. Поля:
 *  - insight: главный вывод (1–2 предложения)
 *  - role: роль в программе
 *  - compare: с чем сравнивается по стимулу
 *  - source: короткая пометка источника
 */
export interface ExerciseInsight {
  insight: string;
  role: string;
  compare?: string;
  source: string;
  /** Ориентир «хороший результат» для среднего атлета (вес/повторения). Оценка, не норматив. */
  norm?: string;
}

export const EXERCISE_INSIGHTS: Record<string, ExerciseInsight> = {
  'leg-press-high-foot': {
    insight:
      'По Kinoshita 2026 (РКИ, 12 нед): ягодичные +15,4%, квадрицепс +4,4–6,2% — на уровне разгибаний; прямая бедра почти не растёт (+1,1% против +13,2%).',
    role: 'Дополнительное/основное на ягодичные и квадрицепс; не заменяет жим ногами с низкой постановкой для прямой бедра.',
    compare: 'Ягодичные: на уровне hip thrust/RDL (по мета-анализу 2025 жим ногами тоже даёт прирост GMax).',
    source: 'исследование (Kinoshita 2026; Krause Neto 2025)',
  },
  'hip-thrust': {
    insight:
      'Мета-анализ 2025: умеренный эффект на гипертрофию GMax (SMD 0,71); единственное single-joint упражнение с максимальной специфичностью для ягодичных. PeerJ 2026: строит специфическую силу (ES 0,53), переноса в присед/прыжок почти нет.',
    role: 'Целевое упражнение на ягодичные; комплимент программе, не замена базовым.',
    compare: 'Ягодичные: приоритет перед жимом ногами и приседом для целевой гипертрофии GMax.',
    source: 'исследование (Krause Neto 2025; Lin 2026)',
  },
  'glute-bridge': {
    insight: 'Ягодичные — главный стимул (80), бицепс бедра подключается умеренно (20). Хороший вариант без оборудования и с короткой амплитудой.',
    role: 'Подсобное на ягодичные; база для hip thrust.',
    compare: 'Ягодичные: уступает hip thrust по амплитуде и нагрузке, но доступнее.',
    source: 'оценка + репо',
  },
  'deadlift-classic': {
    insight: 'Ягодичные и бицепс бедра — основной стимул; трапеции подключаются умеренно. Базовое упражнение задней цепи.',
    role: 'Основное на заднюю цепь и силу хвата.',
    compare: 'Ягодичные: ниже, чем у hip thrust/RDL, но с большим вкладом хамстрингов и спины.',
    source: 'репо + конспект',
    norm: 'Ориентир: становая ~1,5× собственного веса × 5 повторений — средний уровень.',
  },
  'trap-bar-deadlift': {
    insight: 'Торс вертикальнее классики: больше работа ног, ягодичные — главный стимул, хамстринги высокая доля. Осевая нагрузка на позвоночник ниже.',
    role: 'Основное на заднюю цепь с меньшей нагрузкой на поясницу.',
    compare: 'Ягодичные: сопоставимо с классической становой, квадрицепс подключается умеренно.',
    source: 'оценка + репо + конспект',
  },
  squat: {
    insight: 'Квадрицепс и ягодичные — основной стимул. По мета-анализу 2025 приседы в параллель/полная глубина значимо растят GMax.',
    role: 'Базовое упражнение на ноги и общую силу.',
    compare: 'Ягодичные: уступает hip thrust по специфичности, но даёт общий стимул и перенос в силу.',
    source: 'репо + исследование (Krause Neto 2025)',
    norm: 'Ориентир: присед ~1,25× собственного веса × 5 повторений — средний уровень.',
  },
  'bench-press': {
    insight: 'Грудь — главный стимул, трицепс и передняя дельта — синергисты. Базовое упражнение на жим.',
    role: 'Основное на грудь и жимовую силу.',
    compare: 'Грудь: максимальный стимул среди жимовых; трицепс подключается умеренно.',
    source: 'репо',
  },
  dips: {
    insight: 'Грудь и трицепс — основной стимул, передняя дельта — синергист. Вес тела + дополнительный; прогрессия через пояс.',
    role: 'Основное/подсобное на грудь и трицепс; замена жиму лёжа при отсутствии штанги.',
    compare: 'Грудь: чуть ниже жима лёжа (0,7 против 1,0), трицепс выше (0,5 против 0,4).',
    source: 'репо',
  },
  'pull-up': {
    insight: 'Широчайшие — главный стимул, бицепс — синергист. Базовое упражнение на тягу.',
    role: 'Основное на спину и силу тяги.',
    compare: 'Спина: максимальный стимул среди тяговых; бицепс подключается умеренно.',
    source: 'репо',
  },
  'barbell-row': {
    insight: 'Широчайшие и трапеции — основной стимул, бицепс и задняя дельта — синергисты.',
    role: 'Основное на спину; горизонтальная тяга.',
    compare: 'Спина: уступает подтягиваниям по стимулу широчайших, но даёт больше трапеций.',
    source: 'репо',
  },
  ohp: {
    insight: 'Передняя и средняя дельта — основной стимул, трицепс — синергист. Базовое упражнение на жим стоя.',
    role: 'Основное на плечи и жимовую силу стоя.',
    compare: 'Плечи: максимальный стимул среди жимовых на дельты; трицепс подключается умеренно.',
    source: 'репо',
  },
  'db-press': {
    insight: 'Грудь — главный стимул, трицепс и передняя дельта — синергисты. Гантели дают большую амплитуду, чем штанга.',
    role: 'Подсобное на грудь; альтернатива жиму лёжа.',
    compare: 'Грудь: чуть ниже жима лёжа (0,7 против 1,0), амплитуда больше.',
    source: 'репо',
  },
  'standing-curl': {
    insight: 'Бицепс — изолированный стимул. Базовое упражнение на бицепс.',
    role: 'Подсобное на бицепс.',
    compare: 'Бицепс: максимальный стимул среди сгибаний.',
    source: 'репо',
  },
  'lying-triceps-ext': {
    insight: 'Трицепс — изолированный стимул. Базовое упражнение на трицепс.',
    role: 'Подсобное на трицепс.',
    compare: 'Трицепс: максимальный стимул среди разгибаний.',
    source: 'репо',
  },
  'lateral-raise': {
    insight: 'Средняя дельта — изолированный стимул. Базовое упражнение на среднюю дельту.',
    role: 'Подсобное на среднюю дельту.',
    compare: 'Средняя дельта: максимальный стимул; передняя и задняя подключаются минимально.',
    source: 'репо',
  },
  'leg-curl': {
    insight: 'Бицепс бедра — изолированный стимул. Базовое упражнение на хамстринги.',
    role: 'Подсобное на хамстринги.',
    compare: 'Хамстринги: максимальный стимул; ягодичные подключаются минимально.',
    source: 'репо',
  },
  'leg-extension': {
    insight: 'Квадрицепс — изолированный стимул. Базовое упражнение на квадрицепс.',
    role: 'Подсобное на квадрицепс.',
    compare: 'Квадрицепс: максимальный стимул; ягодичные не подключаются.',
    source: 'репо',
  },
  'seated-calf-raise': {
    insight: 'Икры — изолированный стимул. Базовое упражнение на икры.',
    role: 'Подсобное на икры.',
    compare: 'Икры: максимальный стимул; другие мышцы не подключаются.',
    source: 'репо',
  },
};
````

### `src/data/exercises.ts`
````
export * from '@training/shared/data/exercises'
````

### `src/data/hero-tips.ts`
````
import type {AppTab} from '../components/app/tabs';

/** Curated hero bento tips per tab — short Russian copy, ≤40 chars for 390px. */
export const HERO_TIPS: Record<AppTab, readonly string[]> = {
  theory: [
    'RPE 8 ≈ RIR 2 — рабочая зона',
    'Кластер 2+2+2 — пауза 10–30 с',
    'Неделя 5 — волновой откат',
    'mTOR — сигнал синтеза белка',
    'Tier A добавки — база',
    'Белок 1,6–2,2 г/кг',
    'Сон — лучшее восстановление',
    '80–90% ПМ — отдых 5 мин',
    'Fitness–Fatigue: пик после разгрузки',
    'Прогрессия — условие роста',
  ],
  split: [
    'Кластер 2+2+2 — пауза 30 с в подходе',
    'Тяжёлое повторение — пауза 30 с, чисто',
    'Не добираешь повторения — минус 2,5–5%',
    'RPE 8 — два повторения в запасе',
    '2 тренировки в неделю · 8 недель',
    'Техника ломается — микрокластер',
    'Отдых 3–5 мин на тяжёлом весе',
    'Неделя 5 — волновой откат',
    'Отмечай RPE после каждого подхода',
    'Сохраняй день — прогресс не теряется',
    'e1RM падает 2 недели — разгрузка',
    'Следующая сессия — цель недели',
    'Неделя — единица прогрессии',
    'Рабочий вес фиксирован в цикле',
    '2 дня в неделю — баланс нагрузки',
    'Push / pull / legs — гибкий сплит',
    'Объём по группам — следи за суммой',
    'Собери сплит под 2 сессии',
    'Тяжёлая → средняя → лёгкая',
    'Без лимита групп в конструкторе',
  ],
} as const;

export const HERO_TIP_INTERVAL_MS = 5000;

export const HERO_BENTO_CELL_COUNT = 3;

export function heroTipsForTab(tab: AppTab): readonly string[] {
  return HERO_TIPS[tab];
}
````

### `src/data/learningArticles.ts`
````
import {parseMarkdown, type Block} from '../../selfstudy/lib/md';
import type {Article} from '../../selfstudy/lib/content';

/**
 * Ленивая загрузка статей самоучителя для вкладки «Теория» (L3).
 *
 * Раньше TheoryTab тянул весь markdown-корпус (15 статей) в один чанк.
 * Здесь glob без eager: каждая статья — отдельный async-чанк, который
 * запрашивается только при открытии шага маршрута.
 */
const rawModules = import.meta.glob('../../selfstudy/content/*.md', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>;

const loaders = new Map<string, () => Promise<string>>();
for (const [path, loader] of Object.entries(rawModules)) {
  const file = path.split('/').pop() ?? path;
  const slug = file.replace(/\.md$/i, '');
  if (slug.toLowerCase() === 'learning-path') continue;
  loaders.set(slug, loader);
  loaders.set(slug.toLowerCase(), loader);
}

function firstHeading(blocks: Block[]): string | null {
  const heading = blocks.find(block => block.kind === 'heading');
  return heading && heading.kind === 'heading' ? heading.text : null;
}

function firstSummary(blocks: Block[]): string {
  const paragraph = blocks.find(block => block.kind === 'paragraph');
  if (!paragraph || paragraph.kind !== 'paragraph') return '';
  const text = paragraph.spans.map(span => span.v).join('');
  return text.length > 160 ? `${text.slice(0, 159)}…` : text;
}

function parseArticle(id: string, src: string): Article {
  const {meta, blocks: rawBlocks} = parseMarkdown(src);
  const headingTitle = firstHeading(rawBlocks);
  const dropFirst = rawBlocks[0]?.kind === 'heading' && rawBlocks[0].depth === 1;
  const blocks = dropFirst ? rawBlocks.slice(1) : rawBlocks;
  const title = (meta.title ?? headingTitle ?? id)
    .replace(/^Статья:\s*/, '')
    .replace(/\s*—\s*где правда заканчивается\s*$/i, '');

  let minutes: number | undefined;
  const minutesRaw = meta.minutes ?? meta['время'];
  if (minutesRaw) {
    const parsed = Number.parseInt(minutesRaw, 10);
    if (Number.isFinite(parsed) && parsed > 0) minutes = parsed;
  }

  return {
    meta: {
      id,
      title,
      summary: firstSummary(blocks),
      minutes,
      prerequisites: [],
      order: 0,
    },
    blocks,
  };
}

export async function loadLearningArticle(slug: string): Promise<Article | undefined> {
  const loader = loaders.get(slug) ?? loaders.get(slug.toLowerCase());
  if (!loader) return undefined;
  const src = await loader();
  return parseArticle(slug, src);
}````

### `src/data/muscleMaps.ts`
````
/** Типизированный доступ к данным мышечных карт (docs/muscle-maps/muscle-maps.json). */
import raw from '../../docs/muscle-maps/muscle-maps.json';

export interface StimulusEntry {
  id: string;
  name: string;
  group: string;
  sources: string[];
  anthropometrySensitive: boolean;
  comment: string;
  /** muscleId → степень стимула 0–100. */
  stimulus: Record<string, number>;
}

export interface MuscleMapsData {
  version: string;
  scale: string;
  sourceCodes: Record<string, string>;
  anthropometry: {id: string; label: string; note: string};
  exercises: StimulusEntry[];
}

export const MUSCLE_MAPS = raw as unknown as MuscleMapsData;

/** Метки мышц, которых нет в shared MUSCLE_META (данные из карт, не из расчёта объёма). */
export const MUSCLE_EXTRA_LABELS: Record<string, string> = {
  adductors: 'Приводящие',
};

/** Человекочитаемые метки источников числа стимула. */
export function sourceLabel(code: string): string {
  if (code.startsWith('repo:')) return 'репо';
  if (code.startsWith('research:')) return 'исследование';
  if (code.startsWith('estimate')) return 'оценка';
  if (code.startsWith('conspect:')) return 'конспект';
  if (code.startsWith('anthropometry:')) return 'антропометрия';
  return code;
}

/** Сводная пометка источника по списку codes упражнения. */
export function sourceBadge(codes: string[]): string {
  const hasResearch = codes.some(c => c.startsWith('research:'));
  const hasRepo = codes.some(c => c.startsWith('repo:'));
  const hasEstimate = codes.some(c => c.startsWith('estimate'));
  const hasConspect = codes.some(c => c.startsWith('conspect:'));
  const parts = [hasResearch ? 'исследование' : null, hasRepo ? 'репо' : null, hasEstimate || hasConspect ? 'оценка' : null].filter(Boolean);
  return parts.length ? parts.join(' + ') : 'оценка';
}````

### `src/data/muscles.ts`
````
export * from '@training/shared/data/muscles'
````

### `src/hooks/sheetPhysics.ts`
````
export type SheetDetent = 'medium' | 'large';

export const SHEET_MEDIUM_MAX_PX = 560;
export const SHEET_MEDIUM_VH = 0.72;
export const SHEET_LARGE_MAX_PX = 860;
export const SHEET_LARGE_VH = 0.92;
export const SHEET_DISMISS_DISTANCE_PX = 88;
export const SHEET_DISMISS_VELOCITY_PX_S = 500;
export const SHEET_HYSTERESIS_PX = 10;
export const SHEET_MOMENTUM_D = 0.998;
export const SHEET_RUBBER_CONSTANT = 0.55;
export const SHEET_ENTER_MS = 400;
export const SHEET_EXIT_MS = 250;
export const SHEET_REDUCED_MOTION_MS = 200;
export const SHEET_ENTER_SPRING = {type: 'spring', bounce: 0, duration: 0.4} as const;
export const SHEET_EXIT_SPRING = {type: 'spring', bounce: 0, duration: 0.25} as const;

export function detentHeight(detent: SheetDetent, viewportHeight: number): number {
  if (detent === 'medium') {
    return Math.min(SHEET_MEDIUM_MAX_PX, SHEET_MEDIUM_VH * viewportHeight);
  }
  return Math.min(SHEET_LARGE_MAX_PX, SHEET_LARGE_VH * viewportHeight);
}

export function rubberBand(overshoot: number, dim: number): number {
  const magnitude = Math.abs(overshoot);
  if (dim <= 0 || magnitude === 0) return 0;
  const resisted =
    (magnitude * dim * SHEET_RUBBER_CONSTANT) / (dim + SHEET_RUBBER_CONSTANT * magnitude);
  return Math.sign(overshoot) * resisted;
}

/** Momentum projection: `current + (v/1000) · d/(1−d)`, `d ≈ 0.998`. */
export function projectPosition(
  current: number,
  velocityY: number,
  damping = SHEET_MOMENTUM_D,
): number {
  const denom = 1 - damping;
  if (denom <= 0) return current;
  return current + (velocityY / 1000) * (damping / denom);
}

export function shouldDismissSheet(dy: number, velocityY: number): boolean {
  return dy > SHEET_DISMISS_DISTANCE_PX || velocityY > SHEET_DISMISS_VELOCITY_PX_S;
}

export function applyRubberY(rawY: number, minY: number, maxY: number, dim: number): number {
  if (rawY < minY) return minY + rubberBand(rawY - minY, dim);
  if (rawY > maxY) return maxY + rubberBand(rawY - maxY, dim);
  return rawY;
}

export function nearestValue(projected: number, candidates: readonly number[]): number {
  let nearest = candidates[0] ?? 0;
  let best = Number.POSITIVE_INFINITY;
  for (const candidate of candidates) {
    const distance = Math.abs(projected - candidate);
    if (distance < best) {
      best = distance;
      nearest = candidate;
    }
  }
  return nearest;
}

export function resolveSheetRelease(options: {
  dy: number;
  velocityY: number;
  currentY: number;
  restYs: readonly number[];
  dismissY: number;
}): 'dismiss' | number {
  if (shouldDismissSheet(options.dy, options.velocityY)) return 'dismiss';
  const projected = projectPosition(options.currentY, options.velocityY);
  return nearestValue(projected, options.restYs);
}

export function sheetMotionMode(reducedMotion: boolean): 'fade' | 'travel' {
  return reducedMotion ? 'fade' : 'travel';
}

export function buildSheetLayout(
  detents: readonly SheetDetent[],
  viewportHeight: number,
): {
  maxHeight: number;
  restYByDetent: Record<SheetDetent, number>;
  restYs: number[];
  dismissY: number;
} {
  const enabled = detents.length > 0 ? detents : (['medium'] as const);
  const restYByDetent = {medium: 0, large: 0};
  const heights = enabled.map(detent => detentHeight(detent, viewportHeight));
  const maxHeight = Math.max(...heights);
  const restYs: number[] = [];
  for (const detent of enabled) {
    const y = maxHeight - detentHeight(detent, viewportHeight);
    restYByDetent[detent] = y;
    restYs.push(y);
  }
  restYs.sort((a, b) => a - b);
  return {maxHeight, restYByDetent, restYs, dismissY: maxHeight};
}

export function detentForRestY(
  restY: number,
  restYByDetent: Record<SheetDetent, number>,
  detents: readonly SheetDetent[],
): SheetDetent {
  for (const detent of detents) {
    if (Math.abs(restYByDetent[detent] - restY) < 0.5) return detent;
  }
  return detents.includes('large') ? 'large' : (detents[0] ?? 'medium');
}
````

### `src/hooks/useAuthSession.ts`
````
import { useAuthSession as useAuthSessionCore } from '@training/shared/hooks/useAuthSession'
import { API } from '../utils/api'
import { webTokenStorage } from '../utils/webTokenStorage'

export function useAuthSession() {
  return useAuthSessionCore({
    storage: webTokenStorage,
    apiBaseUrl: API,
  })
}
````

### `src/hooks/useBilling.ts`
````
import {useBilling as useSharedBilling} from '@training/shared/hooks/useBilling';
import {createCheckout, getBillingStatus} from '../utils/api';

export function useBilling(token: string) {
  return useSharedBilling({
    token,
    getBillingStatus,
    createCheckout,
    redirectToPayment: paymentUrl => {
      window.location.assign(paymentUrl);
    },
  });
}
````

### `src/hooks/useBlockTimer.ts`
````
import { useCallback, useEffect, useRef, useState } from 'react';

const MUTE_KEY = 'block-timer-muted';

export interface BlockTimerState {
  running: boolean;
  startedAt: number | null;
  elapsedMs: number;
  totalMs: number;
  muted: boolean;
}

export interface UseBlockTimerResult extends BlockTimerState {
  start: () => void;
  stop: () => void;
  toggle: () => void;
  reset: () => void;
  setMuted: (muted: boolean) => void;
  beep: () => void;
}

function readMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

function writeMuted(muted: boolean) {
  try {
    localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
  } catch {
    // ignore
  }
}

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext)();
    } catch {
      return null;
    }
  }
  return audioCtx;
}

export function beep(frequency = 880, durationMs = 180, muted = false) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = frequency;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationMs / 1000);
  } catch {
    // ignore audio errors
  }
}

export function useBlockTimer(autoStopMs = 10 * 60 * 1000): UseBlockTimerResult {
  const [running, setRunning] = useState(false);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [totalMs, setTotalMs] = useState(0);
  const [muted, setMutedState] = useState<boolean>(() => readMuted());

  const startedAtRef = useRef<number | null>(null);
  const totalRef = useRef(0);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);

  const setMuted = useCallback((value: boolean) => {
    setMutedState(value);
    writeMuted(value);
  }, []);

  const acquireWakeLock = useCallback(async () => {
    if (typeof navigator === 'undefined' || !('wakeLock' in navigator)) return;
    try {
      wakeLockRef.current = await (navigator as Navigator & {wakeLock: {request: (type: string) => Promise<WakeLockSentinel>}}).wakeLock.request('screen');
    } catch {
      // ignore
    }
  }, []);

  const releaseWakeLock = useCallback(async () => {
    try {
      await wakeLockRef.current?.release();
    } catch {
      // ignore
    }
    wakeLockRef.current = null;
  }, []);

  const start = useCallback(() => {
    const now = Date.now();
    startedAtRef.current = now;
    setStartedAt(now);
    setElapsedMs(0);
    setRunning(true);
    void acquireWakeLock();
  }, [acquireWakeLock]);

  const stop = useCallback(() => {
    if (startedAtRef.current) {
      totalRef.current += Date.now() - startedAtRef.current;
      setTotalMs(totalRef.current);
    }
    startedAtRef.current = null;
    setStartedAt(null);
    setElapsedMs(0);
    setRunning(false);
    void releaseWakeLock();
  }, [releaseWakeLock]);

  const toggle = useCallback(() => {
    if (running) stop();
    else start();
  }, [running, start, stop]);

  const reset = useCallback(() => {
    startedAtRef.current = null;
    totalRef.current = 0;
    setStartedAt(null);
    setElapsedMs(0);
    setTotalMs(0);
    setRunning(false);
    void releaseWakeLock();
  }, [releaseWakeLock]);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      if (!startedAtRef.current) return;
      const now = Date.now();
      const elapsed = now - startedAtRef.current;
      setElapsedMs(elapsed);
      if (elapsed >= autoStopMs) {
        beep(660, 240, muted);
        stop();
      }
    }, 250);
    return () => window.clearInterval(interval);
  }, [running, autoStopMs, muted, stop]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && running && startedAtRef.current) {
        const elapsed = Date.now() - startedAtRef.current;
        setElapsedMs(elapsed);
        if (elapsed >= autoStopMs) stop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [running, autoStopMs, stop]);

  return {
    running,
    startedAt,
    elapsedMs,
    totalMs,
    muted,
    start,
    stop,
    toggle,
    reset,
    setMuted,
    beep: () => beep(880, 180, muted),
  };
}
````

### `src/hooks/useBodyScrollLock.ts`
````
import { useEffect } from 'react'

export function useBodyScrollLock(isLocked: boolean): void {
  useEffect(() => {
    if (!isLocked || typeof window === 'undefined') return

    const scrollY = window.scrollY
    const body = document.body
    const previous = {
      left: body.style.left,
      overflow: body.style.overflow,
      position: body.style.position,
      right: body.style.right,
      top: body.style.top,
      width: body.style.width,
    }

    body.style.position = 'fixed'
    body.style.top = `-${scrollY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.overflow = 'hidden'
    body.style.width = '100%'

    return () => {
      body.style.position = previous.position
      body.style.top = previous.top
      body.style.left = previous.left
      body.style.right = previous.right
      body.style.overflow = previous.overflow
      body.style.width = previous.width
      window.scrollTo(0, scrollY)
    }
  }, [isLocked])
}
````

### `src/hooks/useCalculatorState.ts`
````
import {useCalculatorState as useSharedCalculatorState} from '@training/shared/hooks/useCalculatorState';
import type {UseCalculatorStateOptions as SharedUseCalculatorStateOptions} from '@training/shared/hooks/useCalculatorState';
import {calculate, saveUser} from '../utils/api';

type UseCalculatorStateOptions = Omit<SharedUseCalculatorStateOptions, 'saveUser' | 'calculate'>;

export function useCalculatorState(options: UseCalculatorStateOptions) {
  return useSharedCalculatorState({
    ...options,
    saveUser,
    calculate,
  });
}
````

### `src/hooks/useChapterURL.ts`
````
import { useEffect } from 'react'
import {
  normalizeChapterId,
  type ChapterId,
} from '../data/theoryChapters'
import { useURLState } from './useURLState'

export interface ChapterURLState {
  chapterId: ChapterId | null
  invalidChapter: string | null
  setChapterId: (next: ChapterId | null) => void
}

export function useChapterURL(): ChapterURLState {
  const { value, setValue } = useURLState<string>('chapter')
  const chapterId = normalizeChapterId(value)
  const invalidChapter = value && !chapterId ? value : null

  useEffect(() => {
    if (value && chapterId && value !== chapterId) {
      setValue(chapterId)
    }
  }, [chapterId, setValue, value])

  return {
    chapterId,
    invalidChapter,
    setChapterId: setValue,
  }
}
````

### `src/hooks/useFocusTrap.ts`
````
import { useEffect, type RefObject } from 'react'

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

export function useFocusTrap(
  active: boolean,
  containerRef: RefObject<HTMLElement | null>,
  onClose: () => void,
) {
  useEffect(() => {
    if (!active || typeof document === 'undefined') return

    const container = containerRef.current
    if (!container) return

    const previous = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null

    const getFocusable = () => Array.from(
      container.querySelectorAll<HTMLElement>(FOCUSABLE),
    ).filter((node) => !node.hasAttribute('disabled') && node.getAttribute('aria-hidden') !== 'true')

    requestAnimationFrame(() => {
      const first = getFocusable()[0] ?? container
      first.focus({ preventScroll: true })
    })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const focusable = getFocusable()
      if (focusable.length === 0) {
        event.preventDefault()
        container.focus({ preventScroll: true })
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const current = document.activeElement

      if (event.shiftKey && current === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && current === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previous?.focus({ preventScroll: true })
    }
  }, [active, containerRef, onClose])
}
````

### `src/hooks/useHaptic.ts`
````
import { useCallback } from 'react'

export type HapticIntensity = 'light' | 'medium'

export type HapticFn = (el: HTMLElement | null, intensity?: HapticIntensity) => void

const SCALE: Record<HapticIntensity, number> = {
  light: 0.96,
  medium: 0.92,
}

/**
 * Visual haptic feedback.
 *
 * iOS Safari does not implement the Vibration API (`navigator.vibrate`
 * is undefined on WebKit/iOS). Instead, we simulate tactile confirmation
 * with a scoped transform pulse on the pressed element. The pulse is
 * applied inline and cleared on the next two animation frames so it
 * plays once per invocation and does not conflict with CSS transitions
 * on the same property (the element's own `transition: transform` will
 * interpolate back to the resting value).
 *
 * No-ops when the element is null, or when the user has requested
 * reduced motion — check that at the call site via useReducedMotion.
 */
export function useHaptic(): HapticFn {
  return useCallback((el, intensity = 'light') => {
    if (!el) return
    const scale = SCALE[intensity]
    el.style.transform = `scale(${scale})`
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transform = ''
      })
    })
  }, [])
}
````

### `src/hooks/useJournal.ts`
````
export { useJournal } from '@training/shared/hooks/useJournal'
export type { DraftSet, UseJournalOptions } from '@training/shared/hooks/useJournal'
````

### `src/hooks/useJournalProgressChart.ts`
````
export { useJournalProgressChart } from '@training/shared/hooks/useJournalProgressChart';
export type { JournalChartWeek, JournalProgressChartModel } from '@training/shared/hooks/useJournalProgressChart';
````

### `src/hooks/useKeyboardAvoid.ts`
````
import { useEffect, useState } from 'react'

function readKeyboardHeight(): number {
  if (typeof window === 'undefined') return 0
  const viewport = window.visualViewport
  if (!viewport) return 0

  const visualBottom = viewport.offsetTop + viewport.height
  return Math.max(0, Math.round(window.innerHeight - visualBottom))
}

export function useKeyboardAvoid(): { keyboardHeight: number } {
  const [keyboardHeight, setKeyboardHeight] = useState(readKeyboardHeight)

  useEffect(() => {
    const viewport = window.visualViewport
    if (!viewport) return

    let frame = 0
    const update = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        setKeyboardHeight(readKeyboardHeight())
      })
    }

    const options: AddEventListenerOptions = { passive: true }
    viewport.addEventListener('resize', update)
    viewport.addEventListener('scroll', update, options)
    update()

    return () => {
      viewport.removeEventListener('resize', update)
      viewport.removeEventListener('scroll', update, options)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return { keyboardHeight }
}
````

### `src/hooks/useLearningProgress.ts`
````
import {useCallback, useState} from 'react';
import type {LearningItemProgress, LearningProgress, UserData} from '../types';
import {saveUser} from '../utils/api';

export type LearningMark = 'read' | 'ok' | 'retry';

interface UseLearningProgressOptions {
  userData: UserData;
  setUserData: (value: UserData) => void;
  token: string;
  onSaveError?: (message: string) => void;
}

/**
 * Прогресс маршрута обучения (L2/L3).
 *
 * Пишет в `UserData.learningProgress` и сразу синкает через общий saveUser:
 * офлайн-очередь уже встроена в API-клиент, поэтому отдельный путь не нужен.
 * Отметка «прочитано» не открывает следующий шаг — это делает только
 * `checked: 'ok'` (см. isLearningStepUnlocked в learning-track.ts).
 */
export function useLearningProgress({
  userData,
  setUserData,
  token,
  onSaveError,
}: UseLearningProgressOptions) {
  const [saving, setSaving] = useState(false);
  const progress: LearningProgress = userData.learningProgress ?? {};

  const markStep = useCallback(
    async (stepId: string, mark: LearningMark) => {
      const previous = userData.learningProgress?.[stepId];
      const updatedAt = new Date().toISOString();
      const item: LearningItemProgress = {
        read: true,
        updatedAt,
        ...(mark === 'read'
          ? previous?.checked
            ? {checked: previous.checked}
            : {}
          : {checked: mark}),
      };
      const updated: UserData = {
        ...userData,
        learningProgress: {
          ...userData.learningProgress,
          [stepId]: item,
        },
      };

      setUserData(updated);
      if (!token) return;

      setSaving(true);
      try {
        const result = await saveUser(updated, token);
        if (result && 'ok' in result && !result.ok) {
          onSaveError?.('Не удалось сохранить прогресс обучения. Попробуй снова.');
        }
      } catch (error) {
        console.error('learning progress save error:', error);
        onSaveError?.('Не удалось сохранить прогресс обучения. Попробуй снова.');
      } finally {
        setSaving(false);
      }
    },
    [onSaveError, setUserData, token, userData],
  );

  return {progress, saving, markStep};
}
````

### `src/hooks/usePageMeta.ts`
````
import {useMemo} from 'react';
import {normalizeChapterId} from '../data/theoryChapters';
import {buildAppOgMeta, buildChapterOgMeta} from '../utils/ogMeta';
import type {OgMeta} from '../types/seo';
import {useURLState} from './useURLState';

export function usePageMeta(): OgMeta {
  const tabState = useURLState<string>('tab');
  const chapterState = useURLState<string>('chapter');
  const chapterId = normalizeChapterId(chapterState.value);

  return useMemo(() => {
    if (tabState.value === 'theory' && chapterId) {
      return buildChapterOgMeta(chapterId);
    }
    return buildAppOgMeta(tabState.value ?? undefined);
  }, [chapterId, tabState.value]);
}
````

### `src/hooks/usePasswordStrength.ts`
````
import {useMemo} from 'react';
import {validatePassword} from '../utils/passwordValidation';
import type {PasswordValidationResult} from '../types/security';

export function usePasswordStrength(password: string): PasswordValidationResult {
  return useMemo(() => validatePassword(password), [password]);
}
````

### `src/hooks/usePeriodization.ts`
````
import {useMemo} from 'react';
import type {ExerciseConfig, SavedExercise} from '../types';
import {calcWorkingWeight} from '../utils/calc';

export interface PeriodWeek {
  week: number;
  pct: number;
  weight: number;
  rawWeight: number;
  sets: number;
  reps: number;
  totalReps: number;
  phase: 'Accumulation' | 'Deload' | 'Intensification' | 'Peak';
  x: number;
  y: number;
  barX: number;
  barY: number;
  barHeight: number;
}

export interface PeriodPhase {
  label: string;
  weeks: number;
  colorVar: string;
  tintVar: string;
}

const VIEW = {left: 56, right: 56, top: 28, bottom: 238, width: 800, barWidth: 40};

function phaseFor(index: number): PeriodWeek['phase'] {
  if (index < 4) return 'Accumulation';
  if (index === 4) return 'Deload';
  if (index < 7) return 'Intensification';
  return 'Peak';
}

function linePath(points: {x: number; y: number}[]): string {
  return points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
    .join(' ');
}

function areaPath(points: {x: number; y: number}[]): string {
  if (points.length === 0) return '';
  const base = VIEW.bottom;
  return `${linePath(points)} L ${points[points.length - 1].x.toFixed(1)} ${base} L ${points[0].x.toFixed(1)} ${base} Z`;
}

function displayWeight(config: ExerciseConfig, result: SavedExercise, rawWeight: number): number {
  if ((config.usesBodyWeight || config.isPullup) && result.bodyWeight != null) {
    return rawWeight - result.bodyWeight;
  }
  return rawWeight;
}

export function usePeriodization(config: ExerciseConfig, result: SavedExercise) {
  return useMemo(() => {
    const maxVolume = Math.max(...config.weekSchemes.map(scheme => scheme.sets * scheme.reps), 1);
    const minPct = Math.min(...config.percentages) - 5;
    const maxPct = Math.max(...config.percentages) + 5;
    const chartWidth = VIEW.width - VIEW.left - VIEW.right;
    const stepX = chartWidth / Math.max(1, config.percentages.length - 1);
    const chartHeight = VIEW.bottom - VIEW.top;

    const weeks: PeriodWeek[] = config.percentages.map((pct, index) => {
      const scheme = config.weekSchemes[index];
      const totalReps = scheme.sets * scheme.reps;
      const rawWeight = calcWorkingWeight(result.oneRM, pct, config);
      const x = VIEW.left + stepX * index;
      const y = VIEW.bottom - ((pct - minPct) / (maxPct - minPct)) * chartHeight;
      const barHeight = (totalReps / maxVolume) * chartHeight;
      return {
        week: index + 1,
        pct,
        rawWeight,
        weight: displayWeight(config, result, rawWeight),
        sets: scheme.sets,
        reps: scheme.reps,
        totalReps,
        phase: phaseFor(index),
        x,
        y,
        barX: x - VIEW.barWidth / 2,
        barY: VIEW.bottom - barHeight,
        barHeight,
      };
    });

    const points = weeks.map(({x, y}) => ({x, y}));
    const phases: PeriodPhase[] = [
      {label: 'Accumulation', weeks: 4, colorVar: '--ta-sec-02', tintVar: '--ta-sec-02-tint'},
      {label: 'Deload', weeks: 1, colorVar: '--ta-sec-03', tintVar: '--ta-sec-03-tint'},
      {label: 'Intensification', weeks: 2, colorVar: '--ta-sec-06', tintVar: '--ta-sec-06-tint'},
      {label: 'Peak', weeks: 1, colorVar: '--ta-sec-01', tintVar: '--ta-sec-01-tint'},
    ];

    return {
      weeks,
      phases,
      linePath: linePath(points),
      areaPath: areaPath(points),
      viewBox: `0 0 ${VIEW.width} 280`,
      // 7 horizontal lines — same density as JournalProgressChart / `.ta-period` etalon
      grid: Array.from({length: 7}, (_, i) => VIEW.top + i * ((VIEW.bottom - VIEW.top) / 6)),
    };
  }, [config, result]);
}
````

### `src/hooks/usePhaseTimer.ts`
````
import {useCallback, useEffect, useRef, useState} from 'react';

export interface Phase {
  label: string;
  durationSec: number;
}

export interface PhaseTimerState {
  running: boolean;
  phaseIndex: number;
  phaseElapsedMs: number;
  phaseDurationMs: number;
  totalElapsedMs: number;
  done: boolean;
}

export interface UsePhaseTimerResult extends PhaseTimerState {
  start: () => void;
  stop: () => void;
  toggle: () => void;
  reset: () => void;
  beep: () => void;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    return new (window.AudioContext || (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext)();
  } catch {
    return null;
  }
}

function beepSound(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = 880;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.18);
  } catch {
    // ignore
  }
}

export function usePhaseTimer(phases: Phase[], muted = false): UsePhaseTimerResult {
  const [running, setRunning] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [phaseElapsedMs, setPhaseElapsedMs] = useState(0);
  const [totalElapsedMs, setTotalElapsedMs] = useState(0);
  const [done, setDone] = useState(false);

  const phaseIndexRef = useRef(0);
  const phaseStartRef = useRef<number | null>(null);
  const totalRef = useRef(0);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);

  const currentPhase = phases[phaseIndex];
  const phaseDurationMs = currentPhase ? currentPhase.durationSec * 1000 : 0;

  const acquireWakeLock = useCallback(async () => {
    if (typeof navigator === 'undefined' || !('wakeLock' in navigator)) return;
    try {
      wakeLockRef.current = await (navigator as Navigator & {wakeLock: {request: (t: string) => Promise<WakeLockSentinel>}}).wakeLock.request('screen');
    } catch {
      // ignore
    }
  }, []);

  const releaseWakeLock = useCallback(async () => {
    try { await wakeLockRef.current?.release(); } catch { /* ignore */ }
    wakeLockRef.current = null;
  }, []);

  const advance = useCallback(() => {
    const next = phaseIndexRef.current + 1;
    if (next >= phases.length) {
      setDone(true);
      setRunning(false);
      phaseStartRef.current = null;
        void releaseWakeLock();
      beepSound(muted);
      return;
    }
    phaseIndexRef.current = next;
    const now = Date.now();
    phaseStartRef.current = now;
    setPhaseIndex(next);
    setPhaseElapsedMs(0);
    beepSound(muted);
  }, [phases.length, muted, releaseWakeLock]);

  const start = useCallback(() => {
    if (phases.length === 0) return;
    const now = Date.now();
    phaseIndexRef.current = 0;
    phaseStartRef.current = now;
    totalRef.current = 0;
    setPhaseIndex(0);
    setPhaseElapsedMs(0);
    setTotalElapsedMs(0);
    setDone(false);
    setRunning(true);
    void acquireWakeLock();
  }, [phases.length, acquireWakeLock]);

  const resume = useCallback(() => {
    if (phases.length === 0 || done) {
      start();
      return;
    }
    if (phaseStartRef.current === null && phaseElapsedMs > 0) {
      phaseStartRef.current = Date.now() - phaseElapsedMs;
    } else if (phaseStartRef.current === null) {
      phaseStartRef.current = Date.now();
    }
    setRunning(true);
    void acquireWakeLock();
  }, [phases.length, done, phaseElapsedMs, start, acquireWakeLock]);

  const stop = useCallback(() => {
    if (phaseStartRef.current) {
      totalRef.current += Date.now() - phaseStartRef.current;
      setTotalElapsedMs(totalRef.current);
    }
    phaseStartRef.current = null;
    setRunning(false);
    void releaseWakeLock();
  }, [releaseWakeLock]);

  const toggle = useCallback(() => {
    if (running) stop();
    else if (done) start();
    else resume();
  }, [running, done, start, stop, resume]);

  const reset = useCallback(() => {
    phaseIndexRef.current = 0;
    phaseStartRef.current = null;
    totalRef.current = 0;
    setPhaseIndex(0);
    setPhaseElapsedMs(0);
    setTotalElapsedMs(0);
    setDone(false);
    setRunning(false);
    void releaseWakeLock();
  }, [releaseWakeLock]);

  useEffect(() => {
    if (!running || phaseStartRef.current === null) return;
    const interval = window.setInterval(() => {
      if (phaseStartRef.current === null) return;
      const now = Date.now();
      const elapsed = now - phaseStartRef.current;
      const dur = phases[phaseIndexRef.current]?.durationSec ?? 1;
      const durMs = dur * 1000;
      if (elapsed >= durMs) {
        advance();
      } else {
        setPhaseElapsedMs(elapsed);
        setTotalElapsedMs(totalRef.current + elapsed);
      }
    }, 250);
    return () => window.clearInterval(interval);
  }, [running, advance, phases]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && running && phaseStartRef.current !== null) {
        const elapsed = Date.now() - phaseStartRef.current;
        const dur = phases[phaseIndexRef.current]?.durationSec ?? 1;
        if (elapsed >= dur * 1000) advance();
        else {
          setPhaseElapsedMs(elapsed);
          setTotalElapsedMs(totalRef.current + elapsed);
        }
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [running, advance, phases]);

  return {
    running,
    phaseIndex,
    phaseElapsedMs,
    phaseDurationMs,
    totalElapsedMs,
    done,
    start,
    stop,
    toggle,
    reset,
    beep: () => beepSound(muted),
  };
}````

### `src/hooks/useProgramV3Progress.ts`
````
import {useMemo} from 'react';
import {filterProgramV3ChartWeeks, type ProgramV3ChartRow} from '@training/shared/program/v3/chartProgress';

export type {ProgramV3ChartRow};

export interface ProgramV3ChartWeek extends ProgramV3ChartRow {
  hasWeight: boolean;
  phaseColorVar: string;
  phaseTintVar: string;
  x: number;
  y: number;
  barX: number;
  barY: number;
  barHeight: number;
}

export interface ProgramV3ChartPhase {
  label: string;
  /** Full phase name for native tooltip on the strip segment */
  title: string;
  weeks: number;
  colorVar: string;
  tintVar: string;
}

/** Macro blocks for phase strip — 4 segments for 16 weeks (etalon: ~4 groups for 8 weeks). */
/** Macro strip colors — distinct segments (etalon: border + tint, not error-red for mesos). */
const MACRO_PHASE_BLOCKS = [
  {
    key: 'prep',
    label: 'Подг.',
    title: 'Подготовка (нед. 1–3)',
    fromWeek: 1,
    toWeek: 3,
    colorVar: '--ta-sec-05',
    tintVar: '--ta-sec-05-tint',
  },
  {
    key: 'm1',
    label: 'М1',
    title: 'Тест + Мезоцикл 1 (нед. 4–7)',
    fromWeek: 4,
    toWeek: 7,
    colorVar: '--ta-sec-03',
    tintVar: '--ta-sec-03-tint',
  },
  {
    key: 'm2',
    label: 'М2',
    title: 'Тест + Мезоцикл 2 (нед. 8–11)',
    fromWeek: 8,
    toWeek: 11,
    colorVar: '--ta-sec-02',
    tintVar: '--ta-sec-02-tint',
  },
  {
    key: 'm3',
    label: 'М3',
    title: 'Тест + Мезоцикл 3 (нед. 12–16)',
    fromWeek: 12,
    toWeek: 16,
    colorVar: '--ta-sec-01',
    tintVar: '--ta-sec-01-tint',
  },
] as const;

const VIEW = {left: 56, right: 56, top: 28, bottom: 238, width: 800, barWidth: 40};

function phaseTokens(phaseLabel: string, isTestWeek: boolean): {colorVar: string; tintVar: string} {
  if (isTestWeek || phaseLabel === 'Тест') {
    return {colorVar: '--ta-text-dim', tintVar: '--ta-calc-border'};
  }
  if (phaseLabel === 'Подготовка' || phaseLabel === 'Подг.') {
    return {colorVar: '--ta-sec-02', tintVar: '--ta-sec-02-tint'};
  }
  if (phaseLabel === 'Сила') {
    return {colorVar: '--ta-sec-06', tintVar: '--ta-sec-06-tint'};
  }
  if (phaseLabel === 'Гипертрофия' || phaseLabel === 'Пик') {
    return {colorVar: '--ta-sec-01', tintVar: '--ta-sec-01-tint'};
  }
  return {colorVar: '--ta-sec-02', tintVar: '--ta-sec-02-tint'};
}

function linePath(points: {x: number; y: number}[]): string {
  return points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
    .join(' ');
}

function areaPath(points: {x: number; y: number}[]): string {
  if (points.length === 0) return '';
  const base = VIEW.bottom;
  return `${linePath(points)} L ${points[points.length - 1].x.toFixed(1)} ${base} L ${points[0].x.toFixed(1)} ${base} Z`;
}

function buildMacroPhases(allWeeks: ProgramV3ChartRow[]): ProgramV3ChartPhase[] {
  if (allWeeks.length === 0) return [];

  return MACRO_PHASE_BLOCKS.map(block => {
    const blockWeeks = allWeeks.filter(
      week => week.week >= block.fromWeek && week.week <= block.toWeek,
    );
    return {
      label: block.label,
      title: block.title,
      weeks: blockWeeks.length,
      colorVar: block.colorVar,
      tintVar: block.tintVar,
    };
  }).filter(phase => phase.weeks > 0);
}

function mapChartGeometry(source: ProgramV3ChartRow[]): ProgramV3ChartWeek[] {
  const chartWidth = VIEW.width - VIEW.left - VIEW.right;
  const stepX = chartWidth / Math.max(1, source.length - 1);
  const chartHeight = VIEW.bottom - VIEW.top;

  const weights = source.map(row => row.weight).filter((w): w is number => w != null);
  const maxWeight = weights.length ? Math.max(...weights) : 1;
  const minWeight = weights.length ? Math.min(...weights) : 0;
  const weightSpan = Math.max(maxWeight - minWeight, 1);
  const maxVolume = Math.max(...source.map(row => row.totalReps), 1);

  return source.map((row, index) => {
    const hasWeight = row.weight != null;
    const tokens = phaseTokens(row.phaseLabel, row.isTestWeek);
    const x = VIEW.left + stepX * index;
    const y = hasWeight
      ? VIEW.bottom - ((row.weight! - minWeight) / weightSpan) * chartHeight
      : VIEW.bottom;
    const barHeight = (row.totalReps / maxVolume) * chartHeight;

    return {
      ...row,
      hasWeight,
      phaseColorVar: tokens.colorVar,
      phaseTintVar: tokens.tintVar,
      x,
      y,
      barX: x - VIEW.barWidth / 2,
      barY: VIEW.bottom - barHeight,
      barHeight,
    };
  });
}

export function useProgramV3Progress(rows: ProgramV3ChartRow[]) {
  return useMemo(() => {
    const listWeeks = mapChartGeometry(rows);
    const chartSource = filterProgramV3ChartWeeks(rows);
    const chartWeeks = mapChartGeometry(chartSource);

    const intensityPoints = chartWeeks.filter(w => w.hasWeight).map(({x, y}) => ({x, y}));
    const chartHeight = VIEW.bottom - VIEW.top;

    return {
      listWeeks,
      chartWeeks,
      phases: buildMacroPhases(rows),
      linePath: linePath(intensityPoints),
      areaPath: areaPath(intensityPoints),
      viewBox: `0 0 ${VIEW.width} 280`,
      grid: Array.from({length: 7}, (_, i) => VIEW.top + i * (chartHeight / 6)),
    };
  }, [rows]);
}
````

### `src/hooks/useProgressionPreview.ts`
````
import {useMemo} from 'react';
import type {ProgramSettings} from '../types';
import {
  buildProgressionPreviewWeeks,
  filterChartPreviewWeeks,
  getPhaseDisplayLabel,
  type ProgressionPreviewWeek,
} from '@training/shared/program/progressionPreview';

export interface PreviewChartWeek extends ProgressionPreviewWeek {
  hasWeight: boolean;
  phaseLabel: string;
  phaseColorVar: string;
  phaseTintVar: string;
  x: number;
  y: number;
  barX: number;
  barY: number;
  barHeight: number;
}

export interface PreviewPhase {
  label: string;
  weeks: number;
  colorVar: string;
  tintVar: string;
}

const VIEW = {left: 56, right: 56, top: 28, bottom: 238, width: 800, barWidth: 40};

function phaseTokens(label: string): {colorVar: string; tintVar: string} {
  switch (label) {
    case 'Тест':
      return {colorVar: '--ta-text-dim', tintVar: '--ta-calc-border'};
    case 'Разгрузка':
      return {colorVar: '--ta-sec-03', tintVar: '--ta-sec-03-tint'};
    case 'Сила':
      return {colorVar: '--ta-sec-06', tintVar: '--ta-sec-06-tint'};
    case 'Пик':
    case 'Гипертрофия':
      return {colorVar: '--ta-sec-01', tintVar: '--ta-sec-01-tint'};
    default:
      return {colorVar: '--ta-sec-02', tintVar: '--ta-sec-02-tint'};
  }
}

function linePath(points: {x: number; y: number}[]): string {
  return points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
    .join(' ');
}

function areaPath(points: {x: number; y: number}[]): string {
  if (points.length === 0) return '';
  const base = VIEW.bottom;
  return `${linePath(points)} L ${points[points.length - 1].x.toFixed(1)} ${base} L ${points[0].x.toFixed(1)} ${base} Z`;
}

function buildPhases(weeks: PreviewChartWeek[]): PreviewPhase[] {
  const phases: PreviewPhase[] = [];
  for (const week of weeks) {
    const last = phases[phases.length - 1];
    if (last && last.label === week.phaseLabel) {
      last.weeks += 1;
      continue;
    }
    phases.push({
      label: week.phaseLabel,
      weeks: 1,
      colorVar: week.phaseColorVar,
      tintVar: week.phaseTintVar,
    });
  }
  return phases;
}

export function useProgressionPreview(settings: ProgramSettings) {
  return useMemo(() => {
    const preset = settings.progressionPreset;
    const source = filterChartPreviewWeeks(buildProgressionPreviewWeeks(preset), preset);
    const chartWidth = VIEW.width - VIEW.left - VIEW.right;
    const stepX = chartWidth / Math.max(1, source.length - 1);
    const chartHeight = VIEW.bottom - VIEW.top;

    const weights = source.map(w => w.weight).filter((w): w is number => w != null);
    const maxWeight = weights.length ? Math.max(...weights) : 1;
    const minWeight = weights.length ? Math.min(...weights) : 0;
    const weightSpan = Math.max(maxWeight - minWeight, 1);
    const maxVolume = Math.max(...source.map(w => w.totalReps), 1);

    const weeks: PreviewChartWeek[] = source.map((week, index) => {
      const hasWeight = week.weight != null;
      const phaseLabel = getPhaseDisplayLabel(week, preset);
      const tokens = phaseTokens(phaseLabel);
      const x = VIEW.left + stepX * index;
      const y = hasWeight
        ? VIEW.bottom - ((week.weight! - minWeight) / weightSpan) * chartHeight
        : VIEW.bottom;
      const barHeight = (week.totalReps / maxVolume) * chartHeight;

      return {
        ...week,
        hasWeight,
        phaseLabel,
        phaseColorVar: tokens.colorVar,
        phaseTintVar: tokens.tintVar,
        x,
        y,
        barX: x - VIEW.barWidth / 2,
        barY: VIEW.bottom - barHeight,
        barHeight,
      };
    });

    const intensityPoints = weeks.filter(w => w.hasWeight).map(({x, y}) => ({x, y}));
    const deloadWeek = weeks.find(w => w.isDeload)?.week;

    return {
      weeks,
      phases: buildPhases(weeks),
      linePath: linePath(intensityPoints),
      areaPath: areaPath(intensityPoints),
      viewBox: `0 0 ${VIEW.width} 280`,
      grid: Array.from({length: 7}, (_, i) => VIEW.top + i * (chartHeight / 6)),
      deloadWeek,
    };
  }, [settings.progressionPreset]);
}
````

### `src/hooks/useReducedMotion.ts`
````
import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function getSnapshot(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia(QUERY).matches
}

function getServerSnapshot(): boolean {
  return false
}

function subscribe(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', onStoreChange)
  return () => mq.removeEventListener('change', onStoreChange)
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
````

### `src/hooks/useRotatingTipIndex.ts`
````
import {useEffect, useState} from 'react';
import {useReducedMotion} from './useReducedMotion';

/**
 * Cycles 0…length-1 on a fixed interval.
 * With prefers-reduced-motion — stays at 0 (static first tip).
 */
export function useRotatingTipIndex(length: number, intervalMs: number): number {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced || length <= 1) return undefined;

    const id = window.setInterval(() => {
      setIndex(prev => (prev + 1) % length);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [reduced, length, intervalMs]);

  return index;
}
````

### `src/hooks/useScrollReveal.ts`
````
import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

export interface ScrollRevealOptions {
  threshold?: number
  rootMargin?: string
  disabled?: boolean
}

export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  options: ScrollRevealOptions = {}
) {
  const {
    threshold  = 0,
    rootMargin = '0px 0px -10% 0px',
    disabled   = false,
  } = options

  const ref             = useRef<T | null>(null)
  const reducedMotion   = useReducedMotion()
  // Initialize visible immediately when motion is reduced or the hook is
  // explicitly disabled. This avoids the `set-state-in-effect` lint
  // warning that fires for synchronous setState calls inside effects —
  // the same outcome (instant reveal) is achieved purely through state
  // initialization.
  const [isVisible, setIsVisible] = useState<boolean>(() => reducedMotion || disabled)

  const handleTransitionEnd = useCallback(() => {
    if (ref.current) ref.current.style.willChange = 'auto'
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (reducedMotion || disabled) {
      // Initial state already covers the mount-time case. The microtask
      // handles runtime toggles (e.g. user enables Reduce Motion mid-session)
      // and keeps the setState off the synchronous effect body to satisfy
      // `react-hooks/set-state-in-effect`.
      queueMicrotask(() => setIsVisible(true))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry?.isIntersecting) {
          el.style.willChange = 'transform, opacity'
          el.addEventListener('transitionend', handleTransitionEnd, { once: true })
          setIsVisible(true)
          observer.unobserve(entry.target)
          observer.disconnect()
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      el.removeEventListener('transitionend', handleTransitionEnd)
      el.style.willChange = 'auto'
    }
  }, [threshold, rootMargin, disabled, reducedMotion, handleTransitionEnd])

  return { ref, isVisible }
}
````

### `src/hooks/useServerConnection.ts`
````
import {useCallback, useEffect, useRef, useState} from 'react';
import {
  OUTBOX_CHANGED_EVENT,
  readOutbox,
  type ConnectionPhase,
} from '@training/shared/utils/offlineOutbox';
import {API, saveUser} from '../utils/api';

const PROBE_MS = 15_000;

function snapshotFor(userName: string) {
  if (!userName || typeof localStorage === 'undefined') return null;
  return readOutbox(localStorage, userName);
}

export function useServerConnection(userName: string) {
  const [phase, setPhase] = useState<ConnectionPhase>(() =>
    snapshotFor(userName) ? 'offline' : 'online',
  );
  const [pending, setPending] = useState(() => snapshotFor(userName) !== null);
  const probeLock = useRef(false);
  const blockedUpdatedAt = useRef<string | null>(null);

  const probe = useCallback(async () => {
    if (probeLock.current) return;
    probeLock.current = true;
    let followUp = false;
    try {
      let online = false;
      try {
        const response = await fetch(`${API}/health`, {cache: 'no-store'});
        online = response.ok;
      } catch {
        online = false;
      }

      const entry = snapshotFor(userName);
      setPending(entry !== null);

      if (!online) {
        setPhase('offline');
        return;
      }

      if (!entry || entry.updatedAt === blockedUpdatedAt.current) {
        setPhase('online');
        return;
      }

      setPhase('syncing');
      const sentAt = entry.updatedAt;
      const result = await saveUser(entry.data, entry.token);
      const still = snapshotFor(userName);

      if (result.pending) {
        setPending(true);
        setPhase('offline');
      } else if (result.ok) {
        blockedUpdatedAt.current = null;
        setPending(still !== null);
        setPhase('online');
        if (still && still.updatedAt !== sentAt) followUp = true;
      } else {
        const error = result.error ?? '';
        if (!error.startsWith('HTTP 5')) {
          blockedUpdatedAt.current = sentAt;
        }
        setPending(still !== null);
        setPhase('online');
      }
    } finally {
      probeLock.current = false;
    }

    if (followUp) void probe();
  }, [userName]);

  useEffect(() => {
    const onOnline = () => {
      void probe();
    };
    const onOffline = () => {
      setPending(snapshotFor(userName) !== null);
      setPhase('offline');
    };
    const onOutbox = () => {
      setPending(snapshotFor(userName) !== null);
      void probe();
    };

    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener(OUTBOX_CHANGED_EVENT, onOutbox);
    void probe();
    const id = window.setInterval(() => {
      void probe();
    }, PROBE_MS);

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener(OUTBOX_CHANGED_EVENT, onOutbox);
      window.clearInterval(id);
    };
  }, [probe, userName]);

  return {phase, pending};
}
````

### `src/hooks/useSheetGesture.ts`
````
import {animate} from 'framer-motion';
import {useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react';
import type {PointerEvent, RefObject} from 'react';
import type {SheetDetent} from './sheetPhysics.ts';
import {
  SHEET_HYSTERESIS_PX,
  SHEET_REDUCED_MOTION_MS,
  applyRubberY,
  buildSheetLayout,
  detentForRestY,
  resolveSheetRelease,
  sheetMotionMode,
} from './sheetPhysics.ts';

type AnimationPlayback = {stop: () => void};

export interface UseSheetGestureOptions {
  open: boolean;
  detents: readonly SheetDetent[];
  initialDetent: SheetDetent;
  reducedMotion: boolean;
  sheetRef: RefObject<HTMLElement | null>;
  headerRef: RefObject<HTMLElement | null>;
  bodyRef: RefObject<HTMLElement | null>;
  grabberRef: RefObject<HTMLElement | null>;
  onDismiss: () => void;
  onExited: () => void;
}

interface PointerSample {
  y: number;
  t: number;
}

function viewportHeight(): number {
  return window.visualViewport?.height ?? window.innerHeight;
}

function velocityFromSamples(samples: readonly PointerSample[]): number {
  if (samples.length < 2) return 0;
  const first = samples[0];
  const last = samples[samples.length - 1];
  const dt = last.t - first.t;
  if (dt <= 0) return 0;
  return ((last.y - first.y) / dt) * 1000;
}

export function useSheetGesture({
  open,
  detents,
  initialDetent,
  reducedMotion,
  sheetRef,
  headerRef,
  bodyRef,
  grabberRef,
  onDismiss,
  onExited,
}: UseSheetGestureOptions) {
  const layout = buildSheetLayout(detents, typeof window === 'undefined' ? 800 : viewportHeight());
  const startDetent = detents.includes(initialDetent) ? initialDetent : (detents[0] ?? 'medium');
  const [y, setY] = useState(layout.dismissY);
  const [detent, setDetent] = useState<SheetDetent>(startDetent);
  const [dragging, setDragging] = useState(false);
  const [maxHeight, setMaxHeight] = useState(layout.maxHeight);

  const yRef = useRef(y);
  const detentRef = useRef(detent);
  const layoutRef = useRef(layout);
  const draggingRef = useRef(false);
  const animationRef = useRef<AnimationPlayback | null>(null);
  const samplesRef = useRef<PointerSample[]>([]);
  const startPointerYRef = useRef(0);
  const startSheetYRef = useRef(0);
  const startRestYRef = useRef(layout.restYByDetent[startDetent]);
  const pendingRef = useRef<{pointerId: number; y: number} | null>(null);
  const openRef = useRef(open);
  const exitedRef = useRef(false);
  const prevOpenRef = useRef<boolean | null>(null);
  const exitTimerRef = useRef<number>(0);
  const detentsRef = useRef(detents);
  const onDismissRef = useRef(onDismiss);
  const onExitedRef = useRef(onExited);

  useLayoutEffect(() => {
    yRef.current = y;
    detentRef.current = detent;
    openRef.current = open;
    detentsRef.current = detents;
    onDismissRef.current = onDismiss;
    onExitedRef.current = onExited;
  });

  const stopAnimation = useCallback(() => {
    animationRef.current?.stop();
    animationRef.current = null;
  }, []);

  const springTo = useCallback(
    (target: number, velocity: number, duration: number, onComplete?: () => void) => {
      stopAnimation();
      if (sheetMotionMode(reducedMotion) === 'fade') {
        yRef.current = target;
        setY(target);
        onComplete?.();
        return;
      }
      const playback = animate(yRef.current, target, {
        type: 'spring',
        bounce: 0,
        duration,
        velocity,
        onUpdate: latest => {
          yRef.current = latest;
          setY(latest);
        },
        onComplete: () => {
          animationRef.current = null;
          yRef.current = target;
          setY(target);
          onComplete?.();
        },
      });
      animationRef.current = playback;
    },
    [reducedMotion, stopAnimation],
  );

  const measure = useCallback(() => {
    const next = buildSheetLayout(detentsRef.current, viewportHeight());
    layoutRef.current = next;
    setMaxHeight(next.maxHeight);
    return next;
  }, []);

  useLayoutEffect(() => {
    const next = measure();
    const restY = next.restYByDetent[detentRef.current] ?? next.restYs[0] ?? 0;
    const wasOpen = prevOpenRef.current;
    prevOpenRef.current = open;

    if (open) {
      exitedRef.current = false;
      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = 0;
      }
      if (wasOpen === true) return;
      if (sheetMotionMode(reducedMotion) === 'fade') {
        yRef.current = restY;
        setY(restY);
        return;
      }
      yRef.current = next.dismissY;
      setY(next.dismissY);
      springTo(restY, 0, 0.4);
      return;
    }

    if (wasOpen !== true) {
      yRef.current = next.dismissY;
      setY(next.dismissY);
      return;
    }

    if (sheetMotionMode(reducedMotion) === 'fade') {
      yRef.current = restY;
      setY(restY);
      if (!exitedRef.current) {
        exitTimerRef.current = window.setTimeout(() => {
          exitTimerRef.current = 0;
          if (!exitedRef.current) {
            exitedRef.current = true;
            onExitedRef.current();
          }
        }, SHEET_REDUCED_MOTION_MS);
      }
      return;
    }
    springTo(next.dismissY, 0, 0.25, () => {
      if (!exitedRef.current) {
        exitedRef.current = true;
        onExitedRef.current();
      }
    });
  }, [measure, open, reducedMotion, springTo]);

  useEffect(() => {
    const onResize = () => {
      if (draggingRef.current) return;
      const next = measure();
      const restY = next.restYByDetent[detentRef.current] ?? next.restYs[0] ?? 0;
      if (!openRef.current) {
        yRef.current = next.dismissY;
        setY(next.dismissY);
        return;
      }
      yRef.current = restY;
      setY(restY);
    };
    window.addEventListener('resize', onResize);
    window.visualViewport?.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.visualViewport?.removeEventListener('resize', onResize);
    };
  }, [measure]);

  useEffect(
    () => () => {
      stopAnimation();
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    },
    [stopAnimation],
  );

  const beginDrag = useCallback(
    (pointerY: number, pointerId: number, target: HTMLElement) => {
      stopAnimation();
      draggingRef.current = true;
      setDragging(true);
      startPointerYRef.current = pointerY;
      startSheetYRef.current = yRef.current;
      startRestYRef.current =
        layoutRef.current.restYByDetent[detentRef.current] ?? layoutRef.current.restYs[0] ?? 0;
      samplesRef.current = [{y: pointerY, t: performance.now()}];
      pendingRef.current = null;
      if (target.hasPointerCapture?.(pointerId) !== true) {
        target.setPointerCapture(pointerId);
      }
    },
    [stopAnimation],
  );

  const onPointerDown = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (event.button !== 0) return;
      const target = event.target as Node;
      const sheet = sheetRef.current;
      if (!sheet) return;
      const fromHandle =
        Boolean(grabberRef.current?.contains(target)) ||
        Boolean(headerRef.current?.contains(target));
      const fromBody = Boolean(bodyRef.current?.contains(target));
      if (fromHandle) {
        event.preventDefault();
        beginDrag(event.clientY, event.pointerId, sheet);
        return;
      }
      if (fromBody) {
        pendingRef.current = {pointerId: event.pointerId, y: event.clientY};
      }
    },
    [beginDrag, bodyRef, grabberRef, headerRef, sheetRef],
  );

  const onPointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      const pending = pendingRef.current;
      if (pending && pending.pointerId === event.pointerId && !draggingRef.current) {
        const dy = event.clientY - pending.y;
        const scrollTop = bodyRef.current?.scrollTop ?? 0;
        if (scrollTop > 0 || dy < -SHEET_HYSTERESIS_PX) {
          pendingRef.current = null;
          return;
        }
        if (dy > SHEET_HYSTERESIS_PX && sheetRef.current) {
          event.preventDefault();
          beginDrag(pending.y, event.pointerId, sheetRef.current);
        } else {
          return;
        }
      }
      if (!draggingRef.current) return;
      event.preventDefault();
      const rawY = startSheetYRef.current + (event.clientY - startPointerYRef.current);
      const {restYs, dismissY, maxHeight: dim} = layoutRef.current;
      const minY = restYs[0] ?? 0;
      const nextY = applyRubberY(rawY, minY, dismissY, dim);
      yRef.current = nextY;
      setY(nextY);
      const samples = samplesRef.current;
      samples.push({y: event.clientY, t: performance.now()});
      if (samples.length > 5) samples.shift();
    },
    [beginDrag, bodyRef, sheetRef],
  );

  const onPointerUp = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      pendingRef.current = null;
      if (!draggingRef.current) return;
      draggingRef.current = false;
      setDragging(false);
      const sheet = sheetRef.current;
      if (sheet?.hasPointerCapture(event.pointerId)) {
        sheet.releasePointerCapture(event.pointerId);
      }
      const velocityY = velocityFromSamples(samplesRef.current);
      samplesRef.current = [];
      const currentY = yRef.current;
      const dy = currentY - startRestYRef.current;
      const decision = resolveSheetRelease({
        dy,
        velocityY,
        currentY,
        restYs: layoutRef.current.restYs,
        dismissY: layoutRef.current.dismissY,
      });
      if (decision === 'dismiss') {
        onDismissRef.current();
        return;
      }
      const nextDetent = detentForRestY(
        decision,
        layoutRef.current.restYByDetent,
        detentsRef.current,
      );
      setDetent(nextDetent);
      detentRef.current = nextDetent;
      springTo(decision, velocityY, 0.4);
    },
    [sheetRef, springTo],
  );

  return {
    y,
    detent,
    dragging,
    maxHeight,
    motionMode: sheetMotionMode(reducedMotion),
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel: onPointerUp,
  };
}
````

### `src/hooks/useSlidingIndicator.ts`
````
import {useCallback, useLayoutEffect, useRef, useState} from 'react';

export interface SlidingIndicatorMetrics {
  width: number;
  x: number;
}

export function useSlidingIndicator(activeIndex: number) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState<SlidingIndicatorMetrics | null>(null);
  const [isReady, setIsReady] = useState(false);

  const setButtonRef = useCallback(
    (index: number) => (element: HTMLButtonElement | null) => {
      buttonRefs.current[index] = element;
    },
    [],
  );

  const syncIndicator = useCallback(() => {
    const container = containerRef.current;
    const activeButton = buttonRefs.current[activeIndex];
    if (!container || !activeButton) {
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const buttonRect = activeButton.getBoundingClientRect();

    setIndicator({
      width: buttonRect.width,
      x: buttonRect.left - containerRect.left + container.scrollLeft,
    });
  }, [activeIndex]);

  useLayoutEffect(() => {
    syncIndicator();
    const frame = requestAnimationFrame(() => setIsReady(true));
    return () => cancelAnimationFrame(frame);
  }, [syncIndicator]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return undefined;
    }

    const resizeObserver = new ResizeObserver(syncIndicator);
    resizeObserver.observe(container);

    container.addEventListener('scroll', syncIndicator, {passive: true});
    window.addEventListener('resize', syncIndicator);

    return () => {
      resizeObserver.disconnect();
      container.removeEventListener('scroll', syncIndicator);
      window.removeEventListener('resize', syncIndicator);
    };
  }, [syncIndicator]);

  return {
    containerRef,
    indicator,
    isReady,
    setButtonRef,
  };
}
````

### `src/hooks/useSplitConstructor.ts`
````
export { useSplitConstructor } from '@training/shared/hooks/useSplitConstructor'
export type { UseSplitConstructorOptions } from '@training/shared/hooks/useSplitConstructor'
````

### `src/hooks/useSplitExercisePicker.ts`
````
import {useMemo, useState} from 'react';
import {
  CATALOG_EXERCISES,
  CATALOG_WHEEL_ORDER,
  TYPE_COLORS,
  TYPE_LABELS,
} from '@training/shared/data/exercises';
import {
  LOWER_BODY_MUSCLES,
  SPLIT_BODY_REGION_LABELS,
  SPLIT_MUSCLE_COLORS,
  SPLIT_MUSCLE_LABELS,
  SPLIT_MUSCLE_REGION,
  UPPER_BODY_MUSCLES,
  type SplitBodyRegionFilter,
} from '@training/shared/data/split-muscles';
import type {SplitMuscleId} from '@training/shared/types';

export type SplitExercisePickerMuscleFilter = 'all' | SplitMuscleId;

export interface SplitExercisePickerItem {
  key: string;
  name: string;
  typeLabel: string;
  typeColor: string;
  muscle: SplitMuscleId;
  muscleLabel: string;
  muscleColor: string;
}

const REGION_ORDER: SplitBodyRegionFilter[] = ['all', 'upper', 'lower'];

export function muscleFiltersForRegion(
  region: SplitBodyRegionFilter,
): SplitExercisePickerMuscleFilter[] {
  if (region === 'upper') {
    return ['all', ...UPPER_BODY_MUSCLES];
  }
  if (region === 'lower') {
    return ['all', ...LOWER_BODY_MUSCLES];
  }
  return ['all', ...UPPER_BODY_MUSCLES, ...LOWER_BODY_MUSCLES];
}

export function filterSplitExerciseItems(
  items: SplitExercisePickerItem[],
  region: SplitBodyRegionFilter,
  muscle: SplitExercisePickerMuscleFilter,
): SplitExercisePickerItem[] {
  return items.filter(item => {
    if (region !== 'all' && SPLIT_MUSCLE_REGION[item.muscle] !== region) return false;
    if (muscle !== 'all' && item.muscle !== muscle) return false;
    return true;
  });
}

export function useSplitExercisePicker() {
  const [regionFilter, setRegionFilter] = useState<SplitBodyRegionFilter>('all');
  const [muscleFilter, setMuscleFilter] = useState<SplitExercisePickerMuscleFilter>('all');

  const allItems = useMemo<SplitExercisePickerItem[]>(
    () =>
      CATALOG_WHEEL_ORDER.map(key => {
        const exercise = CATALOG_EXERCISES[key];
        if (!exercise) return null;
        const muscle = exercise.primaryMuscle;
        return {
          key,
          name: exercise.name,
          typeLabel: TYPE_LABELS[exercise.type],
          typeColor: TYPE_COLORS[exercise.type],
          muscle,
          muscleLabel: SPLIT_MUSCLE_LABELS[muscle],
          muscleColor: SPLIT_MUSCLE_COLORS[muscle],
        };
      }).filter((item): item is SplitExercisePickerItem => item !== null),
    [],
  );

  const availableMuscleFilters = useMemo(
    () => muscleFiltersForRegion(regionFilter),
    [regionFilter],
  );

  const activeMuscleFilter = availableMuscleFilters.includes(muscleFilter) ? muscleFilter : 'all';

  const filteredItems = useMemo(
    () => filterSplitExerciseItems(allItems, regionFilter, activeMuscleFilter),
    [allItems, regionFilter, activeMuscleFilter],
  );

  function selectRegion(region: SplitBodyRegionFilter) {
    setRegionFilter(region);
    setMuscleFilter('all');
  }

  function selectMuscle(muscle: SplitExercisePickerMuscleFilter) {
    setMuscleFilter(muscle);
  }

  return {
    regionFilter,
    muscleFilter: activeMuscleFilter,
    regionOptions: REGION_ORDER.map(value => ({
      value,
      label: SPLIT_BODY_REGION_LABELS[value],
    })),
    muscleOptions: availableMuscleFilters.map(value => ({
      value,
      label: value === 'all' ? 'Все' : SPLIT_MUSCLE_LABELS[value],
    })),
    filteredItems,
    selectRegion,
    selectMuscle,
  };
}
````

### `src/hooks/useSplitForecastChart.ts`
````
import {useMemo} from 'react';
import {buildDayPreview} from '@training/shared/utils/split-constructor';
import {splitDayNumbers} from '@training/shared/utils/split-weight-readiness';
import type {CustomSplit, SavedExercise} from '../types';

const WEEK_COUNT = 8;

export interface SplitForecastWeek {
  week: number;
  tonnage: number;
  x: number;
  y: number;
  barX: number;
  barY: number;
  barHeight: number;
}

export interface SplitForecastChartModel {
  weeks: SplitForecastWeek[];
  minTonnage: number;
  maxTonnage: number;
  hasExercises: boolean;
  viewBox: string;
  grid: number[];
  linePath: string;
  areaPath: string;
}

/** Same plot box as PeriodizationChart / `.ta-period` (viewBox 800×280). */
const VIEW = {left: 56, right: 56, top: 28, bottom: 238, width: 800, barWidth: 40};

function linePath(points: Array<{x: number; y: number}>): string {
  return points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
    .join(' ');
}

function areaPath(points: Array<{x: number; y: number}>): string {
  if (points.length === 0) return '';
  const base = VIEW.bottom;
  return `${linePath(points)} L ${points[points.length - 1].x.toFixed(1)} ${base} L ${points[0].x.toFixed(1)} ${base} Z`;
}

function plotY(value: number, min: number, span: number): number {
  return VIEW.bottom - ((value - min) / span) * (VIEW.bottom - VIEW.top);
}

export function buildSplitForecastChart(
  split: CustomSplit,
  savedExercises: SavedExercise[],
): SplitForecastChartModel {
  const chartWidth = VIEW.width - VIEW.left - VIEW.right;
  const stepX = chartWidth / Math.max(1, WEEK_COUNT - 1);
  const days = splitDayNumbers(split);

  const weeksDraft: Array<{week: number; tonnage: number}> = [];
  let hasExercises = false;
  for (let weekIndex = 0; weekIndex < WEEK_COUNT; weekIndex += 1) {
    let tonnage = 0;
    for (const day of days) {
      const rows = buildDayPreview({split, dayNumber: day, weekIndex, savedExercises});
      if (rows.length > 0) hasExercises = true;
      for (const row of rows) {
        tonnage += row.weight * row.scheme.reps * row.scheme.sets;
      }
    }
    weeksDraft.push({week: weekIndex + 1, tonnage});
  }

  const tonnages = weeksDraft.map(entry => entry.tonnage);
  const maxTonnage = tonnages.length ? Math.max(...tonnages) : 0;
  const minTonnage = tonnages.length ? Math.min(...tonnages) : 0;
  const plotMin = maxTonnage - minTonnage < 1 ? 0 : minTonnage;
  const plotMax = Math.max(maxTonnage, 1);
  const span = Math.max(plotMax - plotMin, 1);
  const chartHeight = VIEW.bottom - VIEW.top;

  const weeks: SplitForecastWeek[] = weeksDraft.map((entry, index) => {
    const x = VIEW.left + stepX * index;
    const y = plotY(entry.tonnage, plotMin, span);
    const barHeight = VIEW.bottom - y;
    return {
      ...entry,
      x,
      y,
      barX: x - VIEW.barWidth / 2,
      barY: y,
      barHeight,
    };
  });

  const tonnagePoints = weeks.map(({x, y}) => ({x, y}));

  return {
    weeks,
    minTonnage,
    maxTonnage,
    hasExercises,
    viewBox: `0 0 ${VIEW.width} 280`,
    grid: Array.from({length: 7}, (_, i) => VIEW.top + i * (chartHeight / 6)),
    linePath: linePath(tonnagePoints),
    areaPath: areaPath(tonnagePoints),
  };
}

export function useSplitForecastChart(
  split: CustomSplit,
  savedExercises: SavedExercise[],
): SplitForecastChartModel {
  return useMemo(() => buildSplitForecastChart(split, savedExercises), [savedExercises, split]);
}
````

### `src/hooks/useStandalone.ts`
````
import { useSyncExternalStore } from 'react'

type NavigatorWithStandalone = Navigator & { standalone?: boolean }

function getSnapshot(): boolean {
  if (typeof window === 'undefined') return false
  return (window.navigator as NavigatorWithStandalone).standalone === true
}

function getServerSnapshot(): boolean {
  return false
}

export function useStandalone(): boolean {
  return useSyncExternalStore(() => () => {}, getSnapshot, getServerSnapshot)
}
````

### `src/hooks/useStepperHold.ts`
````
import { useCallback, useEffect, useMemo, useRef } from 'react'
import { useHaptic } from './useHaptic'
import { useReducedMotion } from './useReducedMotion'

const HOLD_DELAY = 400
const TICK_INTERVAL = 80

type InputValue = string | number | readonly string[] | undefined

interface UseStepperHoldOptions {
  value: InputValue
  min?: string | number
  max?: string | number
  disabled?: boolean
  loading?: boolean
  onCommit?: (next: string) => void
}

function numberFrom(value: InputValue | string | number | undefined): number | null {
  if (Array.isArray(value) || value == null || value === '') return null
  const clean = typeof value === 'string' ? value.replace(',', '.') : value
  const parsed = Number(clean)
  return Number.isFinite(parsed) ? parsed : null
}

function formatNumber(value: number): string {
  return Number(value.toFixed(2)).toString()
}

function clamp(value: number, min?: string | number, max?: string | number): number {
  const minValue = numberFrom(min)
  const maxValue = numberFrom(max)
  if (minValue != null && value < minValue) return minValue
  if (maxValue != null && value > maxValue) return maxValue
  return value
}

export function useStepperHold({
  value,
  min,
  max,
  disabled,
  loading,
  onCommit,
}: UseStepperHoldOptions) {
  const haptic = useHaptic()
  const reducedMotion = useReducedMotion()
  const timerRef = useRef<number | null>(null)
  const activeRef = useRef(false)
  const latestValueRef = useRef(numberFrom(value) ?? 0)

  useEffect(() => {
    const parsed = numberFrom(value)
    if (parsed != null) latestValueRef.current = parsed
  }, [value])

  const stop = useCallback(() => {
    activeRef.current = false
    if (timerRef.current != null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  useEffect(() => stop, [stop])

  const commit = useCallback(
    (next: number, button?: HTMLButtonElement | null) => {
      const clamped = clamp(next, min, max)
      latestValueRef.current = clamped
      onCommit?.(formatNumber(clamped))
      if (!reducedMotion) haptic(button ?? null, 'light')
    },
    [haptic, max, min, onCommit, reducedMotion],
  )

  const stepOnce = useCallback(
    (delta: number, button?: HTMLButtonElement | null) => {
      if (disabled || loading) return
      commit(latestValueRef.current + delta, button)
    },
    [commit, disabled, loading],
  )

  const start = useCallback(
    (button: HTMLButtonElement, delta: number) => {
      if (disabled || loading) return
      stop()
      activeRef.current = true
      stepOnce(delta, button)

      const tick = () => {
        if (!activeRef.current) return
        stepOnce(delta, button)
        timerRef.current = window.setTimeout(tick, TICK_INTERVAL)
      }

      timerRef.current = window.setTimeout(tick, HOLD_DELAY)
    },
    [disabled, loading, stepOnce, stop],
  )

  const current = numberFrom(value)
  const minValue = numberFrom(min)
  const maxValue = numberFrom(max)

  return useMemo(() => ({
    start,
    stop,
    stepOnce,
    commitValue: commit,
    decrementDisabled: Boolean(disabled || loading || (current != null && minValue != null && current <= minValue)),
    incrementDisabled: Boolean(disabled || loading || (current != null && maxValue != null && current >= maxValue)),
  }), [commit, current, disabled, loading, maxValue, minValue, start, stepOnce, stop])
}

export type StepperHold = ReturnType<typeof useStepperHold>
````

### `src/hooks/useTheme.ts`
````
import {useCallback, useEffect, useState} from 'react';
import {applyTheme, getStoredTheme, THEME_STORAGE_KEY, type ThemeMode} from '../theme/theme';

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>(getStoredTheme);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    applyTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }, [theme, setTheme]);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return {theme, setTheme, toggleTheme} as const;
}
````

### `src/hooks/useTrainingProgram.ts`
````
import { useTrainingProgram as useSharedTrainingProgram } from '@training/shared/hooks/useTrainingProgram'
import type { UseTrainingProgramOptions as SharedUseTrainingProgramOptions } from '@training/shared/hooks/useTrainingProgram'
import { saveUser } from '../utils/api'

type UseTrainingProgramOptions = Omit<SharedUseTrainingProgramOptions, 'saveUser'>

export function useTrainingProgram(options: UseTrainingProgramOptions) {
  return useSharedTrainingProgram({
    ...options,
    saveUser,
  })
}
````

### `src/hooks/useTrainingProgramV3.ts`
````
import {useTrainingProgramV3 as useSharedTrainingProgramV3} from '@training/shared/hooks/useTrainingProgramV3';
import type {UseTrainingProgramV3Options as SharedOptions} from '@training/shared/hooks/useTrainingProgramV3';
import {saveUser} from '../utils/api';

type UseTrainingProgramV3Options = Omit<SharedOptions, 'saveUser'>;

export function useTrainingProgramV3(options: UseTrainingProgramV3Options) {
  return useSharedTrainingProgramV3({
    ...options,
    saveUser,
  });
}
````

### `src/hooks/useURLState.ts`
````
import { useCallback, useSyncExternalStore } from 'react'

const URL_STATE_EVENT = 'urlstatechange'
const HISTORY_WRITE_INTERVAL_MS = 150

let replaceTimer: number | undefined
let lastReplaceAt = -HISTORY_WRITE_INTERVAL_MS

function getSearchSnapshot(): string {
  if (typeof window === 'undefined') return ''
  return window.location.search
}

function getServerSnapshot(): string {
  return ''
}

function subscribe(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener('popstate', onStoreChange)
  window.addEventListener(URL_STATE_EVENT, onStoreChange)
  return () => {
    window.removeEventListener('popstate', onStoreChange)
    window.removeEventListener(URL_STATE_EVENT, onStoreChange)
  }
}

function readParam<T extends string>(search: string, key: string): T | null {
  return new URLSearchParams(search).get(key) as T | null
}

function dispatchURLStateChange(): void {
  window.dispatchEvent(new Event(URL_STATE_EVENT))
}

function replaceStateThrottled(next: string): void {
  const now = performance.now()
  const delay = Math.max(0, HISTORY_WRITE_INTERVAL_MS - (now - lastReplaceAt))

  window.clearTimeout(replaceTimer)

  const write = () => {
    replaceTimer = undefined
    lastReplaceAt = performance.now()
    window.history.replaceState(null, '', next)
    dispatchURLStateChange()
  }

  if (delay === 0) {
    write()
    return
  }

  replaceTimer = window.setTimeout(write, delay)
}

function writeParam(key: string, value: string | null, push: boolean): void {
  if (typeof window === 'undefined') return

  const params = new URLSearchParams(window.location.search)
  if (value === null || value === '') {
    params.delete(key)
  } else {
    params.set(key, value)
  }

  const query = params.toString()
  const next = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`

  if (push) {
    window.clearTimeout(replaceTimer)
    replaceTimer = undefined
    window.history.pushState(null, '', next)
    dispatchURLStateChange()
    return
  }

  replaceStateThrottled(next)
}

export interface URLStateAPI<T extends string> {
  value: T | null
  setValue: (next: T | null) => void
  commitHistory: () => void
}

/**
 * Атомарно меняет несколько параметров поиска и будит подписчиков.
 * Нужен там, где два setValue подряд не работают: writeParam откладывает
 * replaceState, поэтому второй вызов читает ещё старый URL и первый теряется.
 */
export function navigateSearch(
  updates: Readonly<Record<string, string | null>>,
  push = false,
): void {
  if (typeof window === 'undefined') return

  const params = new URLSearchParams(window.location.search)
  for (const [key, value] of Object.entries(updates)) {
    if (value === null || value === '') params.delete(key)
    else params.set(key, value)
  }

  const query = params.toString()
  const next = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`

  if (push) {
    window.history.pushState(null, '', next)
  } else {
    window.history.replaceState(null, '', next)
  }
  dispatchURLStateChange()
}

export function useURLState<T extends string = string>(key: string): URLStateAPI<T> {
  const search = useSyncExternalStore(subscribe, getSearchSnapshot, getServerSnapshot)
  const value = readParam<T>(search, key)

  const setValue = useCallback(
    (next: T | null) => writeParam(key, next, false),
    [key],
  )

  const commitHistory = useCallback(() => {
    if (typeof window === 'undefined') return
    window.history.pushState(null, '', window.location.href)
    dispatchURLStateChange()
  }, [])

  return { value, setValue, commitHistory }
}
````

### `src/hooks/useViewportHeight.ts`
````
import { useCallback, useEffect, useState } from 'react'

function readViewportHeight(): number {
  if (typeof window === 'undefined') return 0
  return Math.round(window.visualViewport?.height ?? window.innerHeight)
}

export function useViewportHeight(): number {
  const [height, setHeight] = useState(readViewportHeight)

  const update = useCallback(() => {
    setHeight(readViewportHeight())
  }, [])

  useEffect(() => {
    const viewport = window.visualViewport
    const options: AddEventListenerOptions = { passive: true }
    if (viewport) {
      viewport.addEventListener('resize', update)
      viewport.addEventListener('scroll', update, options)
      return () => {
        viewport.removeEventListener('resize', update)
        viewport.removeEventListener('scroll', update, options)
      }
    }

    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  return height
}
````

### `src/hooks/useWillChange.ts`
````
import { useEffect, useRef } from 'react'

export function useWillChange<T extends HTMLElement>(
  properties: string[] = ['transform', 'opacity'],
) {
  const ref = useRef<T>(null)
  const value = properties.join(', ')

  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        element.style.willChange = value
        observer.unobserve(element)
      },
      { rootMargin: '50px' },
    )

    observer.observe(element)
    return () => {
      observer.disconnect()
      element.style.willChange = 'auto'
    }
  }, [value])

  return ref
}
````

### `src/lib/gsap/configureAppGsap.ts`
````
/** Browser GSAP defaults; no-op in Node test runs. */
let configured = false;

export function configureAppGsap(): void {
  if (configured) return;
  configured = true;
}

export function resetAppGsapForTests(): void {
  configured = false;
}
````

### `src/lib/scroll.ts`
````
type ScrollTarget = Element | Document | Window

export function addPassiveScroll(
  target: ScrollTarget,
  handler: (event: Event) => void,
  options: AddEventListenerOptions = { passive: true },
): () => void {
  target.addEventListener('scroll', handler, options)
  return () => target.removeEventListener('scroll', handler, options)
}
````

### `src/platform/detectPlatform.ts`
````
import type {ApiPlatform} from '@training/shared/config/api';

/** Web-only root — native shell archived in `_archive-non-web/`. */
export function isNativeShell(): boolean {
  return false;
}

export function getNativePlatform(): 'ios' | 'android' | null {
  return null;
}

export function resolveApiPlatform(): ApiPlatform {
  return 'web';
}
````

### `src/platform/initEruda.ts`
````
/**
 * Mobile web console (Eruda). Dev-only — production bundle must not load it.
 * In development: enable with ?eruda=1 or VITE_ERUDA=1. ?eruda=0 clears sticky flag.
 */
function shouldEnableEruda(): boolean {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('eruda') === '0') {
      localStorage.removeItem('eruda');
      return false;
    }
    if (params.get('eruda') === '1') {
      localStorage.setItem('eruda', '1');
      return true;
    }
  } catch {
    // ignore storage / URL errors
  }

  if (import.meta.env.VITE_ERUDA === '1') return true;

  try {
    return localStorage.getItem('eruda') === '1';
  } catch {
    return false;
  }
}

export async function initEruda(): Promise<void> {
  if (!import.meta.env.DEV) return;
  if (!shouldEnableEruda()) return;

  const {default: eruda} = await import('eruda');
  eruda.init();
}
````

### `src/platform/resolveApiBase.ts`
````
import {buildApiConfig} from '@training/shared/config/api';
import {resolveApiPlatform} from './detectPlatform';

/**
 * Resolves API base URL for web, Capacitor iOS/Android, and Electron.
 * Native shells require an absolute URL — set VITE_API_URL at build time.
 */
export function resolveApiBase(): string {
  const platform = resolveApiPlatform();
  const viteEnv = import.meta.env as Record<string, string | boolean | undefined>;

  const env: Record<string, string | undefined> = {
    VITE_API_URL: typeof viteEnv.VITE_API_URL === 'string' ? viteEnv.VITE_API_URL : undefined,
    VITE_API_ENV: typeof viteEnv.VITE_API_ENV === 'string' ? viteEnv.VITE_API_ENV : undefined,
    VITE_API_TIMEOUT_MS:
      typeof viteEnv.VITE_API_TIMEOUT_MS === 'string' ? viteEnv.VITE_API_TIMEOUT_MS : undefined,
    VITE_API_RETRY_COUNT:
      typeof viteEnv.VITE_API_RETRY_COUNT === 'string' ? viteEnv.VITE_API_RETRY_COUNT : undefined,
  };

  return buildApiConfig({
    platform,
    env,
    dev: import.meta.env.DEV,
  }).baseUrl;
}
````

### `src/screens/AuthScreen.tsx`
````
import {useEffect, useState} from 'react';
import {PremiumInput} from '../components/ui/PremiumInput';
import {Button} from '../components/ui/Button';
import {PasswordInput} from '../components/auth/PasswordInput';
import {AuthHeroDecor} from '../components/auth/AuthHeroDecor';
import {useKeyboardAvoid} from '../hooks/useKeyboardAvoid';
import {useReducedMotion} from '../hooks/useReducedMotion';
import {AUTH_CANVAS_COLOR, getStoredTheme, THEME_META_COLORS} from '../theme/theme';

const AUTH_PLAN_WEEKS = Array.from({length: 8}, (_, index) => index + 1);

export interface AuthScreenProps {
  authMode: 'login' | 'register';
  setAuthMode: (value: 'login' | 'register') => void;
  nameInput: string;
  setNameInput: (value: string) => void;
  passInput: string;
  setPassInput: (value: string) => void;
  pass2Input: string;
  setPass2Input: (value: string) => void;
  authError: string;
  setAuthError: (value: string) => void;
  authLoading: boolean;
  handleAuth: () => void;
}

export default function AuthScreen({
  authMode,
  setAuthMode,
  nameInput,
  setNameInput,
  passInput,
  setPassInput,
  pass2Input,
  setPass2Input,
  authError,
  setAuthError,
  authLoading,
  handleAuth,
}: AuthScreenProps) {
  const reduced = useReducedMotion();
  const {keyboardHeight} = useKeyboardAvoid();
  const [passHint, setPassHint] = useState<string | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('auth-open');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', AUTH_CANVAS_COLOR);
    return () => {
      html.classList.remove('auth-open');
      if (meta) meta.setAttribute('content', THEME_META_COLORS[getStoredTheme()]);
    };
  }, []);

  return (
    <main
      className="auth-screen"
      aria-label="Вход в тренировочный калькулятор"
      style={keyboardHeight > 0 ? {paddingBottom: keyboardHeight} : undefined}>
      <AuthHeroDecor reduced={reduced} />
      <div className="auth-stage">
        <div className={`auth-motion${reduced ? '' : ' auth-motion--enter'}`} aria-hidden="true">
          <div className="auth-motion__brand">Тренировочный калькулятор</div>
          <div className="auth-motion__timeline">
            {AUTH_PLAN_WEEKS.map(week => (
              <span className="auth-motion__week" key={week}>
                <span className="auth-motion__bar" />
                <span className="auth-motion__number">{week}</span>
              </span>
            ))}
          </div>
          <div className="auth-motion__caption">8 недель персонального плана</div>
        </div>

        <div className={`auth-card${reduced ? '' : ' auth-card--enter'}`}>
          <div className="auth-tabs">
            <button
              className={`auth-tab${authMode === 'login' ? ' auth-tab-active' : ''}`}
              onClick={() => {
                setAuthMode('login');
                setAuthError('');
                setPassHint(null);
              }}>
              Войти
            </button>
            <button
              className={`auth-tab${authMode === 'register' ? ' auth-tab-active' : ''}`}
              onClick={() => {
                setAuthMode('register');
                setAuthError('');
                setPassHint(null);
              }}>
              Регистрация
            </button>
          </div>

          <div className="auth-form">
            <PremiumInput
              id="auth-name"
              label="Имя пользователя"
              placeholder="Имя пользователя"
              lang="en"
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAuth()}
            />

            {authMode === 'register' ? (
              <PasswordInput
                id="auth-pass"
                label="Пароль"
                value={passInput}
                onChange={setPassInput}
                showStrength
                error={passHint ?? undefined}
                onBlurValidate={setPassHint}
                lang="en"
                autoComplete="new-password"
                onKeyDown={e => e.key === 'Enter' && handleAuth()}
              />
            ) : (
              <PremiumInput
                id="auth-pass"
                label="Пароль"
                type="password"
                placeholder="••••••"
                lang="en"
                autoComplete="current-password"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                value={passInput}
                onChange={e => setPassInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAuth()}
              />
            )}

            {authMode === 'register' && (
              <PasswordInput
                id="auth-pass2"
                label="Повтори пароль"
                value={pass2Input}
                onChange={setPass2Input}
                lang="en"
                autoComplete="new-password"
                onKeyDown={e => e.key === 'Enter' && handleAuth()}
              />
            )}

            {authError && (
              <div className="auth-error" role="alert">
                {authError}
              </div>
            )}

            <Button
              className="calc-test__submit auth-submit"
              onClick={handleAuth}
              disabled={authLoading}>
              {authLoading
                ? authMode === 'login'
                  ? 'Входим…'
                  : 'Создаём аккаунт…'
                : authMode === 'login'
                  ? 'Войти'
                  : 'Создать аккаунт'}
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
````

### `src/screens/CalculatorTab.tsx`
````
import {useEffect, useMemo, useRef, useState} from 'react';
import type {ProgramSettings, SavedExercise, UserData} from '../types';
import type {
  BillingStatus,
  CalculationHistoryItem,
} from '@training/shared/types/billing';
import {EXERCISES, EX_COUNT, TYPE_LABELS} from '../data/exercises';
import {calcWorkingWeight} from '../utils/calc';
import {
  applyProgressionPresetToPercent,
  applyProgressionPresetToScheme,
} from '@training/shared/program/progressionPresets';
import PeriodizationChart from '../components/PeriodizationChart';
import VolumeDonut from '../components/VolumeDonutLazy';
import {ExerciseDossier} from '../components/calculator/ExerciseDossier';
import {TestApproachSection} from '../components/calculator/TestApproachSection';
import {LockedCalculationResult} from '../components/calculator/LockedCalculationResult';
import {BillingPanel} from '../components/billing/BillingPanel';
import {PlateDiagram} from '../components/PlateDiagram';
import {SectionBlock, NoteBox} from '../components/SectionBlock';

import {Button} from '../components/ui/Button';
import {ResultCard} from '../components/ui/ResultCard';
import {useKeyboardAvoid} from '../hooks/useKeyboardAvoid';
import {getCalculationHistory} from '../utils/api';

export interface CalculatorTabProps {
  userData: UserData;
  programSettings: ProgramSettings;
  token: string;
  billingStatus: BillingStatus | null;
  billingLoading: boolean;
  billingError?: string | null;
  billingPolling: boolean;
  checkoutDisabled?: boolean;
  onCheckout: () => void;
  onRefreshBilling: () => void;
  selectedExercise: string;
  selectExercise: (key: string) => void;
  testWeight: string;
  setTestWeight: (value: string) => void;
  testBodyWeight: string;
  setTestBodyWeight: (value: string) => void;
  testExtraWeight: string;
  setTestExtraWeight: (value: string) => void;
  testReps: string;
  setTestReps: (value: string) => void;
  activeResult: SavedExercise | null;
  isCalculating?: boolean;
  calculateError?: string | null;
  pendingLockedResult?: boolean;
  handleCalculate: () => void;
  handleDelete: (key: string) => void;
  handleSelectSaved: (saved: SavedExercise) => void;
}

export default function CalculatorTab({
  userData,
  programSettings,
  token,
  billingStatus,
  billingLoading,
  billingError = null,
  billingPolling,
  checkoutDisabled = false,
  onCheckout,
  onRefreshBilling,
  selectedExercise,
  selectExercise,
  testWeight,
  setTestWeight,
  testBodyWeight,
  setTestBodyWeight,
  testExtraWeight,
  setTestExtraWeight,
  testReps,
  setTestReps,
  activeResult,
  isCalculating = false,
  calculateError = null,
  pendingLockedResult = false,
  handleCalculate,
  handleDelete,
  handleSelectSaved,
}: CalculatorTabProps) {
  const config = EXERCISES[activeResult?.exerciseKey || selectedExercise];
  const {keyboardHeight} = useKeyboardAvoid();
  const [history, setHistory] = useState<CalculationHistoryItem[]>([]);

  useEffect(() => {
    if (!token) return;
    void getCalculationHistory(token)
      .then(setHistory)
      .catch(() => setHistory([]));
  }, [token, userData.exercises.length, pendingLockedResult, activeResult?.exerciseKey]);

  const showResult = activeResult && !pendingLockedResult;

  return (
    <div className="ta-shell">
      <div className="ta-stack ta-stack--calc">
        <BillingPanel
          status={billingStatus}
          loading={billingLoading}
          errorMessage={billingError}
          isPolling={billingPolling}
          checkoutDisabled={checkoutDisabled}
          onCheckout={onCheckout}
          onRefresh={onRefreshBilling}
        />

        <TestApproachSection
          userData={userData}
          selectedExercise={selectedExercise}
          selectExercise={selectExercise}
          testWeight={testWeight}
          setTestWeight={setTestWeight}
          testBodyWeight={testBodyWeight}
          setTestBodyWeight={setTestBodyWeight}
          testExtraWeight={testExtraWeight}
          setTestExtraWeight={setTestExtraWeight}
          testReps={testReps}
          setTestReps={setTestReps}
          keyboardInsetPx={keyboardHeight}
          onCalculate={handleCalculate}
          isCalculating={isCalculating}
          calculateError={calculateError}
          freeRemaining={billingStatus?.premium ? null : (billingStatus?.remaining ?? null)}
          billingPremium={billingStatus?.premium ?? false}
        />

        {pendingLockedResult ? (
          <LockedCalculationResult onCheckout={onCheckout} checkoutDisabled={checkoutDisabled} />
        ) : null}

        {showResult && config ? (
          <CalculatorResultSection
            config={config}
            activeResult={activeResult}
            programSettings={programSettings}
          />
        ) : null}

        {userData.exercises.some(saved => EXERCISES[saved.exerciseKey]) ? (
          <SectionBlock
            num="03"
            title={`Сохранённые (${userData.exercises.filter(saved => EXERCISES[saved.exerciseKey]).length}/${EX_COUNT})`}
            variant="apple">
            <div className="ta-calc-saved-list">
              {userData.exercises.map(saved => {
                const ex = EXERCISES[saved.exerciseKey];
                if (!ex) return null;
                const isActive = activeResult?.exerciseKey === saved.exerciseKey;
                return (
                  <div
                    key={saved.exerciseKey}
                    className={`ta-calc-saved-card${isActive ? ' is-active' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => handleSelectSaved(saved)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectSaved(saved);
                      }
                    }}>
                    <div>
                      <div className="ta-calc-saved-card__name">{ex.name}</div>
                      <div className="ta-calc-saved-card__meta">
                        {saved.testWeight} кг × {saved.testReps} повт · {saved.date}
                      </div>
                    </div>
                    <div className="ta-calc-saved-card__actions">
                      <span className="ta-calc-saved-card__one-rm">{saved.oneRM} кг</span>
                      <Button
                        size="sm"
                        variant="danger"
                        aria-label={`Удалить ${ex.name}`}
                        onClick={e => {
                          e.stopPropagation();
                          handleDelete(saved.exerciseKey);
                        }}>
                        <span aria-hidden="true">×</span>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionBlock>
        ) : null}

        {history.length > 0 ? (
          <SectionBlock num="05" title="История расчётов" variant="apple">
            <ul className="ta-calc-history-list">
              {history.map(item => {
                const ex = EXERCISES[item.exerciseKey];
                if (!ex) return null;
                return (
                  <li key={item.id} className="ta-calc-history-list__item">
                    <span className="ta-calc-history-list__name">{ex.name}</span>
                    <span className="ta-calc-history-list__meta">
                      {item.testWeight} кг × {item.testReps} → {item.oneRM} кг
                    </span>
                  </li>
                );
              })}
            </ul>
          </SectionBlock>
        ) : null}

        <SectionBlock num="04" title="Распределение объёма" variant="apple">
          <VolumeDonut />
        </SectionBlock>

        <SectionBlock num="05" title="Карта стимула по мышцам" variant="apple">
          <ExerciseDossier selectedExercise={selectedExercise} />
        </SectionBlock>
      </div>
    </div>
  );
}

function CalculatorResultSection({
  config,
  activeResult,
  programSettings,
}: {
  config: NonNullable<(typeof EXERCISES)[string]>;
  activeResult: SavedExercise;
  programSettings: ProgramSettings;
}) {
  const resultRef = useRef<HTMLDivElement>(null);
  const activeKey = activeResult.exerciseKey;
  const shouldReduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!activeKey || !resultRef.current) return;
    resultRef.current.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'nearest',
    });
  }, [activeKey, shouldReduceMotion]);

  const weekRows = useMemo(
    () =>
      config.percentages.map((pct, i) => {
        const schemeBase = config.weekSchemes[i];
        const pctAdj = applyProgressionPresetToPercent(pct, programSettings.progressionPreset);
        const scheme = applyProgressionPresetToScheme(
          schemeBase.sets,
          schemeBase.reps,
          programSettings.progressionPreset,
        );
        const weight = calcWorkingWeight(activeResult.oneRM, pctAdj, config);
        return {weight, scheme, totalReps: scheme.sets * scheme.reps};
      }),
    [activeResult.oneRM, config, programSettings.progressionPreset],
  );
  const w1 = weekRows[0];
  const w8 = weekRows[weekRows.length - 1];

  return (
    <div ref={resultRef}>
      <SectionBlock num="02" title={`Прогрессия — ${config.name}`} variant="apple">
        <div className="insight">
          <strong>Объём снижается по мере роста весов</strong> — линейная волна с откатом на неделе
          5.
          {w1 && w8 && (
            <>
              <br />
              <br />
              Нед 1:{' '}
              <code>
                {w1.weight} кг · {w1.scheme.sets}×{w1.scheme.reps} = {w1.totalReps} повт
              </code>
              {' → '}
              Нед 8:{' '}
              <code>
                {w8.weight} кг · {w8.scheme.sets}×{w8.scheme.reps} = {w8.totalReps} повт
              </code>
              {'. Вес +'}
              <strong>{Math.round((w8.weight / w1.weight - 1) * 100)}%</strong>
              {', объём '}
              {w1.totalReps > w8.totalReps ? (
                <>
                  упал в <strong>{(w1.totalReps / w8.totalReps).toFixed(1)}×</strong>
                </>
              ) : (
                <>стабилен</>
              )}
              .
            </>
          )}
        </div>

        <ResultCard
          oneRM={activeResult.oneRM}
          ariaLabel={`Расчётный максимум ${activeResult.oneRM} кг. Тест ${activeResult.testWeight} кг на ${activeResult.testReps} повторений. ${TYPE_LABELS[config.type]}. Шаг ${config.step} кг. ${activeResult.date}.`}
          chips={[
            `Тест: ${activeResult.testWeight} кг × ${activeResult.testReps} повт`,
            TYPE_LABELS[config.type],
            `Шаг: ${config.step} кг`,
            activeResult.date,
          ]}
        />

        {!config.usesBodyWeight &&
        !config.isPullup &&
        (config.type === 'A' || config.type === 'B') ? (
          <PlateDiagram
            weight={activeResult.testWeight}
            barWeight={config.type === 'B' ? 10 : 20}
          />
        ) : null}

        <PeriodizationChart config={config} result={activeResult} />

        <NoteBox variant="apple">
          <strong>↺ Нед 5 — волновой откат:</strong> вес снижается, объём восстанавливается.
          &nbsp;·&nbsp; <strong>Жирный</strong> в «Схема» = отклонение от 4 подходов.
          <br />
          <br />
          <strong>Цвет объёма:</strong> <span className="vol-legend--high">оранжевый ≥28</span>
          &nbsp;·&nbsp;
          <span className="vol-legend--mid">серый 17–27</span>&nbsp;·&nbsp;
          <span className="vol-legend--low">красный ≤16</span>
        </NoteBox>
      </SectionBlock>
    </div>
  );
}
````

### `src/screens/JournalTab.tsx`
````
import {useState, useEffect, startTransition, useId, useRef} from 'react';
import '../styles/tabs/journal-tab.css';
import {SplitExercisePicker} from '../components/split/SplitExercisePicker.tsx';
import {JournalProgressChart} from '../components/journal/JournalProgressChart.tsx';
import {CycleComparison} from '../components/training/CycleComparison.tsx';
import '../styles/components/training/cycle-comparison.css';
import {JournalSessionEditor} from '../components/journal/JournalSessionEditor.tsx';
import {JournalSessionList} from '../components/journal/JournalSessionList.tsx';
import {useJournal} from '../hooks/useJournal.ts';
import {useURLState} from '../hooks/useURLState.ts';
import {saveUser} from '../utils/api.ts';
import type {UserData} from '../types';
import {isCatalogExerciseKey, getCatalogExercise} from '../data/exercises.ts';
import {SectionBlock, NoteBox} from '../components/SectionBlock.tsx';
import {ContextTheoryLink} from '../components/theory/ContextTheoryLink.tsx';

interface JournalTabProps {
  userData: UserData;
  setUserData: (value: UserData) => void;
  token: string;
  onSaveError?: (message: string) => void;
}

export function JournalTab({userData, setUserData, token, onSaveError}: JournalTabProps) {
  const exerciseState = useURLState('exercise');
  const exerciseKey =
    exerciseState.value && isCatalogExerciseKey(exerciseState.value)
      ? exerciseState.value
      : 'bench';
  const exercisePickerLabelId = useId();

  const [localError, setLocalError] = useState<string | null>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  const handleError = (message: string) => {
    setLocalError(message);
    if (onSaveError) onSaveError(message);
  };

  const journal = useJournal({
    userData,
    exerciseKey,
    setUserData,
    saveUser,
    token,
    onSaveError: handleError,
  });

  useEffect(() => {
    if (localError && errorRef.current) {
      errorRef.current.focus();
    }
  }, [localError]);

  const {cancelEdit, editingSessionId, saving} = journal;
  useEffect(() => {
    if (editingSessionId == null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cancelEdit();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [editingSessionId, cancelEdit]);

  const handleExerciseChange = (key: string) => {
    setLocalError(null);
    startTransition(() => {
      exerciseState.setValue(key);
    });
  };

  const dismissError = () => {
    if (localError) setLocalError(null);
  };

  const hasHistory = journal.history.length > 0;
  const exerciseName = getCatalogExercise(exerciseKey)?.name ?? exerciseKey;
  const editorTitle =
    editingSessionId && journal.editingSession?.date
      ? `Редактирование · ${exerciseName} · ${journal.editingSession.date}`
      : journal.draftSets.length > 0
        ? `${exerciseName} · ${journal.draftSets.length} подх.`
        : exerciseName;

  return (
    <div className="ta-shell">
      <main
        className={`ta-stack ta-stack--calc journal-tab-layout ${saving ? 'is-saving' : ''}`}
        aria-label="Журнал тренировок">
        {localError && (
          <div ref={errorRef} tabIndex={-1} className="journal-inline-error" role="alert">
            {localError}
          </div>
        )}

        {/* 01 Запись + 02 История — row on desktop, stack on mobile */}
        <div className="journal-top-row">
          <SectionBlock
            num="01"
            title={editorTitle}
            variant="apple"
            className="journal-editor-section"
            titleId="journal-editor-heading">
            <JournalSessionEditor
              draftSets={journal.draftSets}
              sessionNote={journal.sessionNote}
              saving={saving}
              isEditing={editingSessionId != null}
              editingDate={journal.editingSession?.date}
              onSessionNoteChange={value => {
                dismissError();
                journal.setSessionNote(value);
              }}
              onAddSet={() => {
                dismissError();
                journal.addDraftRow();
              }}
              onUpdateSet={(index, patch) => {
                dismissError();
                journal.updateDraftSet(index, patch);
              }}
              onRemoveSet={index => {
                dismissError();
                journal.removeDraftSet(index);
              }}
              onSave={() => {
                dismissError();
                void journal.saveSession();
              }}
              onCopyLast={journal.copyLastSession}
              onCancelEdit={() => cancelEdit()}
              hasHistory={hasHistory}
            />
          </SectionBlock>

          <SectionBlock
            num="02"
            title={hasHistory ? `История · ${journal.history.length}` : 'История'}
            variant="apple"
            className="journal-history-section"
            titleId="journal-history-heading">
            {hasHistory ? (
              <JournalSessionList
                sessions={journal.history}
                onEdit={journal.loadSessionIntoDraft}
                onDelete={id => void journal.deleteSession(id)}
              />
            ) : (
              <div className="journal-history-empty">
                <p className="journal-history-empty__text">Записей пока нет.</p>
                <p className="journal-history-empty__sub">Сохрани первый подход.</p>
              </div>
            )}
          </SectionBlock>
        </div>

        {/* Section 03: Trend and Picker */}
        <SectionBlock
          num="03"
          title="Тренд 1ПМ"
          variant="apple"
          className="journal-trend-section"
          titleId="journal-trend-title">
          <div className="journal-picker-block">
            <span id={exercisePickerLabelId} className="journal-picker-label">
              Упражнение
            </span>
            <SplitExercisePicker
              value={exerciseKey}
              onChange={handleExerciseChange}
              labelledBy={exercisePickerLabelId}
              showOneRM={false}
            />
          </div>

          <JournalProgressChart sessions={journal.history} />

          <CycleComparison
            sessions={journal.history}
            exerciseKey={exerciseKey}
          />

          <NoteBox variant="apple">
            <p className="journal-chart-note">
              <span className="calc-test__footnote-lead">Факт в зале.</span> Сохрани подходы с
              весом и повторениями — тренд строится по твоей реальной истории тренировок, а не по
              расчётному плану калькулятора.
            </p>
            <ContextTheoryLink chapterId="progression" className="journal-chart-theory-link">
              Как читать тренд 1ПМ →
            </ContextTheoryLink>
          </NoteBox>
        </SectionBlock>
      </main>
    </div>
  );
}
````

### `src/screens/ProgramSelectorScreen.tsx`
````
import {useState} from 'react';
import type {ActiveProgram, UserData} from '../types';
import {Button} from '../components/ui/Button';

interface ProgramSelectorScreenProps {
  userData: UserData;
  onSelect: (program: ActiveProgram) => void;
  onDismiss?: () => void;
}

export function ProgramSelectorScreen({userData, onSelect, onDismiss}: ProgramSelectorScreenProps) {
  const [selected, setSelected] = useState<ActiveProgram>(userData.activeProgram ?? '2.0');

  return (
    <div className="program-selector" role="dialog" aria-labelledby="program-selector-title">
      <div className="program-selector__panel">
        <h2 id="program-selector-title" className="program-selector__title">
          Выберите программу
        </h2>
        <p className="program-selector__lead">
          Можно сменить позже в панели пользователя. Прогресс каждого трека сохраняется отдельно.
        </p>

        <div className="program-selector__cards" role="radiogroup" aria-label="Тип прогрессии">
          <button
            type="button"
            role="radio"
            aria-checked={selected === '2.0'}
            className={`program-selector__card${selected === '2.0' ? ' program-selector__card--selected' : ''}`}
            onClick={() => setSelected('2.0')}>
            <span className="program-selector__badge">Рекомендуем начать здесь</span>
            <span className="program-selector__card-title">Оптимальная</span>
            <span className="program-selector__card-stats">8 недель · 3 дня · 12 упражнений</span>
            <span className="program-selector__card-desc">
              Проверенная волновая периодизация с калькулятором 1ПМ.
            </span>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={selected === '3.0'}
            className={`program-selector__card${selected === '3.0' ? ' program-selector__card--selected' : ''}`}
            onClick={() => setSelected('3.0')}>
            <span className="program-selector__card-title">На силу</span>
            <span className="program-selector__card-stats">16 недель · 4 дня · 20 упражнений</span>
            <span className="program-selector__card-desc">
              Brzycki, тестовые недели 4/8/12/16, расчёт весов после тестов.
            </span>
          </button>
        </div>

        <div className="program-selector__actions">
          <Button variant="primary" onClick={() => onSelect(selected)}>
            Продолжить
          </Button>
          {onDismiss ? (
            <Button variant="ghost" onClick={onDismiss}>
              Позже
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
````

### `src/screens/SplitConstructorTab.tsx`
````
import {useEffect} from 'react';
import {GlobalExerciseAdder} from '../components/split/GlobalExerciseAdder.tsx';
import '../styles/tabs/split-tab.css';
import {SplitPreview} from '../components/split/SplitPreview.tsx';
import {useSplitConstructor} from '../hooks/useSplitConstructor.ts';
import {getSplitPreset, createSplitFromPreset, PROGRAM_SPLIT_PRESET_ID} from '@training/shared/data/split-presets';
import {useURLState} from '../hooks/useURLState.ts';
import {saveUser} from '../utils/api.ts';
import type {UserData} from '../types';
import {SectionBlock} from '../components/SectionBlock';

interface SplitConstructorTabProps {
  userData: UserData;
  setUserData: (value: UserData) => void;
  token: string;
  onSaveError: (message: string) => void;
}

export function SplitConstructorTab({
  userData,
  setUserData,
  token,
  onSaveError,
}: SplitConstructorTabProps) {
  const splitState = useURLState('split');

  const constructor = useSplitConstructor({
    userData,
    setUserData,
    saveUser,
    token,
    initialSplitId: splitState.value,
    onSplitIdChange: id => splitState.setValue(id),
    onSaveError,
  });

  // Показываем сразу стандартный сплит (набор упражнений), если расчёт ещё не начат.
  useEffect(() => {
    if (constructor.activeCalculation) return;
    if (constructor.isDraftingNewSplit || constructor.isDraftingNewCalculation) return;
    const hasExercises = Object.values(constructor.draft.customExercisesByDay ?? {}).some(
      arr => Array.isArray(arr) && arr.length > 0,
    );
    if (hasExercises) return;
    const preset = getSplitPreset(PROGRAM_SPLIT_PRESET_ID);
    if (!preset) return;
    const split = createSplitFromPreset(preset, {name: 'Стандартный расчёт'});
    split.profileId = constructor.activeProfileId;
    constructor.updateDraft(split);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    constructor.activeCalculation,
    constructor.isDraftingNewSplit,
    constructor.isDraftingNewCalculation,
    constructor.draft.customExercisesByDay,
    constructor.activeProfileId,
    constructor.updateDraft,
  ]);

  const calcAnchored = Boolean(
    constructor.activeCalculation &&
    constructor.activeCalculation.id === userData.activeSplitCalculationId,
  );
  const showWorkSections = true;


  const editorExercises = constructor.previewExercises;

  const handleOneRMChange = (
    exerciseKey: string,
    oneRM: number,
    testWeight?: number,
    testReps?: number,
    bodyWeight?: number,
  ) => {
    if (calcAnchored || constructor.isDraftingNewCalculation) {
      constructor.setCalculationExerciseOneRM(exerciseKey, oneRM, testWeight, testReps, bodyWeight);
      return;
    }
    constructor.setExerciseOneRM(exerciseKey, oneRM, testWeight, testReps, bodyWeight);
  };

  const calculateLabel = constructor.isEditingCalculation
    ? 'Пересчитать и обновить'
    : constructor.calculations.length > 0
      ? 'Сохранить новый расчёт'
      : 'Сохранить и рассчитать план';

  return (
    <div className="ta-shell ta-shell--split">
      <main className="ta-stack" aria-label="Конструктор расчёта">
        {/* База силовых профиля скрыта: расчёт = сплит, веса вводятся в расчёте. */}

        {/* Меню расчётов вынесено в отдельный экран (view=calculations); здесь — только конструктор расчёта. */}


        {showWorkSections ? (
          <>
            <SectionBlock num="01" title="Конструктор сплита" variant="apple">
              <div className="split-days-inline">
                <span className="split-days-inline__label">Дней в неделю</span>
                <div className="split-segment" role="radiogroup" aria-label="Дней в неделю">
                  {([2, 3, 4] as const).map(days => (
                    <button
                      key={days}
                      type="button"
                      role="radio"
                      className="split-segment__btn"
                      aria-checked={constructor.draft.daysPerWeek === days}
                      onClick={() => constructor.setDaysPerWeek(days)}>
                      {days} дня
                    </button>
                  ))}
                </div>
              </div>

              {/* Распределение по дням показывается в превью сплита ниже. */}

              <GlobalExerciseAdder
                title=""
                savedExercises={editorExercises}
                daysPerWeek={constructor.draft.daysPerWeek}
                onAddExercise={constructor.addExerciseToDay}
                onPairExercise={(a, b, day) => constructor.setExercisePair(a, day, b)}
                onOneRMChange={handleOneRMChange}
              />

              <div className="split-calculate-container">
                <button
                  type="button"
                  className="btn calc-test__submit"
                  onClick={() => void constructor.calculateSplit()}>
                  {calculateLabel}
                </button>
              </div>
            </SectionBlock>

            <SectionBlock num="02" title="Превью сплита" variant="apple">
              <SplitPreview
                split={constructor.previewSplit}
                previewWeek={constructor.previewWeek}
                dayPreviews={constructor.dayPreviews}
                onWeekChange={constructor.setPreviewWeek}
                onToggleWeekDone={
                  constructor.activeCalculation
                    ? constructor.toggleCompletedWeek
                    : (() => {}) as (week: number) => void
                }
                onToggleDayDone={
                  constructor.activeCalculation
                    ? constructor.toggleCompletedDay
                    : (() => {}) as (week: number, day: 1 | 2 | 3 | 4) => void
                }
                onFixedWeightChange={constructor.activeCalculation ? constructor.setFixedWeight : undefined}
                onSetModeChange={(day, blockId, mode, cluster) =>
                  constructor.setBlockSetMode(day, blockId, mode, cluster)
                }
                onRemoveExercise={(exerciseKey, dayNumber) =>
                  constructor.removeExercise(exerciseKey, dayNumber as 1 | 2 | 3 | 4)
                }
              />
            </SectionBlock>
          </>
        ) : null}
      </main>
    </div>
  );
}````

### `src/screens/SplitTab.tsx`
````
import {lazy, Suspense, useEffect} from 'react';
import {useURLState, navigateSearch} from '../hooks/useURLState';
import {TabPanelFallback} from '../components/app/TabPanelFallback';
import '../styles/tabs/split-tab.css';
import '../styles/components/training/training-nav.css';
import type {ProgramSettings, UserData} from '../types';
import type {CalculatorTabProps} from './CalculatorTab';
import {TrainingPageHeader} from '../components/training/hub/TrainingPageHeader';
import {TrainingCalculationsSection} from '../components/training/hub/TrainingCalculationsSection';
import {saveUser} from '../utils/api';

const TrainingTabContainer = lazy(() => import('../components/app/TrainingTabContainer'));
const SplitConstructorTab = lazy(() =>
  import('./SplitConstructorTab').then(module => ({default: module.SplitConstructorTab})),
);
const CalculatorTab = lazy(() =>
  import('./CalculatorTab').then(module => ({default: module.default})),
);
const StrengthBasePage = lazy(() =>
  import('../components/training/hub/StrengthBasePage').then(module => ({default: module.StrengthBasePage})),
);
const CalculationsPage = lazy(() =>
  import('../components/training/hub/CalculationsPage').then(module => ({default: module.CalculationsPage})),
);

type SplitView = 'program' | 'base' | 'calculations' | 'constructor' | 'breakdown';

function normalizeView(value: string | null): SplitView {
  if (value === 'base' || value === 'calculations' || value === 'constructor' || value === 'breakdown') {
    return value;
  }
  if (value === 'program') {
    return 'program';
  }
  // По умолчанию — сплит (конструктор/распределение по дням); тренировка дня свёрнута.
  return 'constructor';
}

interface SplitTabProps {
  userData: UserData;
  token: string;
  setUserData: (value: UserData) => void;
  setTrainingUserData: (value: UserData | null) => void;
  onSaveError: (message: string) => void;
  onGoCalculator: () => void;
  programSubtitle?: string;
  programSettings: ProgramSettings;
  calculator: Omit<CalculatorTabProps, 'userData' | 'programSettings'>;
}

export function SplitTab({
  userData,
  token,
  setUserData,
  setTrainingUserData,
  onSaveError,
  onGoCalculator,
  programSubtitle,
  programSettings,
  calculator,
}: SplitTabProps) {
  const viewState = useURLState<SplitView>('view');
  const view = normalizeView(viewState.value);

  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
  }, [view]);

  const go = (next: SplitView) => {
    navigateSearch({view: next === 'program' ? 'program' : next});
  };

  const headerConfig: Record<Exclude<SplitView, 'program'>, {title: string; backLabel: string; onBack: () => void}> = {
    base: {title: 'База силовых', backLabel: 'Назад', onBack: () => go('program')},
    calculations: {title: 'Расчёты', backLabel: 'Назад', onBack: () => go('program')},
    constructor: {title: 'Конструктор расчёта', backLabel: 'Назад', onBack: () => go('calculations')},
    breakdown: {title: 'Разбор', backLabel: 'Назад', onBack: () => go('program')},
  };
  const cfg = view === 'program' ? null : headerConfig[view];

  function handleSelectCalculation(id: string) {
    const calculation = (userData.splitCalculations ?? []).find(entry => entry.id === id);
    if (!calculation) return;

    const nextSplit = calculation.split;
    const hasSplit = (userData.splits ?? []).some(entry => entry.id === nextSplit.id);
    const splits = hasSplit
      ? (userData.splits ?? []).map(entry => (entry.id === nextSplit.id ? nextSplit : entry))
      : [...(userData.splits ?? []), nextSplit];

    const updated: UserData = {
      ...userData,
      splits,
      activeSplitId: nextSplit.id,
      activeSplitCalculationId: calculation.id,
    };
    setUserData(updated);
    void saveUser(updated, token);
  }

  function handleDeleteCalculation(id: string) {
    const updated: UserData = {
      ...userData,
      splitCalculations: (userData.splitCalculations ?? []).filter(entry => entry.id !== id),
      activeSplitCalculationId:
        userData.activeSplitCalculationId === id ? null : userData.activeSplitCalculationId,
    };
    setUserData(updated);
    void saveUser(updated, token);
  }

  const calcProps = {...calculator, userData, programSettings};

  return (
    <div className="split-tab">
      {cfg ? (
        <TrainingPageHeader
          title={cfg.title}
          backLabel={cfg.backLabel}
          onBack={cfg.onBack}
          trailing={
            view === 'constructor' ? (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => go('program')}>
                Тренировка дня
              </button>
            ) : undefined
          }
        />
      ) : null}

      {view === 'program' ? (
        <div className="split-tab__day-workout">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => go('constructor')}>
            К сплиту
          </button>
        </div>
      ) : null}

      <div key={view} className="training-page-view training-page-view--forward">
        <Suspense fallback={<TabPanelFallback tab="split" />}>
          {view === 'program' ? (
            <div className="training-page">
              <TrainingTabContainer
                userData={userData}
                token={token}
                setUserData={setTrainingUserData}
                onGoCalculator={onGoCalculator}
                programSubtitle={programSubtitle}
                extraSections={
                  <TrainingCalculationsSection
                    userData={userData}
                    onSelect={handleSelectCalculation}
                    onDelete={handleDeleteCalculation}
                    onCreate={() => go('constructor')}
                    onOpenBase={() => go('base')}
                    onOpenBreakdown={() => go('breakdown')}
                  />
                }
              />
            </div>
          ) : view === 'base' ? (
            <StrengthBasePage
              userData={userData}
              setUserData={setUserData}
              token={token}
              onSaveError={onSaveError}
            />
          ) : view === 'calculations' ? (
            <CalculationsPage
              userData={userData}
              setUserData={setUserData}
              token={token}
              onSaveError={onSaveError}
              onOpenWorkout={() => go('program')}
              onOpenConstructor={() => go('constructor')}
            />
          ) : view === 'breakdown' ? (
            <CalculatorTab {...calcProps} />
          ) : (
            <SplitConstructorTab
              userData={userData}
              setUserData={setUserData}
              token={token}
              onSaveError={onSaveError}
            />
          )}
        </Suspense>
      </div>
    </div>
  );
}
````

### `src/screens/TrainingTab.tsx`
````
import type {Block, TrainingDayDef, TrainingPreferences, UserData} from '../types';

import type {TrainingExerciseRow} from '../utils/training';
import TrainingStateRouter from '../components/training/TrainingStateRouter';
import {deriveTrainingState} from '../components/training/trainingState';

export interface TrainingTabProps {
  userData: UserData;
  allSaved: boolean;
  missingExercises: string[];
  completedSessions: number;
  currentDayIdx: number;
  currentWeekIdx: number;
  programDone: boolean;
  nextSessions: number;
  nextDayIdx: number;
  nextWeekIdx: number;
  isMicrocycleBreak: boolean;
  completedMicrocycle: number;
  currentTrainingExercises: TrainingExerciseRow[];
  nextTrainingExercises: TrainingExerciseRow[];
  handleComplete: () => void;
  handleReset: () => void;
  setRestDismissed: (value: boolean) => void;
  onGoCalculator: () => void;
  trainingPreferences: TrainingPreferences;
  updateTrainingPreferences: (patch: Partial<TrainingPreferences>) => void;
  totalSessions?: number;
  trainingDays?: TrainingDayDef[];
  programSubtitle?: string;
  currentBlocks?: Block[];
  nextBlocks?: Block[];
  onSetModeChange?: (dayNumber: number, blockId: string, setMode: 'linear' | 'pyramid' | 'cluster', cluster?: {miniReps: number; intraRestSec: number}) => void;
}

export default function TrainingTab(props: TrainingTabProps) {
  const state = deriveTrainingState({
    allSaved: props.allSaved,
    missingExercises: props.missingExercises,
    programDone: props.programDone,
    isMicrocycleBreak: props.isMicrocycleBreak,
    completedSessions: props.completedSessions,
    completedMicrocycle: props.completedMicrocycle,
    currentDayIdx: props.currentDayIdx,
    currentWeekIdx: props.currentWeekIdx,
    currentTrainingExercises: props.currentTrainingExercises,
    nextSessions: props.nextSessions,
    nextDayIdx: props.nextDayIdx,
    nextWeekIdx: props.nextWeekIdx,
    nextTrainingExercises: props.nextTrainingExercises,
  });

  return (
    <TrainingStateRouter
      state={state}
      totalSessions={props.totalSessions}
      trainingDays={props.trainingDays}
      trainingPreferences={props.trainingPreferences}
      currentBlocks={props.currentBlocks}
      nextBlocks={props.nextBlocks}
      handlers={{
        onGoCalculator: props.onGoCalculator,
        onComplete: props.handleComplete,
        onDismissBreak: () => props.setRestDismissed(true),
        onReset: props.handleReset,
        onPreferencesChange: props.updateTrainingPreferences,
        onSetModeChange: props.onSetModeChange,
      }}
    />
  );
}
````

### `src/styles/animations.css`
````
/* === Scroll-reveal / stagger tokens ===
 * Core easings (--ease-out, --ease-in-out, --ease-micro) live in variables.css.
 * Only the extra-long reveal durations and layout-specific values are defined here.
 */
:root {
  --dur-fast: var(--duration-short); /* 250ms */
  --dur-medium: var(--duration-long); /* 600ms */
  --dur-slow: 800ms;
  --dur-slower: 1200ms;

  /* Aliases kept so existing rules keep working without churn */
  --ease-reveal: var(--ease-out);
  --ease-standard: var(--ease-in-out);

  --reveal-offset-y: 24px;
  --stagger-base-delay: 80ms;
}

/* === RevealSection === */
.reveal-section {
  opacity: 0;
  transform: translate3d(0, var(--reveal-offset-y), 0);
  transition:
    opacity var(--dur-slow) var(--ease-reveal),
    transform var(--dur-slow) var(--ease-reveal);
}

.reveal-section.is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

/* === StaggerGrid === */
.stagger-grid > * {
  opacity: 0;
  transform: translate3d(0, 20px, 0);
  transition:
    opacity var(--dur-medium) var(--ease-reveal),
    transform var(--dur-medium) var(--ease-reveal);
}

.stagger-grid.is-visible > * {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

.stagger-grid.is-visible > *:nth-child(1) {
  transition-delay: 0ms;
}
.stagger-grid.is-visible > *:nth-child(2) {
  transition-delay: calc(var(--stagger-base-delay) * 1);
}
.stagger-grid.is-visible > *:nth-child(3) {
  transition-delay: calc(var(--stagger-base-delay) * 2);
}
.stagger-grid.is-visible > *:nth-child(4) {
  transition-delay: calc(var(--stagger-base-delay) * 3);
}
.stagger-grid.is-visible > *:nth-child(5) {
  transition-delay: calc(var(--stagger-base-delay) * 4);
}
.stagger-grid.is-visible > *:nth-child(6) {
  transition-delay: calc(var(--stagger-base-delay) * 5);
}
.stagger-grid.is-visible > *:nth-child(7) {
  transition-delay: calc(var(--stagger-base-delay) * 6);
}
.stagger-grid.is-visible > *:nth-child(8) {
  transition-delay: calc(var(--stagger-base-delay) * 7);
}
.stagger-grid.is-visible > *:nth-child(9) {
  transition-delay: calc(var(--stagger-base-delay) * 8);
}
.stagger-grid.is-visible > *:nth-child(n + 10) {
  transition-delay: calc(var(--stagger-base-delay) * 9);
}

/* === TimelineConnector === */
.timeline-connector {
  position: relative;
  padding-left: 32px;
}

.timeline-connector::before {
  content: '';
  position: absolute;
  left: 10px;
  top: 8px;
  bottom: 8px;
  width: 2px;
  background: var(--timeline-gradient, linear-gradient(to bottom, #ffb020, #5ba4ff, #3affb8));
  transform: scaleY(0);
  transform-origin: top;
  transition: transform var(--dur-slower) var(--ease-reveal);
}

.timeline-connector.is-visible::before {
  transform: scaleY(1);
}

/* Timeline step */
.timeline-step {
  position: relative;
  padding: 0 0 24px 20px;
}

.timeline-step:last-child {
  padding-bottom: 0;
}

.timeline-dot {
  position: absolute;
  left: -26px;
  top: 4px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--text) 8%, transparent);
}

/* === Hover micro-interactions === */
.reveal-card {
  transition:
    transform var(--dur-fast) var(--ease-micro),
    box-shadow var(--dur-fast) var(--ease-standard);
}

.reveal-card:hover {
  transform: translate3d(0, -4px, 0);
  box-shadow:
    0 12px 24px rgba(0, 0, 0, 0.25),
    0 0 0 1px color-mix(in srgb, var(--text) 5%, transparent);
}

/* === Reduced motion === */
@media (prefers-reduced-motion: reduce) {
  .reveal-section,
  .stagger-grid > *,
  .timeline-connector::before,
  .reveal-card {
    transition: none !important;
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
````

### `src/styles/base/app-root.css`
````
/**
 * Web app root shell layout — replaces Ionic IonApp scroll/layout overrides.
 */

:root {
  --app-safe-area-top: var(--sat, env(safe-area-inset-top, 0px));
  --app-safe-area-bottom: var(--sab, env(safe-area-inset-bottom, 0px));
  --app-safe-area-left: var(--sal, env(safe-area-inset-left, 0px));
  --app-safe-area-right: var(--sar, env(safe-area-inset-right, 0px));
}

/*
 * AppShell uses document scroll + sticky tab nav — not a nested scroll container.
 * Keep html/body/#root as a flex column with visible overflow for the tab bar.
 */
html {
  height: auto;
  min-height: var(--app-min-height, 100%);
  display: flex;
  flex-direction: column;
  background: var(--bg);
}

body {
  position: static;
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  overflow-x: hidden;
  overflow-y: auto;
  height: auto;
  max-height: none;
  width: 100%;
  transform: none;
  min-height: var(--app-min-height, 100%);
  background: var(--bg);
}

#root {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: var(--app-min-height, 100%);
  background: transparent;
}

.app-root {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  contain: none;
  width: 100%;
  height: auto;
  min-height: var(--app-content-min-height, calc(var(--app-min-height, 100%) - 112px));
  overflow: visible;
  inset: unset;
  left: unset;
  right: unset;
  top: unset;
  bottom: unset;
  z-index: auto;
  justify-content: flex-start;
  background: transparent;
}

.app-root > .app-shell,
.app-root > .auth-screen {
  flex: 1 1 auto;
  width: 100%;
}

/* Auth is full-bleed; form width is constrained in auth.css (.auth-stage) */
.app-root > .auth-screen {
  max-width: none;
}

@media (prefers-reduced-motion: reduce) {
  .app-root {
    animation: none !important;
    transition: none !important;
  }
}
````

### `src/styles/base/ios-adaptation.css`
````
/* iOS Safari / iPhone layout and typography baseline */

:root {
  --font-system:
    -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', system-ui, sans-serif;
  --type-12: 12px;
  --type-14: 14px;
  --type-16: 16px;
  --type-18: 18px;
  --type-20: 20px;
  --type-24: 24px;
  --type-32: 32px;
  --type-48: 48px;
  /* Numeric typography — canon: td.w-kg in progression table */
  --training-weight-font: var(--font-system);
  --training-weight-size: var(--type-12);
  --training-weight-weight: 600;
  --training-weight-spacing: normal;
  --training-weight-numeric: tabular-nums;
  /* Aliases for .u-num utility */
  --type-num-family: var(--training-weight-font);
  --type-num-size: var(--training-weight-size);
  --type-num-weight: var(--training-weight-weight);
  --type-num-spacing: var(--training-weight-spacing);
  --type-num-variant: var(--training-weight-numeric);
  --app-min-height: 100vh;
  --keyboard-inset: 0px;
  --root-padding-block-start: max(56px, calc(var(--sat) + 24px));
  --root-padding-block-end: max(56px, var(--sab));
  --root-padding-block: calc(var(--root-padding-block-start) + var(--root-padding-block-end));
  --app-content-min-height: calc(var(--app-min-height) - var(--root-padding-block));
}

@supports (height: 100svh) {
  :root {
    --app-min-height: max(100vh, 100svh);
  }
}

@supports (height: 100dvh) {
  :root {
    --app-min-height: max(100vh, 100svh, 100dvh);
  }
}

html {
  scroll-behavior: smooth;
  overscroll-behavior-y: none; /* iOS-SAFARI: reduce rubber-band conflicts with sticky chrome */
  scroll-padding-top: calc(var(--sat, env(safe-area-inset-top, 0px)) + 72px);
}

body {
  min-height: var(--app-min-height);
}

/* Weight/rep/1RM numbers — system sans + tabular-nums, never monospace */
.u-num {
  font-family: var(--type-num-family);
  font-variant-numeric: var(--type-num-variant);
  font-weight: var(--type-num-weight);
  letter-spacing: var(--type-num-spacing);
}

@supports (padding: env(safe-area-inset-top)) {
  #root {
    padding-top: var(--root-padding-block-start);
    padding-right: max(24px, env(safe-area-inset-right));
    padding-bottom: var(--root-padding-block-end);
    padding-left: max(24px, env(safe-area-inset-left));
  }

  /* Fixed bottom TabNav owns safe-area — don't double-pad #root under the dock */
  #root:has(.app-shell) {
    padding-bottom: 0;
  }
}

.app-shell {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  min-height: calc(var(--app-min-height) - var(--keyboard-inset));
  min-width: 0;
  position: relative;
  top: 0;
  left: 0;
  width: 100%;
  max-width: none;
  overflow-x: clip;
  z-index: 1;
  isolation: isolate; /* ensure background layer stays behind content */
}

.app-shell > :not(.app-ambient-bg):not(.theme-toggle):not(.app-dock) {
  position: relative;
  z-index: 1;
}

/* Gradient orbs removed — AppAmbientBackground + auth-style statue carry atmosphere */

.app-shell__nav {
  position: sticky;
  top: max(var(--space-2), var(--sat));
  z-index: 30;
  flex-shrink: 0;
  transform: translateZ(0);
  overscroll-behavior: contain;
  width: 100%;
  background: color-mix(in srgb, var(--bg, #0a0a0b) 88%, transparent);
  backdrop-filter: blur(var(--glass-blur-chrome));
  -webkit-backdrop-filter: blur(var(--glass-blur-chrome));
}

.app-shell__main {
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;
  /* Horizontal padding stays 0: full-bleed shell. Bare headers like
     .training-progress carry their own 16px gutter (app-layout.css). */
}

/* iPhone / narrow — fixed bottom tab bar (iOS-style). Etalon: memory-bank/reference/mobile-tab-nav-background-standard.md
 *
 * Why high specificity: app-layout `.tab-bar.ta-mode-nav { padding: 0; background: transparent }`
 * loads later and must NOT wipe safe-area padding or glass fill — otherwise the bar floats
 * above the home-indicator gap and content shows through below the chrome.
 *
 * Safe-area is padding INSIDE the bar (bottom: 0 flush to physical screen). Never offset with
 * bottom: var(--sab) — that doubles the inset on iOS / in-app WebViews.
 */
@media (max-width: 899px) {
  /*
   * Phone + tablet (≤899): full-bleed content shell.
   * Laptop/desktop (≥900) keeps framed #root gutters + section inset.
   * Why: side gutters look fine on laptop but steal usable width for steppers/forms.
   */
  :root {
    --section-inset-inline: 0px;
  }

  #root:has(.app-shell) {
    padding-left: max(0px, var(--sal));
    padding-right: max(0px, var(--sar));
    padding-bottom: 0;
  }

  .app-shell > nav.tab-bar.ta-mode-nav.app-shell__nav {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    top: auto;
    z-index: 50;
    margin: 0;
    width: 100%;
    max-width: none;
    overflow: visible;
    transform: translateZ(0);
    /* Home indicator / notch — inside the frosted chrome, not as a bottom offset */
    padding-top: var(--space-2);
    padding-left: max(var(--space-1), var(--sal));
    padding-right: max(var(--space-1), var(--sar));
    padding-bottom: max(var(--space-2), var(--sab));
    border-radius: 0;
    background: var(--glass-bg);
    border: none;
    border-top: var(--border-width-hairline) solid var(--glass-border);
    box-shadow: var(--glass-shadow-lift, none);
    backdrop-filter: blur(var(--glass-blur));
    -webkit-backdrop-filter: blur(var(--glass-blur));
  }

  .app-shell__main {
    /* Tab row (~64px) + chrome pad + safe-area so last cards clear the dock */
    padding-bottom: calc(72px + max(var(--space-3), var(--sab)) + var(--space-2));
  }

  .app-toast {
    bottom: calc(72px + max(var(--space-2), var(--sab)));
  }
}

/* Desktop — tab nav between user bar and content */
@media (min-width: 900px) {
  .app-hero-container {
    order: 1;
  }

  .user-bar {
    order: 2;
  }

  .app-shell__nav {
    order: 3;
  }

  .app-shell__main {
    order: 4;
    padding-bottom: 0;
  }
}

.app-toast {
  position: sticky;
  bottom: max(16px, calc(var(--sab) + 8px));
  z-index: 40;
  align-self: flex-end;
  margin: 0;
  margin-top: auto;
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  background: var(--surface-raised);
  border: var(--border-width) solid var(--red);
  color: var(--toast-error-text, #ffdede);
  font-size: var(--type-14);
  font-weight: 500;
  line-height: 20px;
  box-shadow: var(--shadow-layered);
  max-width: min(100%, 360px);
}

@media (max-width: 600px) {
  :root {
    --root-padding-block-start: max(24px, calc(var(--sat) + 16px));
    --root-padding-block-end: max(24px, calc(var(--sab) + var(--keyboard-inset)));
    --root-padding-block: calc(var(--root-padding-block-start) + var(--root-padding-block-end));
    --app-content-min-height: calc(var(--app-min-height) - var(--root-padding-block));
  }

  #root {
    padding-top: var(--root-padding-block-start);
    padding-bottom: var(--root-padding-block-end);
  }

  /* Fixed TabNav owns the bottom dock — avoid double inset under the bar */
  #root:has(.app-shell) {
    padding-bottom: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
````

### `src/styles/base/light-theme.css`
````
/* Light theme overrides */
html[data-theme='light'] {
  color-scheme: light;
  --bg: #fafafa;
  --surface: #ffffff;
  --surface-raised: #f5f5f5;
  --card: #ffffff;
  --border: rgba(0, 0, 0, 0.08);
  --border-subtle: rgba(0, 0, 0, 0.04);
  --border-strong: rgba(0, 0, 0, 0.12);
  --text: #1a1a1a;
  --text-secondary: #6b6b6b;
  --text-strong: #0a0a0a;
  --text-soft: #4a4a4a;
  --text-placeholder: #9e9e9e;
  --text-muted: #9e9e9e;
  --text-inverse: #ffffff;
  --muted: #9e9e9e;
  /* Peak amber — primary CTAs app-wide (calc / split / journal / .btn) */
  --accent: #ffb020;
  --accent-text: #c98900;
  --accent-hover: #e8a84a;
  --accent-fg: #0a0a0b;
  --accent-dim: rgba(255, 176, 32, 0.12);
  --accent-soft: #e8a84a;
  --accent-peach: #d4a574;
  --accent-subtle: rgba(255, 176, 32, 0.1);

  /* Hero light-theme per-tab accents */
  --hero-accent-light: #d97706;
  --hero-accent-light-soft: #fbbf24;
  --hero-accent-light-theory: #3b82f6;
  --hero-accent-light-theory-soft: #93c5fd;
  --hero-accent-light-training: #0d9488;
  --hero-accent-light-training-soft: #5eead4;
  --hero-accent-light-split: #9333ea;
  --hero-accent-light-split-soft: #d8b4fe;
  --hero-accent-light-journal: #e11d48;
  --hero-accent-light-journal-soft: #fda4af;
  --color-accent: var(--accent);
  --color-accent-hover: var(--accent-hover);
  --red: #dc2626;
  --green: #16a34a;
  --blue: #2563eb;
  --orange: #ea580c;
  --yellow: #ca8a04;
  --insight-bg: #fef9e8;
  --insight-border: #fde68a;
  --insight-text: #92400e;
  --insight-muted: #a16207;
  --insight-strong: #78350f;
  --insight-code-bg: #fef3c7;
  --deload-bg: #ecfdf5;
  --deload-border: #bbf7d0;
  --overlay: rgba(0, 0, 0, 0.02);
  --overlay-hover: rgba(0, 0, 0, 0.04);
  --overlay-active: rgba(0, 0, 0, 0.06);
  --overlay-subtle: var(--overlay);
  --overlay-soft: var(--overlay-hover);
  --overlay-medium: var(--overlay-active);
  --highlight-inset: color-mix(in srgb, var(--text-strong) 4%, transparent);
  --highlight-inset-soft: color-mix(in srgb, var(--text-strong) 3%, transparent);
  --highlight-inset-mid: color-mix(in srgb, var(--text-strong) 8%, transparent);
  --highlight-inset-strong: color-mix(in srgb, var(--text-strong) 14%, transparent);
  --focus-ring: 0 0 0 2px var(--accent-text), 0 0 0 4px rgba(255, 176, 32, 0.22);
  --shadow-1: 0 1px 2px rgba(0, 0, 0, 0.08);
  --shadow-2: 0 4px 12px rgba(0, 0, 0, 0.12);
  --shadow-3: 0 16px 32px rgba(0, 0, 0, 0.16);
  --shadow-layered: var(--shadow-1), var(--shadow-2), var(--shadow-3);

  /* Same lift as Theory chapter-panel — soft multi-layer on light canvas */
  --section-elevation: 0 8px 24px rgba(0, 0, 0, 0.2), 0 16px 48px rgba(0, 0, 0, 0.3);
  --section-radius: var(--glass-radius-inner);

  /* Theory palette */
  --theory-bg: #fafafa;
  --theory-surface: #f5f5f5;
  --theory-card: #ffffff;
  --theory-border: #e5e5e5;
  --theory-border-strong: #d4d4d4;
  --theory-text: #1a1a1a;
  --theory-muted: #6b6b6b;
  --theory-accent: #ffb020;
  --theory-accent-soft: rgba(255, 176, 32, 0.1);
  --theory-accent-border: rgba(255, 176, 32, 0.28);

  /* Theory Apple (ta) palette */
  --ta-bg: #fafafa;
  --ta-surface: #f5f5f5;
  --ta-surface-2: #ffffff;
  --ta-border: rgba(0, 0, 0, 0.08);
  --ta-border-strong: rgba(0, 0, 0, 0.12);
  --ta-text: #1a1a1a;
  --ta-text-muted: #6b6b6b;
  --ta-text-dim: #9e9e9e;

  --ta-shadow-soft: 0 24px 60px -28px rgba(0, 0, 0, 0.12);
  --ta-shadow-hover: 0 32px 80px -32px rgba(0, 0, 0, 0.16);

  /* Calculator / Peak — same amber as global primary CTAs */
  --ta-sec-01: #ffb020;
  --ta-sec-01-tint: color-mix(in srgb, var(--ta-sec-01) 8%, var(--ta-bg));
  --ta-calc-accent: #ffb020;
  --ta-calc-accent-tint: color-mix(in srgb, var(--ta-calc-accent) 8%, var(--ta-bg));
  --ta-calc-surface: var(--ta-surface);
  --ta-calc-border: var(--ta-border);
  --ta-calc-shadow: 0 4px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04);
  --ta-calc-error: #dc2626;

  /* Password strength meter */
  --ta-meter-weak: #ef4444;
  --ta-meter-fair: #f59e0b;
  --ta-meter-good: #3b82f6;
  --ta-meter-strong: #22c55e;
  --ta-focus-glow: rgba(59, 130, 246, 0.2);
  --ta-error: #ef4444;
}

/* Light theme shell overrides */
html[data-theme='light'] .theory-shell {
  --theory-bg: #fafafa;
  --theory-surface: #f5f5f5;
  --theory-card: #ffffff;
  --theory-border: #e5e5e5;
  --theory-border-strong: #d4d4d4;
  --theory-text: #1a1a1a;
  --theory-muted: #6b6b6b;
  background:
    radial-gradient(ellipse 62% 48% at 5% 4%, rgba(255, 176, 32, 0.13), transparent 42%),
    radial-gradient(ellipse 48% 38% at 96% 92%, rgba(255, 176, 32, 0.07), transparent 46%),
    linear-gradient(180deg, var(--theory-bg) 0%, var(--theory-surface) 100%);
  border: var(--border-width) solid var(--theory-border);
  color: var(--theory-text);
  box-shadow:
    0 28px 70px rgba(0, 0, 0, 0.12),
    inset 0 1px 0 color-mix(in srgb, var(--theory-text) 2%, transparent);
}

html[data-theme='light'] .theory-shell::before {
  background:
    linear-gradient(
      130deg,
      color-mix(in srgb, var(--theory-text) 4%, transparent),
      transparent 24%
    ),
    linear-gradient(180deg, transparent, color-mix(in srgb, var(--theory-text) 2%, transparent));
}

html[data-theme='light'] .ta-shell {
  --ta-bg: #fafafa;
  --ta-surface: #f5f5f5;
  --ta-surface-2: #ffffff;
  --ta-border: rgba(0, 0, 0, 0.08);
  --ta-border-strong: rgba(0, 0, 0, 0.12);
  --ta-text: #1a1a1a;
  --ta-text-muted: #6b6b6b;
  --ta-text-dim: #9e9e9e;
  --ta-sec-01: #ffb020;
  --ta-sec-01-tint: color-mix(in srgb, var(--ta-sec-01) 8%, var(--ta-bg));
  --ta-calc-accent: #ffb020;
  --ta-calc-accent-tint: color-mix(in srgb, var(--ta-calc-accent) 8%, var(--ta-bg));
  color: var(--ta-text);
}

/* Decorative rear plate (lavender/amber wash) — desktop only.
 * On phone the plate reads as a second container behind the white calc card. */
@media (min-width: 900px) {
  html[data-theme='light'] .ta-shell {
    background:
      radial-gradient(ellipse 60% 40% at 8% 0%, rgba(255, 176, 32, 0.1), transparent 50%),
      radial-gradient(ellipse 50% 35% at 95% 100%, rgba(167, 139, 250, 0.08), transparent 55%),
      linear-gradient(180deg, var(--ta-bg) 0%, var(--ta-surface) 100%);
    border: var(--border-width) solid var(--ta-border);
    box-shadow:
      0 28px 70px rgba(0, 0, 0, 0.12),
      inset 0 1px 0 color-mix(in srgb, var(--ta-text) 3%, transparent);
  }
}
````

### `src/styles/base/reset.css`
````
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
* {
  -webkit-tap-highlight-color: transparent;
}

html {
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
  scroll-padding-top: max(80px, calc(var(--sat) + 64px));
  scroll-padding-bottom: max(40px, var(--sab));
  min-height: var(--app-min-height, 100%);
  background: var(--bg);
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: 'Inter', sans-serif;
  font-weight: 300;
  line-height: 1.6;
  min-height: var(--app-min-height, 100%);
  /* iPhone Safari base hygiene: avoid horizontal scroll from edge glows
     and prevent text size from auto-bumping in landscape. */
  overflow-x: hidden;
}

/* Form controls inherit font so iOS Safari doesn't fall back to a
   different system font on inputs/buttons. */
input,
textarea,
button,
select {
  font: inherit;
}

input:not([type='checkbox']):not([type='radio']),
textarea,
select {
  font-size: 16px;
  -webkit-appearance: none;
  appearance: none;
}

input[type='date'],
input[type='time'],
input[type='datetime-local'] {
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', system-ui, sans-serif;
  font-size: 16px;
}

a,
button,
[role='button'],
input,
select,
textarea {
  touch-action: manipulation;
}

button,
[role='button'] {
  -webkit-touch-callout: none;
}

:focus {
  outline: none;
}

:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (pointer: coarse) {
  button:focus,
  [role='button']:focus {
    outline: none;
  }

  button:focus-visible,
  [role='button']:focus-visible {
    outline: 2px solid var(--accent);
  }
}

/* Logged-in / auth screens: no body-level ambient orbs — wallpaper + flat canvas only */
html:has(.app-shell) body::before,
html:has(.app-shell) body::after,
html:has(.app-ambient-bg) body::before,
html:has(.app-ambient-bg) body::after,
html:has(.auth-screen) body::before,
html:has(.auth-screen) body::after {
  animation: none;
  background: none;
  content: none;
  display: none;
  filter: none;
}

#root {
  width: 100%;
  max-width: none;
  margin: 0;
  padding-top: var(--root-padding-block-start, max(56px, calc(var(--sat) + 24px)));
  padding-right: max(24px, var(--sar));
  padding-bottom: var(--root-padding-block-end, max(56px, var(--sab)));
  padding-left: max(24px, var(--sal));
  position: relative;
  z-index: 1;
  min-height: var(--app-min-height, 100%);
  background: transparent;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
````

### `src/styles/base/typography.css`
````
/* Typography — Inter + system stack; monospace reserved for code & formulas */

:root {
  --font-sans:
    'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif;
  --font-display:
    'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Display', system-ui, sans-serif;
  --font-prose: var(--font-sans);
  --font-mono: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  --font-system: var(--font-sans);

  --tracking-body: -0.011em;
  --tracking-display: -0.022em;
  --tracking-prose: -0.012em;
  --tracking-caps: 0.08em;

  --leading-body: 1.55;
  --leading-prose: 1.65;
}

body {
  font-family: var(--font-system);
  font-weight: 400;
  letter-spacing: var(--tracking-body);
  font-feature-settings: 'kern' 1, 'liga' 1, 'calt' 1;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  min-height: var(--app-min-height);
}

/* Tabular numbers without monospace */
.u-tabular {
  font-variant-numeric: tabular-nums;
  font-feature-settings: 'tnum' 1, 'kern' 1;
}
````

### `src/styles/base/variables.css`
````
:root {
  /* Base palette (dark default) */
  --bg: #0a0a0b;
  --surface: #141415;
  --surface-raised: #1d1d1d;
  --card: #1a1a1a;
  --border: #252525;
  --border-subtle: rgba(255, 255, 255, 0.04);
  --accent: #ffb020;
  --accent-hover: #e8a84a;
  --accent-fg: #0a0a0b;
  --accent-dim: rgba(255, 176, 32, 0.12);
  /* Muted peach — backgrounds & small accents only, not large hero text */
  --accent-soft: #c9a07a;
  --accent-peach: #d4a574;
  /* Legacy tokens — no longer drive page-level ambient orbs */
  --accent-glow: transparent;
  --accent-glow-soft: transparent;

  /* Tactical noir dual-tone (Ghost palette) — atmosphere only, not primary CTAs */
  --accent-cyan: #00d4ff;
  --accent-cyan-deep: #0ea5e9;
  --accent-crimson: #ff2d55;
  --accent-crimson-deep: #e11d48;
  --glow-cyan: rgba(0, 212, 255, 0.16);
  --glow-crimson: rgba(255, 45, 85, 0.14);
  --glow-cyan-soft: rgba(14, 165, 233, 0.1);
  --glow-crimson-soft: rgba(225, 29, 72, 0.09);

  /* Legacy gunmetal — auth accents only; logged-in light canvas uses --bg-grouped */
  --canvas-gray: #282c31;
  --bg-light-canvas: #2a2e34;
  /* Apple cool gray canvas (light theme) — pre-parchment */
  --bg-grouped: #f2f2f7;

  /* Global Theory/TA bg fallback to resolve circular ref */
  --ta-bg: #0a0c10;

  /* Semantic tokens from Memory Bank style guide */
  --color-bg-primary: var(--bg);
  --color-bg-secondary: var(--surface);
  --color-bg-elevated: var(--surface-raised);
  --color-text-primary: var(--text);
  --color-text-secondary: var(--text-secondary);
  --color-text-tertiary: var(--muted);
  --color-border-subtle: var(--border-subtle);
  --color-border-default: var(--border);
  --color-accent: var(--accent);
  --color-accent-hover: var(--accent-hover);
  --color-destructive: var(--red);
  --color-success: var(--green);
  --color-warning: var(--orange);
  /* Insight semantic tokens — wired to warm tint palette (--insight-*) */
  --color-insight-bg: var(--insight-bg);
  --color-insight-border: var(--insight-border);
  --color-insight-text: var(--insight-text);
  --color-insight-strong: var(--insight-strong);
  --color-insight-code-bg: var(--insight-code-bg);

  /* Text */
  --text: #e8e8e9;
  --text-secondary: #9a9a9c;
  --text-strong: #ffffff;

  /* Status colors (used by --color-success/warning/destructive) */
  --green: #22c55e;
  --orange: #f59e0b;
  --red: #ef4444;

  /* Plate colors for barbell diagram (global, so PlateDiagram works in any tab). */
  --plate-25: #d93025;
  --plate-20: #2563eb;
  --plate-15: #facc15;
  --plate-10: #22c55e;
  --plate-5: #f8fafc;
  --plate-2_5: #d93025;
  --plate-1_25: #94a3b8;
  --text-soft: #cccccc;
  --text-placeholder: #555555;
  --muted: #666;
  --text-inverse: #ffffff;

  /* Insight / note box (warm tint) */
  --insight-bg: #1a100b;
  --insight-border: #3a2218;
  --insight-text: #c49070;
  --insight-muted: #b8907a;
  --insight-strong: #e8b080;
  --insight-code-bg: #2a1810;

  /* Deload / rest accent (green tint) */
  --deload-bg: #0d1a09;
  --deload-border: #1a3a1a;

  /* Overlays (neutral tints over dark surfaces) */
  --overlay-subtle: rgba(255, 255, 255, 0.02);
  --overlay-hover: rgba(255, 255, 255, 0.04);
  --overlay-soft: var(--overlay-hover);
  --overlay-medium: rgba(255, 255, 255, 0.05);

  /* Border widths — containers/cards/inputs use --border-width; row dividers use --border-width-hairline */
  --border-width: 2px;
  --border-width-hairline: 1px;

  /* Radii */
  --radius-xs: 4px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 14px;
  --radius-xl: 16px;
  --radius-2xl: 20px;
  --radius-3xl: 28px;
  /* Capsule only for true toggles (theme switch track). Chips/badges use --glass-radius-badge. */
  --radius-pill: 999px;

  /* Frosted glass etalon (TabNav) — squarer 8–12px scale, not pill 20px */
  --glass-bg: color-mix(in srgb, var(--bg) 92%, transparent);
  --glass-bg-card: color-mix(in srgb, var(--card) 92%, transparent);
  /* Auth card — more see-through than panel etalon (92%); statue/wallpaper shows through */
  --glass-bg-auth-shell: color-mix(in srgb, var(--bg) 78%, transparent);
  --glass-bg-auth-card: color-mix(in srgb, var(--card) 78%, transparent);
  --glass-blur: 20px;
  --glass-blur-chrome: 12px;
  --glass-border: var(--border-subtle);
  --glass-radius-badge: 6px;
  --glass-radius-tab: 4px;
  --glass-radius-inner: var(--radius-sm);
  --glass-radius-panel: var(--radius-md);
  --section-inset-inline: var(--space-5);
  --glass-shadow: none;
  --glass-shadow-lift: 0 -8px 32px color-mix(in srgb, var(--bg) 48%, transparent);

  /* Spacing (4px scale) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-7: 32px;
  --space-8: 48px;
  --space-9: 64px;
  --space-10: 96px;
  --space-11: 128px;

  /* Motion */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-micro: cubic-bezier(0.22, 1, 0.36, 1);

  --duration-micro: 150ms;
  --duration-short: 250ms;
  --duration-medium: 400ms;
  --duration-long: 600ms;

  /* iOS Safari safe-area insets. Requires viewport-fit=cover. */
  --sat: env(safe-area-inset-top, 0px);
  --sar: env(safe-area-inset-right, 0px);
  --sab: env(safe-area-inset-bottom, 0px);
  --sal: env(safe-area-inset-left, 0px);

  /* Shadows (3-layer Apple-style) */
  --shadow-1: 0 1px 2px rgba(0, 0, 0, 0.12);
  --shadow-2: 0 4px 12px rgba(0, 0, 0, 0.18);
  --shadow-3: 0 16px 32px rgba(0, 0, 0, 0.24);
  --shadow-layered: var(--shadow-1), var(--shadow-2), var(--shadow-3);

  /* Section container elevation — gold: Theory `.ta-chapter-panel` */
  --section-elevation: 0 8px 24px rgba(0, 0, 0, 0.2), 0 16px 48px rgba(0, 0, 0, 0.3);
  --section-radius: var(--glass-radius-inner);

  /* Theory palette — available globally so HeroSection works outside .theory-shell */
  --theory-bg: #0a0c10;
  --theory-surface: #151a22;
  --theory-card: #1c222c;
  --theory-border: #232934;
  --theory-border-strong: #343c49;
  --theory-text: #f3efe6;
  --theory-muted: #99a1ad;
  --theory-accent: #ffb020;
  --theory-accent-soft: rgba(255, 176, 32, 0.1);
  --theory-accent-border: rgba(255, 176, 32, 0.32);

  /* Password strength meter */
  --ta-meter-weak: #ef4444;
  --ta-meter-fair: #f59e0b;
  --ta-meter-good: #3b82f6;
  --ta-meter-strong: #22c55e;
  --ta-focus-glow: rgba(59, 130, 246, 0.2);
  --ta-error: #ef4444;
  --ta-text-muted: var(--theory-muted);

  /* Toast */
  --toast-error-text: #ffdede;
}
````

### `src/styles/classes.ts`
````
export const CLASSES = {
  // Layout
  SECTION: 'section',
  SECTION_HEADER: 'section-header',
  SECTION_NUM: 'section-num',
  SECTION_TITLE: 'section-title',

  // Theory
  THEORY_GRID: 'theory-grid',
  THEORY_CARD: 'theory-card',
  THEORY_CARD_TITLE: 'theory-card-title',
  THEORY_CARD_BODY: 'theory-card-body',

  // UI primitives
  BTN: 'btn',
  BTN_SM: 'btn-sm',
  BTN_GHOST: 'btn-ghost',
  INPUT: 'input-field',
  INPUT_LABEL: 'input-label',
} as const

````

### `src/styles/components/app-components.css`
````
/**
 * Legacy entry point — styles live in modular files imported from main.css.
 * Keep this file for backward compatibility with external references.
 */
@import './shared/hero.css';
@import './shared/inputs.css';
@import './shared/buttons.css';
@import './shared/files.css';
@import './shared/insight.css';
@import './shared/note-box.css';
@import './shared/premium-input.css';
@import './shared/stepper.css';
@import './shared/motion-focus.css';
@import './calculator/progression-table.css';
@import './calculator/volume-colors.css';
@import './calculator/exercise-select.css';
@import './calculator/volume-breakdown.css';
@import './training/complete-button.css';
@import './training/training-day-card.css';
@import './training/rest-card.css';
@import './auth/auth.css';
@import './theory/theory-web.css';
@import './seo/seo.css';
````

### `src/styles/components/app/app-ambient-background.css`
````
/* Logged-in ambient — solid canvas + subtle grain/vignette (auth triptych stays separate) */

/* Page canvas when logged in — dark: #0a0a0b; light: Apple cool gray */
html:has(.app-shell),
html:has(.app-ambient-bg):not(:has(.auth-screen)) {
  background: #0a0a0b;
}

html:has(.app-shell) body,
html:has(.app-ambient-bg):not(:has(.auth-screen)) body {
  background: #0a0a0b;
}

#root:has(.app-shell),
#root:has(.app-ambient-bg):not(:has(.auth-screen)) {
  background: #0a0a0b;
}

html[data-theme='light']:has(.app-shell),
html[data-theme='light']:has(.app-ambient-bg):not(:has(.auth-screen)) {
  background: var(--app-ambient-canvas, var(--bg-grouped, #f2f2f7));
}

html[data-theme='light']:has(.app-shell) body,
html[data-theme='light']:has(.app-ambient-bg):not(:has(.auth-screen)) body {
  background: var(--app-ambient-canvas, var(--bg-grouped, #f2f2f7));
}

html[data-theme='light'] #root:has(.app-shell),
html[data-theme='light'] #root:has(.app-ambient-bg):not(:has(.auth-screen)) {
  background: var(--app-ambient-canvas, var(--bg-grouped, #f2f2f7));
}

.app-ambient-bg {
  --app-ambient-bg: #0a0a0b;
  --app-ambient-grain-opacity: 0.045;
  --app-ambient-grain-blend: soft-light;
  --app-ambient-mesh-opacity: 0.52;
  --app-ambient-vignette: radial-gradient(
    ellipse 125% 105% at 50% 40%,
    transparent 32%,
    rgba(0, 0, 0, 0.52) 100%
  );
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

html[data-theme='light'] .app-ambient-bg {
  --app-ambient-bg: var(--app-ambient-canvas, var(--bg-grouped, #f2f2f7));
  --app-ambient-grain-opacity: 0;
  --app-ambient-grain-blend: soft-light;
  --app-ambient-mesh-opacity: 0;
  --app-ambient-vignette: radial-gradient(
    ellipse 120% 100% at 50% 45%,
    transparent 72%,
    rgba(0, 0, 0, 0.04) 100%
  );
}

.app-ambient-bg__base {
  background:
    radial-gradient(
      ellipse 88% 62% at 50% 0%,
      color-mix(in srgb, var(--surface-raised, #1d1d1d) 48%, transparent) 0%,
      transparent 62%
    ),
    var(--app-ambient-bg);
  inset: 0;
  position: absolute;
  z-index: 0;
}

html[data-theme='light'] .app-ambient-bg__base {
  background: var(--app-ambient-bg);
}

/* Ghost dual-tone mesh — canvas depth (logged-in dark only) */
.app-ambient-bg__mesh {
  background:
    radial-gradient(
      ellipse 46% 90% at 0% 48%,
      var(--glow-cyan, rgba(0, 212, 255, 0.16)) 0%,
      transparent 72%
    ),
    radial-gradient(
      ellipse 46% 90% at 100% 52%,
      var(--glow-crimson, rgba(255, 45, 85, 0.14)) 0%,
      transparent 72%
    );
  inset: 0;
  opacity: var(--app-ambient-mesh-opacity);
  position: absolute;
  z-index: 1;
}

/* SVG fractal noise — static only (animated grain + blend = scanline flicker on glass) */
.app-ambient-bg__grain {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E");
  background-repeat: repeat;
  background-size: 256px 256px;
  inset: 0;
  mix-blend-mode: var(--app-ambient-grain-blend, overlay);
  opacity: var(--app-ambient-grain-opacity);
  position: absolute;
  z-index: 2;
  /* Why: translate/opacity animation on full-viewport blend layer forces continuous
     compositor flicker that reads as «рябит» through frosted cards. */
  animation: none;
  transform: none;
}

.app-ambient-bg__vignette {
  background: var(--app-ambient-vignette);
  inset: 0;
  position: absolute;
  z-index: 3;
}

/* Light theme: grain through white glass = horizontal banding — hide completely */
html[data-theme='light'] .app-ambient-bg__grain {
  display: none;
}

/* Frosted glass surfaces — readability on canvas */
.app-shell .user-bar {
  background: color-mix(in srgb, var(--surface, #141415) 78%, transparent);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-color: var(--border-subtle, rgba(255, 255, 255, 0.08));
  box-shadow:
    0 1px 0 color-mix(in srgb, #fff 5%, transparent) inset,
    0 12px 32px -20px rgba(0, 0, 0, 0.45);
}

html[data-theme='light'] .app-shell .user-bar {
  background: color-mix(in srgb, var(--surface, #ffffff) 88%, transparent);
  border-color: var(--border-subtle, rgba(0, 0, 0, 0.08));
  box-shadow:
    0 1px 0 color-mix(in srgb, #fff 60%, transparent) inset,
    0 4px 12px -6px rgba(0, 0, 0, 0.08);
}

/* Tab shells — ghost dual-tone edge via glass-surface.css; only reset theory wash */
.app-shell .ta-shell:not(.training-load-menu) {
  --ta-bg: transparent;
}

.app-shell .app-tab-section {
  background: color-mix(in srgb, var(--surface, #141415) 76%, transparent);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

html[data-theme='light'] .app-shell .app-tab-section {
  background: color-mix(in srgb, var(--surface, #ffffff) 94%, transparent);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-color: var(--border-subtle, rgba(0, 0, 0, 0.08));
}

/*
 * Nested `.app-tab-section` inside elevated `.ta-calc-section__inner` must blend —
 * ambient tint above is stronger than theory-apple’s transparent rule and painted a
 * hard color slab (Split «Упражнения»). Match section-elevation-standard: no second lift.
 */
.app-shell .ta-calc-section__inner .app-tab-section,
html[data-theme='light'] .app-shell .ta-calc-section__inner .app-tab-section {
  background: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  border: none;
  box-shadow: none;
}

@media (prefers-reduced-motion: reduce) {
  .app-ambient-bg__grain {
    animation: none !important;
    transform: none !important;
  }
}

@media (prefers-reduced-transparency: reduce) {
  .app-shell .user-bar,
  .app-shell .ta-shell,
  .app-shell .app-tab-section {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }

  html[data-theme='light'] .app-shell .user-bar {
    background: var(--surface, #141415);
  }
}
````

### `src/styles/components/app/app-hero.css`
````
/* Hallmark · component: hero · genre: editorial · theme: custom (amber/peach frosted glass)
 * states: default · hover · focus · active · disabled · loading · error · success
 * contrast: pass (46–50)
 * pre-emit critique: P4 H5 E5 S4 R5 V5
 */

/* App shell hero — editorial left-align + frosted bento micro-grid */
.theory-hero.app-hero {
  --app-hero-accent: var(--accent, #ffb020);
  --app-hero-accent-soft: var(--accent-peach, #d4a574);
  --app-hero-accent-tint: color-mix(in srgb, var(--app-hero-accent) 10%, transparent);
  --app-hero-glass-bg: var(--glass-bg);
  --app-hero-glass-border: color-mix(in srgb, var(--app-hero-accent) 18%, var(--glass-border));
  position: relative;
  isolation: isolate;
  overflow: hidden;
  margin-bottom: 0;
  padding: 0;
  border: none;
  border-radius: 0;
  text-align: left;
  background: transparent;
  box-shadow: none;
}

/* Spacing between chrome rows comes from .app-shell gap — avoid stacking margin + gap */
.app-shell .theory-hero.app-hero {
  margin-bottom: 0;
}

/* Tab-specific accent hues — dark theme chromatic anchors */
html[data-active-tab='calculator'] .theory-hero.app-hero {
  --app-hero-accent: var(--ta-calc-accent, var(--ta-sec-01, #ffb020));
}

html[data-active-tab='theory'] .theory-hero.app-hero {
  --app-hero-accent: var(--ta-sec-02, #5ba4ff);
}

html[data-active-tab='training'] .theory-hero.app-hero {
  --app-hero-accent: var(--ta-sec-03, #3affb8);
}

html[data-active-tab='split'] .theory-hero.app-hero {
  --app-hero-accent: var(--ta-sec-04, #d946ef);
}

html[data-active-tab='journal'] .theory-hero.app-hero {
  --app-hero-accent: var(--ta-sec-06, #ff6b6b);
}

/*
 * Light theme — per-tab soft accents (muted pastels for white/Apple gray).
 * Distinct from dark neon anchors. Primary CTAs stay Peak #ffb020 globally.
 */
html[data-theme='light'] .theory-hero.app-hero {
  --app-hero-accent: var(--hero-accent-light);
  --app-hero-accent-soft: var(--hero-accent-light-soft);
  --app-hero-glass-bg: var(--glass-bg);
  --app-hero-glass-border: color-mix(
    in srgb,
    var(--app-hero-accent) 28%,
    var(--border-strong, rgba(0, 0, 0, 0.12))
  );
}

/* Calculator — Peak amber family (readable on white) */
html[data-theme='light'][data-active-tab='calculator'] .theory-hero.app-hero {
  --app-hero-accent: var(--hero-accent-light);
  --app-hero-accent-soft: var(--hero-accent-light-soft);
}

/* Theory — soft blue (quiet tint, no heavy redesign) */
html[data-theme='light'][data-active-tab='theory'] .theory-hero.app-hero {
  --app-hero-accent: var(--hero-accent-light-theory);
  --app-hero-accent-soft: var(--hero-accent-light-theory-soft);
}

/* Training — muted teal (not dark neon mint) */
html[data-theme='light'][data-active-tab='training'] .theory-hero.app-hero {
  --app-hero-accent: var(--hero-accent-light-training);
  --app-hero-accent-soft: var(--hero-accent-light-training-soft);
}

/* Split — soft violet (not dark neon magenta) */
html[data-theme='light'][data-active-tab='split'] .theory-hero.app-hero {
  --app-hero-accent: var(--hero-accent-light-split);
  --app-hero-accent-soft: var(--hero-accent-light-split-soft);
}

/* Journal — soft rose/coral (not dark neon coral) */
html[data-theme='light'][data-active-tab='journal'] .theory-hero.app-hero {
  --app-hero-accent: var(--hero-accent-light-journal);
  --app-hero-accent-soft: var(--hero-accent-light-journal-soft);
}

/* Edge wash muted — statue wallpaper carries depth behind frosted hero */
.app-hero__ambient {
  pointer-events: none;
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: var(--glass-radius-panel);
}

.app-hero__ambient-wash {
  display: none;
}

/* Frosted glass shell — Ghost dual-tone via glass-surface.css (.ghost-glass / .app-hero__glass) */
.app-hero__glass {
  z-index: 1;
  padding: clamp(1rem, 3.5vw, 1.5rem) clamp(1rem, 3.5vw, 1.75rem);
  border-radius: var(--glass-radius-panel);
}

/* Light hero glass — white panel + soft per-tab accent wash/border */
html[data-theme='light'] .theory-hero.app-hero .app-hero__glass {
  background: color-mix(in srgb, var(--app-hero-accent) 4%, var(--surface, #ffffff));
  border-color: var(--app-hero-glass-border);
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.03),
    0 8px 24px rgba(0, 0, 0, 0.05);
}

html[data-theme='light'] .theory-hero.app-hero .app-hero__glass::before {
  opacity: 0.7;
  background: radial-gradient(
    ellipse 72% 88% at 6% 18%,
    color-mix(in srgb, var(--app-hero-accent) 14%, transparent) 0%,
    transparent 64%
  );
}

html[data-theme='light'] .theory-hero.app-hero .app-hero__glass::after {
  opacity: 0.5;
  background: radial-gradient(
    ellipse 58% 72% at 94% 82%,
    color-mix(in srgb, var(--app-hero-accent-soft, var(--app-hero-accent)) 12%, transparent) 0%,
    transparent 66%
  );
}

/* Dark: keep Ghost bisect, add a whisper of tab accent into the glass fill */
html[data-theme='dark'] .theory-hero.app-hero .app-hero__glass {
  background: color-mix(
    in srgb,
    var(--app-hero-accent) 7%,
    color-mix(in srgb, var(--surface, #141415) 76%, transparent)
  );
}

/* Editorial asymmetric grid */
.app-hero__editorial {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas:
    'label aside'
    'title aside'
    'bento bento'
    'line line';
  column-gap: clamp(12px, 3vw, 20px);
  row-gap: clamp(8px, 2vw, 12px);
  align-items: start;
}

.app-hero__label {
  grid-area: label;
  display: block;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.14em;
  line-height: 1.3;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--app-hero-accent) 72%, var(--text-secondary, #9a9a9c));
}

html[data-theme='light'] .app-hero__label {
  color: color-mix(in srgb, var(--app-hero-accent) 70%, var(--text-soft, #4a4a4a));
}

/* Aside accent tile — bento micro cell, not floating ring */
.app-hero__aside {
  grid-area: aside;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  gap: 2px;
  width: max-content;
  max-width: min(12.5rem, 48vw);
  min-width: 4.5rem;
  padding: 10px 12px;
  border-radius: var(--glass-radius-inner);
  border: var(--border-width) solid
    color-mix(in srgb, var(--app-hero-accent) 24%, var(--border, #252525));
  background: color-mix(in srgb, var(--app-hero-accent) 6%, var(--card, #1a1a1a));
}

html[data-theme='light'] .app-hero__aside {
  background: color-mix(in srgb, var(--app-hero-accent) 8%, var(--card, #ffffff));
  border-color: color-mix(
    in srgb,
    var(--app-hero-accent) 22%,
    var(--border-strong, rgba(0, 0, 0, 0.12))
  );
}

.app-hero__aside-kicker {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  line-height: 1.2;
  text-transform: uppercase;
  color: var(--text-tertiary, #6a7383);
  white-space: nowrap;
}

.app-hero__aside-value {
  font-size: clamp(0.75rem, 2.2vw, 0.9375rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
  color: var(--app-hero-accent);
  white-space: nowrap;
}

/* Kinetic editorial title — stacked lines, left-aligned */
.app-hero__title.app-hero__title-block,
h1.app-hero__title-block {
  grid-area: title;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.12em;
  margin: 0;
  min-width: 0;
  max-width: none;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  text-shadow: none;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.app-hero__title-lead {
  display: block;
  font-size: clamp(1.25rem, 5.2vw, 1.75rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.08;
  color: var(--text-strong, #fff);
}

html[data-theme='light'] .app-hero__title-lead {
  color: var(--text, #1a1a1a);
}

.app-hero__title-accent,
.app-hero__title-num {
  display: block;
  font-size: clamp(1.5rem, 7.5vw, 3rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 0.95;
  color: var(--app-hero-accent);
  font-variant-numeric: tabular-nums;
}

html[data-theme='light'] .app-hero__title-accent,
html[data-theme='light'] .app-hero__title-num {
  color: color-mix(in srgb, var(--app-hero-accent) 88%, #000);
}

.app-hero__title-tail {
  display: block;
  font-size: clamp(0.875rem, 2.8vw, 1rem);
  font-weight: 500;
  letter-spacing: 0.02em;
  line-height: 1.3;
  color: var(--text-secondary, #9a9a9c);
}

html[data-theme='light'] .app-hero__title-tail {
  color: var(--text-soft, #4a4a4a);
}

/* Plain single-line title (no parsed accent) */
h1.app-hero__title-block:not(.app-hero__title) {
  font-size: clamp(1.35rem, 5.5vw, 2rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.08;
  color: var(--text-strong, #fff);
}

html[data-theme='light'] h1.app-hero__title-block:not(.app-hero__title) {
  color: var(--text, #1a1a1a);
}

/* Bento micro-grid for subtitle chips */
.app-hero__bento {
  grid-area: bento;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 9.5rem), 1fr));
  grid-auto-flow: dense;
  gap: 8px;
  width: 100%;
  min-width: 0;
}

.app-hero__bento-cell {
  min-width: 0;
  padding: 10px 12px;
  border-radius: var(--glass-radius-inner);
  border: var(--border-width) solid color-mix(in srgb, #fff 6%, var(--border, #252525));
  background: color-mix(in srgb, #fff 3%, var(--card, #1a1a1a));
  color: var(--text-soft, #ccc);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.35;
  transition:
    border-color var(--duration-micro, 150ms) var(--ease-micro, ease),
    background var(--duration-micro, 150ms) var(--ease-micro, ease);
}

html[data-theme='light'] .app-hero__bento-cell {
  background: color-mix(in srgb, var(--app-hero-accent) 4%, var(--card, #fff));
  border-color: color-mix(
    in srgb,
    var(--app-hero-accent) 20%,
    var(--border-strong, rgba(0, 0, 0, 0.1))
  );
  color: var(--text, #1a1a1a);
}

.app-hero__bento-cell--accent {
  border-color: color-mix(in srgb, var(--app-hero-accent) 32%, var(--border, #252525));
  background: color-mix(in srgb, var(--app-hero-accent) 8%, var(--card, #1a1a1a));
  color: var(--text-strong, #fff);
  font-weight: 600;
}

html[data-theme='light'] .app-hero__bento-cell--accent {
  background: color-mix(in srgb, var(--app-hero-accent) 12%, var(--card, #fff));
  color: var(--text, #1a1a1a);
}

/* Rotating tip cells — centered readable hints (all three cells) */
.app-hero__bento-cell--rotating {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 4rem;
  padding: 12px 14px;
  overflow: hidden;
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.4;
  text-align: center;
}

.app-hero__bento-cell--rotating.app-hero__bento-cell--accent {
  font-weight: 500;
}

.app-hero__bento-cell--rotating .app-hero__bento-cell-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 0;
}

.app-hero__bento-cell--rotating .app-hero__bento-tip {
  display: block;
  width: 100%;
  text-align: center;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.app-hero__bento-cell--wide {
  grid-column: 1 / -1;
}

.theory-hero.app-hero .theory-hero-subtitle.app-hero__subtitle {
  margin: 0;
  max-width: none;
  font-size: clamp(0.875rem, 2.8vw, 0.9375rem);
  line-height: 1.5;
  color: var(--text-secondary, #9a9a9c);
}

html[data-theme='light'] .theory-hero.app-hero .theory-hero-subtitle.app-hero__subtitle {
  color: var(--text-soft, #4a4a4a);
}

.theory-hero.app-hero .theory-hero-line.app-hero__line {
  grid-area: line;
  margin-top: 2px;
  width: min(120px, 36%);
  height: 2px;
  border-radius: var(--radius-pill);
  background: color-mix(in srgb, var(--app-hero-accent) 72%, transparent);
  opacity: 1;
}

/* Interactive title focus */
.theory-hero-title--interactive:focus-visible {
  outline: 2px solid var(--app-hero-accent);
  outline-offset: 4px;
  border-radius: var(--radius-sm);
}

@media (hover: hover) {
  .theory-hero-title--interactive:hover .app-hero__title-accent,
  .theory-hero-title--interactive:hover .app-hero__title-num {
    color: color-mix(in srgb, var(--app-hero-accent) 88%, #fff);
  }
}

@media (max-width: 430px) {
  .theory-hero.app-hero {
    margin-bottom: var(--space-4);
  }

  .app-hero__glass {
    padding: var(--space-4) var(--space-3);
    border-radius: var(--glass-radius-panel);
  }

  .app-hero__ambient {
    border-radius: var(--glass-radius-panel);
  }

  .app-hero__editorial {
    grid-template-columns: minmax(0, 1fr) auto;
    row-gap: 8px;
  }

  .app-hero__aside {
    min-width: 4rem;
    max-width: min(11rem, 52vw);
    padding: 8px 10px;
  }

  .app-hero__title-lead {
    font-size: clamp(1.125rem, 4.8vw, 1.35rem);
  }

  .app-hero__title-accent,
  .app-hero__title-num {
    font-size: clamp(1.5rem, 7vw, 2rem);
  }

  .app-hero__bento {
    grid-template-columns: 1fr 1fr;
    gap: 6px;
  }

  .app-hero__bento-cell {
    padding: 8px 10px;
    font-size: 12px;
  }

  .app-hero__bento-cell--rotating {
    min-height: 3.25rem;
    padding: 10px;
    font-size: 0.875rem;
    line-height: 1.35;
  }

  .app-hero__bento-cell--wide {
    grid-column: 1 / -1;
  }
}

@media (min-width: 431px) and (max-width: 767px) {
  .app-hero__bento-cell--rotating {
    min-height: 3.5rem;
    padding: 10px 12px;
    font-size: 1rem;
    line-height: 1.38;
  }
}

@media (min-width: 640px) {
  .app-hero__bento {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .app-hero--live .app-hero__title-accent,
  .app-hero--live .app-hero__title-num {
    animation: none !important;
  }

  .app-hero__bento-tip {
    transition: none !important;
  }

  .app-hero--enter,
  .app-hero-swap--enter,
  .app-hero__editorial--enter > *,
  .app-hero__ambient-wash--enter,
  .app-hero__line--enter,
  .app-hero__title-accent--enter,
  .app-hero__bento-tip--swap {
    animation: none !important;
  }
}

.app-hero-swap {
  width: 100%;
  overflow: hidden;
}

.app-hero-swap--enter {
  animation: app-hero-swap-in 220ms var(--ease-out, cubic-bezier(0.16, 1, 0.3, 1)) both;
}

@keyframes app-hero-swap-in {
  from {
    opacity: 0;
    transform: translate3d(0, 6px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

.app-hero--compact .app-hero__glass--compact {
  padding: 12px 16px;
}

.app-hero__editorial--compact {
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    'label'
    'title'
    'bento'
    'line';
  row-gap: 6px;
}

.app-hero__subtitle--compact {
  margin: 0;
  max-width: 36rem;
  padding: 0;
  border: none;
  background: transparent;
  box-shadow: none;
  font-size: var(--type-14, 14px);
  line-height: 1.45;
  color: var(--text-secondary, #9a9a9c);
}

.app-hero--enter {
  animation: app-hero-fade-in 450ms var(--ease-out, cubic-bezier(0.16, 1, 0.3, 1)) both;
}

@keyframes app-hero-fade-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

.app-hero__ambient-wash--enter {
  animation: app-hero-fade-in 800ms var(--ease-out, cubic-bezier(0.16, 1, 0.3, 1)) both;
}

.app-hero__editorial--enter .app-hero__stagger-1 {
  animation: app-hero-rise-in 560ms var(--ease-out, cubic-bezier(0.4, 0, 0.2, 1)) 60ms both;
}

.app-hero__editorial--enter .app-hero__stagger-2 {
  animation: app-hero-rise-in 560ms var(--ease-out, cubic-bezier(0.4, 0, 0.2, 1)) 140ms both;
}

.app-hero__editorial--enter .app-hero__stagger-3 {
  animation: app-hero-rise-in 560ms var(--ease-out, cubic-bezier(0.4, 0, 0.2, 1)) 280ms both;
}

.app-hero__editorial--enter .app-hero__stagger-4 {
  animation: app-hero-rise-in 560ms var(--ease-out, cubic-bezier(0.4, 0, 0.2, 1)) 220ms both;
}

.app-hero__title-accent--enter {
  animation: app-hero-accent-pop 560ms cubic-bezier(0.34, 1.56, 0.64, 1) 180ms both;
}

.app-hero__line--enter {
  transform-origin: left center;
  animation: app-hero-line-in 700ms var(--ease-out, cubic-bezier(0.4, 0, 0.2, 1)) 400ms both;
}

@keyframes app-hero-rise-in {
  from {
    opacity: 0;
    transform: translate3d(0, 12px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes app-hero-accent-pop {
  from {
    opacity: 0;
    transform: translate3d(0, 8px, 0) scale(0.6);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

@keyframes app-hero-line-in {
  from {
    opacity: 0;
    transform: scaleX(0);
  }

  to {
    opacity: 1;
    transform: scaleX(1);
  }
}

.app-hero__bento-tip--swap {
  animation: app-hero-tip-in 400ms var(--ease-in-out, cubic-bezier(0.4, 0, 0.2, 1)) both;
}

@keyframes app-hero-tip-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}
````

### `src/styles/components/app/tab-shell.css`
````
/* Shared tab page shell — Journal, Split, and future tabs */

.app-tab-shell {
  container-name: app-tab;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: var(--space-4);
  font-family: var(--font-system);
  color: var(--text);
  background: transparent;
}

@container app-tab (min-width: 34rem) {
  .app-tab-shell {
    padding: var(--space-6);
  }
}

.app-tab-header {
  display: grid;
  gap: var(--space-3);
  align-items: stretch;
}

.app-tab-header__copy {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  min-width: 0;
}

.app-tab-title {
  margin: 0;
  font-size: var(--type-20);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--text);
}

.app-tab-header__hint {
  margin: 0;
  font-size: var(--type-14);
  line-height: 1.5;
  color: var(--text-secondary);
  max-width: 28rem;
}

.app-tab-header__actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  min-width: 0;
}

.app-tab-section {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-4);
  min-width: 0;
  border-radius: var(--section-radius, var(--glass-radius-panel));
  border: var(--border-width) solid var(--glass-border);
  background: var(--glass-bg-card);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  /* Match Theory chapter-panel lift */
  box-shadow: var(--section-elevation);
}

.app-tab-section__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: flex-start;
  gap: var(--space-2) var(--space-3);
}

.app-tab-section__title {
  margin: 0;
  text-align: left;
  font-size: var(--type-12);
  font-weight: 600;
  line-height: 1.33;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text-secondary);
}

.app-tab-section__meta {
  font-size: var(--type-14);
  line-height: 1.3;
  color: var(--text-secondary);
}

.app-tab-section__body {
  min-width: 0;
}

.app-tab-picker-label {
  font-size: var(--type-12);
  font-weight: 500;
  line-height: 1.33;
  color: var(--text-secondary);
}

@container app-tab (min-width: 34rem) {
  .app-tab-header {
    grid-template-columns: minmax(0, 1fr) minmax(12rem, 42%);
    align-items: end;
  }

  .app-tab-header--stacked {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .app-tab-shell * {
    transition: none !important;
    animation: none !important;
  }
}

.app-shell__main:has(.tab-panel-fallback) {
  display: flex;
  flex-direction: column;
}

.tab-panel:has(.tab-panel-fallback) {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  width: 100%;
  min-height: 0;
}

.tab-panel-fallback {
  position: relative;
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 8rem;
  padding: var(--space-4);
}

.tab-panel-fallback__status {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.tab-panel-fallback__spinner {
  box-sizing: border-box;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid color-mix(in srgb, var(--accent) 28%, transparent);
  border-top-color: var(--accent);
  animation: tab-panel-spinner 0.7s linear infinite;
}

@keyframes tab-panel-spinner {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tab-panel-fallback__spinner {
    animation: none;
  }
}

.tab-panel--enter {
  animation: tab-panel-enter var(--duration-short, 200ms)
    var(--ease-in-out, cubic-bezier(0.4, 0, 0.2, 1)) both;
}

@keyframes tab-panel-enter {
  from {
    opacity: 0;
    transform: translate3d(0, 8px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tab-panel--enter {
    animation: none;
  }
}

/* Центрирование заголовка «ДОБАВИТЬ УПРАЖНЕНИЕ» в конструкторе */
.global-exercise-adder .app-tab-section__title {
  text-align: center;
}
````

### `src/styles/components/auth/auth-canvas-lock.css`
````
/* Auth canvas lock — last in cascade; wins over light-theme gunmetal (ba94ffd7) */
html:has(.auth-screen),
html.auth-open {
  --bg: #0a0a0b;
  --app-ambient-canvas: #0a0a0b;
  --theory-bg: #0a0a0b;
  --ta-bg: #0a0a0b;
}

html:has(.auth-screen),
html:has(.auth-screen) body,
html:has(.auth-screen) .app-root,
#root:has(.auth-screen),
html.auth-open,
html.auth-open body,
html.auth-open .app-root,
html.auth-open #root {
  background-color: #0a0a0b !important;
}

html[data-theme='light']:has(.auth-screen),
html[data-theme='light']:has(.auth-screen) body,
html[data-theme='light']:has(.auth-screen) .app-root,
html[data-theme='light'] #root:has(.auth-screen),
html[data-theme='light'].auth-open,
html[data-theme='light'].auth-open body,
html[data-theme='light'].auth-open .app-root,
html[data-theme='light'].auth-open #root {
  background-color: #0a0a0b !important;
}
````

### `src/styles/components/auth/auth.css`
````
/* ===== AUTH ===== */
/* Auth owns a full-viewport black canvas — independent of app-shell ambient */
/* html.auth-open is a :has() fallback (older Edge/Chrome on Windows). */
#root:has(.auth-screen),
html:has(.auth-screen),
html:has(.auth-screen) body,
html.auth-open,
html.auth-open body,
html.auth-open #root {
  background: #0a0a0b;
}

/*
 * Full-bleed auth canvas: drop #root chrome padding so statues sit flush
 * with the viewport bottom. Form card stays phone-narrow via --auth-form-max.
 */
#root:has(.auth-screen),
html.auth-open #root {
  align-items: stretch;
  display: flex;
  flex-direction: column;
  justify-content: stretch;
  min-height: 100vh;
  min-height: 100svh;
  padding: 0;
  padding-top: env(safe-area-inset-top, 0px);
  padding-right: env(safe-area-inset-right, 0px);
  padding-bottom: 0;
  padding-left: env(safe-area-inset-left, 0px);
}

html:has(.auth-screen) .app-root,
html.auth-open .app-root {
  align-items: stretch;
  flex: 1 1 auto;
  min-height: 100%;
  width: 100%;
}

.auth-screen {
  --auth-bg: #0a0a0b;
  --auth-figure-opacity: 0.92;
  /* Form / motion column only — never constrain the whole page */
  --auth-form-max: 398px;
  --auth-phone-max: var(--auth-form-max);
  --auth-slot-inset: clamp(8px, 2.5vw, 24px);
  /* Venus: flush right edge (no ~100px gutter). Mac canonical uses 100px on slot container only. */
  --auth-right-nudge: 0px;
  --auth-motion-text: rgba(255, 255, 255, 0.88);
  --auth-motion-muted: rgba(255, 255, 255, 0.52);
  /* Hero canvas stays dark; form tokens live on .auth-card via html[data-theme]. */
  background: var(--auth-bg);
  display: grid;
  flex: 1 1 auto;
  isolation: isolate;
  min-height: 100vh;
  min-height: 100svh;
  overflow-x: hidden;
  overflow-y: auto;
  place-items: center;
  position: relative;
  width: 100%;
}

/* Light theme: keep black canvas (gunmetal is logged-in shell only) */
html[data-theme='light']:has(.auth-screen),
html[data-theme='light']:has(.auth-screen) body,
html[data-theme='light'] #root:has(.auth-screen),
html[data-theme='light'] .auth-screen,
html[data-theme='light'].auth-open,
html[data-theme='light'].auth-open body,
html[data-theme='light'].auth-open #root {
  --auth-bg: #0a0a0b;
  background: #0a0a0b;
}

html[data-theme='light'] .auth-screen {
  --auth-motion-text: rgba(255, 255, 255, 0.92);
  --auth-motion-muted: rgba(255, 255, 255, 0.58);
}

/* INBOX 2236 — triptych wallpaper: left | center | right, feet flush with screen bottom */
.auth-hero-decor {
  bottom: 0;
  inset-inline: 0;
  overflow: hidden;
  pointer-events: none;
  position: absolute;
  top: 0;
  z-index: 0;
}

.auth-hero-decor__base {
  background: var(--auth-bg);
  inset: 0;
  position: absolute;
}

.auth-hero-decor__stage {
  bottom: 0;
  inset-inline: 0;
  position: absolute;
  top: 0;
}

.auth-hero-decor__slot {
  align-items: flex-end;
  bottom: 0;
  display: flex;
  justify-content: center;
  min-height: 0;
  overflow: hidden;
  position: absolute;
  /* Rise from bottom — do not stretch from top (avoids mid-page float) */
  top: auto;
  height: min(92%, 880px);
}

/* Stacking: left (bottom) < right (middle) < center (top) */
.auth-hero-decor__slot--left {
  inset-inline-start: 0;
  width: 36%;
  z-index: 1;
}

.auth-hero-decor__slot--center {
  inset-inline: 0;
  margin-inline: auto;
  width: min(52%, 280px);
  z-index: 3;
}

/* Desktop: wider triptych stage so statues use full viewport, not a phone column */
@media (min-width: 768px) {
  .auth-hero-decor__slot {
    height: min(94%, 960px);
  }

  .auth-hero-decor__slot--left,
  .auth-hero-decor__slot--right {
    width: 38%;
  }

  .auth-hero-decor__slot--center {
    width: min(36%, 360px);
  }
}

.auth-hero-decor__slot--right {
  inset-inline-end: var(--auth-right-nudge);
  width: 36%;
  z-index: 2;
}

.auth-hero-decor__figure-wrap {
  align-items: flex-end;
  bottom: 0;
  display: flex;
  height: 100%;
  justify-content: center;
  position: absolute;
  inset-inline: 0;
  width: 100%;
}

.auth-hero-decor__figure {
  bottom: 0;
  display: block;
  height: auto;
  image-rendering: auto;
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
  object-position: bottom center;
  opacity: var(--auth-figure-opacity);
  position: absolute;
  width: auto;
}

.auth-hero-decor__slot--left .auth-hero-decor__figure {
  inset-inline-end: 0;
  object-fit: contain;
  object-position: right bottom;
  width: auto;
  min-width: 140%;
  max-width: none;
}

.auth-hero-decor__slot--right .auth-hero-decor__figure {
  background: transparent;
  inset-inline-start: 0;
  object-fit: contain;
  object-position: left bottom;
  width: auto;
  min-width: 140%;
  max-width: none;
}

.auth-hero-decor__slot--center .auth-hero-decor__figure {
  /* Size by intrinsic ratio — never stretch a small PNG to fill 100%×100% (Windows object-fit bugs). */
  height: auto;
  inset-inline: 0;
  left: 50%;
  margin-inline: 0;
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
  object-position: bottom center;
  transform: translateX(-50%);
  width: auto;
}

/*
 * Narrow adaptive: prefer breathing room over a cramped triptych.
 * ≤480px — only the center statue (sides off).
 * 481–767px — sides peek from off-canvas with a clear gap to center.
 * ≥768px — full layered triptych (desktop rules above).
 */
@media (max-width: 767px) {
  .auth-screen {
    --auth-slot-inset: 0px;
    --auth-figure-opacity: 0.9;
    padding-block: max(8px, env(safe-area-inset-top, 0px))
      max(16px, env(safe-area-inset-bottom, 0px));
    place-items: center;
  }

  .auth-hero-decor__slot {
    height: min(88dvh, 760px);
  }

  .auth-hero-decor__slot--left {
    inset-inline-start: -8%;
    width: 26%;
  }

  .auth-hero-decor__slot--center {
    width: min(48%, 280px);
  }

  .auth-hero-decor__slot--right {
    inset-inline-end: calc(-8% + var(--auth-right-nudge));
    width: 26%;
  }

  .auth-hero-decor__slot--left .auth-hero-decor__figure,
  .auth-hero-decor__slot--right .auth-hero-decor__figure {
    min-width: 112%;
    opacity: 0.68;
  }
}

@media (max-width: 480px) {
  .auth-hero-decor__slot--left,
  .auth-hero-decor__slot--right {
    visibility: hidden;
  }

  .auth-hero-decor__slot--center {
    width: min(68%, 280px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .auth-hero-decor__figure {
    opacity: min(1, calc(var(--auth-figure-opacity) + 0.06));
  }
}

.auth-stage {
  position: relative;
  /* INBOX 2238 — narrow column over full-viewport hero */
  width: min(100% - 32px, var(--auth-form-max, 398px));
  z-index: 1;
}

/* Desktop: true geometric center — beat short-viewport / landscape mobile overrides */
@media (min-width: 768px) {
  .auth-screen {
    align-items: center;
    justify-items: center;
    place-items: center;
  }
}

.auth-stage > .auth-card {
  width: 100%;
}

.auth-motion {
  align-items: center;
  bottom: calc(100% + 40px);
  color: var(--auth-motion-text);
  color-scheme: dark;
  display: flex;
  flex-direction: column;
  gap: 12px;
  inset-inline: 0;
  pointer-events: none;
  position: absolute;
  text-align: center;
}

.auth-motion__brand {
  color: var(--theory-accent);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', system-ui, sans-serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.22em;
  line-height: 1.2;
  text-transform: uppercase;
}

.auth-motion__timeline {
  align-items: end;
  display: grid;
  gap: 8px;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  padding-inline: 8px;
  width: 100%;
}

.auth-motion__week {
  align-items: end;
  display: grid;
  gap: 8px;
  grid-template-rows: 44px auto;
  justify-items: center;
  min-width: 0;
}

.auth-motion__bar {
  background: color-mix(in srgb, #fff 8%, transparent);
  border: var(--border-width) solid color-mix(in srgb, #fff 12%, transparent);
  border-radius: 8px;
  height: 32px;
  max-width: 28px;
  overflow: hidden;
  position: relative;
  width: 100%;
}

.auth-motion__bar::after {
  animation: authWeekFill 4.8s var(--ease-in-out) infinite both;
  background: var(--theory-accent);
  border-radius: 8px;
  bottom: 0;
  content: '';
  height: 100%;
  inset-inline: 0;
  opacity: 0.82;
  position: absolute;
  transform: scaleY(0.42);
  transform-origin: bottom;
}

.auth-motion__week:nth-child(1) .auth-motion__bar {
  height: 20px;
}
.auth-motion__week:nth-child(2) .auth-motion__bar {
  height: 24px;
}
.auth-motion__week:nth-child(3) .auth-motion__bar {
  height: 28px;
}
.auth-motion__week:nth-child(4) .auth-motion__bar {
  height: 32px;
}
.auth-motion__week:nth-child(5) .auth-motion__bar {
  height: 36px;
}
.auth-motion__week:nth-child(6) .auth-motion__bar {
  height: 40px;
}
.auth-motion__week:nth-child(7) .auth-motion__bar {
  height: 36px;
}
.auth-motion__week:nth-child(8) .auth-motion__bar {
  height: 28px;
}

.auth-motion__week:nth-child(2) .auth-motion__bar::after {
  animation-delay: 0.6s;
}
.auth-motion__week:nth-child(3) .auth-motion__bar::after {
  animation-delay: 1.2s;
}
.auth-motion__week:nth-child(4) .auth-motion__bar::after {
  animation-delay: 1.8s;
}
.auth-motion__week:nth-child(5) .auth-motion__bar::after {
  animation-delay: 2.4s;
}
.auth-motion__week:nth-child(6) .auth-motion__bar::after {
  animation-delay: 3s;
}
.auth-motion__week:nth-child(7) .auth-motion__bar::after {
  animation-delay: 3.6s;
}
.auth-motion__week:nth-child(8) .auth-motion__bar::after {
  animation-delay: 4.2s;
}

.auth-motion__number,
.auth-motion__caption {
  color: var(--auth-motion-muted);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', system-ui, sans-serif;
}

.auth-motion__number {
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
}

.auth-motion__caption {
  font-size: 12px;
  font-weight: 500;
  line-height: 1.5;
}

@keyframes authWeekFill {
  0%,
  100% {
    opacity: 0.34;
    transform: scaleY(0.38);
  }
  14%,
  28% {
    opacity: 0.9;
    transform: scaleY(1);
  }
  48% {
    opacity: 0.5;
    transform: scaleY(0.62);
  }
}

@media (prefers-reduced-motion: reduce) {
  .auth-motion__bar::after {
    animation: none !important;
    opacity: 0.62;
    transform: scaleY(0.72) !important;
  }
}

.auth-card {
  border-radius: var(--glass-radius-panel);
  max-width: 440px;
  padding: 24px;
  transform: translateZ(0);
}

/* Dark form on black canvas — explicit so toggle off light restores charcoal card */
html[data-theme='dark'] .auth-screen .auth-card,
html:not([data-theme='light']) .auth-screen .auth-card {
  color-scheme: dark;
  --card: #1c1c20;
  --surface: #1c1c20;
  --surface-raised: #242428;
  --text: rgba(255, 255, 255, 0.92);
  --text-strong: #ffffff;
  --text-soft: rgba(255, 255, 255, 0.72);
  --text-placeholder: rgba(255, 255, 255, 0.45);
  --muted: rgba(255, 255, 255, 0.52);
  --border: rgba(255, 255, 255, 0.12);
  --border-strong: rgba(255, 255, 255, 0.18);
  --theory-surface: #242428;
  --theory-text: rgba(255, 255, 255, 0.92);
  --theory-muted: rgba(255, 255, 255, 0.52);
  --theory-border: rgba(255, 255, 255, 0.12);
  --theory-border-strong: rgba(255, 255, 255, 0.18);
  --ta-text-muted: rgba(255, 255, 255, 0.52);
  --ta-error: #f87171;
  --glass-bg-auth-card: rgba(22, 22, 26, 0.94);
  --glass-bg-auth-shell: rgba(16, 16, 18, 0.92);
  /* rgba first: color-mix is missing on older Windows Chrome and made the card invisible. */
  background: rgba(22, 22, 26, 0.94);
  background: var(--glass-bg-auth-card);
  border: var(--border-width) solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.45);
}

@supports ((backdrop-filter: blur(12px)) or (-webkit-backdrop-filter: blur(12px))) {
  .auth-card {
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }
}

/*
 * Light form on the black statue canvas.
 * Hero/motion stay light-on-dark; card, tabs, and inputs follow html[data-theme].
 * Values mirror src/styles/base/light-theme.css.
 */
html[data-theme='light'] .auth-screen .auth-card {
  color-scheme: light;
  --card: #ffffff;
  --surface: #ffffff;
  --surface-raised: #f5f5f5;
  --text: #1a1a1a;
  --text-strong: #0a0a0a;
  --text-soft: #4a4a4a;
  --text-placeholder: #6b6b6b;
  --muted: #6b6b6b;
  --border: rgba(0, 0, 0, 0.08);
  --border-strong: rgba(0, 0, 0, 0.12);
  --theory-surface: #f5f5f5;
  --theory-text: #1a1a1a;
  --theory-muted: #6b6b6b;
  --theory-border: #e5e5e5;
  --theory-border-strong: #d4d4d4;
  --ta-text-muted: #6b6b6b;
  --glass-bg-auth-card: #ffffff;
  --glass-bg-auth-shell: #ffffff;
  background: var(--card);
  border: var(--border-width) solid var(--border);
  box-shadow: var(--shadow-2);
}
.auth-tabs {
  display: flex;
  background: color-mix(in srgb, var(--surface-raised) 92%, transparent);
  border-bottom: none;
  border-radius: var(--glass-radius-inner);
  gap: 0;
  margin-bottom: 24px;
  padding: 2px;
}
.auth-tab {
  background: none;
  border: none;
  border-radius: var(--glass-radius-inner);
  color: var(--muted);
  cursor: pointer;
  flex: 1;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', system-ui, sans-serif;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0;
  min-height: 44px;
  padding: 10px 16px;
  touch-action: manipulation;
  transition:
    background var(--duration-micro) var(--ease-out),
    color var(--duration-micro) var(--ease-out);
}
@media (hover: hover) and (pointer: fine) {
  .auth-tab:hover {
    color: var(--text);
  }
}
.auth-tab-active {
  background: color-mix(in srgb, var(--surface-raised) 96%, transparent);
  border: var(--border-width) solid color-mix(in srgb, var(--accent) 28%, transparent);
  box-shadow: none;
  color: var(--text-strong);
}
.auth-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Opaque inputs — readable over glass card + statue (dark). Light: wells on the card. */
.auth-card .pi-wrapper {
  background: color-mix(in srgb, var(--surface-raised) 96%, transparent);
}

.auth-card .pi-input {
  background: transparent;
  color: var(--theory-text, var(--text));
}

.auth-card .ta-password-input {
  background: color-mix(in srgb, var(--surface-raised) 96%, transparent);
}

html[data-theme='light'] .auth-screen .auth-card .auth-tabs {
  background: var(--surface-raised);
}

html[data-theme='light'] .auth-screen .auth-card .auth-tab {
  color: var(--muted);
}

html[data-theme='light'] .auth-screen .auth-card .auth-tab-active {
  background: var(--card);
  border: var(--border-width) solid var(--border);
  color: var(--text-strong);
}

html[data-theme='light'] .auth-screen .auth-card .pi-wrapper,
html[data-theme='light'] .auth-screen .auth-card .ta-password-input {
  background: var(--surface-raised);
  border-color: var(--border);
}

html[data-theme='light'] .auth-screen .auth-card .pi-input {
  background: transparent;
  color: var(--text);
  color-scheme: light;
}

html[data-theme='light'] .auth-screen .auth-card .ta-password-input {
  background: var(--surface-raised);
  color: var(--text);
  color-scheme: light;
}

html[data-theme='light'] .auth-screen .auth-card .pi-input::placeholder,
html[data-theme='light'] .auth-screen .auth-card .ta-password-input::placeholder {
  color: var(--text-placeholder);
  opacity: 1;
}

html[data-theme='light'] .auth-screen .auth-card .pi-input:-webkit-autofill,
html[data-theme='light'] .auth-screen .auth-card .pi-input:-webkit-autofill:hover,
html[data-theme='light'] .auth-screen .auth-card .pi-input:-webkit-autofill:focus,
html[data-theme='light'] .auth-screen .auth-card .ta-password-input:-webkit-autofill,
html[data-theme='light'] .auth-screen .auth-card .ta-password-input:-webkit-autofill:hover,
html[data-theme='light'] .auth-screen .auth-card .ta-password-input:-webkit-autofill:focus {
  -webkit-text-fill-color: var(--text);
  box-shadow: inset 0 0 0 1000px var(--surface-raised);
  caret-color: var(--text);
}

html[data-theme='light'] .auth-screen .auth-card .pi-label {
  color: var(--muted);
}

html[data-theme='light'] .auth-screen .auth-card .pi-label--focused {
  color: var(--accent);
}

html[data-theme='light'] .auth-screen .auth-card .pi-wrapper:hover {
  border-color: var(--border-strong);
}

html[data-theme='light'] .auth-screen .auth-card .ta-password-field__label {
  color: var(--text-soft);
}

html[data-theme='light'] .auth-screen .auth-card .ta-password-toggle {
  background: var(--card);
  border-color: var(--border);
  color: var(--text-soft);
}

html[data-theme='light'] .auth-screen .auth-card .ta-password-meter__label,
html[data-theme='light'] .auth-screen .auth-card .ta-password-meter__criterion {
  color: var(--ta-text-muted);
}

/* Primary CTA — reuse calculator `.btn.calc-test__submit` (see calc-test-approach.css) */
.auth-card .btn.auth-submit {
  width: 100%;
  margin-top: 8px;
}

html[data-theme='light'] .auth-screen .auth-card .btn.auth-submit:focus-visible {
  box-shadow:
    0 0 0 2px var(--card, #ffffff),
    0 0 0 4px color-mix(in srgb, var(--color-accent) 72%, transparent),
    0 8px 20px -6px color-mix(in srgb, var(--color-accent) 42%, transparent);
}

.auth-error {
  background: none;
  border: none;
  border-radius: 0;
  color: var(--red);
  font-size: 12px;
  padding: 0;
}

/* Password field + strength meter */
.ta-password-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  max-width: 360px;
  width: 100%;
}

.ta-password-field__label {
  color: var(--text-soft);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.ta-password-field__row {
  display: grid;
  gap: var(--space-2);
  grid-template-columns: 1fr auto;
}

.ta-password-input {
  background: var(--surface-raised);
  border: var(--border-width) solid transparent;
  border-radius: var(--radius-sm);
  color: var(--text-strong);
  font-size: 16px;
  line-height: 1.5;
  min-height: 44px;
  padding: 10px 12px;
  transition:
    border-color var(--duration-micro) var(--ease-micro),
    box-shadow var(--duration-micro) var(--ease-micro);
  width: 100%;
}

.ta-password-input:focus {
  border-color: var(--theory-accent);
  box-shadow: 0 0 0 3px var(--ta-focus-glow);
  outline: none;
}

.ta-password-input--error,
.ta-password-field--error .ta-password-input {
  animation: ta-shake 0.4s var(--ease-in-out);
  border-color: var(--ta-error);
}

.ta-password-toggle {
  background: transparent;
  border: var(--border-width) solid var(--theory-border);
  border-radius: var(--radius-sm);
  color: var(--ta-text-muted);
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  min-height: 44px;
  padding: 0 12px;
}

.ta-password-toggle:focus-visible {
  outline: 2px solid var(--theory-accent);
  outline-offset: 2px;
}

.ta-password-field__error {
  color: var(--ta-error);
  font-size: 12px;
  margin: 0;
}

.ta-password-meter {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.ta-password-meter__head {
  align-items: center;
  display: flex;
  justify-content: space-between;
}

.ta-password-meter__label {
  color: var(--ta-text-muted);
  font-size: 12px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.ta-password-meter__value {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.ta-password-meter__value--weak {
  color: var(--ta-meter-weak);
}
.ta-password-meter__value--fair {
  color: var(--ta-meter-fair);
}
.ta-password-meter__value--good {
  color: var(--ta-meter-good);
}
.ta-password-meter__value--strong {
  color: var(--ta-meter-strong);
}

.ta-password-meter__segments {
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(4, 1fr);
}

.ta-password-meter__segment {
  background: color-mix(in srgb, var(--text) 8%, transparent);
  border-radius: var(--glass-radius-badge);
  height: 4px;
}

.ta-password-meter__segment--animated {
  transition:
    background var(--duration-short) var(--ease-out),
    transform var(--duration-short) var(--ease-out);
}

.ta-password-meter__segment--weak {
  background: var(--ta-meter-weak);
}
.ta-password-meter__segment--fair {
  background: var(--ta-meter-fair);
}
.ta-password-meter__segment--good {
  background: var(--ta-meter-good);
}
.ta-password-meter__segment--strong {
  background: var(--ta-meter-strong);
}

.ta-password-meter__criteria {
  display: grid;
  gap: 4px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.ta-password-meter__criterion {
  align-items: center;
  color: var(--ta-text-muted);
  display: flex;
  font-size: 12px;
  gap: 8px;
}

.ta-password-meter__criterion.is-met {
  color: var(--ta-meter-strong);
}

.ta-password-meter__mark {
  font-size: 12px;
  width: 12px;
}

@keyframes ta-shake {
  25% {
    transform: translateX(-4px);
  }
  50% {
    transform: translateX(4px);
  }
  75% {
    transform: translateX(-2px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ta-password-input--error,
  .ta-password-field--error .ta-password-input {
    animation: none;
  }

  .ta-password-meter__segment--animated {
    transition: none;
  }
}

@media (max-width: 520px) {
  .auth-motion {
    bottom: calc(100% + 24px);
    gap: 8px;
  }

  .auth-motion__brand {
    font-size: 12px;
    letter-spacing: 0.18em;
  }

  .auth-motion__timeline {
    gap: 4px;
    padding-inline: 4px;
  }

  .auth-motion__week {
    gap: 6px;
    grid-template-rows: 36px auto;
  }

  .auth-motion__bar {
    max-width: 20px;
  }

  .auth-motion__caption,
  .auth-motion__number {
    font-size: 12px;
  }
}

/* Short mobile viewports + phone landscape: stack motion in flow, scroll-friendly */
@media (max-height: 840px) and (max-width: 767px), (orientation: landscape) and (max-width: 767px) {
  .auth-screen {
    align-items: center;
    justify-items: center;
    min-height: var(--app-content-min-height, calc(var(--app-min-height, 100svh) - 112px));
    padding-block: max(8px, var(--sat, env(safe-area-inset-top, 0px)))
      max(16px, var(--sab, env(safe-area-inset-bottom, 0px)));
    place-items: center;
    width: 100%;
  }

  .auth-stage {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .auth-motion {
    bottom: auto;
    gap: 6px;
    inset-inline: auto;
    margin-bottom: 0;
    position: static;
  }

  .auth-motion__brand {
    font-size: 12px;
    letter-spacing: 0.12em;
  }

  .auth-motion__caption {
    display: none;
  }

  .auth-motion__timeline {
    gap: 4px;
    margin-inline: auto;
    max-width: min(100%, 320px);
    padding-inline: 0;
  }

  .auth-motion__week {
    gap: 0;
    grid-template-rows: 20px;
  }

  .auth-motion__bar {
    max-width: 16px;
  }

  .auth-motion__week:nth-child(1) .auth-motion__bar {
    height: 12px;
  }
  .auth-motion__week:nth-child(2) .auth-motion__bar {
    height: 14px;
  }
  .auth-motion__week:nth-child(3) .auth-motion__bar {
    height: 16px;
  }
  .auth-motion__week:nth-child(4) .auth-motion__bar {
    height: 18px;
  }
  .auth-motion__week:nth-child(5) .auth-motion__bar {
    height: 20px;
  }
  .auth-motion__week:nth-child(6) .auth-motion__bar {
    height: 18px;
  }
  .auth-motion__week:nth-child(7) .auth-motion__bar {
    height: 16px;
  }
  .auth-motion__week:nth-child(8) .auth-motion__bar {
    height: 14px;
  }

  .auth-motion__number {
    display: none;
  }

  .auth-card {
    padding: 16px;
  }

  .auth-tabs {
    margin-bottom: 16px;
  }

  .auth-form {
    gap: 12px;
  }
}

/* Landscape phones: extra horizontal breathing room for safe areas */
@media (orientation: landscape) and (max-width: 932px) {
  #root:has(.auth-screen),
  html.auth-open #root {
    padding-bottom: max(8px, calc(var(--sab, env(safe-area-inset-bottom, 0px)) + 8px));
    padding-top: max(8px, calc(var(--sat, env(safe-area-inset-top, 0px)) + 8px));
  }

  .auth-screen {
    padding-inline: max(12px, var(--sal, env(safe-area-inset-left, 0px)))
      max(12px, var(--sar, env(safe-area-inset-right, 0px)));
  }

  .auth-stage {
    width: min(100%, 400px);
  }

  .auth-card {
    padding: 12px;
  }

  .auth-tabs {
    margin-bottom: 12px;
  }

  .auth-form {
    gap: 8px;
  }
}

/* INBOX 2238 — auth full-bleed: beat app-layout landscape #root gutters on guest/auth */
@media (orientation: landscape) and (max-width: 932px) {
  #root:has(.auth-screen),
  html.auth-open #root {
    padding-left: env(safe-area-inset-left, 0px);
    padding-right: env(safe-area-inset-right, 0px);
  }
}

.auth-motion--enter {
  animation: auth-motion-in 600ms var(--ease-out, cubic-bezier(0.16, 1, 0.3, 1)) both;
}

.auth-card--enter {
  animation: auth-card-in 560ms var(--ease-out, cubic-bezier(0.4, 0, 0.2, 1)) both;
}

@keyframes auth-motion-in {
  from {
    opacity: 0;
    transform: translate3d(0, -8px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes auth-card-in {
  from {
    opacity: 0;
    transform: scale(0.97);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .auth-motion--enter,
  .auth-card--enter {
    animation: none !important;
  }
}
````

### `src/styles/components/billing/billing-panel.css`
````
.billing-panel {
  display: grid;
  gap: 12px;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-secondary);
}

.billing-panel--premium {
  border-color: color-mix(in srgb, var(--color-success) 24%, var(--color-border-subtle));
}

.billing-panel__header {
  display: grid;
  gap: 4px;
}

.billing-panel__title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-primary);
}

.billing-panel__meta,
.billing-panel__notice,
.billing-panel__error {
  margin: 0;
  font-size: 14px;
  line-height: 1.45;
  color: var(--color-text-secondary);
}

.billing-panel__error {
  color: var(--color-destructive);
}

.billing-panel__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.billing-panel__checkout {
  min-height: 44px;
}

@media (prefers-reduced-motion: reduce) {
  .billing-panel__checkout:active {
    transform: none;
  }
}
````

### `src/styles/components/calculator/calc-test-approach.css`
````
/* Test approach — Apple HIG-aligned calculator form */
/* Outer = layout only (elevation on __inner). No side padding —
   it shrunk 01 vs 02/03 (e.g. 826 vs full column). */
.calc-test-section.ta-calc-section {
  --text-primary: var(--ta-text, #f3efe6);
  --text-secondary: var(--ta-text-muted, #99a1ad);
  --color-accent: var(--ta-calc-accent, var(--accent, #ffb020));
  --surface-elevated: var(--ta-surface-2, #1c222c);
  --border-subtle: var(--ta-border, #232934);
  --shadow-elevated: none;

  padding: 0;
}

.calc-test-section .ta-calc-section__head {
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

/* Pill: inherit shared `.ta-section-pill` + `.ta-calc-section__pill`
   (canon = section 03 ~57×40 gold-on-tint). Do not shrink for form sections. */

.calc-test-section .ta-calc-section__title {
  font-size: clamp(1.25rem, 3.5vw, 1.5rem);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--text-primary);
}

.calc-test-section .ta-calc-section__body {
  gap: 1rem;
}

.calc-test {
  --calc-test-keyboard-inset: 0px;
  container-name: calc-test;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-bottom: var(--calc-test-keyboard-inset);
}

.calc-test__label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.25;
  color: var(--text-secondary);
  letter-spacing: 0;
  text-transform: none;
}

.calc-test__metrics {
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.calc-test--pullup .calc-test__metrics {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.calc-test .pi-group {
  gap: 0.5rem;
  min-width: 0;
}

.calc-test .pi-label {
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0;
  text-transform: none;
  color: var(--text-secondary);
}

.calc-test .ew-select {
  width: 100%;
}

/* Native select — dark ta-calc control (Program 3.0 exercise picker) */
.calc-test__select-wrap {
  position: relative;
  width: 100%;
}

.calc-test__select-wrap::after {
  content: '';
  position: absolute;
  top: 50%;
  right: 0.875rem;
  width: 0.5rem;
  height: 0.5rem;
  border-right: 2px solid var(--text-secondary);
  border-bottom: 2px solid var(--text-secondary);
  transform: translateY(-65%) rotate(45deg);
  pointer-events: none;
}

.calc-test .ta-calc-select {
  appearance: none;
  width: 100%;
  min-height: 2.75rem;
  padding: 0.625rem 2.5rem 0.625rem 0.875rem;
  border-radius: 0.75rem;
  border: var(--border-width) solid var(--border-subtle);
  background: var(--surface-elevated);
  box-shadow: var(--shadow-elevated);
  color: var(--text-primary);
  color-scheme: dark;
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.25;
  cursor: pointer;
  transition:
    border-color 200ms cubic-bezier(0.4, 0, 0.2, 1),
    opacity 200ms cubic-bezier(0.4, 0, 0.2, 1),
    transform 150ms cubic-bezier(0.16, 1, 0.3, 1);
}

.calc-test .ta-calc-select option {
  background: var(--surface-elevated);
  color: var(--text-primary);
}

@media (hover: hover) and (pointer: fine) {
  .calc-test .ta-calc-select:hover {
    border-color: color-mix(in srgb, var(--color-accent) 35%, var(--border-subtle));
  }
}

.calc-test .ta-calc-select:active {
  opacity: 0.88;
  transform: scale(0.99);
}

.calc-test .ta-calc-select:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.calc-test__alt {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.calc-test__one-rm {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.calc-test__one-rm strong {
  color: var(--color-accent);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.calc-test .ew-trigger {
  width: 100%;
  min-height: 2.75rem;
  padding: 0.625rem 0.875rem;
  border-radius: 0.75rem;
  border: var(--border-width-hairline, 1px) solid var(--glass-border, var(--border-subtle));
  background: var(--glass-bg-card, var(--surface-elevated));
  box-shadow: none;
  transition:
    border-color 200ms cubic-bezier(0.4, 0, 0.2, 1),
    opacity 200ms cubic-bezier(0.4, 0, 0.2, 1),
    transform 150ms cubic-bezier(0.16, 1, 0.3, 1);
}

@media (hover: hover) and (pointer: fine) {
  .calc-test .ew-trigger:hover {
    border-color: color-mix(in srgb, var(--color-accent) 35%, var(--border-subtle));
  }
}

.calc-test .ew-trigger:active {
  opacity: 0.88;
  transform: scale(0.99);
}

.calc-test .ew-trigger:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.calc-test .ew-trigger-name {
  font-size: 1rem;
  font-weight: 500;
  color: var(--text-primary);
}

.calc-test .ew-trigger--placeholder .ew-trigger-name {
  color: var(--text-secondary);
  font-weight: 400;
}

.calc-test .ew-trigger-meta {
  font-size: 0.875rem;
  color: var(--text-secondary);
  letter-spacing: 0;
  text-transform: none;
}

.calc-test .ew-menu {
  background: var(--surface-elevated);
  border-color: var(--border-subtle);
  box-shadow: var(--shadow-elevated);
  gap: 8px;
  margin-top: 8px;
  padding: 8px;
}

.calc-test .ew-menu-title {
  color: var(--text-secondary);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  line-height: 1.2;
  padding: 4px 4px 0;
  text-transform: uppercase;
}

.calc-test .ew-options {
  gap: 4px;
  max-height: min(400px, calc(100svh - 200px));
}

.calc-test .ew-option {
  gap: 8px;
  grid-template-columns: 4px minmax(0, 1fr) auto auto;
  min-height: 52px;
  padding: 8px 10px;
  border-radius: 10px;
}

.calc-test .ew-option.is-active {
  background: color-mix(in srgb, var(--color-accent) 10%, var(--surface-elevated));
  border-color: color-mix(in srgb, var(--color-accent) 28%, transparent);
}

.calc-test .ew-option-copy strong {
  color: var(--text-primary);
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.25;
}

.calc-test .ew-option-copy span {
  color: var(--text-secondary);
  font-size: 0.75rem;
  line-height: 1.35;
}

.calc-test .ew-option-rm {
  background: color-mix(in srgb, var(--text-primary) 4%, transparent);
  border-color: var(--border-subtle);
  color: var(--text-secondary);
  font-size: 0.75rem;
  padding: 4px 8px;
}

.calc-test .ew-option-check {
  background: var(--color-accent);
  color: var(--accent-fg, #0a0a0b);
}

@media (max-width: 600px) {
  .calc-test .ew-option {
    min-height: 48px;
  }
}

.calc-test .pi-stepper {
  gap: 0;
  max-width: 100%;
  border-radius: 0.75rem;
  border: var(--border-width) solid var(--border-subtle);
  background: var(--surface-elevated);
  box-shadow: var(--shadow-elevated);
  overflow: hidden;
}

.calc-test .pi-wrapper--stepper {
  min-height: 2.75rem;
  border-radius: 0;
  border: none;
  background: transparent;
  box-shadow: none;
  transform: none;
}

.calc-test .pi-wrapper--stepper.pi-wrapper--focused,
.calc-test .pi-wrapper--stepper.pi-wrapper--error,
.ta-shell .calc-test .pi-wrapper--stepper.pi-wrapper--focused,
.ta-shell .calc-test .pi-wrapper--stepper.pi-wrapper--error {
  border: none;
  box-shadow: none;
  transform: none;
}

.calc-test .pi-stepper:focus-within {
  border-color: color-mix(in srgb, var(--color-accent) 55%, var(--border-subtle));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-accent) 24%, transparent);
}

.calc-test .pi-stepper:focus-within .pi-wrapper--stepper .pi-input {
  transform: none;
}

.calc-test .pi-stepper__btn {
  width: 2.75rem;
  min-width: 2.75rem;
  height: 2.75rem;
  border-radius: 0;
  border: none;
  border-right: var(--border-width-hairline) solid var(--border-subtle);
  background: transparent;
  color: var(--text-primary);
  font-size: 1.25rem;
  font-weight: 500;
  transition:
    background 200ms cubic-bezier(0.4, 0, 0.2, 1),
    opacity 150ms cubic-bezier(0.16, 1, 0.3, 1);
}

.calc-test .pi-stepper__btn:last-of-type {
  border-right: none;
  border-left: var(--border-width-hairline) solid var(--border-subtle);
}

@media (hover: hover) and (pointer: fine) {
  .calc-test .pi-stepper__btn:hover:not(:disabled) {
    background: color-mix(in srgb, var(--color-accent) 8%, transparent);
  }
}

.calc-test .pi-stepper__btn:active:not(:disabled) {
  opacity: 0.75;
  background: color-mix(in srgb, var(--color-accent) 12%, transparent);
}

.calc-test .pi-stepper__btn:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
  z-index: 1;
}

.calc-test .pi-stepper__btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.calc-test .pi-input {
  font-size: 1.25rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  padding-block: 0.625rem;
  text-align: center;
  color: var(--text-primary);
  outline: none;
}

.calc-test .pi-wrapper--stepper .pi-input {
  --pi-pl: 2.75rem;
  --pi-pr: 2.75rem;
}

@media (max-width: 600px) {
  .calc-test .pi-wrapper--stepper .pi-input {
    --pi-pl: 0.5rem;
    --pi-pr: 1.75rem;
  }
}

.calc-test .pi-input:focus,
.calc-test .pi-input:focus-visible {
  outline: none;
  box-shadow: none;
}

.calc-test .pi-input::selection {
  background: color-mix(in srgb, var(--color-accent) 32%, transparent);
  color: var(--text-primary);
}

.calc-test .pi-input::placeholder {
  color: var(--text-secondary);
  opacity: 0.65;
}

.calc-test .pi-unit {
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0;
  text-transform: none;
  color: var(--text-secondary);
  right: 0.75rem;
}

.calc-test__action {
  margin-top: 0.25rem;
  padding-top: 1rem;
  border-top: var(--border-width-hairline) solid
    color-mix(in srgb, var(--border-subtle) 72%, transparent);
}

.calc-test__action-inner {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.5rem;
  width: 100%;
}

.btn.calc-test__submit {
  width: 100%;
  min-height: 3rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 0.75rem;
  background: var(--color-accent);
  color: var(--accent-fg, #0a0a0b);
  font-family: inherit;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0;
  line-height: 1.25;
  text-transform: none;
  white-space: nowrap;
  box-shadow:
    0 1px 0 color-mix(in srgb, var(--text-inverse) 14%, transparent) inset,
    0 1px 2px color-mix(in srgb, #000 28%, transparent),
    0 8px 20px -6px color-mix(in srgb, var(--color-accent) 42%, transparent);
  transition:
    background 200ms cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 200ms cubic-bezier(0.4, 0, 0.2, 1),
    opacity 200ms cubic-bezier(0.4, 0, 0.2, 1),
    transform 150ms cubic-bezier(0.16, 1, 0.3, 1);
}

.calc-test__action-hint {
  display: none;
  align-self: center;
  flex-shrink: 0;
}

.calc-test__action-hint kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.75rem;
  min-height: 1.75rem;
  padding: 0 0.375rem;
  border-radius: 0.375rem;
  border: var(--border-width) solid var(--border-subtle);
  background: var(--surface-elevated);
  color: var(--text-secondary);
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1;
}

@media (hover: hover) and (pointer: fine) {
  .btn.calc-test__submit:hover:not(:disabled) {
    opacity: 1;
    background: color-mix(in srgb, var(--color-accent) 92%, var(--text-inverse) 8%);
    box-shadow:
      0 1px 0 color-mix(in srgb, var(--text-inverse) 18%, transparent) inset,
      0 2px 4px color-mix(in srgb, #000 24%, transparent),
      0 12px 28px -8px color-mix(in srgb, var(--color-accent) 48%, transparent);
  }
}

.btn.calc-test__submit:active:not(:disabled) {
  opacity: 0.92;
  transform: scale(0.98);
  box-shadow:
    0 1px 2px color-mix(in srgb, #000 32%, transparent) inset,
    0 2px 8px -4px color-mix(in srgb, var(--color-accent) 32%, transparent);
}

.btn.calc-test__submit:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 2px var(--ta-bg, #0a0a0b),
    0 0 0 4px color-mix(in srgb, var(--color-accent) 72%, transparent),
    0 8px 20px -6px color-mix(in srgb, var(--color-accent) 42%, transparent);
}

.btn.calc-test__submit:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.calc-test-section .ta-calc-note {
  margin: 0;
  padding: 0.875rem 1rem;
  border-radius: 0.75rem;
  border: var(--border-width) solid var(--border-subtle);
  background: color-mix(in srgb, var(--surface-elevated) 80%, transparent);
  box-shadow: none;
}

.calc-test__footnote {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.calc-test__footnote-lead {
  font-weight: 600;
  color: var(--text-primary);
}

@container calc-test (min-width: 36rem) {
  .calc-test:not(.calc-test--pullup) .calc-test__metrics {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
    align-items: end;
  }

  .calc-test--pullup .calc-test__metrics {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .calc-test__action {
    padding-top: 1.25rem;
  }

  .calc-test__action-hint {
    display: inline-flex;
  }
}

@container calc-test (min-width: 48rem) {
  .btn.calc-test__submit {
    padding-inline: 2rem;
  }
}

@container calc-test (max-width: 22rem) {
  .calc-test__metrics,
  .calc-test--pullup .calc-test__metrics {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .calc-test .ew-trigger,
  .calc-test .ta-calc-select,
  .calc-test .pi-stepper__btn,
  .btn.calc-test__submit {
    transition: none;
  }

  .calc-test .ta-calc-select:active {
    transform: none;
  }

  .btn.calc-test__submit:active:not(:disabled) {
    transform: none;
  }
}

@media (max-width: 430px) {
  .calc-test {
    gap: var(--space-3); /* Уменьшить общий gap */
  }

  .calc-test__metrics {
    gap: var(--space-2);
  }

  .pi-group {
    gap: 4px;
  }

  .pi-label {
    font-size: 12px;
  }

  /* Кнопка "Рассчитать" — полная ширина, компактнее */
  .btn.calc-test__submit {
    margin-top: var(--space-2);
    min-height: 44px; /* Уменьшить с 48px до 44px */
    font-size: 14px;
  }
}

.calc-test__limit,
.calc-test__error {
  margin: 0 0 8px;
  font-size: 14px;
  line-height: 1.4;
}

.calc-test__limit {
  color: var(--color-text-secondary);
}

.calc-test__error {
  color: var(--color-destructive);
}

.ta-calc-history-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}

.ta-calc-history-list__item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-secondary);
}

.ta-calc-history-list__name {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-primary);
}

.ta-calc-history-list__meta {
  font-size: 13px;
  color: var(--color-text-secondary);
}
````

### `src/styles/components/calculator/exercise-select.css`
````
/* ===== EXERCISE SELECT ===== */
.ew-select {
  display: grid;
  gap: 0;
  width: 100%;
}

.ew-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  background: var(--surface);
  border: var(--border-width) solid var(--border);
  border-radius: 8px;
  padding: 10px 14px;
  color: var(--text);
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  min-height: 44px;
  cursor: pointer;
  touch-action: manipulation;
  transition: border-color var(--duration-micro) var(--ease-out);
}
.ew-trigger-copy {
  display: grid;
  gap: 4px;
  min-width: 0;
  text-align: left;
}
@media (hover: hover) {
  .ew-trigger:hover {
    border-color: var(--accent);
  }
  .ta-shell .ew-trigger:hover {
    border-color: var(--ta-calc-accent);
  }
}
.ew-trigger:focus-visible {
  outline: 2px solid var(--ta-calc-accent, var(--accent));
  outline-offset: 2px;
}
.ta-shell .ew-trigger {
  background: var(--ta-calc-surface);
  border-color: var(--ta-calc-border);
  color: var(--ta-text);
}
.ew-trigger-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ew-trigger-meta {
  color: var(--muted);
  font-size: 12px;
  line-height: 1.3;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ta-shell .ew-trigger-meta {
  color: var(--ta-text-dim);
}
.ew-trigger-icon {
  align-items: center;
  color: var(--muted);
  display: inline-flex;
  flex-shrink: 0;
  height: 16px;
  justify-content: center;
  margin-left: 16px;
  transform: rotate(0deg);
  transition: transform var(--duration-micro) var(--ease-micro);
  width: 16px;
}
.ew-trigger-icon svg {
  display: block;
  height: 16px;
  width: 16px;
}
.ew-trigger-icon.is-open {
  transform: rotate(180deg);
}

.ew-menu-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--duration-short) var(--ease-out);
}

.ew-menu-panel.is-open {
  grid-template-rows: 1fr;
}

.ew-menu-panel__clip {
  min-height: 0;
  overflow: hidden;
}

.ew-menu {
  background: var(--surface-raised);
  border: var(--border-width) solid var(--border);
  border-radius: var(--glass-radius-panel);
  box-shadow: var(--shadow-layered);
  display: grid;
  gap: 8px;
  margin-top: 8px;
  max-height: min(520px, calc(100svh - 160px));
  opacity: 0;
  overflow: hidden;
  padding: 8px;
  transform: translateY(-10px) scale(0.985);
  transform-origin: top center;
  transition:
    opacity var(--duration-short) var(--ease-out),
    transform var(--duration-short) var(--ease-out);
}

.ew-menu-panel.is-open .ew-menu {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.ta-shell .ew-menu {
  background: var(--ta-calc-surface, var(--ta-surface));
  border-color: var(--ta-calc-border);
}

.ew-menu-panel.is-open .ew-option {
  animation: ew-option-in var(--duration-short) var(--ease-out) both;
}

.ew-menu-panel.is-open .ew-option:nth-child(1) {
  animation-delay: 24ms;
}
.ew-menu-panel.is-open .ew-option:nth-child(2) {
  animation-delay: 40ms;
}
.ew-menu-panel.is-open .ew-option:nth-child(3) {
  animation-delay: 56ms;
}
.ew-menu-panel.is-open .ew-option:nth-child(4) {
  animation-delay: 72ms;
}
.ew-menu-panel.is-open .ew-option:nth-child(5) {
  animation-delay: 88ms;
}
.ew-menu-panel.is-open .ew-option:nth-child(6) {
  animation-delay: 104ms;
}
.ew-menu-panel.is-open .ew-option:nth-child(7) {
  animation-delay: 120ms;
}
.ew-menu-panel.is-open .ew-option:nth-child(8) {
  animation-delay: 136ms;
}
.ew-menu-panel.is-open .ew-option:nth-child(n + 9) {
  animation-delay: 152ms;
}

@keyframes ew-option-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@supports not (grid-template-rows: 0fr) {
  .ew-menu-panel {
    display: block;
    max-height: 0;
    overflow: hidden;
    transition: max-height var(--duration-short) var(--ease-out);
  }

  .ew-menu-panel.is-open {
    max-height: min(560px, calc(100svh - 120px));
  }
}

.ew-menu-title {
  color: var(--text-soft);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  line-height: 1.2;
  padding: 4px 4px 0;
  text-transform: uppercase;
}
.ta-shell .ew-menu-title {
  color: var(--ta-text-dim);
}

.ew-search {
  padding: 0 4px;
}

.ew-search__input {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border: var(--border-width) solid var(--border);
  border-radius: 10px;
  background: var(--surface);
  color: var(--text);
  font: inherit;
  font-size: 16px;
  font-weight: 500;
  transition:
    border-color var(--duration-micro) var(--ease-micro),
    outline-color var(--duration-micro) var(--ease-micro);
}

.ew-search__input::-webkit-search-decoration,
.ew-search__input::-webkit-search-cancel-button {
  -webkit-appearance: none;
}

.ew-search__input::placeholder {
  color: var(--text-placeholder, var(--muted));
  font-weight: 400;
}

.ew-search__input:focus-visible {
  border-color: var(--accent, #ffb020);
  outline: 2px solid var(--accent, #ffb020);
  outline-offset: 2px;
}

.ta-shell .ew-search__input {
  background: var(--ta-calc-surface, var(--ta-surface));
  border-color: var(--ta-calc-border, var(--ta-border));
  color: var(--ta-text);
}

.ta-shell .ew-search__input:focus-visible {
  border-color: var(--ta-calc-accent, var(--accent, #ffb020));
  outline-color: var(--ta-calc-accent, var(--accent, #ffb020));
}

.ew-empty {
  margin: 0;
  padding: 16px 10px;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.4;
  text-align: center;
}

.ta-shell .ew-empty {
  color: var(--ta-text-dim);
}

.ew-option.is-focused:not(.is-active) {
  background: var(--overlay-soft);
  border-color: var(--border-subtle);
}

.ta-shell .ew-option.is-focused:not(.is-active) {
  background: color-mix(in srgb, var(--ta-text) 5%, transparent);
  border-color: var(--ta-border);
}

.ew-options {
  display: grid;
  gap: 4px;
  max-height: min(448px, calc(100svh - 224px));
  overflow-y: auto;
  overscroll-behavior: contain;
  padding-right: 2px;
  -webkit-overflow-scrolling: touch;
}

.ew-option {
  align-items: center;
  appearance: none;
  background: transparent;
  border: var(--border-width) solid transparent;
  border-radius: 10px;
  color: var(--text);
  cursor: pointer;
  display: grid;
  font: inherit;
  gap: 8px;
  grid-template-columns: 4px minmax(0, 1fr) auto auto;
  min-height: 52px;
  padding: 8px 10px;
  text-align: left;
  transition:
    background var(--duration-micro) var(--ease-micro),
    border-color var(--duration-micro) var(--ease-micro),
    transform var(--duration-micro) var(--ease-micro);
  width: 100%;
}

.ta-shell .ew-option {
  color: var(--ta-text);
}

@media (hover: hover) {
  .ew-option:hover {
    background: var(--overlay-soft);
    border-color: var(--border-subtle);
  }

  .ta-shell .ew-option:hover {
    background: color-mix(in srgb, var(--ta-text) 5%, transparent);
    border-color: var(--ta-border);
  }
}

.ew-option:active {
  transform: scale(0.99);
}

.ew-option.is-active {
  background: var(--accent-dim);
  border-color: color-mix(in srgb, var(--accent) 36%, transparent);
}

.ta-shell .ew-option.is-active {
  background: var(--ta-calc-accent-tint);
  border-color: color-mix(in srgb, var(--ta-calc-accent) 34%, transparent);
}

.ew-option-swatch {
  align-self: stretch;
  background: var(--ew-option-color);
  border-radius: 2px;
  min-height: 24px;
  width: 4px;
}

.ew-option-copy {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.ew-option-copy strong {
  color: var(--text-strong);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.25;
}

.ta-shell .ew-option-copy strong {
  color: var(--ta-text);
}

.ew-option-copy span,
.ew-option-rm {
  color: var(--muted);
  font-size: 12px;
  line-height: 1.35;
}

.ta-shell .ew-option-copy span,
.ta-shell .ew-option-rm {
  color: var(--ta-text-dim);
}

.ew-option-rm {
  border: var(--border-width) solid var(--border);
  /* Rounded rectangle (Split-like), not capsule pill */
  border-radius: var(--glass-radius-badge);
  color: var(--text-soft);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  line-height: 1.2;
  padding: 4px 8px;
  white-space: nowrap;
}

.ta-shell .ew-option-rm {
  border-color: var(--ta-border);
  color: var(--ta-text-muted);
}

.ew-option-check {
  align-items: center;
  background: var(--accent);
  /* Squircle check badge — not a full circle */
  border-radius: var(--glass-radius-badge);
  color: var(--accent-fg, #0a0a0b);
  display: inline-flex;
  font-size: 12px;
  font-weight: 700;
  height: 20px;
  justify-content: center;
  width: 20px;
}

@media (prefers-reduced-motion: reduce) {
  .ew-trigger-icon,
  .ew-menu-panel,
  .ew-menu,
  .ew-option {
    animation: none !important;
    transition: none !important;
    transform: none !important;
  }

  .ew-menu-panel.is-open .ew-menu,
  .ew-menu {
    opacity: 1;
  }
}
@media (max-width: 600px) {
  .ew-menu {
    border-radius: var(--glass-radius-panel);
    gap: 8px;
    padding: 8px;
  }

  .calc-test .ew-option,
  .ew-option {
    grid-template-columns: 4px minmax(0, 1fr) auto;
    min-height: 48px;
  }

  .ew-option-check {
    grid-column: 3;
    justify-self: end;
  }

  .ew-option-check.has-rm {
    display: none;
  }
}
````

### `src/styles/components/calculator/locked-calculation-result.css`
````
.locked-calc-result {
  margin-top: 12px;
}

.locked-calc-result__card {
  display: grid;
  gap: 8px;
  padding: 16px;
  border-radius: 12px;
  border: 1px dashed var(--color-border-default);
  background: var(--color-bg-elevated);
}

.locked-calc-result__eyebrow {
  margin: 0;
  font-size: 12px;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--color-text-tertiary);
}

.locked-calc-result__title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--color-text-primary);
}

.locked-calc-result__copy {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: var(--color-text-secondary);
}

.locked-calc-result__cta {
  justify-self: start;
  min-height: 44px;
  margin-top: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .locked-calc-result__cta:active {
    transform: none;
  }
}
````

### `src/styles/components/calculator/muscle-map.css`
````
/* Мышечная карта нагрузки (порт из previews). Токены — app theory-apple. */
.pv-mmap {
  display: grid;
  gap: 16px;
  padding: 16px;
  border: 1px solid var(--ta-border);
  border-radius: var(--radius-md);
  background: var(--ta-surface);
}

.pv-mmap__switch {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.pv-mmap__chip {
  min-height: 44px;
  min-width: 44px;
  padding: 6px 10px;
  border: 1px solid var(--ta-border);
  border-radius: 6px;
  background: transparent;
  color: var(--ta-text-muted);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease;
}

.pv-mmap__chip:focus-visible {
  outline: 2px solid var(--ta-sec-01);
  outline-offset: 2px;
}

@media (max-width: 430px) {
  .pv-mmap__switch {
    overflow-x: auto;
    flex-wrap: nowrap;
    scrollbar-width: none;
  }
  .pv-mmap__switch::-webkit-scrollbar {
    display: none;
  }
  .pv-bodymap {
    grid-template-columns: 1fr;
  }
  .pv-bars__row {
    grid-template-columns: 72px 1fr 28px;
  }
}

.pv-mmap__chip--on {
  background: var(--ta-sec-01);
  border-color: var(--ta-sec-01);
  color: var(--ta-on-accent);
}

.pv-mmap__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.pv-mmap__name {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--ta-text);
}

.pv-mmap__badge {
  flex: none;
  padding: 4px 10px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--ta-sec-01) 14%, transparent);
  color: var(--ta-sec-01);
  font-size: 11px;
  font-weight: 700;
}

.pv-mmap__badge--repo {
  background: color-mix(in srgb, #22c55e 14%, transparent);
  color: #22c55e;
}

.pv-mmap__comment {
  margin: -8px 0 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--ta-text-muted);
}

.pv-mmap__anthro {
  margin: -8px 0 0;
  padding: 8px 12px;
  border: 1px solid var(--ta-border);
  border-radius: 8px;
  background: color-mix(in srgb, var(--ta-sec-01) 6%, var(--ta-surface));
  font-size: 12px;
  line-height: 1.5;
  color: var(--ta-text-muted);
}

.pv-bodymap {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  justify-items: center;
}

.pv-bodymap__figure {
  margin: 0;
  display: grid;
  gap: 4px;
  justify-items: center;
}

.pv-bodymap__svg {
  width: min(132px, 40vw);
  height: auto;
}

.pv-bodymap__caption {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ta-text-muted);
}

.pv-bars {
  display: grid;
  gap: 8px;
}

.pv-bars__row {
  display: grid;
  grid-template-columns: 92px 1fr 32px;
  gap: 8px;
  align-items: center;
}

.pv-bars__label {
  font-size: 11px;
  font-weight: 500;
  color: var(--ta-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pv-bars__track {
  display: block;
  height: 10px;
  border-radius: 5px;
  background: var(--ta-surface-2);
  overflow: hidden;
}

.pv-bars__fill {
  display: block;
  height: 100%;
  border-radius: 5px;
}

.pv-bars__value {
  font-size: 11px;
  font-weight: 600;
  color: var(--ta-text);
  text-align: right;
}

.pv-mmap__insight {
  display: grid;
  gap: 6px;
  padding: 10px 12px;
  border: 1px solid var(--ta-border);
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--ta-sec-01) 6%, var(--ta-surface));
}

.pv-mmap__insight-text {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: var(--ta-text);
}

.pv-mmap__insight-meta {
  margin: 0;
  font-size: 12px;
  line-height: 1.45;
  color: var(--ta-text-muted);
}

.pv-mmap__insight-meta b {
  color: var(--ta-text);
  font-weight: 600;
}

.pv-mmap__insight-source {
  margin: 0;
  font-size: 11px;
  color: var(--ta-text-dim, var(--ta-text-muted));
  font-style: italic;
}

.pv-mmap__scale {
  margin: 0;
  font-size: 11px;
  color: var(--ta-text-muted);
}

/* C3: полировка — сравнение и нормативы */
.pv-mmap__compare {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.pv-mmap__compare-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--ta-text-muted);
}

.pv-mmap__compare-select {
  min-height: 36px;
  padding: 4px 8px;
  border: 1px solid var(--ta-border);
  border-radius: 6px;
  background: var(--ta-surface);
  color: var(--ta-text);
  font-size: 12px;
}

.pv-mmap__compare-block {
  display: grid;
  gap: 8px;
  padding: 12px;
  border: 1px solid var(--ta-border);
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--ta-surface) 80%, transparent);
}

.pv-mmap__compare-title {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  color: var(--ta-text);
}

.pv-mmap__compare-hint {
  margin: 0;
  font-size: 11px;
  color: var(--ta-text-muted);
}

.pv-mmap__insight-norm {
  margin: 0;
  font-size: 12px;
  color: var(--ta-text);
  padding: 6px 8px;
  border-left: 2px solid var(--ta-sec-01);
  background: color-mix(in srgb, var(--ta-sec-01) 6%, transparent);
}
````

### `src/styles/components/calculator/progression-table.css`
````
/* PROGRESSION TABLE */
table.pt {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}
table.pt th {
  font-size: 12px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--muted);
  font-weight: 400;
  padding: 6px 10px;
  text-align: center;
  border-bottom: var(--border-width-hairline) solid var(--border);
}
table.pt th:first-child {
  text-align: left;
}
table.pt td {
  padding: 6px 10px;
  border-bottom: var(--border-width-hairline) solid var(--border-subtle);
  text-align: center;
}
table.pt tr:last-child td {
  border-bottom: none;
}
@media (hover: hover) and (pointer: fine) {
  /* Theme-safe tint — never hardcoded #1e1e1e (breaks light theme) */
  table.pt tr:hover td {
    background: color-mix(in srgb, var(--text-strong) 4%, var(--surface));
  }
}
.w-label {
  color: var(--muted);
  font-size: 12px;
}
.w-kg {
  color: var(--text-strong);
  font-family: var(--training-weight-font);
  font-variant-numeric: var(--training-weight-numeric);
  font-weight: var(--training-weight-weight);
  letter-spacing: var(--training-weight-spacing);
}
.w-sr {
  color: var(--text-secondary);
  font-family: var(--training-weight-font);
  font-variant-numeric: var(--training-weight-numeric);
  font-weight: var(--training-weight-weight);
  letter-spacing: var(--training-weight-spacing);
}
.w-sr b {
  color: var(--text-strong);
}
````

### `src/styles/components/calculator/volume-breakdown.css`
````
/* ===== VOLUME BREAKDOWN ===== */
.ta-shell .ta-vol {
  --vol-accent: var(--ta-calc-accent);
  --vol-surface: var(--ta-surface);
  --vol-border: var(--ta-border);
  display: grid;
  gap: 20px;
  min-width: 0;
}

.ta-shell .ta-vol__lede {
  margin: 0;
  padding: 14px 16px;
  border: var(--border-width) solid var(--vol-border);
  border-radius: 12px;
  background: color-mix(in srgb, var(--ta-text) 2%, transparent);
  color: var(--ta-text-muted);
  font-size: 14px;
  line-height: 1.5;
}

.ta-shell .ta-vol__grid {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  grid-template-areas:
    "summary summary"
    "donut list"
    "detail detail";
  gap: 24px;
  align-items: start;
  min-width: 0;
}

.ta-shell .ta-vol__summary {
  grid-area: summary;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.ta-shell .ta-vol__summary-card {
  display: grid;
  gap: 4px;
  padding: 12px 14px;
  /* Category accent on full perimeter — no left rail */
  border: var(--border-width) solid color-mix(in srgb, var(--vol-color, var(--vol-accent)) 55%, var(--vol-border));
  border-radius: 12px;
  background: color-mix(in srgb, var(--ta-text) 1.5%, transparent);
  min-width: 0;
}

.ta-shell .ta-vol__summary-card span,
.ta-shell .ta-vol__detail-eyebrow {
  color: var(--vol-color, var(--ta-text-muted));
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.ta-shell .ta-vol__summary-card strong {
  color: var(--ta-text);
  font-family: var(--ta-display-font);
  font-size: 24px;
  line-height: 1.1;
}

.ta-shell .ta-vol__summary-card em {
  color: var(--ta-text-muted);
  font-family: var(--font-display);
  font-size: 12px;
  font-style: normal;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.ta-shell .ta-vol__donut {
  grid-area: donut;
  display: flex;
  justify-content: center;
  min-width: 0;
}

.ta-shell .ta-vol__donut-svg {
  display: block;
  width: min(240px, 100%);
  height: auto;
  overflow: visible;
  touch-action: manipulation;
}

.ta-shell .ta-vol__donut-category {
  opacity: 0.34;
}

.ta-shell .ta-vol__donut-segment {
  cursor: pointer;
  outline: none;
  stroke: transparent;
  stroke-width: 1;
  transform-box: fill-box;
  transform-origin: center;
  transition:
    opacity 150ms var(--ta-ease-micro),
    stroke 150ms var(--ta-ease-micro),
    transform 150ms var(--ta-ease-micro);
  vector-effect: non-scaling-stroke;
}

.ta-shell .ta-vol__donut-segment[aria-pressed="true"] {
  stroke: var(--vol-color, var(--vol-accent));
  stroke-width: 2;
  transform: scale(1.035);
}

.ta-shell .ta-vol__donut-segment:focus-visible {
  stroke: var(--vol-accent);
  stroke-width: 2;
}

.ta-shell .ta-vol__center-label,
.ta-shell .ta-vol__center-meta {
  fill: var(--ta-text-muted);
  font-family: var(--ta-display-font);
  font-size: 12px;
}

.ta-shell .ta-vol__center-label {
  fill: var(--ta-text);
  font-size: 12px;
  font-weight: 600;
}

.ta-shell .ta-vol__center-value {
  fill: var(--ta-text);
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.ta-shell .ta-vol__list {
  grid-area: list;
  display: grid;
  gap: 8px;
  min-width: 0;
}

.ta-shell .ta-vol__row {
  appearance: none;
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr) 64px 64px;
  gap: 12px;
  align-items: center;
  min-height: 52px;
  width: 100%;
  padding: 10px 12px;
  border: var(--border-width) solid var(--vol-border);
  border-radius: 12px;
  background: transparent;
  color: var(--ta-text-muted);
  cursor: pointer;
  font: inherit;
  text-align: left;
  transition:
    border-color 150ms var(--ta-ease-micro),
    color 150ms var(--ta-ease-micro),
    transform 150ms var(--ta-ease-micro);
}

@media (hover: hover) {
  .ta-shell .ta-vol__row:hover {
    border-color: color-mix(in srgb, var(--vol-color, var(--vol-accent)) 40%, var(--vol-border));
  }
}

.ta-shell .ta-vol__row:focus-visible {
  border-color: var(--vol-accent);
  outline: 2px solid var(--vol-accent);
  outline-offset: -2px;
}

.ta-shell .ta-vol__row[aria-pressed="true"] {
  border-color: color-mix(in srgb, var(--vol-color, var(--vol-accent)) 70%, var(--vol-border));
  color: var(--ta-text);
}

.ta-shell .ta-vol__rank {
  color: var(--vol-color, var(--vol-accent));
  font-family: var(--font-display);
  font-size: 12px;
  font-weight: 600;
}

.ta-shell .ta-vol__row-main {
  display: grid;
  gap: 7px;
  min-width: 0;
}

.ta-shell .ta-vol__row-label {
  color: var(--ta-text);
  font-weight: 600;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ta-shell .ta-vol__row-bar,
.ta-shell .ta-vol__source-bar {
  display: block;
  height: 5px;
  overflow: hidden;
  border-radius: 16px;
  background: rgba(148, 163, 184, 0.12);
}

.ta-shell .ta-vol__row-bar span,
.ta-shell .ta-vol__source-bar span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--vol-color, var(--vol-accent));
}

.ta-shell .ta-vol__row-bar span {
  width: var(--vol-bar, 0%);
}

.ta-shell .ta-vol__row-value,
.ta-shell .ta-vol__row-percent,
.ta-shell .ta-vol__source-value {
  color: var(--ta-text-muted);
  font-family: var(--font-display);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  justify-self: end;
  white-space: nowrap;
}

.ta-shell .ta-vol__row[aria-pressed="true"] .ta-vol__row-value,
.ta-shell .ta-vol__row[aria-pressed="true"] .ta-vol__row-percent {
  color: var(--ta-text);
}

.ta-shell .ta-vol__detail {
  grid-area: detail;
  display: grid;
  grid-template-columns: minmax(0, 280px) minmax(0, 1fr);
  gap: 24px;
  min-height: 120px;
  padding: 18px;
  border: var(--border-width) solid var(--vol-border);
  border-radius: 16px;
  background: color-mix(in srgb, var(--ta-text) 1.5%, transparent);
  opacity: 0;
  transform: translateY(4px);
  transition:
    opacity 200ms var(--ta-ease-micro),
    transform 200ms var(--ta-ease-micro);
}

.ta-shell .ta-vol__detail.is-active {
  opacity: 1;
  transform: translateY(0);
}

.ta-shell .ta-vol__detail-head {
  display: grid;
  align-content: start;
  gap: 6px;
}

.ta-shell .ta-vol__detail-head h3 {
  margin: 0;
  color: var(--ta-text);
  font-family: var(--ta-display-font);
  font-size: 20px;
  line-height: 1.2;
}

.ta-shell .ta-vol__detail-head p,
.ta-shell .ta-vol__empty {
  margin: 0;
  color: var(--ta-text-muted);
  font-size: 14px;
  line-height: 1.5;
}

.ta-shell .ta-vol__sources {
  display: grid;
  align-content: start;
  gap: 8px;
  min-width: 0;
}

.ta-shell .ta-vol__source {
  display: grid;
  grid-template-columns: minmax(120px, 1fr) minmax(80px, 1.2fr) 48px;
  gap: 12px;
  align-items: center;
  min-width: 0;
}

.ta-shell .ta-vol__source-name {
  min-width: 0;
  overflow: hidden;
  color: var(--ta-text);
  font-size: 12px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ta-shell .ta-vol__source-bar span {
  width: var(--vol-source-bar, 0%);
  background: var(--vol-accent);
}

.ta-shell .ta-vol__skeleton-summary,
.ta-shell .ta-vol__skeleton-donut,
.ta-shell .ta-vol__skeleton-list {
  border-radius: 16px;
  background: rgba(148, 163, 184, 0.06);
}

.ta-shell .ta-vol__skeleton-summary {
  height: 78px;
}

.ta-shell .ta-vol__skeleton-grid {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 24px;
}

.ta-shell .ta-vol__skeleton-donut {
  width: 240px;
  height: 240px;
  border-radius: 50%;
}

.ta-shell .ta-vol__skeleton-list {
  min-height: 240px;
}

@media (prefers-reduced-motion: no-preference) {
  .ta-shell .ta-vol__skeleton-summary,
  .ta-shell .ta-vol__skeleton-donut,
  .ta-shell .ta-vol__skeleton-list {
    animation: ta-vol-skeleton-pulse 1.6s var(--ta-ease-transition) infinite;
  }
}

@keyframes ta-vol-skeleton-pulse {
  0%, 100% { opacity: 0.4; }
  50%      { opacity: 0.7; }
}

@media (max-width: 760px) {
  .ta-shell .ta-vol__grid {
    grid-template-columns: 1fr;
    grid-template-areas:
      "summary"
      "donut"
      "list"
      "detail";
  }

  .ta-shell .ta-vol__detail,
  .ta-shell .ta-vol__skeleton-grid {
    grid-template-columns: 1fr;
  }

  .ta-shell .ta-vol__skeleton-donut {
    justify-self: center;
  }
}

@media (max-width: 375px) {
  .ta-shell .ta-vol__grid {
    grid-template-areas:
      "donut"
      "summary"
      "list"
      "detail";
    gap: 18px;
  }

  .ta-shell .ta-vol__summary {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .ta-shell .ta-vol__summary-card {
    padding: 8px 10px;
    text-align: center;
  }

  .ta-shell .ta-vol__summary-card strong {
    font-size: 16px;
  }

  .ta-shell .ta-vol__row {
    grid-template-columns: 24px minmax(0, 1fr) 48px;
    gap: 8px;
    padding: 10px;
  }

  .ta-shell .ta-vol__row-percent {
    display: none;
  }

  .ta-shell .ta-vol__source {
    grid-template-columns: minmax(0, 1fr) 44px;
  }

  .ta-shell .ta-vol__source-bar {
    grid-column: 1 / -1;
    grid-row: 2;
  }
}

@media (max-width: 320px) {
  .ta-shell .ta-vol__summary {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ta-shell .ta-vol__donut-segment,
  .ta-shell .ta-vol__row,
  .ta-shell .ta-vol__detail {
    transition: none !important;
    transform: none !important;
  }

  .ta-shell .ta-vol__detail.is-active {
    opacity: 1;
  }
}

````

### `src/styles/components/calculator/volume-colors.css`
````
/* Volume colour coding */
.v-hi { color: var(--orange); font-weight: 600; }
.v-md { color: var(--text-secondary); }
.v-lo { color: var(--red); font-weight: 600; }

/* Deload row */
.rr td { background: var(--deload-bg) !important; }
.rr td:first-child { border-left: 2px solid var(--green); padding-left: 8px; }
.rr .w-label { color: var(--green); }

````

### `src/styles/components/journal/journal.css`
````
/* 
  Journal Tab — Apple / Linear Redesign 
  Adheres strictly to memory-bank UI guidelines.
*/

.journal-tab-layout {
  container-type: inline-size;
  container-name: journal-tab;
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  width: 100%;
  padding: var(--space-4);
  animation: journal-fade-in var(--duration-short) var(--ease-out) both;
}

@container journal-tab (min-width: 34rem) {
  .journal-tab-layout {
    padding: var(--space-6) var(--space-6);
  }
}

.journal-tab-layout.is-saving {
  opacity: 0.7;
  pointer-events: none;
}

/* Animations */
@keyframes journal-fade-in {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes journal-pulse {
  0% {
    opacity: 0.6;
  }
  50% {
    opacity: 0.9;
  }
  100% {
    opacity: 0.6;
  }
}

@keyframes journal-detail-enter {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .journal-tab-layout *,
  .journal-tab-layout {
    animation: none !important;
    transition: none !important;
    transform: none !important;
  }
}

/* --- Inline Error --- */
.journal-inline-error {
  background: color-mix(in srgb, var(--ta-error) 12%, transparent);
  color: var(--ta-error);
  font-size: var(--type-14);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  border: var(--border-width) solid color-mix(in srgb, var(--ta-error) 24%, transparent);
  outline: none;
  animation: journal-fade-in var(--duration-micro) var(--ease-out);
}

.journal-inline-error:focus-visible {
  box-shadow:
    0 0 0 2px var(--bg),
    0 0 0 4px var(--ta-error);
}

/* --- Ghost glass section rhythm (inner containers styled in glass-surface.css) --- */
.ta-shell .journal-tab-layout.ta-stack--calc {
  gap: var(--space-4);
}

.ta-shell .journal-tab-layout .ta-calc-section {
  /* Outer = layout only; elevation on __inner */
  background: transparent;
  border: none;
  border-radius: 0;
  box-shadow: none;
  border-top: none;
  padding: 0;
  scroll-margin-top: 72px;
}

.ta-shell .journal-tab-layout .ta-calc-section + .ta-calc-section {
  border-top: none;
}

.ta-shell .journal-tab-layout .ta-section-inner.ta-calc-section__inner {
  border-radius: var(--ta-radius-card, var(--section-radius));
  padding: var(--space-6);
  max-width: none;
  width: 100%;
  /* Neutral card — no ghost cyan/crimson bisect (see glass-surface.css) */
  background: var(--ta-surface, var(--surface));
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  border: var(--border-width) solid var(--ta-border, var(--border-subtle));
  box-shadow: var(--section-elevation);
}

.ta-shell .journal-tab-layout .ta-section-inner.ta-calc-section__inner::before,
.ta-shell .journal-tab-layout .ta-section-inner.ta-calc-section__inner::after {
  content: none;
  display: none;
}

@container journal-tab (max-width: 26rem) {
  .ta-shell .journal-tab-layout .ta-section-inner.ta-calc-section__inner {
    padding: var(--space-4);
  }
}

.ta-shell .journal-tab-layout .ta-calc-section__head {
  margin-bottom: var(--space-5);
}

/* Kill theory-apple 1140px inner cap — it centers and creates ~100px side gaps */
.ta-shell .journal-tab-layout .ta-calc-section__inner {
  max-width: none;
  width: 100%;
}

.ta-shell .journal-tab-layout .ta-calc-section__body {
  padding-inline: 0;
}

/* --- Panels (Apple/Linear Elevated Cards) --- */
.journal-panel {
  background: color-mix(in srgb, var(--surface) 76%, transparent);
  border-radius: var(--glass-radius-panel);
  padding: var(--space-6);
  border: var(--border-width) solid var(--border-subtle);
  box-shadow: var(--shadow-2);
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.journal-panel-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.journal-panel-title {
  margin: 0;
  font-size: var(--type-20);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--text);
}

.journal-panel-meta {
  font-size: var(--type-14);
  line-height: 1.3;
  color: var(--text-secondary);
}

/* --- Picker Wrappers --- */
.journal-panel--hero .journal-panel-header {
  align-items: center;
}

.journal-picker-wrapper {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.journal-picker-label {
  margin: 0;
  font-size: var(--type-12);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-secondary);
}

.journal-picker-animator {
  transition: transform var(--duration-micro) var(--ease-micro);
}

@media (hover: hover) and (pointer: fine) {
  .journal-picker-animator:hover {
    transform: scale(1.02);
  }
}
.journal-picker-animator:active {
  transform: scale(0.98);
}

/* Customizing the ExerciseWheel Trigger for this tab — ghost glass from glass-surface.css */
.journal-tab-layout .ew-trigger {
  min-height: 2.75rem;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-sm);
  color: var(--text);
  font-weight: 500;
  transition: border-color var(--duration-micro) var(--ease-in-out);
}
.journal-tab-layout .ew-trigger:focus-visible {
  border-color: var(--accent);
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* --- Form Elements --- */
.journal-form-section {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  flex: 0 0 auto;
  align-self: flex-start;
  width: 100%;
}

.journal-sets {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.journal-set-row {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-3) 0;
  border-bottom: var(--border-width-hairline) solid var(--border-subtle);
}

.journal-set-row:last-of-type {
  border-bottom: none;
}

.journal-set-row__metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr)) auto;
  gap: var(--space-2) var(--space-3);
  align-items: end;
}

@container journal-tab (min-width: 26rem) {
  .journal-set-row__metrics {
    grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
    gap: var(--space-3);
  }

  .journal-set-row__metrics:not(:first-of-type) label {
    visibility: hidden;
  }
}

.journal-field--set-note {
  width: 100%;
}

.journal-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.journal-field label {
  font-size: var(--type-12);
  font-weight: 500;
  color: var(--text-secondary);
}

.journal-field--session-note {
  padding-top: var(--space-3);
  margin-top: 0;
  border-top: var(--border-width-hairline) solid var(--border-subtle);
}

.journal-field--session-note label {
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: var(--space-1);
}

.journal-input {
  width: 100%;
  min-height: 40px;
  padding: 0 var(--space-3);
  font-family: inherit;
  font-size: var(--type-14);
  font-weight: 500;
  color: var(--text);
  background: var(--bg);
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-sm);
  transition:
    border-color var(--duration-micro) var(--ease-micro),
    box-shadow var(--duration-micro) var(--ease-micro);
  font-variant-numeric: tabular-nums;
}

.journal-input::-webkit-outer-spin-button,
.journal-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.journal-input[type='number'] {
  -moz-appearance: textfield;
}

@media (hover: hover) and (pointer: fine) {
  .journal-input:hover {
    border-color: color-mix(in srgb, var(--text) 24%, var(--border));
  }
}

.journal-input:focus-visible {
  border-color: var(--accent);
  outline: none;
  box-shadow: 0 0 0 2px var(--ta-focus-glow);
}
.journal-input:user-invalid {
  border-color: var(--ta-error);
  box-shadow: 0 0 0 2px rgba(255, 77, 77, 0.15);
}

.journal-input--note {
  min-height: 44px;
}
.journal-input--note::placeholder {
  color: var(--text-placeholder);
}

/* --- Buttons --- */
.journal-btn {
  font-size: var(--type-14);
  font-weight: 500;
  border-radius: var(--radius-sm);
  padding: var(--space-3) var(--space-4);
  border: var(--border-width) solid var(--border);
  background: transparent;
  color: var(--text);
  cursor: pointer;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all var(--duration-micro) var(--ease-in-out);
}

@media (hover: hover) and (pointer: fine) {
  .journal-btn:hover:not(:disabled) {
    border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
  }
}

.journal-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.journal-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.journal-btn--primary {
  border: none;
  background: var(--color-accent, var(--accent));
  color: var(--accent-fg, #0a0a0b);
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  box-shadow:
    0 1px 0 color-mix(in srgb, var(--text-inverse, #fff) 14%, transparent) inset,
    0 1px 2px color-mix(in srgb, #000 28%, transparent),
    0 8px 20px -6px color-mix(in srgb, var(--color-accent, var(--accent)) 42%, transparent);
}

@media (hover: hover) and (pointer: fine) {
  .journal-btn--primary:hover:not(:disabled) {
    filter: none;
    background: color-mix(
      in srgb,
      var(--color-accent, var(--accent)) 92%,
      var(--text-inverse, #fff) 8%
    );
  }
}

.journal-btn--ghost {
  border-color: var(--border);
  background: transparent;
}

@media (hover: hover) and (pointer: fine) {
  .journal-btn--ghost:hover:not(:disabled) {
    background: var(--overlay-hover);
  }
}

.journal-btn--edit {
  border-color: color-mix(in srgb, var(--accent) 30%, var(--border-subtle));
  background: color-mix(in srgb, var(--accent) 4%, transparent);
  color: var(--accent);
}

@media (hover: hover) and (pointer: fine) {
  .journal-btn--edit:hover:not(:disabled) {
    background: color-mix(in srgb, var(--accent) 8%, transparent);
    border-color: var(--accent);
  }
}

.journal-btn--danger {
  border-color: color-mix(in srgb, var(--ta-error) 40%, transparent);
  color: var(--ta-error);
}

@media (hover: hover) and (pointer: fine) {
  .journal-btn--danger:hover:not(:disabled) {
    background: color-mix(in srgb, var(--ta-error) 10%, transparent);
  }
}

.journal-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  pointer-events: none;
}

.journal-btn[aria-busy='true'] {
  animation: journal-pulse 1.5s ease-in-out infinite;
}

/* Session editor actions — match Calculator `.calc-test__submit` / `.btn` rhythm */
.journal-actions .btn {
  width: 100%;
  flex: 1 1 0;
  min-width: 0;
  min-height: 3rem; /* 48px — Calculator CTA height */
  padding: 0.75rem 1rem;
  border-radius: 0.75rem;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0;
  line-height: 1.25;
  text-transform: none;
  white-space: nowrap;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
}

.journal-actions .btn:not(.btn-ghost) {
  border: none;
  background: var(--color-accent, var(--accent));
  color: var(--accent-fg, #0a0a0b);
  box-shadow:
    0 1px 0 color-mix(in srgb, var(--text-inverse, #fff) 14%, transparent) inset,
    0 1px 2px color-mix(in srgb, #000 28%, transparent),
    0 8px 20px -6px color-mix(in srgb, var(--color-accent, var(--accent)) 42%, transparent);
}

.journal-actions .btn-ghost {
  background: transparent;
  color: var(--muted, var(--text-secondary));
  border: var(--border-width) solid var(--border);
  box-shadow: none;
}

.journal-actions .btn[aria-busy='true'] {
  animation: journal-pulse 1.5s ease-in-out infinite;
}

/* Remove button in row */
.journal-remove-set {
  min-width: 44px;
  min-height: 44px;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: var(--type-20);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition:
    color var(--duration-micro),
    background var(--duration-micro),
    transform var(--duration-micro);
}

@media (hover: hover) and (pointer: fine) {
  .journal-remove-set:hover {
    color: var(--ta-error);
    background: color-mix(in srgb, var(--ta-error) 10%, transparent);
  }
}
.journal-remove-set:active {
  transform: scale(0.92);
}
.journal-remove-set:focus-visible {
  outline: 2px solid var(--accent);
}

/* Actions Layout — column stack; row never shrinks to half-width */
.journal-actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding-top: var(--space-2);
  width: 100%;
  min-width: 0;
}

.journal-actions__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  width: 100%;
  min-width: 0;
}

.journal-actions__row .btn {
  flex: 1 1 0;
  width: auto;
  min-width: 0;
}

/* Narrow editor column: stack save / ghost full-width */
@container journal-editor (max-width: 22rem) {
  .journal-actions__row {
    flex-direction: column;
    flex-wrap: nowrap;
  }

  .journal-actions__save,
  .journal-actions__secondary {
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
  }
}

/* --- History List --- */
.journal-panel--history {
  padding-left: 0;
  padding-right: 0;
}

.journal-panel--history .journal-panel-header {
  padding: 0 var(--space-6);
}

.journal-history-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.journal-history-item {
  border-bottom: var(--border-width-hairline) solid var(--border-subtle);
}
.journal-history-item:last-child {
  border-bottom: none;
}

.journal-history-trigger {
  width: 100%;
  text-align: left;
  padding: var(--space-4) var(--space-6);
  background: transparent;
  border: none;
  color: inherit;
  cursor: pointer;
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: var(--space-3);
  align-items: baseline;
  transition: background-color var(--duration-micro) var(--ease-in-out);
}

@media (hover: hover) and (pointer: fine) {
  .journal-history-trigger:hover {
    background: var(--overlay-hover);
  }
}

.journal-history-trigger:active {
  background: var(--overlay-medium);
}

.journal-history-trigger:focus-visible {
  outline: 2px inset var(--accent);
}

.journal-history-date {
  font-size: var(--type-14);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--text-secondary);
}

.journal-history-summary {
  font-size: var(--type-14);
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.journal-history-peak {
  font-size: var(--type-12);
  font-weight: 600;
  color: var(--accent);
}

.journal-history-detail {
  padding: var(--space-2) var(--space-6) var(--space-4);
  animation: journal-detail-enter var(--duration-short) var(--ease-out);
}

.journal-history-sets {
  margin: var(--space-3) 0;
  padding-left: var(--space-4);
  color: var(--text-secondary);
  font-size: var(--type-14);
  line-height: 1.5;
}

.journal-history-actions {
  display: flex;
  gap: var(--space-2);
  margin-top: var(--space-4);
  flex-wrap: wrap;
}

.journal-history-confirm {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.journal-history-confirm-label {
  font-size: var(--type-14);
  color: var(--ta-error);
  font-weight: 500;
}

/* Empty States */
.journal-history-empty {
  padding: var(--space-8) var(--space-4);
  text-align: center;
  border-radius: var(--radius-md);
  border: var(--border-width) dashed var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

/* Quiet hint — not a drop-zone / upload box */
.journal-sets-empty {
  margin: 0;
  padding: 0;
  border: none;
  background: transparent;
  text-align: left;
  font-size: var(--type-14);
  font-weight: 400;
  line-height: 1.55;
  color: var(--text-secondary);
  text-wrap: balance;
  max-width: 36rem;
}

.journal-history-empty__text {
  margin: 0;
  font-size: var(--type-14);
  font-weight: 500;
  color: var(--text-secondary);
}

.journal-history-empty__sub {
  margin: 0;
  font-size: var(--type-14);
  line-height: 1.45;
  color: var(--text-secondary);
}

/* --- Chart --- */
.journal-chart-stat {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  background: var(--surface-raised);
  border: var(--border-width) solid var(--border-subtle);
}

.journal-chart-peak {
  font-size: var(--type-24);
  font-weight: 600;
  color: var(--text);
  font-variant-numeric: tabular-nums;
}

.journal-chart-unit {
  font-size: var(--type-12);
  color: var(--text-secondary);
  margin-left: var(--space-1);
}

.journal-chart-label {
  font-size: var(--type-12);
  color: var(--text-secondary);
}

.journal-chart-frame {
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: var(--border-width-hairline) solid var(--border-subtle);
}

.journal-chart-dot {
  opacity: 0.85;
  transition:
    r var(--duration-micro),
    opacity var(--duration-micro);
}

@media (hover: hover) and (pointer: fine) {
  .journal-chart-dot:hover {
    r: 6px !important;
    opacity: 1;
  }
}

/* Journal layout only — chart palette inherits PeriodizationChart etalon
   (orange line `--ta-sec-01`, blue bars `--ta-sec-02`). Do NOT recolor. */
.ta-shell .journal-tab-layout .ta-period {
  margin: 0;
  padding: var(--space-4);
  min-width: 0;
}

.ta-shell .journal-tab-layout .ta-period__scroll {
  min-width: 0;
}

.ta-shell .journal-tab-layout .ta-period-week__peak {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 2px;
  justify-content: flex-end;
}

/* Container is narrower than viewport (centered shell / mid desktop) —
   switch week rows before fixed tracks crush 1ПМ text. */
@container journal-tab (max-width: 40rem) {
  .ta-shell .journal-tab-layout .ta-period {
    padding: var(--space-3);
  }

  .ta-shell .journal-tab-layout .ta-period__svg {
    min-width: 0;
    width: 100%;
    height: auto;
    aspect-ratio: 800 / 296;
    min-height: 160px;
  }

  .ta-shell .journal-tab-layout .ta-period-week {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 4px 12px;
    padding: 10px 12px;
  }

  .ta-shell .journal-tab-layout .ta-period-week > *:nth-child(even) {
    justify-self: end;
    text-align: right;
  }

  .ta-shell .journal-tab-layout .ta-period-week__date {
    grid-column: 1 / -1;
    justify-self: start;
    text-align: left;
    font-size: var(--type-12);
  }
}

@container journal-tab (max-width: 26rem) {
  .ta-shell .journal-tab-layout .ta-period {
    padding: var(--space-2) 0;
  }

  /* Keep chart labels readable: scroll instead of shrinking 800→268 viewBox */
  .ta-shell .journal-tab-layout .ta-period__scroll {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior-x: contain;
  }

  .ta-shell .journal-tab-layout .ta-period__svg {
    aspect-ratio: unset;
    min-height: 0;
    min-width: 520px;
    max-width: none;
    width: 520px;
    height: 192px;
  }

  /* 520/800 scale ≈ 0.65 — bump user-font so ticks stay ~10–11px on screen */
  .ta-shell .journal-tab-layout .ta-period__axis,
  .ta-shell .journal-tab-layout .ta-period__week-label {
    font-size: 16px;
  }

  .ta-shell .journal-tab-layout .ta-period__rest-label {
    font-size: 14px;
  }

  /* Section title already says «Тренд 1ПМ» — drop redundant tag on phone */
  .ta-shell .journal-tab-layout .ta-period-week__tag {
    display: none;
  }

  .ta-shell .journal-tab-layout .ta-period-week__peak {
    font-size: var(--type-14);
    white-space: nowrap;
  }

  .ta-shell .journal-tab-layout .ta-period-week__id,
  .ta-shell .journal-tab-layout .ta-period-week__scheme,
  .ta-shell .journal-tab-layout .ta-period-week__reps {
    font-size: var(--type-14);
  }
}

/* Chart empty state */
.journal-chart-empty {
  padding: var(--space-8) var(--space-4);
  text-align: center;
  border-radius: var(--glass-radius-panel);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.journal-chart-empty__title {
  margin: 0;
  font-size: var(--type-16);
  font-weight: 600;
  color: var(--text);
}

.journal-chart-empty__hint {
  margin: 0;
  font-size: var(--type-14);
  line-height: 1.5;
  color: var(--text-secondary);
}

/* Mobile responsive fixes for journal */
@media (max-width: 430px) {
  /* Full-bleed stack (≤899) already zeros inset — keep only vertical rhythm */
  .ta-shell .journal-tab-layout.ta-stack--calc {
    padding-inline: 0;
    padding-block: var(--space-3) var(--space-4);
  }
  .journal-tab-layout {
    padding: var(--space-3) 0;
  }
  .journal-panel {
    padding: var(--space-4);
    gap: var(--space-4);
  }
  .journal-panel-title {
    font-size: var(--type-18);
  }
  .journal-picker-block {
    gap: var(--space-2);
  }
  .journal-actions {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }
  .journal-actions__row {
    flex-direction: column;
  }
  .journal-actions__save,
  .journal-actions__secondary {
    width: 100%;
  }
  .journal-history-trigger {
    grid-template-columns: 1fr;
    gap: var(--space-1);
    padding: var(--space-3) var(--space-4);
  }
  .journal-history-date {
    font-size: var(--type-12);
  }
  .journal-history-summary {
    font-size: var(--type-12);
  }
  .journal-history-peak {
    font-size: var(--type-12);
  }
  .journal-set-row__metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr)) auto;
    gap: var(--space-2);
  }
  .journal-input {
    min-height: 44px;
  }
}
.journal-picker-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-4);
  border-bottom: var(--border-width-hairline) solid var(--border-subtle);
}

.journal-picker-block .journal-picker-label {
  text-align: center;
  width: 100%;
}

.journal-picker-block .split-ex-picker {
  width: 100%;
}

/*
  01 + 02: full-width stack on mobile; equal columns on desktop.
  Trend (03) stays a full-width sibling below this wrapper.
*/
.journal-top-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
  width: 100%;
  min-width: 0;
}

.journal-editor-section {
  container-type: inline-size;
  container-name: journal-editor;
}

@media (min-width: 768px) {
  .journal-top-row {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: stretch;
  }

  /* Equal width + equal height — both cards fill the row */
  .ta-shell .journal-tab-layout .journal-top-row .journal-editor-section.ta-calc-section,
  .ta-shell .journal-tab-layout .journal-top-row .journal-history-section.ta-calc-section {
    width: 100%;
    max-width: none;
    margin-inline: 0;
    min-width: 0;
    height: 100%;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }

  .journal-top-row .journal-editor-section .ta-calc-section__inner,
  .journal-top-row .journal-history-section .ta-calc-section__inner {
    flex: 1 1 auto;
    width: 100%;
    max-width: none;
    height: 100%;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  .journal-top-row .journal-editor-section .ta-calc-section__body,
  .journal-top-row .journal-history-section .ta-calc-section__body {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  /* History scrolls inside the card when content exceeds row height */
  .journal-top-row .journal-history-section .journal-history-list {
    width: 100%;
    max-width: none;
    flex: 1 1 auto;
    min-height: 0;
    overflow: auto;
  }

  .journal-top-row .journal-history-section .journal-history-trigger {
    width: 100%;
    grid-template-columns: auto 1fr auto;
  }
}

.journal-editor-section .journal-form-section,
.journal-editor-section .journal-sets,
.journal-editor-section .journal-field--session-note,
.journal-editor-section .journal-actions {
  width: 100%;
  min-width: 0;
}

/* Mobile / stacked: sections already full width of the single column */
.ta-shell .journal-tab-layout .journal-editor-section.ta-calc-section,
.ta-shell .journal-tab-layout .journal-history-section.ta-calc-section {
  width: 100%;
  margin-inline: 0;
}

.journal-history-section .ta-calc-section__inner,
.journal-history-section .journal-history-list {
  width: 100%;
  max-width: 100%;
}

.journal-history-section .journal-history-trigger {
  width: 100%;
  grid-template-columns: auto 1fr auto;
  padding: var(--space-3) 0;
}

.journal-history-section .journal-history-detail {
  padding: var(--space-2) 0 var(--space-3);
}

.journal-history-section .journal-history-empty {
  flex: 0 0 auto;
  align-self: stretch;
  box-sizing: border-box;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  padding: var(--space-4);
  border: var(--border-width) dashed var(--border-subtle);
  border-radius: var(--radius-md);
  text-align: left;
}

@media (max-width: 430px) {
  .journal-history-section .journal-history-trigger {
    grid-template-columns: 1fr;
    gap: var(--space-1);
    padding: var(--space-3) 0;
  }
}

.journal-chart-note {
  margin: 0;
  font-size: var(--type-14);
  line-height: 1.5;
}
````

### `src/styles/components/program-v3/program-v3.css`
````
.program-selector {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgb(0 0 0 / 0.45);
}

.program-selector__panel {
  width: min(480px, 100%);
  max-height: min(90dvh, 720px);
  overflow: auto;
  padding: 20px 16px;
  border-radius: 12px;
  border: var(--border-width) solid var(--border, #e5e5e5);
  background: var(--surface, #fff);
  animation: program-selector-reveal 200ms cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes program-selector-reveal {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .program-selector__panel {
    animation: none;
  }
}

.program-selector__title {
  margin: 0 0 8px;
  font-size: 20px;
  font-weight: 600;
}

.program-selector__lead {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.45;
  color: var(--text-secondary, #666);
}

.program-selector__cards {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.program-selector__card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  width: 100%;
  padding: 16px;
  border-radius: 12px;
  border: var(--border-width) solid var(--border, #e5e5e5);
  background: var(--surface-muted, #fafafa);
  text-align: left;
  cursor: pointer;
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease;
}

.program-selector__card--selected {
  border-color: var(--accent, #ffb020);
  box-shadow: 0 0 0 1px var(--accent, #ffb020);
}

.program-selector__card:focus-visible {
  outline: 2px solid var(--accent, #ffb020);
  outline-offset: 2px;
}

.program-selector__badge {
  font-size: 12px;
  font-weight: 500;
  color: var(--accent, #ffb020);
}

.program-selector__card-title {
  font-size: 20px;
  font-weight: 600;
}

.program-selector__card-stats {
  font-size: 14px;
  color: var(--text-secondary, #666);
}

.program-selector__card-desc {
  font-size: 14px;
  line-height: 1.4;
}

.program-selector__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
}

/* Program 3.0 calculator — chart overrides only (forms use calc-test-approach.css) */
.program-v3-calculator .program-v3-progress.ta-period {
  margin-bottom: 0;
}

/* Phase strip — match PeriodizationChart etalon (single border, tint fill) */
.program-v3-calculator .progression-preview .ta-period__phases {
  gap: 4px;
}

.program-v3-calculator .progression-preview .ta-period__phase {
  box-sizing: border-box;
  flex: 1 1 0;
  min-width: 0;
}

.program-v3-progress__empty {
  margin: 0;
  font-size: var(--type-14, 0.875rem);
  line-height: 1.5;
  color: var(--ta-text-muted, #99a1ad);
}

.program-v3-calculator .progression-preview .ta-period__weeks--preview {
  margin-top: var(--space-3, 12px);
}

.program-v3-calculator .progression-preview .ta-period-week {
  grid-template-columns: 54px minmax(72px, 1fr) 72px 72px minmax(96px, 140px);
}

.program-v3-calculator .progression-preview .ta-period-week em {
  color: var(--phase-color, var(--ta-text-dim));
  font-size: 14px;
  font-weight: 600;
  justify-self: end;
  white-space: nowrap;
}

.program-v3-calculator .progression-preview .ta-period-week.is-test strong {
  color: var(--ta-calc-accent);
}

.program-v3-calculator .progression-preview__sr-only {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}

@media (max-width: 600px) {
  .program-v3-calculator .progression-preview .ta-period__weeks--preview {
    -webkit-overflow-scrolling: touch;
    overflow-x: visible;
  }

  .program-v3-calculator .progression-preview .ta-period-week {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    min-width: 0;
    width: 100%;
  }

  .program-v3-calculator .progression-preview .ta-period-week em {
    grid-column: 1 / -1;
    justify-self: start;
  }
}

.user-bar__program {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary, #666);
  white-space: nowrap;
}
````

### `src/styles/components/seo/seo.css`
````
.ta-share-btn {
  align-items: center;
  background: var(--theory-card);
  border: var(--border-width) solid var(--theory-border);
  border-radius: var(--radius-sm);
  color: var(--theory-text);
  cursor: pointer;
  display: inline-flex;
  font-size: 14px;
  font-weight: 500;
  gap: var(--space-2);
  letter-spacing: 0.02em;
  padding: var(--space-2) var(--space-3);
  transition:
    border-color var(--duration-micro) var(--ease-micro),
    background var(--duration-micro) var(--ease-micro);
}

.ta-share-btn:hover {
  background: var(--theory-surface);
  border-color: var(--theory-border-strong);
}

.ta-share-btn:focus-visible {
  outline: 2px solid var(--theory-accent);
  outline-offset: 2px;
}

.ta-share-btn.is-copied {
  border-color: var(--ta-meter-strong);
  color: var(--ta-meter-strong);
}

.ta-share-btn__icon {
  display: inline-block;
  font-size: 14px;
  line-height: 1;
}

.ta-share-btn:hover .ta-share-btn__icon {
  transform: rotate(-15deg);
}

@media (prefers-reduced-motion: reduce) {
  .ta-share-btn:hover .ta-share-btn__icon {
    transform: none;
  }
}

.ta-chapter-panel__actions {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
````

### `src/styles/components/shared/buttons.css`
````
/* BUTTONS */
.btn {
  align-items: center;
  background: linear-gradient(
    180deg,
    var(--accent) 0%,
    color-mix(in srgb, var(--accent) 90%, #000) 100%
  );
  color: var(--accent-fg, #0a0a0b);
  border: var(--border-width) solid color-mix(in srgb, var(--accent) 80%, #000);
  border-radius: 8px;
  display: inline-flex;
  justify-content: center;
  padding: 12px 24px;
  min-height: 44px;
  font-family: 'Inter', sans-serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.1),
    0 2px 4px color-mix(in srgb, var(--accent) 15%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);
  transition:
    filter var(--duration-micro) var(--ease-out),
    transform var(--duration-micro) var(--ease-out),
    border-color var(--duration-micro) var(--ease-out),
    color var(--duration-micro) var(--ease-out),
    box-shadow var(--duration-micro) var(--ease-out);
  white-space: nowrap;
}
@media (hover: hover) and (pointer: fine) {
  .btn:hover {
    filter: brightness(1.05);
    box-shadow:
      0 1px 2px rgba(0, 0, 0, 0.12),
      0 4px 8px color-mix(in srgb, var(--accent) 22%, transparent),
      inset 0 1px 0 rgba(255, 255, 255, 0.2);
  }
}
.btn:active {
  transform: scale(0.97);
}
.btn:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 2px var(--bg),
    0 0 0 4px var(--accent);
}
.btn-sm {
  align-items: center;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  justify-content: center;
  letter-spacing: 0.08em;
  line-height: 1;
  min-height: 36px;
  padding: 6px 14px;
  font-size: 12px;
  text-transform: uppercase;
  transition:
    opacity var(--duration-micro) var(--ease-out),
    transform var(--duration-micro) var(--ease-out),
    border-color var(--duration-micro) var(--ease-out),
    color var(--duration-micro) var(--ease-out),
    background var(--duration-micro) var(--ease-out),
    box-shadow var(--duration-micro) var(--ease-out);
  white-space: nowrap;
}
.btn-sm:active {
  transform: scale(0.97);
}
.btn-sm:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 2px var(--bg),
    0 0 0 4px var(--accent);
}
.btn:disabled,
.btn-sm:disabled,
.btn-complete:disabled {
  cursor: not-allowed;
  opacity: 0.4;
  pointer-events: none;
}
.btn-ghost {
  background: transparent;
  color: var(--muted);
  border: var(--border-width) solid var(--border);
}
@media (hover: hover) and (pointer: fine) {
  .btn-ghost:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
}
.btn-danger {
  background: transparent;
  color: var(--red);
  border: var(--border-width) solid #3a1a1a;
}
@media (hover: hover) and (pointer: fine) {
  .btn-danger:hover {
    border-color: var(--red);
  }
}
.btn-danger:focus-visible {
  box-shadow:
    0 0 0 2px var(--bg),
    0 0 0 4px var(--red);
}

@media (prefers-reduced-motion: reduce) {
  .btn:active,
  .auth-tab:active {
    transform: none;
  }
}

@media (hover: none) and (pointer: coarse) {
  .btn:active,
  .btn-complete:active,
  .auth-tab:active {
    opacity: 0.9;
    transform: scale(0.96);
  }
}
````

### `src/styles/components/shared/files.css`
````
/* Files */
.files-toolbar {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-top: 18px;
  flex-wrap: wrap;
}
.files-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 16px;
}
.file-card {
  background: var(--card);
  border: var(--border-width) solid var(--border);
  border-radius: 8px;
  padding: 18px;
}
.file-card-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
  margin-bottom: 12px;
}
.file-card-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-strong);
  word-break: break-word;
}
.file-card-meta,
.file-card-summary {
  font-size: 12px;
  color: var(--muted);
  line-height: 1.6;
}
.file-card-summary {
  margin-bottom: 12px;
}
.file-card-preview {
  margin: 0 0 12px;
  padding: 12px;
  background: #111;
  border: var(--border-width) solid var(--border);
  border-radius: 8px;
  color: var(--text-soft);
  font-size: 12px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
  max-height: 280px;
  overflow: auto;
}
.file-card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}
.file-card-tag {
  background: var(--insight-code-bg);
  border: var(--border-width) solid var(--insight-border);
  color: var(--insight-strong);
  border-radius: 16px;
  padding: 6px 10px;
  font-size: 12px;
}
.file-card-meta-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.file-card-meta-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
  color: var(--muted);
  border-top: var(--border-width-hairline) solid var(--overlay-soft);
  padding-top: 8px;
}
.file-card-meta-row strong {
  color: var(--text-strong);
  text-align: right;
}

````

### `src/styles/components/shared/glass-surface.css`
````
/* Frosted glass surfaces — TabNav etalon (memory-bank/reference/mobile-tab-nav-background-standard.md) */

.glass-surface {
  background: var(--glass-bg);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  border: var(--border-width) solid var(--glass-border);
  border-radius: var(--glass-radius-panel);
  box-shadow: var(--glass-shadow);
}

.glass-surface--inner {
  border-radius: var(--glass-radius-inner);
}

.glass-surface--card {
  background: var(--glass-bg-card);
}

/* Ghost tactical bisected lighting — cyan left, crimson right (container surfaces only) */
.ghost-glass,
.app-hero__glass,
.app-shell .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout)),
.ta-shell .journal-tab-layout .ta-period,
.ta-shell .journal-tab-layout .ta-calc-note,
.ta-shell .journal-tab-layout .ew-trigger,
.ta-shell .journal-tab-layout .journal-chart-empty,
.ta-shell .journal-tab-layout .journal-history-empty {
  position: relative;
  isolation: isolate;
  background: color-mix(in srgb, var(--surface, #141415) 76%, transparent);
  backdrop-filter: blur(var(--glass-blur, 20px));
  -webkit-backdrop-filter: blur(var(--glass-blur, 20px));
  border: var(--border-width) solid var(--border-subtle, rgba(255, 255, 255, 0.08));
  box-shadow:
    0 1px 0 color-mix(in srgb, #fff 4%, transparent) inset,
    inset 1px 0 0 color-mix(in srgb, var(--accent-cyan) 10%, transparent),
    inset -1px 0 0 color-mix(in srgb, var(--accent-crimson) 8%, transparent),
    0 20px 48px -28px rgba(0, 0, 0, 0.5);
}

.ghost-glass::before,
.ghost-glass::after,
.app-hero__glass::before,
.app-hero__glass::after,
.app-shell .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout))::before,
.app-shell .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout))::after,
.ta-shell .journal-tab-layout .ta-period::before,
.ta-shell .journal-tab-layout .ta-period::after,
.ta-shell .journal-tab-layout .ta-calc-note::before,
.ta-shell .journal-tab-layout .ta-calc-note::after,
.ta-shell .journal-tab-layout .ew-trigger::before,
.ta-shell .journal-tab-layout .ew-trigger::after,
.ta-shell .journal-tab-layout .journal-chart-empty::before,
.ta-shell .journal-tab-layout .journal-chart-empty::after,
.ta-shell .journal-tab-layout .journal-history-empty::before,
.ta-shell .journal-tab-layout .journal-history-empty::after {
  border-radius: inherit;
  content: '';
  inset: 0;
  pointer-events: none;
  position: absolute;
  z-index: 0;
}

.ghost-glass::before,
.app-hero__glass::before,
.app-shell .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout))::before,
.ta-shell .journal-tab-layout .ta-period::before,
.ta-shell .journal-tab-layout .ta-calc-note::before,
.ta-shell .journal-tab-layout .ew-trigger::before,
.ta-shell .journal-tab-layout .journal-chart-empty::before,
.ta-shell .journal-tab-layout .journal-history-empty::before {
  background: radial-gradient(ellipse 42% 88% at 0% 50%, var(--glow-cyan) 0%, transparent 68%);
  opacity: 0.55;
}

.ghost-glass::after,
.app-hero__glass::after,
.app-shell .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout))::after,
.ta-shell .journal-tab-layout .ta-period::after,
.ta-shell .journal-tab-layout .ta-calc-note::after,
.ta-shell .journal-tab-layout .ew-trigger::after,
.ta-shell .journal-tab-layout .journal-chart-empty::after,
.ta-shell .journal-tab-layout .journal-history-empty::after {
  background: radial-gradient(ellipse 42% 88% at 100% 50%, var(--glow-crimson) 0%, transparent 68%);
  opacity: 0.5;
}

/* Keep interactive content above bisect washes */
.ghost-glass > *,
.app-hero__glass > *,
.app-shell .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout)) > *,
.ta-shell .journal-tab-layout .ta-period > *,
.ta-shell .journal-tab-layout .ta-calc-note > *,
.ta-shell .journal-tab-layout .ew-trigger > *,
.ta-shell .journal-tab-layout .journal-chart-empty > *,
.ta-shell .journal-tab-layout .journal-history-empty > * {
  position: relative;
  z-index: 1;
}

/* Tab shells — drop theory-apple orange/purple page wash */
.app-shell .ta-shell:not(.training-load-menu) {
  --ta-bg: transparent;
}

html[data-theme='light'] .ghost-glass,
html[data-theme='light'] .app-hero__glass,
html[data-theme='light']
  .app-shell
  .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout)),
html[data-theme='light'] .ta-shell .journal-tab-layout .ta-period,
html[data-theme='light'] .ta-shell .journal-tab-layout .ta-calc-note,
html[data-theme='light'] .ta-shell .journal-tab-layout .ew-trigger,
html[data-theme='light'] .ta-shell .journal-tab-layout .journal-chart-empty,
html[data-theme='light'] .ta-shell .journal-tab-layout .journal-history-empty {
  background: var(--surface, #ffffff);
  backdrop-filter: blur(var(--glass-blur, 20px));
  -webkit-backdrop-filter: blur(var(--glass-blur, 20px));
  border-color: var(--border-subtle, rgba(0, 0, 0, 0.08));
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.04),
    0 4px 12px rgba(0, 0, 0, 0.06);
}

html[data-theme='light'] .app-shell .ta-shell:not(.training-load-menu):has(.journal-tab-layout) {
  background: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  border: none;
  box-shadow: none;
}

html[data-theme='light']
  .app-shell
  .ta-shell:not(.training-load-menu):has(.journal-tab-layout)::before,
html[data-theme='light']
  .app-shell
  .ta-shell:not(.training-load-menu):has(.journal-tab-layout)::after {
  content: none;
  display: none;
}

/* Journal section containers — same lift as Theory `.ta-chapter-panel` (inner only) */
html[data-theme='light'] .ta-shell .journal-tab-layout .ta-calc-section {
  background: transparent;
  border: none;
  box-shadow: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

html[data-theme='light'] .ta-shell .journal-tab-layout .ta-section-inner.ta-calc-section__inner {
  background: var(--ta-surface, var(--surface, #ffffff));
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  border-color: var(--ta-border, var(--border-subtle, rgba(0, 0, 0, 0.08)));
  box-shadow: var(--section-elevation);
}

html[data-theme='light'] .ghost-glass::before,
html[data-theme='light'] .app-hero__glass::before,
html[data-theme='light']
  .app-shell
  .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout))::before,
html[data-theme='light'] .ta-shell .journal-tab-layout .ta-period::before,
html[data-theme='light'] .ta-shell .journal-tab-layout .ta-calc-note::before,
html[data-theme='light'] .ta-shell .journal-tab-layout .ew-trigger::before,
html[data-theme='light'] .ta-shell .journal-tab-layout .journal-chart-empty::before,
html[data-theme='light'] .ta-shell .journal-tab-layout .journal-history-empty::before {
  opacity: 0;
}

html[data-theme='light'] .ghost-glass::after,
html[data-theme='light'] .app-hero__glass::after,
html[data-theme='light']
  .app-shell
  .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout))::after,
html[data-theme='light'] .ta-shell .journal-tab-layout .ta-period::after,
html[data-theme='light'] .ta-shell .journal-tab-layout .ta-calc-note::after,
html[data-theme='light'] .ta-shell .journal-tab-layout .ew-trigger::after,
html[data-theme='light'] .ta-shell .journal-tab-layout .journal-chart-empty::after,
html[data-theme='light'] .ta-shell .journal-tab-layout .journal-history-empty::after {
  opacity: 0;
}

@media (prefers-reduced-transparency: reduce) {
  .glass-surface,
  .glass-surface--card {
    background: var(--surface);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }

  .ghost-glass,
  .app-hero__glass,
  .app-shell .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout)),
  .ta-shell .journal-tab-layout .ta-period,
  .ta-shell .journal-tab-layout .ta-calc-note,
  .ta-shell .journal-tab-layout .ew-trigger,
  .ta-shell .journal-tab-layout .journal-chart-empty,
  .ta-shell .journal-tab-layout .journal-history-empty {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: var(--surface, #141415);
  }

  .ghost-glass::before,
  .ghost-glass::after,
  .app-hero__glass::before,
  .app-hero__glass::after,
  .app-shell .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout))::before,
  .app-shell .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout))::after,
  .ta-shell .journal-tab-layout .ta-period::before,
  .ta-shell .journal-tab-layout .ta-period::after,
  .ta-shell .journal-tab-layout .ta-calc-note::before,
  .ta-shell .journal-tab-layout .ta-calc-note::after,
  .ta-shell .journal-tab-layout .ew-trigger::before,
  .ta-shell .journal-tab-layout .ew-trigger::after,
  .ta-shell .journal-tab-layout .journal-chart-empty::before,
  .ta-shell .journal-tab-layout .journal-chart-empty::after,
  .ta-shell .journal-tab-layout .journal-history-empty::before,
  .ta-shell .journal-tab-layout .journal-history-empty::after {
    content: none;
  }

  .ghost-glass,
  .app-hero__glass,
  .app-shell .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout)),
  .ta-shell .journal-tab-layout .ta-period,
  .ta-shell .journal-tab-layout .ta-calc-note,
  .ta-shell .journal-tab-layout .ew-trigger,
  .ta-shell .journal-tab-layout .journal-chart-empty,
  .ta-shell .journal-tab-layout .journal-history-empty {
    box-shadow:
      0 1px 0 color-mix(in srgb, #fff 4%, transparent) inset,
      0 20px 48px -28px rgba(0, 0, 0, 0.5);
  }

  .ta-shell .journal-tab-layout .ta-section-inner.ta-calc-section__inner {
    box-shadow: var(--section-elevation);
  }

  html[data-theme='light'] .ghost-glass,
  html[data-theme='light'] .app-hero__glass,
  html[data-theme='light'] .app-shell .ta-shell:not(.training-load-menu),
  html[data-theme='light'] .ta-shell .journal-tab-layout .ta-period,
  html[data-theme='light'] .ta-shell .journal-tab-layout .ta-calc-note,
  html[data-theme='light'] .ta-shell .journal-tab-layout .ew-trigger,
  html[data-theme='light'] .ta-shell .journal-tab-layout .journal-chart-empty,
  html[data-theme='light'] .ta-shell .journal-tab-layout .journal-history-empty {
    background: var(--surface, #ffffff);
    box-shadow:
      0 1px 0 color-mix(in srgb, #fff 28%, transparent) inset,
      0 16px 40px -24px rgba(0, 0, 0, 0.12);
  }

  html[data-theme='light'] .ta-shell .journal-tab-layout .ta-section-inner.ta-calc-section__inner {
    background: var(--ta-surface, var(--surface, #ffffff));
    box-shadow: var(--section-elevation);
  }
}

/* Phone/tablet: drop the ghost-glass rear plate on tab shells (Calculator
 * `.ta-stack--calc` sat inside this painted frame). Journal keeps inner cards. */
@media (max-width: 899px) {
  html[data-theme='light']
    .app-shell
    .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout)),
  .app-shell .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout)) {
    background: transparent;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    border: none;
    box-shadow: none;
  }

  html[data-theme='light']
    .app-shell
    .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout))::before,
  html[data-theme='light']
    .app-shell
    .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout))::after,
  .app-shell .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout))::before,
  .app-shell .ta-shell:not(.training-load-menu):not(:has(.journal-tab-layout))::after {
    content: none;
    display: none;
  }
}
````

### `src/styles/components/shared/hero.css`
````
/* HERO */
.hero {
  border-left: 3px solid var(--accent);
  padding: 0 0 0 28px;
  margin-bottom: 48px;
}
.hero-label {
  font-size: 12px;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 10px;
}
.hero h1 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 32px;
  letter-spacing: 0.04em;
  line-height: 1;
  color: var(--text-strong);
}
.hero p {
  margin-top: 10px;
  color: var(--muted);
  font-size: 12px;
  max-width: 520px;
}

````

### `src/styles/components/shared/inputs.css`
````
/* INPUTS */
.input-label {
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--muted);
}
.input-field {
  background: var(--surface);
  border: var(--border-width) solid var(--border);
  border-radius: 8px;
  padding: 10px 14px;
  color: var(--text);
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  font-weight: 400;
  outline: none;
  transition: border-color var(--duration-micro) var(--ease-out);
  width: 100%;
}
.input-field:focus {
  border-color: var(--accent);
}
.input-field::placeholder {
  color: var(--text-placeholder);
}
select.input-field {
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23888' d='M2 4l4 4 4-4'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 32px;
}
select.input-field option {
  background: var(--card);
  color: var(--text);
}

input[type='search']::-webkit-search-decoration,
input[type='search']::-webkit-search-cancel-button,
input[type='search']::-webkit-search-results-button,
input[type='search']::-webkit-search-results-decoration {
  display: none;
}

input[type='date'],
input[type='time'],
input[type='datetime-local'] {
  -webkit-appearance: none;
  appearance: none;
}

````

### `src/styles/components/shared/insight.css`
````
/* INSIGHT BOX */
.insight {
  background: var(--color-insight-bg);
  border: var(--border-width) solid var(--color-insight-border);
  border-left: 3px solid var(--color-insight-text);
  border-radius: 8px;
  padding: 16px 20px;
  font-size: 12px;
  color: var(--color-insight-text);
  line-height: 1.75;
  margin-bottom: 24px;
}
.insight strong { color: var(--color-insight-strong); }
.insight code {
  font-family: var(--font-mono);
  background: var(--color-insight-code-bg);
  padding: 1px 5px;
  border-radius: 8px;
  font-size: 12px;
  color: var(--color-insight-strong);
}

/* Light theme — opaque warm panel, clear separation from frosted shell */
html[data-theme='light'] .insight {
  background: var(--insight-bg);
  border-color: var(--insight-border);
  border-left-color: var(--accent-text, #b45309);
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.06),
    0 4px 12px rgba(120, 53, 15, 0.08);
  color: var(--insight-text);
  font-size: 13px;
}

html[data-theme='light'] .insight strong {
  color: var(--insight-strong);
}

html[data-theme='light'] .insight code {
  background: var(--insight-code-bg);
  border: var(--border-width) solid color-mix(in srgb, var(--insight-border) 60%, transparent);
  color: var(--insight-strong);
}

````

### `src/styles/components/shared/motion-focus.css`
````
/* Motion and focus */
button:focus-visible,
input:focus-visible,
select:focus-visible,
a:focus-visible,
[role='button']:focus-visible,
.ew-trigger:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(255, 122, 58, 0.18);
}

@media (prefers-reduced-motion: reduce) {
  .btn,
  .btn-sm,
  .btn-complete,
  .tab-btn,
  .auth-tab,
  .training-progress-fill {
    transition: none !important;
  }
}

@media (max-width: 600px) {
  .rest-card-q-options { flex-direction: column; }
}

@media (max-width: 430px) {
  .auth-card {
    border-radius: 8px;
    max-width: 100%;
    padding: 24px 18px;
  }

  .auth-tabs {
    margin-bottom: 22px;
  }

  .auth-tab {
    font-size: 16px;
    padding: 10px 16px;
  }

  .input-field {
    border-radius: 8px;
    font-size: 16px;
    padding: 14px;
  }

  .btn {
    border-radius: 8px;
    font-size: 12px;
    min-height: 44px;
    padding: 14px 24px;
  }

  .btn-sm {
    font-size: 12px;
    padding: 8px 14px;
  }

  .btn-complete {
    border-radius: 8px;
    font-size: 20px;
    padding: 16px 24px;
  }

  .donut-cat-name { font-size: 12px; }
  .donut-name { font-size: 12px; }
  .files-grid { grid-template-columns: 1fr; }
  .file-card { padding: 14px; }
  .file-card-name { font-size: 14px; }
  .file-card-preview { max-height: 200px; font-size: 12px; }
}
````

### `src/styles/components/shared/note-box.css`
````
/* NOTE BOX */
.note-box {
  background: var(--color-insight-bg);
  border: var(--border-width) solid var(--color-insight-border);
  border-radius: 8px;
  padding: 14px 18px;
  font-size: 12px;
  color: var(--color-insight-text);
  line-height: 1.65;
  margin-top: 14px;
}
.note-box strong { color: var(--color-accent); }

/* Volume legend chips inside calculator note-box */
.vol-legend--high { color: var(--accent-soft); font-weight: 600; }
.vol-legend--mid  { color: var(--muted); }
.vol-legend--low  { color: var(--color-destructive); font-weight: 600; }

````

### `src/styles/components/shared/premium-input.css`
````
/* ===== PREMIUM INPUT ===== */
.pi-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.pi-label {
  color: var(--theory-muted, var(--muted));
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  transition: color var(--duration-micro) var(--ease-out);
}
.pi-label--focused {
  color: var(--theory-accent, var(--accent));
}
.pi-label--error {
  color: var(--red);
}
.ta-shell .pi-label {
  color: var(--ta-text-muted);
}
.ta-shell .pi-label--focused {
  color: var(--ta-calc-accent);
}
.ta-shell .pi-label--error {
  color: var(--ta-calc-error);
}

.pi-wrapper {
  align-items: center;
  background: var(--theory-surface, var(--surface));
  border: var(--border-width) solid var(--theory-border, var(--border));
  border-radius: 12px;
  display: flex;
  overflow: hidden;
  position: relative;
  transition:
    border-color var(--duration-micro) var(--ease-out),
    box-shadow var(--duration-micro) var(--ease-out),
    transform var(--duration-micro) var(--ease-out);
}
.pi-wrapper:hover {
  border-color: var(--theory-border-strong, #444);
}
.pi-wrapper--focused {
  border-color: var(--theory-accent, var(--accent));
  box-shadow: 0 0 0 3px var(--theory-accent-border, rgba(240, 122, 67, 0.22));
  transform: translateY(-1px);
}
.pi-wrapper--error {
  border-color: var(--red);
  box-shadow: 0 0 0 3px rgba(255, 77, 77, 0.18);
}
.ta-shell .pi-wrapper {
  background: var(--ta-calc-surface);
  border-color: var(--ta-calc-border);
}
.ta-shell .pi-wrapper:hover {
  border-color: var(--ta-border-strong);
}
.ta-shell .pi-wrapper--focused {
  border-color: var(--ta-calc-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--ta-calc-accent) 28%, transparent);
}
.ta-shell .pi-wrapper--focused .pi-input {
  font-weight: 600;
  transform: scale(1.02);
  transform-origin: left center;
}
.ta-shell .pi-wrapper--error {
  border-color: var(--ta-calc-error);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--ta-calc-error) 22%, transparent);
}

.pi-input {
  -moz-appearance: textfield;
  -webkit-appearance: none;
  appearance: none;
  background: transparent;
  border: none;
  color: var(--theory-text, var(--text));
  font-size: 16px;
  font-variant-numeric: tabular-nums lining-nums;
  letter-spacing: 0;
  line-height: 1.47;
  outline: none;
  padding: 14px 16px;
  padding-left: var(--pi-pl, 16px);
  padding-right: var(--pi-pr, 16px);
  transition:
    color var(--duration-micro) var(--ease-out),
    transform var(--duration-micro) var(--ease-out);
  width: 100%;
}
.ta-shell .pi-input {
  color: var(--ta-text);
}
.pi-input::placeholder {
  color: var(--theory-muted, var(--muted));
  opacity: 0.55;
}
.pi-input[type='number']::-webkit-outer-spin-button,
.pi-input[type='number']::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.pi-unit {
  color: var(--theory-muted, var(--muted));
  font-size: 12px;
  font-weight: 600;
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  user-select: none;
  white-space: nowrap;
  z-index: 1;
}

.pi-message {
  font-size: 12px;
  letter-spacing: 0;
  line-height: 1.4;
  margin: 0;
  overflow: hidden;
}
.pi-message--error {
  color: var(--red);
}
.pi-message--helper {
  color: var(--theory-muted, var(--muted));
}
.ta-shell .pi-message--error {
  color: var(--ta-calc-error);
}
.ta-shell .pi-message--helper {
  color: var(--ta-text-muted);
}

@media (prefers-reduced-motion: reduce) {
  .pi-wrapper,
  .pi-label,
  .pi-input {
    transition: none !important;
    transform: none !important;
  }
  .pi-message--enter {
    animation: none !important;
  }
}

.pi-message--enter {
  animation: pi-message-in 180ms var(--ease-out, ease-out) both;
}

@keyframes pi-message-in {
  from {
    opacity: 0;
    transform: translate3d(0, -4px, 0) scale(0.98);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}
````

### `src/styles/components/shared/stepper.css`
````
/* ===== STEPPER VARIANT ===== */
.pi-stepper {
  align-items: stretch;
  display: flex;
  gap: 8px;
  width: 100%;
}

.pi-stepper .pi-wrapper--stepper {
  flex: 1 1 auto;
}

.pi-stepper__btn {
  align-items: center;
  appearance: none;
  -webkit-appearance: none;
  background: var(--theory-surface, var(--surface));
  border: var(--border-width) solid var(--theory-border, var(--border));
  border-radius: 12px;
  color: var(--theory-text, var(--text));
  cursor: pointer;
  display: inline-flex;
  flex: 0 0 auto;
  font-size: 20px;
  font-weight: 500;
  height: 44px;
  justify-content: center;
  line-height: 1;
  padding: 0;
  touch-action: manipulation;
  transition:
    transform 200ms cubic-bezier(0.4, 0, 0.2, 1),
    background 150ms ease,
    border-color 150ms ease;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  width: 44px;
}
.ta-shell .pi-stepper__btn {
  background: var(--ta-calc-surface);
  border-color: var(--ta-calc-border);
  color: var(--ta-text);
}

@media (hover: hover) {
  .pi-stepper__btn:hover {
    background: var(--theory-surface-raised, var(--surface-raised, #1c222c));
    border-color: var(--theory-border-strong, #444);
  }
  .ta-shell .pi-stepper__btn:hover {
    background: var(--ta-surface-2);
    border-color: var(--ta-border-strong);
  }
}

.pi-stepper__btn:active {
  transform: scale(0.96);
}

.pi-stepper__btn:focus-visible {
  outline: 2px solid var(--ta-calc-accent, var(--theory-accent, var(--accent)));
  outline-offset: 2px;
}

.pi-stepper__btn[disabled],
.pi-stepper.is-disabled .pi-stepper__btn {
  cursor: not-allowed;
  opacity: 0.4;
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .pi-stepper__btn { transition: none !important; transform: none !important; }
}

````

### `src/styles/components/shared/theme-toggle.css`
````
.theme-toggle {
  position: fixed;
  top: max(16px, var(--sat, env(safe-area-inset-top, 0px)));
  right: max(16px, var(--sar, env(safe-area-inset-right, 0px)));
  left: auto;
  z-index: 100;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  pointer-events: auto;
}

.theme-toggle__track {
  display: flex;
  align-items: center;
  width: 56px;
  height: 32px;
  padding: 2px;
  border-radius: 8px;
  background: var(--surface-raised);
  border: var(--border-width) solid var(--border);
  transition:
    background var(--duration-micro) var(--ease-out),
    border-color var(--duration-micro) var(--ease-out);
}

.theme-toggle__thumb {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  color: var(--text-strong);
  background: var(--card);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
  transition:
    transform var(--duration-short) var(--ease-out),
    background var(--duration-micro) var(--ease-out);
}

.theme-toggle__thumb.is-light {
  transform: translateX(0);
}

.theme-toggle__thumb.is-dark {
  transform: translateX(24px);
}

.theme-toggle:hover .theme-toggle__track {
  border-color: var(--accent);
}

.theme-toggle:active .theme-toggle__thumb {
  transform: scale(0.92);
}

.theme-toggle:active .theme-toggle__thumb.is-dark {
  transform: translateX(24px) scale(0.92);
}

.theme-toggle:focus-visible {
  outline: none;
}

.theme-toggle:focus-visible .theme-toggle__track {
  box-shadow: var(--focus-ring);
}

@media (prefers-reduced-motion: reduce) {
  .theme-toggle__track,
  .theme-toggle__thumb {
    transition: none !important;
  }
}

/* Auth stage theme positioning (legacy, now unused but kept for reference) */
.auth-stage__theme {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 2;
  pointer-events: auto;
}
````

### `src/styles/components/split/split-constructor.css`
````
/* Split constructor — extends shared app-tab-shell */

.app-tab-shell--split {
  container-name: split;
  container-type: inline-size;
}

/*
 * Soft accent atmosphere on the split shell — mirrors app-hero__glass washes.
 * Light: Peak amber radials (Ghost cyan/crimson stay opacity 0 on other shells).
 * Dark: whisper of split purple into the glass fill; Ghost bisect unchanged.
 */
html[data-theme='light'] .app-shell .ta-shell.ta-shell--split {
  background: #f5f5f7;
  border-color: rgba(0, 0, 0, 0.07);
}

html[data-theme='light'] .app-shell .ta-shell.ta-shell--split::before {
  opacity: 0;
  background: radial-gradient(
    ellipse 72% 88% at 6% 18%,
    color-mix(in srgb, var(--accent, #ffb020) 10%, transparent) 0%,
    transparent 64%
  );
}

html[data-theme='light'] .app-shell .ta-shell.ta-shell--split::after {
  opacity: 0;
  background: radial-gradient(
    ellipse 58% 72% at 94% 82%,
    color-mix(in srgb, var(--accent-soft, var(--accent, #ffb020)) 10%, transparent) 0%,
    transparent 66%
  );
}

html[data-theme='dark'] .app-shell .ta-shell.ta-shell--split {
  background: color-mix(
    in srgb,
    var(--ta-sec-04, #d946ef) 7%,
    color-mix(in srgb, var(--surface, #141415) 76%, transparent)
  );
}

/* Бар «АТЛЕТ» и шапка сплита не должны стоять далеко друг от друга:
   дефолт .ta-stack даёт margin-top 28px + padding-top 20px воздуха. */
.app-shell .ta-shell.ta-shell--split > .ta-stack {
  margin-top: var(--space-1);
  padding-top: var(--space-3);
}

/* Первая секция сплита начинаем компактнее — воздух внутри её рамки
   был 40px, что после сокращения внешних отступов смотрится дырой. */
.app-shell .ta-shell.ta-shell--split > .ta-stack > .ta-calc-section:first-child .ta-section-inner {
  padding-top: var(--space-5);
}

/* Первая секция (теперь «База упражнений») выравнивается по центру,
   как остальные секции конструктора. */

.split-validation {
  margin: var(--space-4) 0 0;
  font-size: var(--type-14);
  line-height: 1.5;
  color: var(--red);
}

/* Toolbar as app-tab-section */
.split-toolbar {
  container-name: split-toolbar;
  container-type: inline-size;
}

.split-toolbar__layout {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

/* «Дней в неделю» — отдельный центрированный блок под названием сплита. */
.split-toolbar__days {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  text-align: center;
}

.split-toolbar .split-toolbar__days .split-segment {
  align-self: center;
  width: min(360px, 100%);
}

/* Выбор сплита — в одной плоскости с блоком «ПРОФИЛИ»: центрированный узел,
   выбранный сплит «карточкой» с ✎/«Удалить» на правом краю,
   справа в той же линии — жёлтый «+ Новый сплит». */
.split-toolbar__splits {
  --split-toolbar-control-min: 2.75rem;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  width: min(520px, 100%);
  margin-inline: auto;
}

.split-toolbar__splits .split-toolbar__splits-title {
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  text-align: center;
}

.split-toolbar__split-line {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: var(--space-2);
  min-width: 0;
}

.split-toolbar__split-inline {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: stretch;
  gap: var(--space-1);
  padding: var(--space-1);
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface-raised);
}

/* Триггер меню растворяется в плоскости ряда — выглядит единым полем, */
.split-toolbar__split-inline .split-picker {
  flex: 1 1 auto;
  min-width: 0;
}

.split-toolbar__split-inline .ew-trigger {
  min-height: 2.75rem;
  height: 100%;
  border: none;
  box-shadow: none;
  background: transparent;
  padding-inline: var(--space-3);
}

.split-toolbar__splits .split-hub__icon-btn {
  align-self: stretch;
  min-height: 2.75rem;
}

.split-toolbar__splits .split-toolbar__action--primary {
  flex: 0 0 auto;
  align-self: stretch;
}

.split-toolbar__splits .split-hub__icon-btn[disabled] {
  opacity: 0.4;
  cursor: not-allowed;
}

@media (hover: hover) and (pointer: fine) {
  .split-toolbar__row .split-hub__icon-btn:hover:not(:disabled) {
    color: var(--text-primary, var(--text));
    border-color: var(--border-subtle, var(--border));
    background: var(--overlay-subtle, transparent);
  }

  .split-toolbar__action--primary:hover:not(:disabled) {
    opacity: 0.92;
  }
}

.split-toolbar__field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  min-width: 0;
}

/* «Название сплита» — отдельный контейнер-карточка, чтобы поле и подсказка
   читались как единый блок, а не растворялись в фоне. */
.split-toolbar__field--grow {
  width: min(520px, 100%);
  margin-inline: auto;
  align-items: center;
  padding: var(--space-4);
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface-raised);
}

/* Подпись поля — свой блок, текст по центру. */
.split-toolbar__field--grow .split-toolbar__label {
  width: 100%;
  text-align: center;
}

/* Подсказка — отдельный центрированный контейнер (больше не липнет к подписи). */
.split-toolbar__field--grow .split-toolbar__help {
  width: 100%;
  max-width: 26rem;
  margin: 0;
  text-align: center;
}

.split-toolbar__label,
.split-toolbar__legend {
  font-size: var(--type-14);
  font-weight: 600;
  line-height: 1.33;
  color: var(--text);
}

.split-toolbar__help {
  max-width: 36rem;
  margin: calc(var(--space-2) * -1) 0 0;
  color: var(--text-secondary);
  font-size: var(--type-14);
  line-height: 1.45;
}

.split-toolbar__legend {
  display: block;
  margin: 0 0 var(--space-2);
  padding: 0;
}

.split-toolbar__input {
  width: 100%;
  min-height: 2.75rem;
  padding: var(--space-3);
  border-radius: var(--radius-sm);
  border: var(--border-width) solid var(--border);
  background: var(--surface-raised);
  color: var(--text);
  font-size: var(--type-16);
  font-weight: 500;
  transition:
    border-color var(--duration-micro) var(--ease-in-out),
    opacity var(--duration-micro) var(--ease-in-out);
}

.split-toolbar__input::placeholder {
  color: var(--text-placeholder);
  font-weight: 400;
}

@media (hover: hover) and (pointer: fine) {
  .split-toolbar__input:hover {
    border-color: color-mix(in srgb, var(--accent) 35%, var(--border));
  }
}

.split-toolbar__input:focus-visible {
  border-color: var(--accent);
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.split-toolbar .split-picker .ew-trigger {
  min-height: var(--split-toolbar-control-min, 2.75rem);
  height: 100%;
  border-radius: var(--radius-sm);
  background: var(--surface-raised);
  border-color: var(--border);
  box-shadow: none;
  padding: var(--space-3) var(--space-4);
}

.split-toolbar .split-picker .ew-trigger--placeholder .ew-trigger-name {
  color: var(--text-secondary);
  font-weight: 400;
}

@media (hover: hover) and (pointer: fine) {
  .split-toolbar .split-picker .ew-trigger:hover {
    border-color: color-mix(in srgb, var(--accent) 35%, var(--border));
  }
}

.split-toolbar .split-picker .ew-trigger:focus-visible {
  border-color: var(--accent, #ffb020);
  outline: 2px solid var(--accent, #ffb020);
  outline-offset: 2px;
}

.split-toolbar .split-picker .ew-option {
  min-height: 44px;
}

.split-toolbar .split-picker .ew-option.is-active {
  background: color-mix(in srgb, var(--accent, #ffb020) 16%, transparent);
  border-color: color-mix(in srgb, var(--accent, #ffb020) 40%, transparent);
}

.split-toolbar .split-picker .ew-option-check {
  background: var(--accent, #ffb020);
  color: #0a0a0b;
}

.split-toolbar__action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  width: auto;
  flex: 1 1 auto;
  min-height: var(--split-toolbar-control-min, 2.75rem);
  height: auto;
  align-self: stretch;
  padding: 0 var(--space-4);
  border-radius: var(--radius-sm);
  border: var(--border-width) solid var(--border);
  background: var(--surface-raised);
  color: var(--text);
  font-size: var(--type-14);
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition:
    transform var(--duration-micro) var(--ease-out),
    border-color var(--duration-micro) var(--ease-out),
    background var(--duration-micro) var(--ease-out),
    opacity var(--duration-micro) var(--ease-out);
}

.split-toolbar__row .split-toolbar__action {
  align-self: flex-end;
  flex: 0 0 auto;
}

.split-toolbar__action:active:not(:disabled) {
  transform: scale(0.98);
  opacity: 0.92;
}

.split-toolbar__action:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.split-toolbar__action:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.split-toolbar__action--ghost {
  border-color: var(--border);
  background: var(--surface-raised);
  color: var(--text);
}

/* Жёлтая CTA — «+ Новый сплит», в тон «База силовых профиля». */
.split-toolbar__action--primary {
  border-color: var(--accent, #ffb020);
  background: var(--accent, #ffb020);
  color: var(--accent-fg, #0a0a0b);
  font-weight: 600;
}

@media (hover: hover) and (pointer: fine) {
  .split-toolbar__action--ghost:hover {
    border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
  }

  .split-toolbar__action--muted:hover:not(:disabled) {
    color: var(--text);
    border-color: color-mix(in srgb, var(--text) 20%, var(--border));
  }

  .split-toolbar__action--save:hover {
    opacity: 0.92;
  }
}

/* Повторить/Сохранить — отдельный ряд действий под строкой сплита. */
.split-toolbar__actions {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-2);
  width: 100%;
}

.split-toolbar__actions .split-toolbar__action {
  flex: 0 0 auto;
}

.split-toolbar__action--muted {
  border-color: var(--border);
  background: var(--surface-raised);
  color: var(--text-secondary);
}

.split-toolbar__action--save {
  border-color: var(--accent, #ffb020);
  background: var(--accent, #ffb020);
  color: var(--accent-fg, #0a0a0b);
  font-weight: 600;
}

.split-toolbar__action-icon {
  font-size: var(--type-16);
  line-height: 1;
}

.split-toolbar__action-text-short {
  display: none;
}

.split-toolbar__settings {
  display: grid;
  gap: var(--space-3);
  grid-template-columns: minmax(0, 1fr);
}

.split-toolbar__panel {
  margin: 0;
  padding: var(--space-3);
  min-width: 0;
  border: var(--border-width) solid var(--border-subtle);
  border-radius: var(--radius-sm);
  background: var(--surface-raised);
}

.split-toolbar__panel--switch {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.split-segment {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-2);
  padding: var(--space-1);
  border-radius: var(--radius-sm);
  background: var(--surface);
}

.split-toolbar .split-segment {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
  min-width: 0;
  height: auto;
  min-height: 2.75rem;
  padding: 2px;
  align-self: stretch;
}

.split-toolbar .split-segment__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  min-height: 0;
  height: 100%;
  padding: 0 var(--space-2);
  white-space: nowrap;
}

.split-segment--compact {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.split-segment__btn {
  min-height: 2.5rem;
  padding: var(--space-2) var(--space-3);
  border: none;
  border-radius: calc(var(--radius-sm) - 2px);
  background: transparent;
  color: var(--text-secondary);
  font-size: var(--type-14);
  font-weight: 500;
  cursor: pointer;
  transition:
    background var(--duration-micro) var(--ease-out),
    color var(--duration-micro) var(--ease-out);
}

.split-segment__btn[aria-checked='true'] {
  background: var(--surface-raised);
  color: var(--text);
}

.split-segment__btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.split-segment__label-short {
  display: none;
}

.split-switch {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  min-height: 2.75rem;
  padding: var(--space-1);
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text);
  cursor: pointer;
  text-align: left;
}

.split-switch:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.split-switch__track {
  flex-shrink: 0;
  position: relative;
  width: 3rem;
  height: 1.75rem;
  border-radius: var(--radius-pill);
  background: var(--border);
  transition: background var(--duration-micro) var(--ease-out);
}

.split-switch--on .split-switch__track {
  background: var(--accent);
}

.split-switch__thumb {
  position: absolute;
  top: var(--space-1);
  left: var(--space-1);
  width: 1.375rem;
  height: 1.375rem;
  border-radius: 50%;
  background: var(--text);
  transition: transform var(--duration-short) var(--ease-out);
}

.split-switch--on .split-switch__thumb {
  transform: translateX(1.25rem);
}

.split-switch__copy {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  min-width: 0;
}

.split-switch__title {
  font-size: var(--type-14);
  font-weight: 500;
}

.split-switch__state {
  font-size: var(--type-12);
  color: var(--text-secondary);
}

.split-switch--on .split-switch__state {
  color: var(--accent);
}

@container split-toolbar (min-width: 26rem) {
  .split-toolbar__days .split-segment {
    width: min(360px, 100%);
  }
}

@container split-toolbar (min-width: 32rem) {
  .split-toolbar__settings {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .split-toolbar__panel--wide {
    grid-column: 1 / -1;
  }
}

@container split-toolbar (min-width: 40rem) {
  .split-toolbar__top {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }

  .split-toolbar__top--solo {
    grid-template-columns: minmax(0, 1fr);
  }
}

@container split-toolbar (min-width: 48rem) {
  .split-toolbar__top {
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr) auto;
  }

  .split-toolbar__top--solo {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .split-toolbar__settings {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.2fr) minmax(0, 1fr);
  }

  .split-toolbar__panel--wide {
    grid-column: auto;
  }

  .split-toolbar__panel--switch {
    justify-content: space-between;
  }
}

@container split-toolbar (max-width: 25rem) {
  .split-segment--compact .split-segment__label-full {
    display: none;
  }

  .split-segment--compact .split-segment__label-short {
    display: inline;
  }
}

@container split-toolbar (max-width: 480px) {
  .split-toolbar__action-text-full {
    display: none;
  }

  .split-toolbar__action-text-short {
    display: inline;
  }
}

@container split-toolbar (max-width: 430px) {
  .split-toolbar .split-segment__btn {
    font-size: var(--type-12);
    padding: 0 var(--space-1);
  }

  /* Узкий экран: узел на всю ширину, «+ Новый сплит» — полноразмерной жёлтой. */
  .split-toolbar__splits {
    width: 100%;
  }

  .split-toolbar__split-inline {
    flex: 1 1 100%;
  }

  .split-toolbar__splits .split-toolbar__action--primary {
    flex: 1 1 100%;
  }
}

/* Shared chip */
.split-chip {
  min-height: 2.75rem;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--glass-radius-badge);
  border: var(--border-width) solid var(--border);
  background: var(--surface-raised);
  color: var(--text);
  font-size: var(--type-14);
  font-weight: 500;
  cursor: pointer;
  transition:
    border-color var(--duration-micro) var(--ease-in-out),
    background var(--duration-micro) var(--ease-in-out),
    opacity var(--duration-micro) var(--ease-in-out);
}

.split-chip--muscle {
  cursor: grab;
}

.split-chip--muscle:active {
  cursor: grabbing;
  opacity: 0.9;
}

.split-chip--leg.is-active,
.split-chip.is-active {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, var(--surface-raised));
}

.split-chip:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Inputs */
.split-input,
.split-select {
  min-height: 2.75rem;
  border-radius: var(--radius-sm);
  border: var(--border-width) solid var(--border);
  background: var(--surface-raised);
  color: var(--text);
  padding: var(--space-2) var(--space-3);
  font-size: var(--type-14);
}

.split-input:focus-visible,
.split-select:focus-visible {
  border-color: var(--accent);
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Leg picker */
.split-leg-picker__grid {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

/* Exercise grid — day cards + compact steppers */
.split-exercises {
  container-name: split-exercises;
  container-type: inline-size;
}

.split-exercises__hint {
  margin: 0;
  font-size: var(--type-14);
  line-height: 1.5;
  color: var(--text-secondary);
}

.split-day-grid {
  display: grid;
  gap: var(--space-4);
  grid-template-columns: minmax(0, 1fr);
}

.split-day-card {
  container-name: split-day;
  container-type: inline-size;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  min-width: 0;
  padding: var(--space-4);
  border-radius: var(--radius-md);
  /* Uniform Peak outline — equal thickness on all sides (no left rail) */
  border: 2px solid var(--accent);
  background: var(--surface-raised);
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.04),
    0 4px 12px rgba(0, 0, 0, 0.04);
  overflow: hidden;
}

.split-day-card__head {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding-inline-start: var(--space-1);
}

.split-day-card__badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 2rem;
  height: 2rem;
  border-radius: var(--glass-radius-badge);
  background: var(--accent-dim);
  color: var(--accent);
  font-size: var(--type-14);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.split-day-card__titles {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  min-width: 0;
}

.split-day-card__title {
  margin: 0;
  font-size: var(--type-16);
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.01em;
  color: var(--text);
}

.split-day-card__count {
  font-size: var(--type-12);
  line-height: 1.33;
  color: var(--text-secondary);
}

.split-day-card__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  min-width: 0;
}

.split-exercise-card {
  min-width: 0;
  animation: split-exercise-enter var(--duration-medium) var(--ease-out) both;
  animation-delay: calc(var(--split-card-index, 0) * 60ms);
}

@keyframes split-exercise-enter {
  from {
    opacity: 0;
    transform: translateY(4px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.split-exercise-card__main {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
  border: var(--border-width) solid var(--border-subtle);
  background: var(--surface);
  transition:
    border-color var(--duration-micro) var(--ease-out),
    box-shadow var(--duration-micro) var(--ease-out);
}

.split-exercise-card__headline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
}

.split-exercise-card__actions {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  gap: var(--space-1);
  margin-inline-start: auto;
}

.split-exercise-card__remove {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 2.75rem;
  height: 2.75rem;
  margin: 0;
  padding: 0;
  border: var(--border-width) solid var(--border-subtle);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-secondary);
  font-size: var(--type-20);
  line-height: 1;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition:
    color var(--duration-micro) var(--ease-out),
    border-color var(--duration-micro) var(--ease-out),
    background var(--duration-micro) var(--ease-out),
    opacity var(--duration-micro) var(--ease-out);
}

.split-exercise-card__remove:active {
  opacity: 0.88;
  transform: scale(0.98);
}

.split-exercise-card__remove:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (hover: hover) and (pointer: fine) {
  .split-exercise-card__remove:hover {
    color: var(--red);
    border-color: color-mix(in srgb, var(--red) 35%, var(--border-subtle));
    background: color-mix(in srgb, var(--red) 6%, transparent);
  }
}

.split-exercise-card__main:focus-within {
  border-color: color-mix(in srgb, var(--accent) 40%, var(--border-subtle));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 12%, transparent);
}

.split-exercise-card__name-text {
  flex: 1 1 auto;
  min-width: min(100%, 5rem);
  overflow-wrap: break-word;
  word-break: normal;
  hyphens: auto;
  font-size: var(--type-14);
  font-weight: 500;
  line-height: 1.4;
  color: var(--text);
}

.split-exercise-card__duplicate {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  min-height: 2.75rem;
  margin: 0;
  padding: var(--space-1) var(--space-2);
  border: var(--border-width) solid var(--border-subtle);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-secondary);
  font-size: var(--type-12);
  font-weight: 500;
  line-height: 1.33;
  white-space: nowrap;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition:
    color var(--duration-micro) var(--ease-out),
    border-color var(--duration-micro) var(--ease-out),
    background var(--duration-micro) var(--ease-out),
    opacity var(--duration-micro) var(--ease-out);
}

.split-exercise-card__duplicate-icon {
  color: var(--accent);
  font-size: var(--type-14);
  font-weight: 600;
  line-height: 1;
}

.split-exercise-card__duplicate:active:not(:disabled) {
  opacity: 0.88;
  transform: scale(0.98);
}

.split-exercise-card__duplicate:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.split-exercise-card__duplicate:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

@media (hover: hover) and (pointer: fine) {
  .split-exercise-card__duplicate:hover:not(:disabled) {
    color: var(--accent);
    border-color: color-mix(in srgb, var(--accent) 35%, var(--border-subtle));
    background: color-mix(in srgb, var(--accent) 6%, transparent);
  }
}

.split-exercise-card__rm {
  min-width: 0;
  flex: 1 1 auto;
}

.split-day-card__empty {
  margin: 0 0 var(--space-2);
  font-size: var(--type-12);
  line-height: 1.5;
  color: var(--text-secondary);
}

.split-day-card__excluded {
  list-style: none;
  margin: var(--space-2) 0 0;
  padding: var(--space-2) 0 0;
  border-top: var(--border-width-hairline) solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.split-day-card__excluded-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  min-height: 2.75rem;
}

.split-day-card__excluded-name {
  flex: 1 1 auto;
  min-width: 0;
  font-size: var(--type-12);
  line-height: 1.4;
  color: var(--text-secondary);
}

.split-day-card__restore {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  padding: 0;
  border: var(--border-width) solid var(--border-subtle);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition:
    color var(--duration-micro) var(--ease-out),
    border-color var(--duration-micro) var(--ease-out),
    background var(--duration-micro) var(--ease-out);
}

.split-day-card__restore:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (hover: hover) and (pointer: fine) {
  .split-day-card__restore:hover {
    color: var(--text);
    border-color: color-mix(in srgb, var(--accent) 35%, var(--border-subtle));
  }
}

.split-day-card__restore:active {
  opacity: 0.88;
}

/* Compact unified stepper inside split exercises */
.split-exercises .pi-group {
  gap: 0;
  min-width: 0;
}

.split-exercises .pi-label {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.split-exercises .pi-stepper {
  gap: 0;
  max-width: 100%;
  border-radius: var(--radius-sm);
  border: var(--border-width) solid var(--border-subtle);
  background: var(--surface-raised);
  overflow: hidden;
}

.split-exercises .pi-wrapper--stepper {
  min-height: 2.75rem;
  border: none;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  transform: none;
}

.split-exercises .pi-wrapper--stepper.pi-wrapper--focused,
.split-exercises .pi-wrapper--stepper.pi-wrapper--error {
  border: none;
  box-shadow: none;
  transform: none;
}

.split-exercises .pi-stepper:focus-within {
  border-color: color-mix(in srgb, var(--accent) 55%, var(--border-subtle));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 16%, transparent);
}

.split-exercises .pi-stepper:focus-within .pi-wrapper--stepper .pi-input {
  transform: none;
}

.split-exercises .pi-stepper__btn {
  width: 2.75rem;
  min-width: 2.75rem;
  height: 2.75rem;
  border: none;
  border-radius: 0;
  border-right: var(--border-width-hairline) solid var(--border-subtle);
  background: transparent;
  color: var(--text);
  font-size: var(--type-20);
  font-weight: 500;
  transition:
    background var(--duration-micro) var(--ease-out),
    opacity var(--duration-micro) var(--ease-out);
}

.split-exercises .pi-stepper__btn:last-of-type {
  border-right: none;
  border-left: var(--border-width-hairline) solid var(--border-subtle);
}

@media (hover: hover) and (pointer: fine) {
  .split-exercises .pi-stepper__btn:hover:not(:disabled) {
    background: color-mix(in srgb, var(--accent) 8%, transparent);
  }
}

.split-exercises .pi-stepper__btn:active:not(:disabled) {
  opacity: 0.75;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
}

.split-exercises .pi-stepper__btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
  z-index: 1;
}

.split-exercises .pi-wrapper--stepper .pi-input,
.split-exercises .split-one-rm-input.pi-input {
  --pi-pl: 12px;
  --pi-pr: 28px;
  padding-block: 10px;
  min-width: 0;
}

.split-exercises .pi-input {
  font-size: var(--type-16);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  text-align: center;
  color: var(--text);
}

.split-exercises .pi-unit {
  right: 8px;
  font-size: var(--type-12);
  font-weight: 500;
  color: var(--text-secondary);
}

.split-exercises .pi-stepper {
  min-width: 0;
}

.split-exercise-card__rm .pi-group {
  width: 100%;
}

/* Per-day card width — compact horizontal cluster when column is wide enough */
@container split-day (min-width: 22rem) {
  .split-exercise-card__main {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-2) var(--space-3);
  }

  .split-exercise-card__headline {
    flex: 1 1 auto;
    min-width: min(100%, 10rem);
  }

  .split-exercise-card__actions {
    margin-inline-start: 0;
  }

  .split-exercise-card__rm {
    flex: 0 1 auto;
    min-width: 9rem;
    max-width: 13rem;
  }
}

@media (max-width: 520px) {
  .split-exercise-card__headline {
    flex-direction: column;
    align-items: stretch;
  }

  .split-exercise-card__actions {
    margin-inline-start: 0;
    justify-content: flex-start;
  }

  .split-exercise-card__rm {
    width: 100%;
    max-width: none;
  }
}

/*
 * Day columns: stack on phone, auto-fit 2+ on tablet, 3 cols only when ≥280px each.
 * minmax(17.5rem, 1fr) prevents squeeze below readable card width.
 */
@container split (min-width: 36rem) {
  .split-day-grid {
    grid-template-columns: repeat(auto-fit, minmax(17.5rem, 1fr));
  }
}

@container split (min-width: 56rem) {
  .split-day-grid.is-three-days {
    grid-template-columns: repeat(3, minmax(17.5rem, 1fr));
  }
}

@container split (min-width: 52rem) {
  .split-day-grid {
    gap: var(--space-5);
  }

  .split-day-card {
    padding: var(--space-5);
  }
}

@media (prefers-reduced-motion: reduce) {
  .split-exercise-card {
    animation: none;
  }
}

/* Legacy aliases (drag states) */
.split-day-column.is-over {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 16%, transparent);
}

/* История расчётов — тихие карточки в едином стиле хаба. */
.split-calculation-history {
  display: grid;
  gap: var(--space-3);
  margin: 0;
  min-width: 0;
}

.split-calculation-history__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

/* Подпись блока — в одном ритме с «ПРОФИЛИ» из хаба. */
.split-calculation-history__head h3 {
  margin: 0;
  color: var(--text-secondary);
  font-size: var(--type-12);
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

/* Счётчик расчётов — спокойный пиллюльный бейдж. */
.split-calculation-history__head span {
  min-width: 24px;
  padding: 2px 9px;
  border: var(--border-width-hairline) solid var(--border);
  border-radius: 999px;
  color: var(--text-secondary);
  font-size: var(--type-12);
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
  text-align: center;
}

.split-calculation-history__list {
  display: grid;
  gap: var(--space-2);
  min-width: 0;
}

.split-calculation-card-wrap {
  position: relative;
  display: block;
  min-width: 0;
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface-raised);
}

.split-calculation-card-wrap.is-active {
  border-color: color-mix(in srgb, var(--accent) 42%, transparent);
  background: color-mix(in srgb, var(--accent) 6%, var(--surface-raised));
}

.split-calculation-card {
  appearance: none;
  display: grid;
  gap: var(--space-2);
  width: 100%;
  min-width: 0;
  padding: var(--space-4) 52px var(--space-4) var(--space-4);
  border: none;
  border-radius: inherit;
  background: transparent;
  color: var(--text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.split-calculation-card:active:not(:disabled) {
  transform: scale(0.995);
}

.split-calculation-card__top {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-width: 0;
}

.split-calculation-card__title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  color: var(--text);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Прогресс расчёта: доля отмеченных недель правым титлом + мини-полоска. */
.split-calculation-card__metric {
  flex: 0 0 auto;
  color: var(--text);
  font-size: 15px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.split-calculation-card__metric-label {
  margin-left: 1px;
  color: var(--text-muted);
  font-size: var(--type-12);
  font-weight: 500;
}

/* /8 отмеченных недель читается одной полоской вместо строки текста. */
.split-calculation-card__progress {
  height: 3px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--text) 8%, transparent);
  overflow: hidden;
}

.split-calculation-card__progress-fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: color-mix(in srgb, var(--accent) 80%, transparent);
  transition: width var(--duration-short) var(--ease-out);
}

/* Мета-информация — короткие чипы вместо «стены текста». */
.split-calculation-card__chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1);
}

.split-calculation-card__chip {
  padding: 3px 10px;
  border: var(--border-width-hairline) solid var(--border);
  border-radius: 999px;
  color: var(--text);
  font-size: var(--type-12);
  line-height: 1.3;
  white-space: nowrap;
}

.split-calculation-card__chip--state {
  color: var(--text);
  border-color: color-mix(in srgb, var(--accent) 35%, var(--border));
}

/* Дни программы: бейдж дня + плотная строка упражнений. */
.split-calculation-card__program {
  display: grid;
  gap: var(--space-2);
  padding-top: var(--space-3);
  border-top: var(--border-width-hairline) solid var(--border);
}

.split-calculation-card__program-row {
  display: flex;
  gap: var(--space-2);
  min-width: 0;
}

.split-calculation-card__program-day {
  flex: 0 0 auto;
  min-width: 26px;
  padding: 2px 6px;
  border: var(--border-width-hairline) solid var(--border);
  border-radius: calc(var(--radius-sm) - 4px);
  color: var(--text);
  font-size: 11px;
  font-weight: 600;
  line-height: 1.4;
  text-align: center;
}

.split-calculation-card__program-copy {
  color: var(--text);
  font-size: var(--type-12);
  line-height: 1.55;
  overflow-wrap: anywhere;
}

/* Широкий экран: дни программы — в два столбца. */
@media (min-width: 720px) {
  .split-calculation-card__program {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-2) var(--space-4);
  }
}

.split-calculation-card:focus-visible {
  outline: 2px solid var(--accent, #ffb020);
  outline-offset: 2px;
}

.split-calculation-card__delete {
  appearance: none;
  position: absolute;
  top: var(--space-2);
  right: var(--space-2);
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  margin: 0;
  padding: 0;
  border: var(--border-width-hairline) solid transparent;
  border-radius: calc(var(--radius-sm) - 2px);
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
}

.split-calculation-card__delete:focus-visible {
  border-color: var(--destructive, #c0392b);
  color: var(--destructive, #c0392b);
  outline: 2px solid color-mix(in srgb, var(--destructive, #c0392b) 40%, transparent);
  outline-offset: 2px;
}

@media (hover: hover) and (pointer: fine) {
  .split-calculation-card__delete:hover {
    border-color: color-mix(in srgb, var(--destructive, #c0392b) 45%, var(--border));
    color: var(--destructive, #c0392b);
    background: color-mix(in srgb, var(--destructive, #c0392b) 6%, var(--surface-raised));
  }
}

.split-calculation-delete-backdrop {
  align-items: center;
  background: color-mix(in srgb, var(--bg) 55%, transparent);
  display: flex;
  inset: 0;
  justify-content: center;
  padding: max(var(--space-4), env(safe-area-inset-top, 0px)) var(--space-4)
    max(var(--space-4), calc(4.5rem + env(safe-area-inset-bottom, 0px)));
  position: fixed;
  z-index: 1200;
}

.split-calculation-delete-dialog {
  animation: splitCalculationDeleteIn 240ms var(--ease-out) both;
  background: var(--card);
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-xl);
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.04),
    0 8px 24px rgba(0, 0, 0, 0.12);
  max-width: 420px;
  padding: var(--space-5);
  width: 100%;
}

@keyframes splitCalculationDeleteIn {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.98);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.split-calculation-delete-dialog__title {
  margin: 0 0 var(--space-3);
  color: var(--text);
  font-size: var(--type-20);
  font-weight: 600;
  line-height: 1.25;
}

.split-calculation-delete-dialog__body {
  margin: 0 0 var(--space-5);
  color: var(--text-secondary);
  font-size: var(--type-14);
  line-height: 1.5;
}

.split-calculation-delete-dialog__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--space-2);
}

@media (hover: hover) and (pointer: fine) {
  .split-calculation-card-wrap:hover:not(.is-active) {
    border-color: var(--border-strong, color-mix(in srgb, var(--text) 22%, var(--border)));
  }

  .split-calculation-card-wrap.is-active:hover {
    border-color: color-mix(in srgb, var(--accent) 50%, transparent);
  }
}

@media (max-width: 430px) {
  .split-preview__frame {
    padding: var(--space-4);
    border-radius: var(--radius-md);
  }

  .split-week-stepper {
    gap: var(--space-1);
  }
}

.split-preview {
  min-width: 0;
}

.split-preview__frame {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-5);
  border: var(--border-width) solid var(--border-subtle);
  border-radius: var(--radius-xl);
  background: var(--surface-raised);
}

.split-preview__lede {
  margin: 0;
  font-size: var(--type-14);
  line-height: 1.55;
  color: var(--text-secondary);
  max-width: none;
}

.split-preview__legend {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: 0 0 var(--space-3);
}

.split-preview__legend-item {
  display: inline-flex;
  align-items: center;
  min-height: 1.75rem;
  padding: var(--space-1) var(--space-2);
  border-radius: var(--glass-radius-badge);
  border: var(--border-width) solid var(--border-subtle);
  font-size: var(--type-12);
  font-weight: 500;
  line-height: 1.33;
}

.split-preview__legend-item--passed {
  background: color-mix(in srgb, var(--accent) 8%, var(--surface-raised));
  color: var(--text);
}

.split-preview__legend-item--current {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 16%, var(--surface-raised));
  color: var(--text);
}

.split-preview__legend-item--upcoming {
  background: var(--surface-raised);
  color: var(--text-secondary);
}

.split-section-label {
  display: block;
  font-size: var(--type-12);
  font-weight: 500;
  line-height: 1.33;
  color: var(--text-secondary);
  margin: 0 0 var(--space-3);
}

.split-week-stepper {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: var(--space-2);
  width: 100%;
  margin-bottom: 0;
}

.split-week-btn {
  aspect-ratio: 1;
  width: 100%;
  min-width: 0;
  min-height: 2.75rem;
  border-radius: var(--radius-sm);
  border: var(--border-width) solid var(--border);
  background: var(--surface-raised);
  color: var(--text-secondary);
  font-size: var(--type-16);
  font-weight: 600;
  cursor: pointer;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 0 0.55rem;
  /* transform/opacity only — bg/border snap instantly to avoid light-theme flash */
  transition:
    transform var(--duration-micro) var(--ease-out),
    opacity var(--duration-micro) var(--ease-out);
}

.split-week-btn--passed {
  color: var(--text);
  background: color-mix(in srgb, var(--accent) 7%, var(--surface-raised));
}

.split-week-btn--current {
  border-color: var(--accent);
  color: var(--text);
  background: color-mix(in srgb, var(--accent) 15%, var(--surface-raised));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 12%, transparent);
}

.split-week-btn--upcoming {
  color: var(--text-secondary);
  background: var(--surface-raised);
}

.split-week-btn:active {
  transform: scale(0.96);
  opacity: 0.88;
}

.split-week-btn.is-active {
  border-color: var(--accent);
  color: var(--text);
  background: color-mix(in srgb, var(--accent) 14%, var(--surface-raised));
}

.split-week-btn.is-done {
  color: var(--text);
}

.split-week-btn.is-done::before {
  content: '';
  position: absolute;
  top: 0.28rem;
  right: 0.28rem;
  width: 0.4rem;
  height: 0.4rem;
  border-radius: 999px;
  background: var(--accent);
}

/* Partial: some days of the week marked — show progress in the square before full done. */
.split-week-btn.is-partial {
  color: var(--text);
  background: color-mix(in srgb, var(--accent) 10%, var(--surface-raised));
}

.split-week-btn.is-partial::before {
  content: '';
  position: absolute;
  top: 0.28rem;
  right: 0.28rem;
  width: 0.4rem;
  height: 0.4rem;
  border-radius: 999px;
  border: 1.5px solid var(--accent);
  background: transparent;
  box-sizing: border-box;
}

.split-week-btn[data-status='passed']::after,
.split-week-btn[data-status='current']::after,
.split-week-btn[data-status='upcoming']::after {
  content: '';
  position: absolute;
  inset-inline: 50%;
  inset-block-end: 0.32rem;
  width: 0.4rem;
  height: 0.4rem;
  margin-inline-start: -0.2rem;
  border-radius: 999px;
}

.split-week-btn[data-status='passed']::after {
  background: var(--accent);
  opacity: 0.85;
}

.split-week-btn[data-status='current']::after {
  background: var(--accent);
}

.split-week-btn[data-status='upcoming']::after {
  background: var(--border);
}

.split-week-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.split-week-progress {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin: 0;
}

.split-week-progress__actions {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  gap: var(--space-2);
}

.split-week-progress__days {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  align-items: center;
}

.split-week-progress__label {
  margin: 0;
  font-size: var(--type-12);
  font-weight: 500;
  color: var(--text-secondary);
  width: 100%;
}

.split-day-done-btn {
  appearance: none;
  min-height: 2.5rem;
  padding: 0 var(--space-3);
  border-radius: var(--radius-sm);
  border: var(--border-width) solid var(--border);
  background: var(--surface-raised);
  color: var(--text-secondary);
  font: inherit;
  font-size: var(--type-12);
  font-weight: 500;
  cursor: pointer;
}

.split-day-done-btn.is-done {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
  background: color-mix(in srgb, var(--accent) 12%, var(--surface-raised));
  color: var(--text);
}

.split-day-done-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.split-fixed-weights {
  margin-top: 0;
  padding: var(--space-3);
  border-radius: var(--radius-md);
  border: var(--border-width) solid var(--border-subtle);
  background: var(--surface);
}

.split-fixed-row {
  display: grid;
  gap: var(--space-2);
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  margin-bottom: var(--space-2);
  font-size: var(--type-14);
}

@container split (min-width: 24rem) {
  .split-fixed-row {
    grid-template-columns: minmax(0, 1fr) 6.25rem;
  }
}

.split-preview .training-card {
  max-width: 100%;
  overflow-x: auto;
}

.split-preview .training-card--split-preview .training-card-head {
  font-family: var(--font-system);
}

.split-preview .training-card--split-preview .training-card-day,
.split-preview .training-card--split-preview .training-card-name,
.split-preview .training-card--split-preview .training-card-week {
  font-family: var(--font-system);
  letter-spacing: normal;
  text-transform: none;
}

.split-preview .training-card--split-preview .pt th,
.split-preview .training-card--split-preview .pt td {
  font-family: var(--font-system);
}

/* Split preview — motion-safe table chrome (light + dark) */
.split-preview .training-card--split-preview tr.training-row td {
  background: var(--surface);
  transition: none;
}

.split-preview .training-card--split-preview tr.training-row--stripe td {
  background: var(--surface-raised);
}

.split-preview .training-card--split-preview tr.training-row.is-expanded td {
  background: var(--surface-raised);
}

.split-preview .training-card--split-preview .training-exercise-trigger,
.split-preview .training-card--split-preview .training-exercise-trigger__hint {
  transition: none;
}

.split-preview .training-card--split-preview .training-exercise-trigger__hint {
  background: var(--surface-raised);
  border-color: var(--border);
}

.split-preview .training-card--split-preview .w-sr {
  color: var(--text-secondary);
}

.split-preview .training-card--split-preview .v-md {
  color: var(--text-secondary);
}

.split-preview .training-load-menu.ta-shell {
  box-shadow: var(--shadow-2);
}

@media (hover: hover) {
  .split-preview .training-card--split-preview table.pt tr.training-row:hover td {
    background: color-mix(in srgb, var(--text-strong) 4%, var(--surface));
  }

  .split-preview .training-card--split-preview table.pt tr.training-row--stripe:hover td {
    background: color-mix(in srgb, var(--text-strong) 4%, var(--surface-raised));
  }

  .split-preview
    .training-card--split-preview
    table.pt
    tr.training-row:hover
    .training-exercise-trigger,
  .split-preview .training-card--split-preview .training-exercise-trigger:hover {
    background: transparent;
    color: var(--text);
  }

  .split-preview .training-card--split-preview table.pt tr.training-row:hover .w-kg {
    color: var(--text-strong);
  }

  .split-preview .training-card--split-preview table.pt tr.training-row:hover .w-sr,
  .split-preview .training-card--split-preview table.pt tr.training-row:hover .v-md {
    color: var(--text-secondary);
  }

  .split-preview
    .training-card--split-preview
    table.pt
    tr.training-row:hover
    .training-exercise-trigger__hint,
  .split-preview
    .training-card--split-preview
    .training-exercise-trigger:hover
    .training-exercise-trigger__hint {
    background: var(--highlight-inset-soft);
    border-color: var(--border);
    color: var(--text-secondary);
  }
}

@media (max-width: 760px) {
  .split-preview .training-card--split-preview tr.training-row td {
    background: transparent;
    transition: none;
  }

  .split-preview .training-card--split-preview tr.training-row {
    background: var(--surface);
    transition: none;
  }

  .split-preview .training-card--split-preview tr.training-row--stripe {
    background: var(--surface-raised);
  }

  .split-preview .training-card--split-preview tr.training-row.is-expanded {
    background: var(--surface-raised);
  }

  .split-preview .training-card--split-preview .training-exercise-trigger:hover {
    background: transparent;
  }

  .split-preview .training-card--split-preview tr.training-row:active {
    background: color-mix(in srgb, var(--text-strong) 6%, var(--surface));
  }

  .split-preview .training-card--split-preview tr.training-row--stripe:active {
    background: color-mix(in srgb, var(--text-strong) 6%, var(--surface-raised));
  }
}

@media (prefers-reduced-motion: reduce) {
  .split-calculation-card,
  .split-calculation-card__progress-fill,
  .split-calculation-delete-dialog {
    transition: none !important;
    transform: none !important;
    animation: none !important;
  }

  .split-preview .split-week-btn {
    transition: none !important;
    transform: none !important;
  }

  .split-preview .training-card--split-preview .training-exercise-trigger,
  .split-preview .training-card--split-preview .training-exercise-trigger__hint,
  .split-preview .training-card--split-preview tr.training-row td,
  .split-preview .training-load-menu.ta-shell {
    transition: none !important;
    animation: none !important;
    transform: none !important;
  }
}

/* Global Exercise Adder */
.global-exercise-adder__layout {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.global-exercise-adder__suggestions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface-raised);
}

.global-exercise-adder__suggestions-label {
  font-size: var(--type-12);
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.global-exercise-adder__suggestion {
  padding: 2px 8px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  color: var(--text);
  font-size: var(--type-12);
  font-weight: 500;
}

.global-exercise-adder__suggestion.is-warn {
  background: color-mix(in srgb, var(--color-warning, #f59e0b) 12%, transparent);
}

.global-exercise-adder__picker {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  min-width: 0;
}

.global-exercise-adder__picker .calc-test {
  gap: 0;
  padding-bottom: 0;
}

.global-exercise-adder__weight-and-actions {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-5);
  background: var(--surface);
  padding: var(--space-4) var(--space-5);
  border-radius: var(--radius-md);
  border: var(--border-width) solid var(--border);
  box-shadow: var(--shadow-1);
}

.global-exercise-adder__weight {
  display: flex;
  gap: var(--space-4);
  align-items: flex-start;
  flex: 1 1 auto;
}

.global-exercise-adder__weight .pi-group {
  flex: 1 1 0px !important;
  max-width: none !important;
  min-width: 0 !important;
}

.global-exercise-adder .pi-wrapper--stepper {
  height: 44px;
}

.global-exercise-adder .pi-wrapper--stepper .pi-input,
.global-exercise-adder .split-one-rm-input.pi-input {
  height: 100%;
  padding-block: 0;
  --pi-pl: 12px;
  --pi-pr: 28px;
  /* Поле должно вмещать 3-значное число (например 120 кг). */
  min-width: 4.5rem;
}

.global-exercise-adder .pi-input {
  font-size: var(--type-16);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  text-align: center;
  color: var(--text);
}

.global-exercise-adder .pi-unit {
  right: 8px;
  font-size: var(--type-12);
  font-weight: 500;
  color: var(--text-secondary);
}

.global-exercise-adder__actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 0 0 auto;
}

.global-exercise-adder__actions .split-toolbar__label {
  color: var(--theory-muted, var(--muted));
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.global-exercise-adder__buttons {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.global-exercise-adder__buttons .split-toolbar__action {
  min-height: 44px;
  padding: 0 var(--space-4);
  border-radius: 12px;
  background: var(--surface-raised);
  border: var(--border-width) solid var(--border);
  font-weight: 600;
  font-size: var(--type-14);
  color: var(--text);
  transition:
    border-color var(--duration-micro) var(--ease-micro),
    background var(--duration-micro) var(--ease-micro),
    color var(--duration-micro) var(--ease-micro),
    transform var(--duration-micro) var(--ease-micro);
}

@media (hover: hover) and (pointer: fine) {
  .global-exercise-adder__buttons .split-toolbar__action:hover:not(:disabled) {
    border-color: var(--accent);
    background: var(--accent-dim);
    color: var(--text-strong);
  }
}

.global-exercise-adder__buttons .split-toolbar__action:active:not(:disabled) {
  transform: scale(0.96);
}

.global-exercise-adder__buttons .split-toolbar__action:disabled {
  opacity: 0.3;
  cursor: not-allowed;
  border-color: var(--border-subtle);
  background: transparent;
  color: var(--text-secondary);
}

@media (max-width: 680px) {
  .global-exercise-adder__weight-and-actions {
    flex-direction: column;
    align-items: stretch;
    gap: var(--space-4);
  }
  .global-exercise-adder__weight {
    flex-direction: column;
    align-items: stretch;
    gap: var(--space-3);
  }
  .global-exercise-adder__weight .pi-group {
    max-width: none;
    min-width: 100%;
  }
  .global-exercise-adder .pi-wrapper--stepper {
    width: 100%;
    min-width: 0;
  }
  .global-exercise-adder .pi-wrapper--stepper .pi-input,
  .global-exercise-adder .split-one-rm-input.pi-input {
    min-width: 5rem;
  }
}

/* ===== OneRMDisplay (Calculated 1RM Display) ===== */
.one-rm-display {
  flex: 1 1 0;
  min-width: 0;
}

.one-rm-display__card {
  box-sizing: border-box;
  height: 44px;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  background: var(--surface-raised) !important;
  cursor: default;
  transform: none !important;
  transition: border-color var(--duration-micro) var(--ease-out);
}

.one-rm-display__card:hover {
  border-color: var(--border) !important;
  box-shadow: none !important;
  transform: none !important;
}

.one-rm-display__card--empty {
  background: var(--surface) !important;
}

.one-rm-display__value-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 0 28px 0 12px;
  min-width: 0;
}

.one-rm-display__value {
  font-size: var(--type-16);
  font-weight: 600;
  color: var(--text);
  line-height: 1;
  font-variant-numeric: tabular-nums lining-nums;
  text-align: center;
  min-width: 0;
}

.one-rm-display__value--empty {
  color: var(--text-tertiary, var(--theory-muted, var(--muted)));
  font-weight: 500;
  opacity: 0.55;
}

.one-rm-display__unit {
  right: 8px;
  font-size: var(--type-12);
  font-weight: 500;
  color: var(--text-secondary);
}

html[data-theme='light'] .one-rm-display__card--empty {
  background: var(--surface-raised) !important;
}

html[data-theme='light'] .one-rm-display__value--empty {
  color: var(--text-tertiary, #6a7383);
}

@keyframes one-rm-pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.04);
  }
  100% {
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .one-rm-display__value:not(.one-rm-display__value--empty) {
    animation: one-rm-pulse 200ms var(--ease-micro);
    transform-origin: center center;
    display: inline-block;
  }
}

@media (max-width: 430px) {
  .global-exercise-adder__weight-and-actions {
    padding: var(--space-3) var(--space-4);
  }

  .one-rm-display,
  .one-rm-display__card {
    width: 100%;
    max-width: 100%;
  }
}

/* ===== Static Read-Only 1RM Display inside Day Cards ===== */
.split-exercise-card__static-rm {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-1) var(--space-2);
  width: 100%;
  padding: var(--space-1) var(--space-2);
  background: var(--surface-raised);
  border-radius: var(--radius-sm);
  border: var(--border-width) solid var(--border-subtle);
  font-size: var(--type-12);
}

.split-exercise-card__static-label {
  color: var(--theory-muted, var(--muted));
  font-weight: 500;
}

.split-exercise-card__static-value-group {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
  gap: 0;
}

.split-exercise-card__static-value {
  color: var(--text-strong, var(--text));
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.split-exercise-card__static-details {
  color: var(--theory-muted, var(--muted));
  font-weight: 400;
  font-size: var(--type-12);
}

.split-exercise-card__static-value--none {
  color: var(--theory-muted, var(--muted));
  font-style: italic;
  font-weight: 400;
}

/* ===== Split primary CTAs =====
   Fill/type come from Calculator `.btn.calc-test__submit`.
   These rules only keep long RU labels wrapping on ≤430px. */
.split-calculate-container {
  display: flex;
  justify-content: center;
  width: 100%;
  margin: var(--space-6) 0;
  padding: 0;
}

.split-calculate-btn,
.split-week-done-btn {
  width: 100%;
  max-width: 100%;
  white-space: normal;
  overflow-wrap: break-word;
}

.split-week-done-btn.btn-ghost {
  background: var(--overlay-subtle, transparent);
  color: var(--text-soft, var(--muted));
  border: var(--border-width) solid var(--border-subtle, var(--border));
  box-shadow: none;
  text-transform: none;
  letter-spacing: 0;
}

@media (hover: hover) and (pointer: fine) {
  .split-week-done-btn.btn-ghost:hover {
    background: var(--overlay-soft, var(--overlay-hover));
    border-color: var(--border);
    color: var(--text-strong, var(--text));
  }
}

@media (prefers-reduced-motion: reduce) {
  .split-week-done-btn:active {
    transform: none;
  }
}

/* Profile panel — same surface and tokens as the rest of the split section. */
.split-profile {
  background: transparent;
  color: var(--text);
  box-shadow: none;
}

.split-profile__form,
.split-profile__group {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.split-profile__group {
  padding: var(--space-4);
}

.split-profile__group + .split-profile__group,
.split-profile .split-validation,
.split-profile .split-calculation-history {
  border-top: var(--border-width-hairline) solid var(--border);
}

.split-profile .split-validation,
.split-profile .split-calculation-history {
  margin: 0;
  padding: var(--space-4);
}

.split-profile__label {
  color: var(--text-secondary);
  font-size: var(--type-12);
  font-weight: 600;
  line-height: 1.3;
}

.split-profile__help,
.split-profile__empty {
  margin: 0;
  max-width: 40rem;
  color: var(--text-secondary);
  font-size: var(--type-14);
  line-height: 1.5;
}

.split-profile__input {
  width: 100%;
  min-height: 44px;
  padding: 0 var(--space-3);
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  color: var(--text);
  font: inherit;
  font-size: 16px;
}

.split-profile__input::placeholder {
  color: var(--text-placeholder);
}

.split-profile__input:focus-visible,
.split-profile__choice:focus-visible,
.split-profile__segment-btn:focus-visible,
.split-profile__secondary:focus-visible,
.split-profile__save:focus-visible,
.split-profile .split-calculation-card__delete:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.split-profile__choices {
  list-style: none;
  margin: 0;
  padding: 0;
}

.split-profile__choices li + li {
  border-top: var(--border-width-hairline) solid var(--border);
}

.split-profile__choice {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  width: 100%;
  min-height: 44px;
  padding: var(--space-2) var(--space-1);
  border: none;
  background: transparent;
  color: var(--text);
  font: inherit;
  font-size: 16px;
  text-align: left;
  cursor: pointer;
}

.split-profile__choice[aria-pressed='true'] {
  font-weight: 600;
}

.split-profile__choice-meta {
  flex: 0 0 auto;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
}

@media (hover: hover) and (pointer: fine) {
  .split-profile__choice:hover {
    background: var(--overlay-hover);
  }
}

.split-profile__split-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(168px, 220px);
  gap: var(--space-4);
  align-items: end;
}

.split-profile__days {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.split-profile__segment {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-1);
  padding: var(--space-1);
  border-radius: var(--radius-sm);
  background: var(--surface-raised);
}

.split-profile__segment-btn {
  min-height: 44px;
  padding: 0 var(--space-3);
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-secondary);
  font: inherit;
  font-size: var(--type-14);
  font-weight: 500;
  cursor: pointer;
}

.split-profile__segment-btn[aria-checked='true'] {
  background: var(--surface);
  color: var(--text);
  font-weight: 600;
  box-shadow: var(--shadow-1);
}

.split-profile__group > .split-profile__secondary {
  align-self: flex-start;
}

.split-profile__actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-2);
}

.split-profile__secondary,
.split-profile__save {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 var(--space-4);
  border-radius: var(--radius-sm);
  font: inherit;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.15;
  text-align: center;
  cursor: pointer;
}

.split-profile__actions > .split-profile__secondary,
.split-profile__actions > .split-profile__save {
  flex: 0 0 88px;
  width: 88px;
  height: 88px;
  min-width: 88px;
  min-height: 88px;
  padding: var(--space-1);
  font-size: 13px;
  white-space: normal;
}

.split-profile__secondary {
  border: var(--border-width) solid var(--border);
  background: var(--surface);
  color: var(--text);
}

.split-profile__secondary:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.split-profile__save {
  border: none;
  background: var(--accent);
  color: var(--accent-fg);
}

.split-profile__save:active,
.split-profile__secondary:active:not(:disabled) {
  transform: scale(0.98);
}

@media (max-width: 680px) {
  .split-profile__split-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 360px) {
  .split-profile__actions > .split-profile__secondary,
  .split-profile__actions > .split-profile__save {
    flex-basis: 72px;
    width: 72px;
    height: 72px;
    min-width: 72px;
    min-height: 72px;
    font-size: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .split-profile__save:active,
  .split-profile__secondary:active:not(:disabled) {
    transform: none;
  }
}

/* ───────────────────────────────────────────────────────────────
   Модальное окно «Создание сплита» (bottom sheet) — открывается
   кнопкой «Новый» в тулбаре. Форма создания + имеющиеся расчёты.
   ─────────────────────────────────────────────────────────────── */
.split-create-dialog__backdrop {
  position: fixed;
  inset: 0;
  z-index: 1200;
  border: none;
  padding: 0;
  cursor: pointer;
  background: color-mix(in srgb, var(--surface, #0a0a0b) 40%, transparent);
}

.split-create-dialog {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1201;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  max-height: min(92vh, 720px);
  overflow: auto;
  padding: var(--space-4);
  padding-bottom: max(var(--space-4), env(safe-area-inset-bottom, 0px));
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  border: var(--border-width) solid var(--border);
  background: var(--surface-raised);
}

/* Inside AppSheet the family keeps form/segment rules; the old shell is the sheet. */
.app-sheet .split-create-dialog {
  position: static;
  left: auto;
  right: auto;
  bottom: auto;
  z-index: auto;
  max-height: none;
  overflow: visible;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
}

.split-create-dialog__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.split-create-dialog__title {
  margin: 0;
  font-size: var(--type-18);
  font-weight: 600;
  color: var(--text);
}

.split-create-dialog__hint {
  margin: 0;
  color: var(--text-secondary);
  font-size: var(--type-14);
}

.split-create-dialog__form {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin: 0;
}

/* Название сплита в окне пишется по центру поля, не от левого края */
.split-create-dialog__form .split-toolbar__input {
  text-align: center;
}

.split-create-dialog__field {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.split-create-dialog__label {
  color: var(--text);
  font-size: var(--type-14);
  font-weight: 500;
}

.split-create-dialog .split-segment {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.split-create-dialog .split-segment__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  height: 100%;
  padding: 0 var(--space-2);
  white-space: nowrap;
}

.split-create-dialog__submit {
  margin-top: var(--space-1);
}

.split-create-dialog__block {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.split-create-dialog__block-title {
  margin: var(--space-2) 0 0;
  color: var(--text-secondary);
  font-size: var(--type-12);
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.split-create-dialog__item {
  margin: 0;
  padding: 0;
}

.split-create-dialog__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  list-style: none;
  margin: 0;
  padding: 0;
}

.split-create-dialog__row {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  width: 100%;
  padding: var(--space-2) var(--space-3);
  border: var(--border-width-hairline) solid var(--border-subtle);
  border-radius: var(--radius-sm);
  background: var(--surface);
  color: var(--text);
  text-align: left;
  cursor: pointer;
  transition:
    background var(--duration-micro) var(--ease-out),
    border-color var(--duration-micro) var(--ease-out);
}

.split-create-dialog__row:hover {
  background: color-mix(in srgb, var(--accent) 7%, var(--surface-raised));
}

.split-create-dialog__row:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.split-create-dialog__row.is-active {
  border-color: var(--accent);
}

.split-create-dialog__row-title {
  font-size: var(--type-14);
  font-weight: 600;
}

.split-create-dialog__row-check {
  color: var(--accent);
}

.split-create-dialog__row-meta {
  color: var(--text-secondary);
  font-size: var(--type-12);
}

/* ============================================================
   S1: пресеты сплита и схема подходов в дне
   ============================================================ */
.split-preset-list {
  display: grid;
  gap: var(--space-2);
}

.split-preset-option {
  align-items: flex-start;
  background: var(--surface);
  border: var(--border-width) solid var(--border-subtle);
  border-radius: var(--radius-sm);
  color: inherit;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  min-height: 44px;
  padding: var(--space-2) var(--space-3);
  text-align: left;
  transition:
    border-color var(--duration-micro) var(--ease-out),
    background-color var(--duration-micro) var(--ease-out);
}

.split-preset-option:hover {
  border-color: var(--border);
}

.split-preset-option.is-active {
  background: color-mix(in srgb, var(--accent) 8%, var(--surface));
  border-color: var(--accent);
}

.split-preset-option__title {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  font-size: var(--type-14);
  font-weight: 600;
  gap: var(--space-2);
}

.split-preset-option__badge {
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-pill);
  color: var(--text-secondary);
  font-size: var(--type-12);
  font-weight: 500;
  letter-spacing: 0.04em;
  padding: 0 var(--space-2);
  text-transform: uppercase;
}

.split-preset-option__summary {
  color: var(--text-secondary);
  font-size: var(--type-12);
  line-height: 1.45;
}

.split-exercise-card__scheme {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.split-exercise-card__scheme-title {
  color: var(--text-secondary);
  font-size: var(--type-12);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.split-scheme-stepper {
  align-items: center;
  background: var(--surface);
  border: var(--border-width) solid var(--border-subtle);
  border-radius: var(--radius-pill);
  display: inline-flex;
  gap: var(--space-1);
  padding: 2px var(--space-2);
}

.split-scheme-stepper__label {
  color: var(--text-secondary);
  font-size: var(--type-12);
}

.split-scheme-stepper__btn {
  align-items: center;
  background: var(--surface-raised);
  border: var(--border-width) solid var(--border-subtle);
  border-radius: var(--radius-pill);
  color: var(--text);
  cursor: pointer;
  display: inline-flex;
  font-size: var(--type-16, 16px);
  height: 44px;
  justify-content: center;
  line-height: 1;
  min-width: 44px;
  padding: 0;
  width: 44px;
}

.split-scheme-stepper__btn:disabled {
  cursor: default;
  opacity: 0.4;
}

.split-scheme-stepper__value {
  font-size: var(--type-14);
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  min-width: 1.25rem;
  text-align: center;
}

.split-exercise-card__scheme-reset {
  background: none;
  border: 0;
  color: var(--text-secondary);
  cursor: pointer;
  font-size: var(--type-12);
  min-height: 44px;
  padding: 0;
  text-decoration: underline;
  text-underline-offset: 2px;
}

/* ============================================================
   S3: связка двух упражнений дня
   ============================================================ */
.split-exercise-card__pair {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.split-exercise-card__pair-label {
  align-items: center;
  color: var(--text-secondary);
  display: inline-flex;
  font-size: var(--type-12);
  gap: var(--space-2);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.split-exercise-card__pair-select {
  background: var(--surface);
  border: var(--border-width) solid var(--border-subtle);
  border-radius: var(--radius-sm);
  color: var(--text);
  font-size: var(--type-14);
  min-height: 44px;
  padding: 0 var(--space-2);
  text-transform: none;
}

.split-exercise-card__pair-hint {
  color: var(--text-secondary);
  font-size: var(--type-12);
}

/* S1-остаток: пометка «из пресета» в списке сплитов */
.ew-option-badge {
  color: var(--text-secondary);
  font-size: var(--type-12, 12px);
  margin-left: var(--space-2);
  opacity: 0.8;
}

/* S1-остаток: мягкие подсказки по объёму дня */
.split-day-card__volume-hint {
  margin: 8px 0 0;
  padding: 6px 10px;
  border-left: 2px solid var(--text-secondary);
  background: color-mix(in srgb, var(--text-secondary) 6%, transparent);
  color: var(--text-secondary);
  font-size: var(--type-12, 12px);
  line-height: 1.45;
}
````

### `src/styles/components/split/split-exercise-picker.css`
````
/* Split tab — card-grid exercise picker (GlobalExerciseAdder) */

.split-ex-picker {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  min-width: 0;
}

.split-ex-picker__toolbar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  min-width: 0;
  width: 100%;
}

.split-ex-picker__filters {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  min-width: 0;
  width: 100%;
}

.split-ex-picker__legend {
  display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  align-self: center;
  gap: var(--space-2) var(--space-3);
  margin: 0;
  padding: var(--space-2) var(--space-3);
  list-style: none;
  width: auto;
  max-width: 100%;
  border: var(--border-width) solid var(--border-subtle);
  border-radius: var(--glass-radius-inner);
  background: color-mix(in srgb, var(--surface-raised) 88%, transparent);
}

.split-ex-picker__legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.split-ex-picker__legend-swatch {
  flex: 0 0 auto;
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 3px;
  background: color-mix(
    in srgb,
    var(--split-ex-muscle-color, var(--accent)) 72%,
    var(--surface-raised)
  );
  border: var(--border-width) solid
    color-mix(in srgb, var(--split-ex-muscle-color, var(--accent)) 40%, var(--border-subtle));
  box-shadow: inset 0 0 0 1px
    color-mix(in srgb, var(--split-ex-muscle-color, var(--accent)) 18%, transparent);
}

.split-ex-picker__legend-label {
  font-size: var(--type-12);
  font-weight: 500;
  line-height: 1.2;
  color: var(--text-secondary);
  white-space: nowrap;
}

.split-ex-picker__filter-row {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
  width: 100%;
}

.split-ex-picker__filter-label {
  font-size: var(--type-12);
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text-secondary);
  text-align: center;
  width: 100%;
}

.split-ex-picker__chips {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-2);
  overflow-x: visible;
  overscroll-behavior-x: contain;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding-block: 2px;
  width: 100%;
  max-width: 100%;
}

.split-ex-picker__chips--wrap {
  justify-content: center;
}

.split-ex-picker__chips--wrap .split-ex-picker__chip {
  flex: 0 0 auto;
  width: auto;
  text-align: center;
}

.split-ex-picker__chips::-webkit-scrollbar {
  display: none;
}

.split-ex-picker__chip {
  flex: 0 0 auto;
  min-height: 2.75rem;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--glass-radius-badge);
  border: var(--border-width) solid var(--border-subtle);
  background: var(--surface-raised);
  color: var(--text);
  font-size: var(--type-14);
  font-weight: 500;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition:
    border-color var(--duration-micro) var(--ease-out),
    background var(--duration-micro) var(--ease-out),
    transform var(--duration-micro) var(--ease-out),
    box-shadow var(--duration-micro) var(--ease-out);
}

.split-ex-picker__chip.is-active {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, var(--surface-raised));
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--accent) 24%, transparent);
}

.split-ex-picker__chip:active {
  transform: scale(0.98);
  opacity: 0.92;
}

.split-ex-picker__chip:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (hover: hover) and (pointer: fine) {
  .split-ex-picker__chip:not(.is-active):hover {
    border-color: color-mix(in srgb, var(--accent) 28%, var(--border-subtle));
    background: color-mix(in srgb, var(--accent) 6%, var(--surface-raised));
  }
}

.split-ex-picker__grid-hint {
  margin: 0;
  font-size: var(--type-14);
  line-height: 1.5;
  color: var(--text-secondary);
  text-align: center;
  width: 100%;
}

.split-ex-picker__grid {
  display: grid;
  /* Narrow default: full-width list rows (readable names). Wider → 2–3 cols below. */
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-2);
  min-width: 0;
}

.split-ex-picker__card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-height: 0;
  min-width: 0;
  padding: 0;
  border: var(--border-width) solid
    color-mix(in srgb, var(--split-ex-muscle-color, var(--accent)) 22%, var(--border-subtle));
  border-radius: var(--glass-radius-inner);
  background: color-mix(
    in srgb,
    var(--split-ex-muscle-color, var(--accent)) 14%,
    var(--surface-raised)
  );
  color: var(--text);
  text-align: left;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  overflow: hidden;
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.04),
    0 4px 12px rgba(0, 0, 0, 0.04);
  transition:
    background var(--duration-micro) var(--ease-out),
    border-color var(--duration-micro) var(--ease-out),
    box-shadow var(--duration-micro) var(--ease-out),
    color var(--duration-micro) var(--ease-out),
    transform var(--duration-micro) var(--ease-out),
    opacity var(--duration-micro) var(--ease-out);
  animation: split-ex-picker-card-enter var(--duration-medium) var(--ease-out) both;
  animation-delay: calc(var(--split-ex-card-index, 0) * 40ms);
}

[data-theme='dark'] .split-ex-picker__card {
  background: color-mix(
    in srgb,
    var(--split-ex-muscle-color, var(--accent)) 18%,
    var(--surface-raised)
  );
  border-color: color-mix(
    in srgb,
    var(--split-ex-muscle-color, var(--accent)) 28%,
    var(--border-subtle)
  );
}

@keyframes split-ex-picker-card-enter {
  from {
    opacity: 0;
    transform: translateY(6px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.split-ex-picker__card-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: stretch;
  gap: var(--space-2);
  padding: 6px 6px 6px var(--space-3);
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  position: relative;
}

.split-ex-picker__card-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  min-width: 0;
}

.split-ex-picker__card-top {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
}

.split-ex-picker__card-name {
  flex: 1 1 auto;
  min-width: 0;
  font-size: var(--type-14);
  font-weight: 600;
  line-height: 1.3;
  color: var(--text);
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.split-ex-picker__card-aside {
  position: static;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  align-self: stretch;
  gap: 2px;
  min-width: 3.25rem;
  padding: 4px 8px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--split-ex-muscle-color, var(--accent)) 22%, var(--surface));
  pointer-events: none;
}

.split-ex-picker__card-icon {
  width: 1.125rem;
  height: 1.125rem;
  flex: 0 0 auto;
  color: color-mix(in srgb, var(--split-ex-muscle-color, var(--accent)) 82%, var(--text));
}

.split-ex-picker__card-muscle {
  font-size: 10px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.02em;
  text-align: center;
  color: color-mix(in srgb, var(--split-ex-muscle-color, var(--accent)) 72%, var(--text));
}

[data-theme='dark'] .split-ex-picker__card-muscle {
  color: color-mix(in srgb, var(--split-ex-muscle-color, var(--accent)) 78%, var(--text));
}

.split-ex-picker__card-meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  min-width: 0;
  padding-right: 0.25rem;
}

.split-ex-picker__card-type {
  width: fit-content;
  max-width: 100%;
  padding: 1px 6px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--surface) 78%, transparent);
  font-size: var(--type-12);
  line-height: 1.3;
  font-weight: 500;
  /* Muscle-tinted cards need primary text mix, not --text-secondary alone (WCAG AA). */
  color: color-mix(in srgb, var(--text) 82%, var(--surface));
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

[data-theme='dark'] .split-ex-picker__card:not(.is-selected) .split-ex-picker__card-type {
  color: color-mix(in srgb, var(--text) 86%, #ffffff 14%);
}

.split-ex-picker__card-rm {
  justify-self: end;
  align-self: center;
  width: max-content;
  max-width: 8.5rem;
  margin: 0;
  padding: 4px 8px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--surface) 88%, #000 12%);
  color: var(--text);
  font-size: var(--type-12);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1.25;
  white-space: nowrap;
}

.split-ex-picker__card-rm--empty {
  background: color-mix(in srgb, var(--surface) 88%, #000 12%);
  color: var(--text-secondary);
  font-weight: 500;
  white-space: normal;
  text-align: center;
}

/* Journal / contexts without calculator 1RM */
.split-ex-picker__card--no-rm .split-ex-picker__card-body {
  grid-template-columns: minmax(0, 1fr) auto;
}

/* Selected — quiet accent ring; no full white flip or pulse glow */
.split-ex-picker__card.is-selected {
  background: color-mix(
    in srgb,
    var(--split-ex-muscle-color, var(--accent)) 22%,
    var(--surface-raised)
  );
  border-color: color-mix(in srgb, var(--split-ex-muscle-color, var(--accent)) 52%, var(--border-subtle));
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--split-ex-muscle-color, var(--accent)) 24%, transparent),
    0 2px 8px rgba(0, 0, 0, 0.06);
}

[data-theme='dark'] .split-ex-picker__card.is-selected {
  background: color-mix(
    in srgb,
    var(--split-ex-muscle-color, var(--accent)) 26%,
    var(--surface-raised)
  );
  border-color: color-mix(in srgb, var(--split-ex-muscle-color, var(--accent)) 58%, var(--border-subtle));
}

.split-ex-picker__card:active {
  opacity: 0.92;
}

.split-ex-picker__card.is-selected:active {
  opacity: 1;
}

.split-ex-picker__card:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (hover: hover) and (pointer: fine) {
  .split-ex-picker__card:not(.is-selected):hover {
    border-color: color-mix(
      in srgb,
      var(--split-ex-muscle-color, var(--accent)) 38%,
      var(--border-subtle)
    );
    box-shadow:
      0 0 0 1px color-mix(in srgb, var(--split-ex-muscle-color, var(--accent)) 16%, transparent),
      0 8px 20px color-mix(in srgb, var(--split-ex-muscle-color, var(--accent)) 10%, transparent);
    transform: translateY(-2px);
  }
}

@media (max-width: 599px) {
  .split-ex-picker__toolbar {
    flex-direction: column;
  }

  .split-ex-picker__legend {
    align-self: stretch;
    justify-content: flex-start;
  }

  .split-ex-picker__card-name {
    display: block;
    -webkit-line-clamp: unset;
    -webkit-box-orient: unset;
    overflow: visible;
    white-space: normal;
    word-break: break-word;
  }

  .split-ex-picker__card-type {
    white-space: normal;
  }
}

@media (min-width: 600px) {
  .split-ex-picker__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 900px) {
  .split-ex-picker__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .split-ex-picker__card,
  .split-ex-picker__chip {
    animation: none !important;
    transition: none !important;
  }
}

/* GlobalExerciseAdder — picker column spans full width */
.global-exercise-adder__picker .split-ex-picker {
  width: 100%;
}

.global-exercise-adder__picker .calc-test__exercise {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
````

### `src/styles/components/split/split-forecast-chart.css`
````
.split-forecast-chart__hint {
  margin: 0 0 var(--space-3);
  font-size: var(--type-14, 14px);
  line-height: 1.5;
  color: var(--ta-text-muted, var(--text-secondary));
}

.split-forecast-chart .ta-period-week {
  grid-template-columns: 3.5rem minmax(4.5rem, 1fr) auto;
}

.split-forecast-chart__empty {
  margin: 0;
  font-size: var(--type-14, 14px);
  color: var(--ta-text-muted, var(--text-secondary));
}

@media (max-width: 720px) {
  .split-forecast-chart .ta-period-week {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
}
````

### `src/styles/components/split/split-hub.css`
````
.split-hub {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

/* iOS-шит «Профили» (AppSheet): единая список-панель с хэрплайнами,
   выбранному профилю — спокойный бейдж «Открыт». */
.profile-sheet__list {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}

.profile-sheet__item {
  border-bottom: var(--border-width-hairline) solid var(--border);
}

.profile-sheet__item:last-child {
  border-bottom: 0;
}

.profile-sheet__row {
  appearance: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  width: 100%;
  min-height: 48px;
  margin: 0;
  padding: var(--space-2) 0;
  border: 0;
  background: transparent;
  color: var(--text);
  font: inherit;
  font-size: var(--type-16);
  font-weight: 500;
  text-align: left;
  cursor: pointer;
}

.profile-sheet__row:active {
  transform: scale(0.995);
}

.profile-sheet__badge {
  flex: 0 0 auto;
  padding: 3px 10px;
  border: var(--border-width-hairline) solid var(--border);
  border-radius: 999px;
  color: var(--text-secondary);
  font-size: var(--type-12);
  line-height: 1.3;
  white-space: nowrap;
}

/* Ряд добавления — тихий, вторичный цвет, курсивный ритм не нужен. */
.profile-sheet__row--add {
  color: var(--text-secondary);
  font-weight: 500;
}

.profile-sheet__row--add span {
  margin-right: var(--space-1);
  font-weight: 600;
}

@media (hover: hover) and (pointer: fine) {
  .profile-sheet__row:hover:not(.profile-sheet__row--add) {
    background: color-mix(in srgb, var(--text) 4%, transparent);
  }

  .profile-sheet__row--add:hover {
    color: var(--text);
  }
}

/* Кнопка + подпись — центрблок той же ширины, что и «ПРОФИЛИ» ниже. */
.split-hub__cta {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  width: min(400px, 100%);
  margin-inline: auto;
  text-align: center;
  padding: var(--space-4);
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface-raised);
}

/* Подпись кнопки — собственный центрированный контейнер. */
.split-hub__cta-hint {
  width: 100%;
  margin: 0;
  font-size: var(--type-12);
  line-height: 1.4;
  color: var(--text-secondary);
  text-align: center;
}

.split-hub__block {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.split-hub__block-title {
  margin: 0;
  font-size: var(--type-14);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text);
}

/* Компактный блок профилей: не на всю ширину секции, по центру,
   название профиля — в середине строки, действия (✎ / удалить) рядом. */
.split-hub__block--profiles {
  width: min(400px, 100%);
  margin-inline: auto;
}

.split-hub__block--profiles .split-hub__block-title {
  text-align: center;
}

.split-hub__block--profiles .split-hub__row-main {
  text-align: center;
  align-items: center;
}

/* Строка профиля и «+ Профиль» — в одной плоскости; при узком
   контейнере ряд переносится ниже (два ряда). */
.split-hub__block--profiles .split-hub__list {
  flex-direction: row;
  flex-wrap: wrap;
  align-items: stretch;
}

.split-hub__block--profiles .split-hub__row {
  flex: 1 1 auto;
}

.split-hub__block--profiles .split-hub__list-item--add {
  display: flex;
  flex: 0 0 auto;
}

.split-hub__block--profiles .split-hub__add {
  align-self: stretch;
  padding-inline: var(--space-3);
}

.split-hub__placeholder {
  margin: 0;
  padding: var(--space-3);
  border-radius: var(--radius-sm);
  border: var(--border-width) dashed var(--border);
  color: var(--text-secondary);
  font-size: var(--type-14);
  text-align: center;
}

.split-hub__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.split-hub__row {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 2.75rem;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
  border: var(--border-width) solid var(--border-subtle, var(--border));
  background: color-mix(in srgb, var(--surface-elevated, var(--surface-raised)) 80%, transparent);
}

.split-hub__row--selected {
  border-color: color-mix(
    in srgb,
    var(--color-accent, var(--accent)) 40%,
    var(--border-subtle, var(--border))
  );
  background: color-mix(in srgb, var(--surface-elevated, var(--surface-raised)) 92%, transparent);
}

.split-hub__row-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  text-align: left;
  background: none;
  border: none;
  padding: 0;
  color: inherit;
  cursor: pointer;
}

.split-hub__row-title {
  font-size: var(--type-14);
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.split-hub__row-meta {
  font-size: var(--type-12);
  color: var(--text-secondary);
}

.split-hub__row-actions {
  display: flex;
  flex-shrink: 0;
  gap: var(--space-1);
}

.split-hub__icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 2.75rem;
  min-height: 2.75rem;
  /* Отступы слева/справа есть, но меньше вертикального воздуха
     от min-height — надпись остаётся по центру. */
  padding: 0 var(--space-2);
  border-radius: var(--radius-sm);
  border: var(--border-width) solid transparent;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
}

.split-hub__icon-btn:focus-visible {
  outline: 2px solid var(--color-accent, var(--accent));
  outline-offset: 2px;
}

@media (hover: hover) and (pointer: fine) {
  .split-hub__icon-btn:hover {
    color: var(--text-primary, var(--text));
    border-color: var(--border-subtle, var(--border));
    background: var(--overlay-subtle, transparent);
  }
}

/* Primary CTA — same as Calculator «Рассчитать» (.btn.calc-test__submit), not legacy .btn gradient */
.split-hub .btn.calc-test__submit.split-hub__add {
  letter-spacing: 0;
  text-transform: none;
  white-space: normal;
  font-size: 1rem;
  line-height: 1.25;
}

.split-hub__add {
  align-self: stretch;
  min-height: 2.75rem;
  justify-content: center;
}

.split-hub .split-toolbar__action.split-hub__add {
  font-weight: 500;
}

.split-hub__rename-input {
  width: 100%;
  min-height: 2.75rem;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
  border: var(--border-width) solid var(--border);
  background: var(--surface);
  color: var(--text);
  font-size: var(--type-14);
}

.split-hub__sheet-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1200;
  background: color-mix(in srgb, var(--surface, #0a0a0b) 40%, transparent);
}

.split-hub__sheet {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1201;
  max-height: min(92vh, 720px);
  overflow: auto;
  padding: var(--space-4);
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  border: var(--border-width) solid var(--border);
  background: var(--surface-raised);
}

.split-hub__sheet-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.split-hub__sheet-title {
  margin: 0;
  font-size: var(--type-18);
  font-weight: 600;
}

.split-editor-meta {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}

.split-editor-actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.split-hub__calc-panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin-top: var(--space-3);
}
````

### `src/styles/components/split/split-mode.css`
````
/* S2: одна вкладка «Тренировка» — переключатель режимов Программа / Конструктор */

.split-tab {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  width: 100%;
}

.split-mode-switch {
  align-self: center;
  background: var(--surface);
  border: var(--border-width) solid var(--border-subtle);
  border-radius: var(--radius-md);
  display: grid;
  gap: var(--space-1);
  grid-template-columns: repeat(2, 1fr);
  margin-inline: auto;
  max-width: 480px;
  padding: var(--space-1);
  width: 100%;
}

.split-mode-switch__btn {
  background: none;
  border: 0;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  cursor: pointer;
  font-size: var(--type-14);
  font-weight: 600;
  min-height: 44px;
  padding: 0 var(--space-4);
  transition:
    background-color var(--duration-micro) var(--ease-out),
    color var(--duration-micro) var(--ease-out);
}

.split-mode-switch__btn.is-active {
  background: var(--surface-raised);
  color: var(--text);
}

.split-mode-switch__btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.split-tab__body {
  min-width: 0;
}

.split-mode-switch--compact {
  display: flex;
  gap: var(--space-2);
  grid-template-columns: none;
  max-width: none;
  justify-content: flex-end;
  background: transparent;
  border: none;
  padding: 0;
}

.split-mode-switch--compact .split-mode-switch__btn {
  flex: 0 0 auto;
  min-width: 0;
  padding: 0 var(--space-4);
  background: var(--surface-raised);
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-md);
}
````

### `src/styles/components/training/complete-button.css`
````
/* Fallback if `variant="complete"` is still used.
   Prefer `.btn.calc-test__submit` (Calculator «Рассчитать»). */
.btn-complete {
  display: block;
  width: 100%;
  margin-top: 16px;
  padding: 0.75rem 1.5rem;
  min-height: 3rem;
  border: none;
  border-radius: 0.75rem;
  background: var(--color-accent, var(--accent));
  color: var(--accent-fg, #0a0a0b);
  font-family: inherit;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0;
  line-height: 1.25;
  text-transform: none;
  cursor: pointer;
  white-space: normal;
  box-shadow:
    0 1px 0 color-mix(in srgb, var(--text-inverse) 14%, transparent) inset,
    0 1px 2px color-mix(in srgb, #000 28%, transparent),
    0 8px 20px -6px color-mix(in srgb, var(--color-accent, var(--accent)) 42%, transparent);
  transition:
    background 200ms cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 200ms cubic-bezier(0.4, 0, 0.2, 1),
    opacity 200ms cubic-bezier(0.4, 0, 0.2, 1),
    transform 150ms cubic-bezier(0.16, 1, 0.3, 1);
}

@media (hover: hover) and (pointer: fine) {
  .btn-complete:hover:not(:disabled) {
    background: color-mix(in srgb, var(--color-accent, var(--accent)) 92%, var(--text-inverse) 8%);
  }
}

.btn-complete:active:not(:disabled) {
  opacity: 0.92;
  transform: scale(0.98);
}

.btn-complete:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 2px var(--ta-bg, var(--bg)),
    0 0 0 4px color-mix(in srgb, var(--color-accent, var(--accent)) 72%, transparent),
    0 8px 20px -6px color-mix(in srgb, var(--color-accent, var(--accent)) 42%, transparent);
}

@media (prefers-reduced-motion: reduce) {
  .btn-complete {
    transition: none;
  }

  .btn-complete:active {
    transform: none;
  }
}
````

### `src/styles/components/training/cycle-comparison.css`
````
.cycle-comparison {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border: 1px solid var(--ta-border);
  border-radius: 12px;
  background: var(--ta-surface);
}

.cycle-comparison--empty {
  color: var(--ta-text-muted);
  font-size: 13px;
  text-align: center;
  padding: 16px;
}

.cycle-comparison__row {
  display: flex;
  gap: 8px;
  justify-content: space-around;
}

.cycle-comparison__cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  min-width: 60px;
}

.cycle-comparison__delta {
  font-size: 12px;
  font-weight: 600;
  color: var(--ta-sec-01);
}

.cycle-comparison__values {
  display: flex;
  align-items: baseline;
  gap: 2px;
}

.cycle-comparison__raw {
  font-size: 16px;
  font-weight: 600;
  color: var(--ta-text);
  font-variant-numeric: tabular-nums;
}

.cycle-comparison__adjusted {
  font-size: 12px;
  color: var(--ta-text-muted);
  font-variant-numeric: tabular-nums;
}

.cycle-comparison__no-rpe {
  font-size: 10px;
  color: var(--ta-text-dim, var(--ta-text-muted));
  font-style: italic;
}

.cycle-comparison__label {
  font-size: 11px;
  color: var(--ta-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.cycle-comparison__note {
  margin: 0;
  font-size: 11px;
  color: var(--ta-text-muted);
  font-style: italic;
  text-align: center;
}````

### `src/styles/components/training/progression-controls.css`
````
.progression-controls {
  background: var(--card);
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06), 0 4px 12px rgba(0, 0, 0, 0.08);
  margin-bottom: var(--space-4);
  padding: var(--space-3) var(--space-4);
}

.progression-controls__row {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  justify-content: center;
  min-height: 36px;
}

.progression-controls__label {
  color: var(--text-secondary);
  flex: 0 0 auto;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.progression-controls__actions {
  align-items: center;
  display: flex;
  flex: 0 1 auto;
  flex-wrap: wrap;
  gap: var(--space-2);
  justify-content: center;
  min-width: 0;
}

.progression-controls__segmented {
  display: inline-flex;
  flex-wrap: wrap;
  gap: var(--space-1);
}

.progression-controls__option {
  appearance: none;
  background: var(--surface-raised);
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text);
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.2;
  min-height: 32px;
  padding: var(--space-2) var(--space-3);
  transition:
    background var(--duration-micro) var(--ease-micro),
    border-color var(--duration-micro) var(--ease-micro),
    color var(--duration-micro) var(--ease-micro);
}

@media (hover: hover) {
  .progression-controls__option:hover {
    border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
  }
}

.progression-controls__option:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 28%, transparent);
}

.progression-controls__option.is-active {
  background: color-mix(in srgb, var(--accent) 14%, var(--surface-raised));
  border-color: color-mix(in srgb, var(--accent) 50%, var(--border));
  color: var(--text-strong);
}

.progression-pyramid-help {
  align-items: center;
  appearance: none;
  background: transparent;
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  font-size: 12px;
  font-weight: 600;
  gap: var(--space-2);
  min-height: 32px;
  padding: var(--space-2) var(--space-3);
  transition:
    border-color var(--duration-micro) var(--ease-micro),
    color var(--duration-micro) var(--ease-micro);
}

@media (hover: hover) {
  .progression-pyramid-help:hover {
    border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
    color: var(--text);
  }
}

.progression-pyramid-help:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 28%, transparent);
}

.progression-pyramid-help__icon {
  color: var(--accent);
  font-size: 14px;
  line-height: 1;
}

.progression-dialog-backdrop {
  align-items: center;
  background: color-mix(in srgb, var(--bg) 55%, transparent);
  display: flex;
  inset: 0;
  justify-content: center;
  /* Tab bar + home indicator — keep sheet fully readable on iPhone */
  padding: max(var(--space-4), env(safe-area-inset-top, 0px)) var(--space-4)
    max(var(--space-4), calc(4.5rem + env(safe-area-inset-bottom, 0px)));
  position: fixed;
  z-index: 1200;
}

.progression-dialog {
  animation: progressionDialogIn 280ms var(--ease-out) both;
  background: var(--card);
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-xl);
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.04),
    0 8px 24px rgba(0, 0, 0, 0.12);
  max-height: min(88dvh, 640px);
  max-width: 480px;
  overflow: auto;
  overscroll-behavior: contain;
  padding: var(--space-5);
  width: 100%;
}

.progression-dialog__head {
  align-items: flex-start;
  display: flex;
  gap: var(--space-3);
  justify-content: space-between;
  margin-bottom: var(--space-4);
}

.progression-dialog__eyebrow {
  color: var(--accent);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.progression-dialog__title {
  font-size: 20px;
  font-weight: 600;
  line-height: 1.2;
  margin-top: var(--space-1);
}

.progression-dialog__close {
  appearance: none;
  background: var(--surface-raised);
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text);
  cursor: pointer;
  flex-shrink: 0;
  font-size: 12px;
  font-weight: 600;
  min-height: 36px;
  padding: var(--space-2) var(--space-3);
}

.progression-dialog__steps {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  list-style: none;
  margin: 0;
  padding: 0;
}

.progression-dialog__step {
  align-items: flex-start;
  background: var(--surface-raised);
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-md);
  display: flex;
  gap: var(--space-3);
  padding: var(--space-3);
}

.progression-dialog__step-num {
  align-items: center;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  border-radius: var(--radius-sm);
  color: var(--accent);
  display: inline-flex;
  flex-shrink: 0;
  font-size: 12px;
  font-weight: 600;
  height: 28px;
  justify-content: center;
  width: 28px;
}

.progression-dialog__step h3 {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
}

.progression-dialog__step p {
  color: var(--text-secondary);
  font-size: 12px;
  line-height: 1.5;
  margin-top: var(--space-1);
}

.progression-dialog__note {
  color: var(--text-secondary);
  font-size: 12px;
  line-height: 1.5;
  margin-top: var(--space-4);
}

@keyframes progressionDialogIn {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Calculator tab preset picker — Theory/calc tokens (see calc-test-approach-standard) */
.ta-shell--calc-settings .progression-controls.program-settings {
  --text-primary: var(--ta-text, #f3efe6);
  --text-secondary: var(--ta-text-muted, #99a1ad);
  --color-accent: var(--ta-calc-accent, var(--ta-sec-01));
  --surface-elevated: var(--ta-surface-2, #1c222c);
  --border-subtle: var(--ta-calc-border, var(--ta-border, #232934));
  --shadow-elevated:
    0 1px 0 color-mix(in srgb, var(--text-inverse) 4%, transparent) inset,
    0 8px 24px -12px color-mix(in srgb, #000 48%, transparent);

  background: var(--ta-calc-surface, var(--ta-surface-1));
  border: var(--border-width) solid var(--border-subtle);
  border-radius: 16px;
  margin-bottom: var(--space-4);
  padding: clamp(1rem, 3vw, 1.25rem) clamp(1rem, 3vw, 1.5rem);
}

.ta-shell--calc-settings .program-settings__label,
.ta-shell--calc-settings .progression-controls__label {
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0;
  text-transform: none;
}

.ta-shell--calc-settings .progression-controls__option {
  background: var(--surface-elevated);
  border: var(--border-width) solid var(--border-subtle);
  border-radius: 12px;
  box-shadow: var(--shadow-elevated);
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 600;
  min-height: 44px;
  padding: var(--space-2) var(--space-3);
  transition:
    background 200ms cubic-bezier(0.4, 0, 0.2, 1),
    border-color 200ms cubic-bezier(0.4, 0, 0.2, 1),
    color 200ms cubic-bezier(0.4, 0, 0.2, 1),
    transform 150ms cubic-bezier(0.16, 1, 0.3, 1);
}

@media (hover: hover) and (pointer: fine) {
  .ta-shell--calc-settings .progression-controls__option:hover {
    border-color: color-mix(in srgb, var(--color-accent) 35%, var(--border-subtle));
  }
}

.ta-shell--calc-settings .progression-controls__option:active {
  opacity: 0.88;
  transform: scale(0.99);
}

.ta-shell--calc-settings .progression-controls__option:focus-visible {
  box-shadow:
    0 0 0 2px var(--ta-bg),
    0 0 0 4px color-mix(in srgb, var(--color-accent) 72%, transparent);
  outline: none;
}

.ta-shell--calc-settings .progression-controls__option.is-active {
  background: color-mix(in srgb, var(--color-accent) 14%, var(--surface-elevated));
  border-color: color-mix(in srgb, var(--color-accent) 50%, var(--border-subtle));
  color: var(--text-primary);
}

.ta-shell--calc-settings .program-settings__hint {
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.5;
}

/* Calculator preset picker — aligned label/control columns */
.program-settings__fields {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.program-settings__field {
  align-items: start;
  display: grid;
  gap: var(--space-3);
  grid-template-columns: minmax(108px, 132px) minmax(0, 1fr);
}

.program-settings__label {
  padding-top: var(--space-2);
}

.program-settings__control {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  min-width: 0;
}

.program-settings .progression-controls__actions {
  justify-content: flex-start;
  width: 100%;
}

.program-settings__hint {
  color: var(--text-secondary, var(--muted));
  font-size: 12px;
  line-height: 1.5;
  margin: 0;
  max-width: 52ch;
}

@media (max-width: 480px) {
  .ta-shell--calc-settings .progression-controls.program-settings {
    padding: 12px;
  }

  .progression-controls__row {
    align-items: flex-start;
    flex-direction: column;
    gap: var(--space-2);
  }

  .progression-controls__actions {
    justify-content: flex-start;
    width: 100%;
  }

  .program-settings__field {
    gap: var(--space-2);
    grid-template-columns: 1fr;
  }

  .program-settings__label {
    padding-top: 0;
  }

  .program-settings__hint {
    max-width: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .progression-dialog {
    animation: none !important;
  }

  .ta-shell--calc-settings .progression-controls__option:active {
    transform: none;
  }
}

/* Inline progression preview below preset picker — horizontal sibling of .ta-period etalon */
.ta-shell--calc-settings .progression-controls.program-settings .progression-preview {
  background: var(--ta-preview-bg, #000000);
  border: var(--border-width) solid var(--ta-calc-border, var(--ta-border));
  border-radius: 16px;
  margin: var(--space-4) 0 0;
  padding: var(--space-4);
}

.ta-shell--calc-settings .progression-preview.ta-period {
  margin-bottom: 0;
}

/* Collapsible preview — default closed, slide-down via grid 0fr/1fr */
.ta-shell--calc-settings .progression-preview__details {
  display: block;
}

.ta-shell--calc-settings .progression-preview__summary {
  align-items: center;
  cursor: pointer;
  display: flex;
  gap: var(--space-3);
  justify-content: space-between;
  list-style: none;
  min-height: 44px;
  padding: var(--space-1) 0;
  user-select: none;
}

.ta-shell--calc-settings .progression-preview__summary::-webkit-details-marker {
  display: none;
}

.ta-shell--calc-settings .progression-preview__summary::after {
  border-bottom: 2px solid var(--ta-text-muted, #99a1ad);
  border-right: 2px solid var(--ta-text-muted, #99a1ad);
  content: '';
  flex-shrink: 0;
  height: 8px;
  margin-left: var(--space-2);
  transform: rotate(45deg);
  transition: transform 280ms cubic-bezier(0.4, 0, 0.2, 1);
  width: 8px;
}

.ta-shell--calc-settings .progression-preview__details[open] .progression-preview__summary::after {
  transform: rotate(225deg);
}

.ta-shell--calc-settings .progression-preview__summary:focus-visible {
  border-radius: 8px;
  outline: none;
  box-shadow:
    0 0 0 2px var(--ta-bg),
    0 0 0 4px color-mix(in srgb, var(--ta-calc-accent, var(--ta-sec-01)) 72%, transparent);
}

.ta-shell--calc-settings .progression-preview__summary-text {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: var(--space-1);
  min-width: 0;
}

.ta-shell--calc-settings .progression-preview__summary-action {
  color: var(--ta-text-muted, #99a1ad);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.05em;
  line-height: 1.2;
  text-transform: uppercase;
}

.ta-shell--calc-settings .progression-preview__summary-title {
  color: var(--ta-text, #f3efe6);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
}

.ta-shell--calc-settings .progression-preview__summary-meta {
  color: var(--ta-text-muted, #99a1ad);
  font-size: 14px;
  line-height: 1.5;
}

.ta-shell--calc-settings .progression-preview__content {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 280ms cubic-bezier(0.4, 0, 0.2, 1);
}

.ta-shell--calc-settings .progression-preview__details[open] .progression-preview__content {
  grid-template-rows: 1fr;
}

.ta-shell--calc-settings .progression-preview__inner {
  min-height: 0;
  overflow: hidden;
}

.ta-shell--calc-settings .progression-preview__details[open] .progression-preview__inner {
  padding-top: var(--space-3);
}

@media (prefers-reduced-motion: reduce) {
  .ta-shell--calc-settings .progression-preview__content,
  .ta-shell--calc-settings .progression-preview__summary::after {
    transition: none;
  }
}

@supports not (grid-template-rows: 0fr) {
  .ta-shell--calc-settings .progression-preview__content {
    transition: none;
  }
}

.ta-shell--calc-settings .progression-preview .ta-period__bar.is-deload {
  opacity: 0.55;
}

.ta-shell--calc-settings .progression-preview .ta-period-week.is-deload {
  border-color: var(--ta-sec-03);
}

.ta-shell--calc-settings .progression-preview .ta-period-week.is-deload em {
  color: var(--ta-sec-03);
}

/* Week listbox: нед / кг / схема / повт / фаза (справа, цвет фазы) */
.ta-shell--calc-settings .progression-preview .ta-period__weeks--preview {
  margin-top: var(--space-3);
}

.ta-shell--calc-settings .progression-preview .ta-period-week {
  grid-template-columns: 54px minmax(72px, 1fr) 72px 72px minmax(96px, 140px);
}

.ta-shell--calc-settings .progression-preview .ta-period-week em {
  color: var(--phase-color, var(--ta-text-dim));
  font-size: 14px;
  font-weight: 600;
  justify-self: end;
  white-space: nowrap;
}

@media (max-width: 600px) {
  .ta-shell--calc-settings .progression-controls.program-settings .progression-preview {
    padding: var(--space-3);
    border-radius: 12px;
    margin-top: var(--space-3);
  }

  /* On mobile screens, collapse to a clean 2-column layout to prevent horizontal scroll */
  .ta-shell--calc-settings .progression-preview .ta-period__weeks--preview {
    overflow-x: visible;
  }

  .ta-shell--calc-settings .progression-preview .ta-period-week {
    grid-template-columns: 1fr 1fr;
    min-width: 0;
    gap: var(--space-2) var(--space-4);
    padding: var(--space-3);
  }

  .ta-shell--calc-settings .progression-preview .ta-period-week > *:nth-child(even) {
    text-align: right;
    justify-self: end;
  }

  .ta-shell--calc-settings .progression-preview .ta-period-week em {
    grid-column: 1 / -1;
    justify-self: start;
    font-size: 12px;
    margin-top: var(--space-1);
  }
}

.ta-shell--calc-settings .progression-preview__head {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  margin-bottom: var(--space-3);
}

.ta-shell--calc-settings .progression-preview__details:not([open]) .progression-preview__head {
  display: none;
}

.ta-shell--calc-settings .progression-preview__title {
  color: var(--ta-text, #f3efe6);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
}

.ta-shell--calc-settings .progression-preview__meta {
  color: var(--ta-text-muted, #99a1ad);
  font-size: 14px;
  line-height: 1.5;
  margin: 0;
}

.ta-shell--calc-settings .progression-preview__note {
  color: var(--ta-text-muted, #99a1ad);
  font-size: 14px;
  line-height: 1.5;
  margin: var(--space-1) 0 0;
  max-width: 56ch;
}

.ta-shell--calc-settings .progression-preview__sr-only {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}
````

### `src/styles/components/training/rest-card.css`
````
/* Hallmark · redesign · macrostructure: ruled document · tone: utilitarian
 * anchor hue: warm (existing --accent) · genre: modern-minimal
 * pre-emit: P4 H5 E4 S4 R5 V4
 */

.ta-stack:has(.rest-card) > .training-progress {
  margin-bottom: 0;
}

@media (max-width: 899px) {
  .ta-stack:has(.rest-card) > .theory-section {
    padding-inline: max(var(--space-4), var(--sal)) max(var(--space-4), var(--sar));
  }
}

.rest-card {
  --rest-ready: var(--green, var(--ta-meter-strong));
  --rest-tired: var(--orange, var(--ta-meter-fair));
  --rest-more: var(--red, var(--ta-error));

  container-name: rest;
  container-type: inline-size;
  background: var(--ta-surface-2, var(--color-bg-elevated));
  border: var(--border-width-hairline) solid var(--ta-border, var(--color-border-default));
  border-radius: var(--radius-md);
  color: var(--ta-text, var(--color-text-primary));
  padding: var(--space-5);
  text-align: start;
}

.rest-card-head {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
}

.rest-card-icon {
  flex-shrink: 0;
  font-size: 24px;
  line-height: 1.2;
  margin-top: var(--space-1);
}

.rest-card-head-copy {
  min-width: 0;
}

.rest-card-title {
  margin: 0;
  font-family: inherit;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 1.2;
  color: var(--ta-text, var(--color-text-primary));
}

.rest-card-subtitle {
  margin: var(--space-1) 0 0;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.4;
  color: var(--ta-text-muted, var(--color-text-secondary));
}

.rest-card-rec,
.rest-card-question,
.rest-card-next {
  margin-top: var(--space-5);
  padding-top: var(--space-5);
  border-top: var(--border-width-hairline) solid var(--ta-border, var(--color-border-subtle));
}

.rest-card-rec-title,
.rest-card-q-title {
  margin: 0 0 var(--space-3);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ta-text, var(--color-text-primary));
}

.rest-card-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin: 0;
  padding: 0;
  list-style: none;
}

.rest-card-list li {
  position: relative;
  margin: 0;
  padding-left: var(--space-4);
  font-size: 14px;
  line-height: 1.5;
  color: var(--ta-text-muted, var(--color-text-secondary));
}

.rest-card-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.45em;
  width: 8px;
  height: 8px;
  border-radius: var(--radius-xs);
  background: var(--accent);
}

.rest-card-q-options {
  display: flex;
  flex-direction: column;
  border: var(--border-width-hairline) solid var(--ta-border, var(--color-border-default));
  border-radius: var(--radius-sm);
  background: var(--ta-surface, var(--color-bg-secondary));
}

.rest-card-q-opt {
  --rest-tone: var(--ta-text-muted, var(--color-text-secondary));

  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: var(--space-2);
  width: 100%;
  min-width: 0;
  min-height: 44px;
  margin: 0;
  padding: var(--space-2) var(--space-3);
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--ta-text-muted, var(--color-text-secondary));
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  text-align: start;
  cursor: pointer;
  transition:
    background-color var(--duration-micro) var(--ease-out),
    color var(--duration-micro) var(--ease-out);
}

.rest-card-q-opt + .rest-card-q-opt {
  border-top: var(--border-width-hairline) solid var(--ta-border, var(--color-border-default));
}

.rest-card-q-opt::before {
  content: '';
  flex-shrink: 0;
  width: 8px;
  height: 8px;
  border-radius: var(--radius-xs);
  background: var(--rest-tone);
  opacity: 0.55;
}

.rest-card-q-green {
  --rest-tone: var(--rest-ready);
}

.rest-card-q-yellow {
  --rest-tone: var(--rest-tired);
}

.rest-card-q-red {
  --rest-tone: var(--rest-more);
}

@container rest (min-width: 720px) {
  .rest-card-q-options {
    flex-direction: row;
  }

  .rest-card-q-opt {
    flex: 1 1 0;
    justify-content: center;
    text-align: center;
  }

  .rest-card-q-opt + .rest-card-q-opt {
    border-top: 0;
    border-left: var(--border-width-hairline) solid var(--ta-border, var(--color-border-default));
  }
}

@media (hover: hover) and (pointer: fine) {
  .rest-card-q-opt:hover {
    background: color-mix(in srgb, var(--rest-tone) 8%, transparent);
    color: var(--ta-text, var(--color-text-primary));
  }
}

.rest-card-q-opt:focus {
  outline: none;
}

.rest-card-q-opt:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  position: relative;
  z-index: 1;
}

.rest-card-q-opt:active {
  background: color-mix(in srgb, var(--rest-tone) 14%, transparent);
}

.rest-card-q-opt:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.rest-card-q-opt.is-selected {
  background: color-mix(in srgb, var(--rest-tone) 14%, transparent);
  color: var(--rest-tone);
  font-weight: 600;
}

.rest-card-q-opt.is-selected::before {
  opacity: 1;
}

.rest-card-q-hint {
  margin: var(--space-3) 0 0;
  max-width: 62ch;
  font-size: 14px;
  line-height: 1.5;
  color: var(--ta-text-muted, var(--color-text-secondary));
}

.rest-card-next {
  margin-bottom: 0;
  font-size: 14px;
  line-height: 1.4;
  color: var(--ta-text-dim, var(--color-text-tertiary));
}

.rest-card-next strong {
  color: var(--ta-text, var(--color-text-primary));
  font-weight: 600;
}

.rest-card-actions .btn.calc-test__submit {
  margin-top: var(--space-4);
}

@media (max-width: 430px) {
  .rest-card {
    padding: var(--space-4);
  }
}

@media (prefers-reduced-motion: reduce) {
  .rest-card-q-opt,
  .rest-card-actions .btn.calc-test__submit {
    transition: none;
  }

  .rest-card-q-opt:active,
  .rest-card-actions .btn.calc-test__submit:active {
    transform: none;
  }
}
````

### `src/styles/components/training/stack.css`
````
/* Стеки выполнения: один прямоугольник на 1–2 упражнения (автопары).
   Токены — memory-bank/style-guide + теория-карточки (--ta-*). */
.training-stacks {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.stack {
  --stack-tint: 6%;
  position: relative;
  border: 2px solid var(--ta-border, var(--color-border-subtle));
  border-radius: var(--radius-md, 12px);
  padding: var(--space-3, 12px);
  background: var(--ta-surface, var(--color-bg-secondary));
  overflow: hidden;
  box-shadow: 0 6px 18px color-mix(in srgb, var(--ta-text, var(--text)) 8%, transparent);
}

.stack__meta {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1, 4px);
  margin-bottom: var(--space-2, 8px);
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  background: color-mix(in srgb, var(--color-accent, var(--accent)) 12%, transparent);
  color: var(--color-accent, var(--accent));
  border: 1px solid color-mix(in srgb, var(--color-accent, var(--accent)) 24%, transparent);
  width: fit-content;
}

.stack[data-tone='light'] {
  background: color-mix(
    in srgb,
    var(--color-success) var(--stack-tint),
    var(--ta-surface, var(--surface))
  );
  border-color: color-mix(in srgb, var(--color-success) 26%, var(--ta-border, var(--border)));
}

.stack[data-tone='medium'] {
  background: color-mix(
    in srgb,
    var(--color-warning) var(--stack-tint),
    var(--ta-surface, var(--surface))
  );
  border-color: color-mix(in srgb, var(--color-warning) 28%, var(--ta-border, var(--border)));
}

.stack[data-tone='peak'] {
  background: color-mix(
    in srgb,
    var(--color-destructive) var(--stack-tint),
    var(--ta-surface, var(--surface))
  );
  border-color: color-mix(in srgb, var(--color-destructive) 26%, var(--ta-border, var(--border)));
}

.stack__rail {
  position: absolute;
  left: 17px;
  top: 20px;
  bottom: 20px;
  width: 2px;
  border-radius: var(--radius-xs, 4px);
  background: color-mix(in srgb, var(--ta-text, var(--text)) 14%, transparent);
}

.stack__body {
  display: flex;
  flex-direction: column;
  gap: var(--space-2, 8px);
}

.stack__exercise {
  display: flex;
  flex-direction: column;
  gap: var(--space-1, 4px);
  min-width: 0;
  position: relative;
  padding-top: var(--space-2, 8px);
  border-top: 1px solid color-mix(in srgb, var(--ta-text, var(--text)) 10%, transparent);
}

.stack__exercise:first-child {
  padding-top: 0;
  border-top: none;
}

.stack__ex {
  display: grid;
  grid-template-areas:
    'dot name kg'
    '. scheme reps';
  grid-template-columns: 8px minmax(0, 1fr) auto;
  column-gap: var(--space-2, 8px);
  row-gap: 2px;
  align-items: center;
  width: 100%;
  min-height: 48px;
  padding: var(--space-2, 8px) var(--space-2, 8px) var(--space-2, 8px)
    var(--space-7, 28px);
  background: transparent;
  border: none;
  border-radius: calc(var(--radius-md, 12px) - var(--space-2, 8px));
  cursor: pointer;
  font: inherit;
  color: var(--ta-text, var(--text));
  text-align: left;
  transition: background var(--duration-micro) var(--ease-micro);
}

@media (hover: hover) {
  .stack__ex:hover {
    background: color-mix(in srgb, var(--ta-text, var(--text)) 4%, transparent);
  }
}

@media (prefers-reduced-motion: reduce) {
  .stack__ex {
    transition: none;
  }
}

.stack__ex:focus-visible {
  outline: 2px solid var(--color-accent, var(--accent));
  outline-offset: 2px;
  border-radius: calc(var(--radius-md, 12px) - var(--space-2, 8px));
}

.stack__remove {
  align-self: flex-end;
  margin-top: var(--space-1, 4px);
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: color-mix(in srgb, var(--color-destructive, #ef4444) 14%, transparent);
  color: var(--color-destructive, #ef4444);
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stack__remove:hover {
  background: color-mix(in srgb, var(--color-destructive, #ef4444) 26%, transparent);
}

.stack__remove:hover {
  background: color-mix(in srgb, var(--color-destructive, #ef4444) 24%, transparent);
}

.stack__dot {
  grid-area: dot;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-accent, var(--accent));
  flex: 0 0 auto;
}

.stack__name {
  grid-area: name;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--type-14, 14px);
  font-weight: 500;
}

.stack__kg {
  grid-area: kg;
  font-size: var(--type-16, 16px);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.stack__scheme {
  grid-area: scheme;
  font-size: var(--type-12, 12px);
  color: var(--ta-text-muted, var(--color-text-secondary));
  white-space: nowrap;
}

.stack__reps {
  grid-area: reps;
  font-size: var(--type-12, 12px);
  color: var(--ta-text-dim, var(--color-text-tertiary));
  text-align: right;
  white-space: nowrap;
}

.stack__meta {
  margin-top: 2px;
  padding-left: var(--space-7, 28px);
  font-size: var(--type-12, 12px);
  color: var(--ta-text-dim, var(--color-text-tertiary));
}
````

### `src/styles/components/training/training-day-card.css`
````
/* ===== TRAINING DAY CARD ===== */
.training-card {
  background: var(--ta-surface, var(--card));
  border: 1px solid var(--ta-border, var(--border));
  border-radius: var(--radius-md, 12px);
  box-shadow: var(--shadow-2, 0 4px 12px rgba(0, 0, 0, 0.18));
  overflow: hidden;
}
.training-card-head {
  display: flex;
  align-items: center;
  gap: var(--space-3, 12px);
  padding: var(--space-3, 12px) var(--space-4, 16px);
  background: color-mix(in srgb, var(--ta-surface-2, var(--surface-raised)) 72%, transparent);
  border-bottom: var(--border-width-hairline) solid var(--ta-border, var(--border));
}
.training-card-day {
  font-family: var(--font-system);
  font-size: var(--type-20, 20px);
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--ta-text, var(--text-strong));
}
.training-card-name {
  font-size: var(--type-12, 12px);
  color: var(--ta-text-muted, var(--muted));
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.training-card-week {
  font-family: var(--font-system);
  font-size: var(--type-12, 12px);
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  letter-spacing: var(--tracking-caps);
  color: var(--accent);
  text-transform: uppercase;
  white-space: nowrap;
}

/* Preview (next day): muted, but still readable */
.training-card-preview {
  opacity: 0.82;
  border-color: var(--ta-border, var(--border));
}
.training-card-preview:hover {
  opacity: 0.94;
}

/* Deload week accent — full perimeter, no left rail */
.training-card-deload {
  border-color: var(--green);
}
.training-card-deload .training-card-head {
  background: var(--deload-bg);
}
.training-card-deload .training-card-week {
  color: var(--green);
}

.training-row.is-expanded td {
  background: var(--ta-surface, var(--surface));
}

.training-exercise-cell {
  padding: 0 !important;
  text-align: left;
}

.training-exercise-trigger {
  align-items: center;
  appearance: none;
  background: transparent;
  border: 0;
  color: var(--ta-text, var(--text));
  cursor: pointer;
  display: flex;
  font-family: var(
    --ta-display-font,
    -apple-system,
    BlinkMacSystemFont,
    'SF Pro Display',
    'Inter Display',
    'Inter',
    system-ui,
    sans-serif
  );
  font-size: 12px;
  font-weight: 600;
  justify-content: space-between;
  line-height: 1.3;
  min-height: 44px;
  padding: 6px 10px;
  text-align: left;
  touch-action: manipulation;
  transition:
    background var(--ta-duration-micro, var(--duration-micro))
      var(--ta-ease-micro, var(--ease-micro)),
    color var(--ta-duration-micro, var(--duration-micro)) var(--ta-ease-micro, var(--ease-micro));
  width: 100%;
}

@media (hover: hover) {
  .training-exercise-trigger:hover {
    background: color-mix(in srgb, var(--ta-calc-accent, var(--accent)) 9%, transparent);
  }

  /* Split preview: row tint only — no accent fill on trigger (avoids dark/contrast flash) */
  .split-preview .training-card--split-preview .training-exercise-trigger:hover {
    background: transparent;
    color: var(--text);
  }
}

.training-exercise-trigger:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 3px
    color-mix(in srgb, var(--ta-calc-accent, var(--accent)) 24%, transparent);
}

.training-exercise-trigger[aria-expanded='true'] {
  color: var(--ta-text, var(--text));
}

.training-exercise-trigger__hint {
  border: var(--border-width) solid var(--ta-border, var(--border));
  border-radius: var(--glass-radius-badge, 6px);
  color: var(--ta-text-dim, var(--muted));
  flex: 0 0 auto;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin-left: 12px;
  padding: 4px 8px;
  text-transform: uppercase;
}

.training-load-row > td {
  background: var(--ta-bg, var(--bg));
  border-bottom: var(--border-width-hairline) solid var(--ta-border, var(--border));
  padding: 0 10px 12px;
  text-align: left;
}

.training-load-menu.ta-shell {
  animation: trainingMenuIn var(--ta-duration-component, 400ms) var(--ta-ease, var(--ease-out)) both;
  background: var(--ta-surface, var(--surface));
  border: var(--border-width) solid var(--ta-border, var(--border));
  border-radius: 16px;
  box-shadow:
    0 18px 44px color-mix(in srgb, var(--ta-bg, var(--bg)) 52%, transparent),
    inset 0 1px 0 color-mix(in srgb, var(--ta-text, var(--text)) 4%, transparent);
  color: var(--ta-text, var(--text));
  display: flex;
  flex-direction: column;
  font-family: var(--font-system);
  font-feature-settings: normal;
  gap: 16px;
  margin: 12px 0 4px;
  overflow: hidden;
  padding: 16px;
  text-align: left;
}

.training-load-menu__head {
  align-items: flex-start;
  display: flex;
  gap: 16px;
  justify-content: space-between;
}

.training-load-menu__eyebrow {
  color: var(--ta-calc-accent, var(--accent));
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.18em;
  line-height: 1.2;
  text-transform: uppercase;
}

.training-setmode {
  display: flex;
  gap: 6px;
  margin-bottom: 8px;
}

.training-setmode__btn {
  flex: 1 1 0;
  min-height: 32px;
  padding: 4px 8px;
  border: var(--border-width) solid var(--ta-border, var(--border));
  border-radius: 8px;
  background: var(--ta-surface-2, var(--surface-raised));
  color: var(--ta-text-muted, var(--muted));
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms, color 150ms, border-color 150ms;
}

.training-setmode__btn.is-active {
  background: var(--ta-calc-accent, var(--accent));
  color: var(--ta-on-accent, #0a0a0b);
  border-color: var(--ta-calc-accent, var(--accent));
}

.training-setmode__btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.training-load-menu__title {
  color: var(--ta-text, var(--text));
  font-family: var(
    --ta-display-font,
    -apple-system,
    BlinkMacSystemFont,
    'SF Pro Display',
    'Inter Display',
    'Inter',
    system-ui,
    sans-serif
  );
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0;
  line-height: 1.2;
  margin-top: 6px;
}

.training-load-menu__work {
  align-items: flex-end;
  border: var(--border-width) solid color-mix(in srgb, var(--ta-calc-accent, var(--accent)) 26%, transparent);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 2px;
  min-width: 112px;
  padding: 10px 12px;
}

.training-load-menu__work span {
  color: var(--ta-text, var(--text));
  font-family: var(--training-weight-font);
  font-size: var(--type-20);
  font-variant-numeric: var(--training-weight-numeric);
  font-weight: var(--training-weight-weight);
  letter-spacing: var(--training-weight-spacing);
  line-height: 1;
}

.training-load-menu__work small {
  color: var(--ta-text-muted, var(--muted));
  font-family: var(--training-weight-font);
  font-size: var(--training-weight-size);
  font-variant-numeric: var(--training-weight-numeric);
  font-weight: var(--training-weight-weight);
  letter-spacing: var(--training-weight-spacing);
}

.training-load-menu .ta-calc-plates {
  margin: 0;
}

.training-load-menu__section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Row layout lives with the card: split preview does not load progression-controls.css. */
.training-working-sets {
  align-items: stretch;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  list-style: none;
  margin: 0;
  max-width: 100%;
  padding: 0;
  width: 100%;
}

.training-working-sets__item {
  align-items: center;
  background: color-mix(in srgb, var(--accent) 6%, transparent);
  border: var(--border-width) solid color-mix(in srgb, var(--accent) 22%, var(--border));
  border-radius: var(--radius-md);
  box-sizing: border-box;
  display: grid;
  font-family: var(--font-system);
  font-size: var(--training-weight-size);
  gap: var(--space-2);
  grid-template-columns: 48px minmax(0, 1fr) 72px;
  list-style: none;
  max-width: 100%;
  min-height: 40px;
  min-width: 0;
  padding: var(--space-2) var(--space-3);
  width: 100%;
}

.training-working-sets__set {
  color: var(--muted);
  font-size: var(--type-12);
  font-variant-numeric: var(--training-weight-numeric);
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.training-working-sets__weight {
  color: var(--text);
  font-family: var(--training-weight-font);
  font-size: var(--training-weight-size);
  font-variant-numeric: var(--training-weight-numeric);
  font-weight: var(--training-weight-weight);
  letter-spacing: var(--training-weight-spacing);
}

.training-working-sets__reps {
  color: var(--muted);
  font-family: var(--training-weight-font);
  font-variant-numeric: var(--training-weight-numeric);
  font-weight: var(--training-weight-weight);
  letter-spacing: var(--training-weight-spacing);
  text-align: right;
}

.training-scheme-pyramid {
  color: var(--accent);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

/* Pyramid — full-width rows; descending load shown in weight/reps, not row width */
.training-working-sets--pyramid {
  align-items: stretch;
  gap: var(--space-1);
  max-width: 100%;
  padding: var(--space-1) 0 var(--space-2);
  width: 100%;
}

.training-working-sets__slot {
  display: block;
  list-style: none;
  margin: 0;
  max-width: 100%;
  min-width: 0;
  padding: 0;
  width: 100%;
}

.training-working-sets--pyramid .training-working-sets__item {
  background: var(--overlay-soft, color-mix(in srgb, var(--ta-text, var(--text)) 4%, transparent));
  border: var(--border-width) solid var(--border-subtle, var(--ta-border, var(--border)));
  border-radius: var(--radius-sm, 8px);
  box-sizing: border-box;
  max-width: 100%;
  min-width: 0;
  padding: var(--space-1) var(--space-2);
  width: 100%;
}

/* Interactive set rows drive PlateDiagram weight (pyramid kg differs per row). */
.training-working-sets__item.is-interactive {
  appearance: none;
  box-sizing: border-box;
  color: inherit;
  cursor: pointer;
  display: grid;
  font: inherit;
  max-width: 100%;
  text-align: inherit;
  transition:
    background-color 160ms var(--ease-micro, cubic-bezier(0.22, 1, 0.36, 1)),
    border-color 160ms var(--ease-micro, cubic-bezier(0.22, 1, 0.36, 1));
  width: 100%;
}

@media (hover: hover) and (pointer: fine) {
  .training-working-sets__item.is-interactive:hover {
    background: color-mix(in srgb, var(--ta-calc-accent, var(--accent)) 10%, transparent);
    border-color: color-mix(
      in srgb,
      var(--ta-calc-accent, var(--accent)) 32%,
      var(--ta-border, var(--border))
    );
  }
}

.training-working-sets__item.is-interactive:focus-visible {
  background: color-mix(in srgb, var(--ta-calc-accent, var(--accent)) 12%, transparent);
  border-color: color-mix(
    in srgb,
    var(--ta-calc-accent, var(--accent)) 40%,
    var(--ta-border, var(--border))
  );
  outline: 2px solid color-mix(in srgb, var(--ta-calc-accent, var(--accent)) 55%, transparent);
  outline-offset: 2px;
}

.training-working-sets__item.is-interactive:active {
  transform: scale(0.98);
}

.training-working-sets__item.is-active,
.training-working-sets--pyramid .training-working-sets__item.is-active {
  background: color-mix(in srgb, var(--ta-calc-accent, var(--accent)) 14%, transparent);
  border-color: color-mix(
    in srgb,
    var(--ta-calc-accent, var(--accent)) 42%,
    var(--ta-border, var(--border))
  );
}

@media (prefers-reduced-motion: reduce) {
  .training-working-sets__item.is-interactive {
    transition: none;
  }

  .training-working-sets__item.is-interactive:active {
    transform: none;
  }
}

.training-working-sets--pyramid .training-working-sets__set {
  color: var(--ta-text-dim, var(--text-secondary, var(--muted)));
}

.training-working-sets--pyramid .training-working-sets__weight {
  color: var(--ta-text, var(--text));
  font-family: var(--training-weight-font);
  font-size: var(--training-weight-size);
  font-variant-numeric: var(--training-weight-numeric);
  font-weight: var(--training-weight-weight);
  letter-spacing: var(--training-weight-spacing);
}

.training-working-sets--pyramid .training-working-sets__reps {
  color: var(--ta-text-muted, var(--text-secondary, var(--muted)));
  font-family: var(--training-weight-font);
  font-variant-numeric: var(--training-weight-numeric);
  font-weight: var(--training-weight-weight);
  letter-spacing: var(--training-weight-spacing);
}

.training-load-menu__note {
  background: color-mix(in srgb, var(--ta-text-muted, var(--muted)) 7%, transparent);
  border: var(--border-width) solid var(--ta-border, var(--border));
  border-radius: 12px;
  color: var(--ta-text-muted, var(--text-secondary, var(--muted)));
  font-family: var(--font-system);
  font-feature-settings: normal;
  font-size: var(--type-14);
  font-variant-numeric: normal;
  font-weight: 400;
  line-height: 1.65;
  padding: 14px 16px;
}

.training-warmups {
  display: flex;
  flex-direction: column;
  gap: 8px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.training-warmups__item {
  align-items: center;
  background: color-mix(in srgb, var(--ta-text-muted, var(--muted)) 6%, transparent);
  border: var(--border-width) solid var(--ta-border, var(--border));
  border-radius: 12px;
  display: grid;
  gap: 8px;
  grid-template-columns: 64px 76px 72px 72px minmax(0, 1fr);
  min-height: 44px;
  padding: 10px 12px;
}

.training-warmups__label {
  color: var(--ta-text-dim, var(--muted));
  font-family: var(--font-system);
  font-size: var(--training-weight-size);
  font-variant-numeric: normal;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.training-warmups__weight {
  color: var(--ta-text, var(--text));
  font-family: var(--training-weight-font);
  font-size: var(--training-weight-size);
  font-variant-numeric: var(--training-weight-numeric);
  font-weight: var(--training-weight-weight);
  letter-spacing: var(--training-weight-spacing);
}

.training-warmups__reps,
.training-warmups__rest {
  color: var(--ta-text-muted, var(--muted));
  font-family: var(--training-weight-font);
  font-size: var(--training-weight-size);
  font-variant-numeric: var(--training-weight-numeric);
  font-weight: var(--training-weight-weight);
  letter-spacing: var(--training-weight-spacing);
}

.training-warmups__purpose {
  color: var(--ta-text-muted, var(--muted));
  font-family: var(--font-system);
  font-size: var(--training-weight-size);
  font-variant-numeric: normal;
}

@keyframes trainingMenuIn {
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 760px) {
  .training-card {
    overflow: visible;
  }

  .training-card table.pt,
  .training-card table.pt tbody,
  .training-card table.pt tr,
  .training-card table.pt td {
    display: block;
    width: 100%;
  }

  .training-card table.pt thead {
    display: none;
  }

  .training-card table.pt tbody {
    display: flex;
    flex-direction: column;
  }

  .training-card table.pt tr:hover td {
    background: transparent;
  }

  .training-card .training-row {
    border-bottom: var(--border-width-hairline) solid var(--ta-border, var(--border));
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    padding: 8px 10px 10px;
  }

  .training-card .training-row.is-expanded {
    background: var(--ta-surface, var(--surface));
    border-bottom-color: transparent;
  }

  .training-card .training-row td {
    border-bottom: 0;
    padding: 0;
    text-align: left;
  }

  .training-card .training-row .training-exercise-cell {
    grid-column: 1 / -1;
  }

  .training-card .training-row .w-kg,
  .training-card .training-row .w-sr,
  .training-card .training-row td:last-child {
    align-items: baseline;
    background: color-mix(in srgb, var(--ta-text-muted, var(--muted)) 6%, transparent);
    border: var(--border-width) solid var(--ta-border, var(--border));
    border-radius: 12px;
    color: var(--ta-text-muted, var(--muted));
    display: inline-flex;
    font-size: 12px;
    gap: 6px;
    min-height: 36px;
    padding: 8px 10px;
  }

  .training-card .training-row .w-kg {
    font-family: var(--training-weight-font);
    font-variant-numeric: var(--training-weight-numeric);
    font-weight: var(--training-weight-weight);
    letter-spacing: var(--training-weight-spacing);
  }

  .training-card .training-row .w-sr,
  .training-card .training-row td:last-child {
    font-family: var(--training-weight-font);
    font-variant-numeric: var(--training-weight-numeric);
    font-weight: var(--training-weight-weight);
    letter-spacing: var(--training-weight-spacing);
  }

  .training-card .training-row .w-kg::before,
  .training-card .training-row .w-sr::before,
  .training-card .training-row td:last-child::before {
    color: var(--ta-text-dim, var(--muted));
    font-family: var(
      --ta-display-font,
      -apple-system,
      BlinkMacSystemFont,
      'SF Pro Display',
      'Inter Display',
      'Inter',
      system-ui,
      sans-serif
    );
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
  }

  .training-card .training-row .w-kg::before {
    content: 'Вес';
  }

  .training-card .training-row .w-sr::before {
    content: 'Схема';
  }

  .training-card .training-row td:last-child::before {
    content: 'Повт';
  }

  .training-load-row {
    border-bottom: var(--border-width-hairline) solid var(--ta-border, var(--border));
  }

  .training-load-row > td {
    border-bottom: 0;
    padding: 0 10px 14px;
    width: 100%;
  }

  .training-load-menu.ta-shell {
    margin: 0;
    min-width: 0;
    width: 100%;
  }

  .training-load-menu__head {
    flex-direction: column;
  }

  .training-load-menu__work {
    align-items: flex-start;
    width: 100%;
  }

  .training-warmups__item {
    grid-template-columns: 64px minmax(0, 1fr) 64px;
  }

  .training-warmups__rest,
  .training-warmups__purpose {
    grid-column: 2 / -1;
  }

  .training-load-menu .ta-calc-plates__formula {
    display: flex;
    width: 100%;
    white-space: normal;
  }

  .training-working-sets--pyramid {
    gap: var(--space-1);
    padding: var(--space-1) var(--space-1) var(--space-2);
    width: 100%;
  }

  .training-working-sets--pyramid .training-working-sets__item {
    border-radius: var(--radius-sm, 8px);
    gap: var(--space-2);
    grid-template-columns: 40px minmax(0, 1fr) 68px;
    min-height: 44px;
    padding: var(--space-2) var(--space-3);
  }

  .training-working-sets--pyramid .training-working-sets__reps {
    font-size: 12px;
  }
}

.training-load-menu__split-schemes {
  display: flex;
  gap: var(--space-4);
  align-items: stretch;
  width: 100%;
}

.training-load-menu__scheme-col {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--space-2);
  width: 100%;
}

.training-load-menu__scheme-col .training-working-sets,
.training-load-menu__scheme-col .training-working-sets__slot,
.training-load-menu__scheme-col .training-working-sets__item {
  box-sizing: border-box;
  max-width: 100%;
  width: 100%;
}

.training-load-menu__scheme-col .training-working-sets__item.is-interactive {
  align-self: stretch;
  display: grid;
  width: 100%;
}

.training-load-menu__scheme-col-title {
  font-size: var(--type-12);
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

@media (max-width: 600px) {
  .training-load-menu__split-schemes {
    flex-direction: column;
    align-items: stretch;
  }
}

@media (prefers-reduced-motion: reduce) {
  .training-load-menu.ta-shell {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }

  .training-exercise-trigger,
  .training-exercise-trigger:hover {
    transition: none !important;
  }
}
````

### `src/styles/components/training/training-nav.css`
````
/* App-like navigation for the Training tab: page header, page transitions,
   menu, base page, calculations page. Токены по memory-bank/style-guide. */

.training-page-header {
  position: sticky;
  top: 0;
  z-index: 20;
  width: 100%;
  background: color-mix(in srgb, var(--color-bg-primary) 88%, transparent);
  backdrop-filter: blur(var(--glass-blur-chrome));
  -webkit-backdrop-filter: blur(var(--glass-blur-chrome));
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
}

.training-page-header__inner {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  max-width: 960px;
  margin-inline: auto;
  padding: var(--space-2) var(--space-4);
  padding-top: max(var(--space-2), var(--sat, 0px));
}

.training-page-header__back {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  min-height: 44px;
  padding: 0 var(--space-2) 0 0;
  background: none;
  border: 0;
  color: var(--color-accent);
  font: inherit;
  font-size: var(--type-14);
  font-weight: 600;
  cursor: pointer;
  border-radius: var(--radius-sm);
}

.training-page-header__back:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.training-page-header__chevron {
  flex: 0 0 auto;
}

.training-page-header__title {
  flex: 1 1 auto;
  margin: 0;
  text-align: center;
  font-size: var(--type-18);
  font-weight: 600;
  color: var(--color-text-primary);
  line-height: 1.2;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.training-page-header__spacer {
  width: 44px;
  flex: 0 0 44px;
}

.training-page-header__trailing {
  flex: 0 0 auto;
  min-width: 44px;
  display: flex;
  justify-content: flex-end;
}

/* Main training screen: one column, full width of the tab panel. */
.training-page {
  width: 100%;
  min-width: 0;
}

/* Page transition (only on view change, only transform/opacity). */
.training-page-view {
  width: 100%;
}

.training-page-view--forward {
  animation: training-page-in-forward var(--duration-short) var(--ease-out) both;
}

.training-page-view--back {
  animation: training-page-in-back var(--duration-short) var(--ease-out) both;
}

@keyframes training-page-in-forward {
  from { opacity: 0; transform: translateX(24px); }
  to   { opacity: 1; transform: translateX(0); }
}

@keyframes training-page-in-back {
  from { opacity: 0; transform: translateX(-24px); }
  to   { opacity: 1; transform: translateX(0); }
}

@media (prefers-reduced-motion: reduce) {
  .training-page-view--forward,
  .training-page-view--back {
    animation: none;
  }
}

/* ---- Menu ---- */
.training-menu {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  width: 100%;
  max-width: 720px;
  margin-inline: auto;
  padding: var(--space-4) var(--space-4) var(--space-6);
}

.training-menu__primary {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: var(--space-2);
  width: 100%;
  min-height: 96px;
  padding: var(--space-5);
  background: color-mix(in srgb, var(--color-accent) 10%, var(--color-bg-secondary));
  border: 1px solid color-mix(in srgb, var(--color-accent) 30%, var(--color-border-subtle));
  border-radius: var(--radius-xl);
  text-align: left;
  cursor: pointer;
  font: inherit;
  color: var(--color-text-primary);
  transition: transform var(--duration-micro) var(--ease-micro), background var(--duration-micro) var(--ease-micro);
}

@media (hover: hover) {
  .training-menu__primary:hover {
    transform: translateY(-1px);
  }
}

.training-menu__primary:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.training-menu__primary-eyebrow {
  grid-column: 1 / -1;
  font-size: var(--type-12);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-accent);
}

.training-menu__primary-title {
  font-size: var(--type-20);
  font-weight: 600;
}

.training-menu__primary-meta {
  font-size: var(--type-14);
  color: var(--color-text-secondary);
}

.training-menu__chevron {
  font-size: var(--type-24);
  color: var(--color-text-tertiary);
  align-self: center;
}

.training-menu__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}

.training-menu__grid--three {
  grid-template-columns: 1fr;
}

.training-menu__grid--four {
  grid-template-columns: repeat(2, 1fr);
}

@media (min-width: 600px) {
  .training-menu__grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .training-menu__grid--three {
    grid-template-columns: repeat(3, 1fr);
  }
  .training-menu__grid--four {
    grid-template-columns: repeat(2, 1fr);
  }
}

.training-menu__tile {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--space-1);
  min-height: 88px;
  padding: var(--space-4);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-xl);
  text-align: left;
  cursor: pointer;
  font: inherit;
  color: var(--color-text-primary);
  transition: transform var(--duration-micro) var(--ease-micro), border-color var(--duration-micro) var(--ease-micro);
}

@media (hover: hover) {
  .training-menu__tile:hover {
    transform: translateY(-1px);
    border-color: var(--color-border-default);
  }
}

.training-menu__tile:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.training-menu__tile-title {
  font-size: var(--type-16);
  font-weight: 600;
}

.training-menu__tile-meta {
  font-size: var(--type-12);
  color: var(--color-text-secondary);
}

.training-menu__link {
  align-self: center;
  min-height: 44px;
  padding: 0 var(--space-3);
  background: none;
  border: 0;
  color: var(--color-text-secondary);
  font: inherit;
  font-size: var(--type-14);
  cursor: pointer;
  border-radius: var(--radius-sm);
}

@media (hover: hover) {
  .training-menu__link:hover {
    color: var(--color-text-primary);
  }
}

.training-menu__link:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

/* ---- Base page ---- */
.training-base {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  width: 100%;
  max-width: 720px;
  margin-inline: auto;
  padding: var(--space-4) var(--space-4) var(--space-6);
}

.training-base__intro {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.training-base__title {
  margin: 0;
  font-size: var(--type-20);
  font-weight: 600;
}

.training-base__hint {
  margin: 0;
  font-size: var(--type-14);
  color: var(--color-text-secondary);
  line-height: 1.5;
}

.training-base__list {
  list-style: none;
  margin: 0;
  padding: 0;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-xl);
  overflow: hidden;
  background: var(--color-bg-secondary);
}

.training-base__row {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: var(--space-3);
  align-items: center;
  padding: var(--space-3) var(--space-4);
  min-height: 44px;
  border-top: 1px solid var(--color-border-subtle);
}

.training-base__row:first-child {
  border-top: 0;
}

.training-base__name {
  font-size: var(--type-14);
  color: var(--color-text-primary);
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.training-base__meta {
  font-size: var(--type-12);
  color: var(--color-text-secondary);
  font-variant-numeric: tabular-nums;
}

.training-base__one-rm {
  font-size: var(--type-14);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--color-accent);
}

.training-base__empty {
  margin: 0;
  padding: var(--space-4);
  font-size: var(--type-14);
  color: var(--color-text-secondary);
  text-align: center;
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-xl);
}

@media (max-width: 430px) {
  .training-base__meta {
    display: none;
  }
}

/* ---- Calculations page ---- */
.training-calculations {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  width: 100%;
  max-width: 720px;
  margin-inline: auto;
  padding: var(--space-4) var(--space-4) var(--space-6);
}

.training-calculation-card {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: var(--space-2);
  align-items: center;
  width: 100%;
  min-height: 80px;
  padding: var(--space-4);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-xl);
  text-align: left;
  cursor: pointer;
  font: inherit;
  color: var(--color-text-primary);
  transition: transform var(--duration-micro) var(--ease-micro), border-color var(--duration-micro) var(--ease-micro);
}

@media (hover: hover) {
  .training-calculation-card:hover {
    transform: translateY(-1px);
    border-color: var(--color-border-default);
  }
}

.training-calculation-card:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.training-calculation-card.is-active {
  border-color: var(--color-accent);
  background: color-mix(in srgb, var(--color-accent) 6%, var(--color-bg-secondary));
}

.training-calculation-card__eyebrow {
  grid-column: 1 / -1;
  font-size: var(--type-12);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-tertiary);
}

.training-calculation-card--standard .training-calculation-card__eyebrow {
  color: var(--color-accent);
}

.training-calculation-card__title {
  font-size: var(--type-16);
  font-weight: 600;
}

.training-calculation-card__meta {
  grid-column: 1 / -1;
  font-size: var(--type-12);
  color: var(--color-text-secondary);
}

.training-calculations__empty {
  margin: 0;
  padding: var(--space-4);
  font-size: var(--type-14);
  color: var(--color-text-secondary);
  text-align: center;
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-xl);
}

.training-calculations__actions {
  display: flex;
  justify-content: center;
  padding: var(--space-2) 0;
}

/* ---- Inline section actions (Расчёты на главном экране) ---- */
.training-section-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-4);
}

.training-section-link {
  min-height: 44px;
  padding: 0 var(--space-3);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  font: inherit;
  font-size: var(--type-14);
  font-weight: 600;
  cursor: pointer;
}

.training-section-link:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

@media (hover: hover) {
  .training-section-link:hover {
    color: var(--color-text-primary);
    border-color: var(--color-border-default);
  }
}

/* ---- Constructor panels ---- */
.split-calculations-panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.split-calculations-panel__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.split-calculations-panel__hint {
  margin: 0;
  font-size: var(--type-14);
  color: var(--color-text-secondary);
  line-height: 1.5;
  flex: 1 1 auto;
  min-width: 0;
}

.split-days-inline {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  flex-wrap: wrap;
  margin-bottom: var(--space-3);
  text-align: center;
}

.split-days-inline__label {
  font-size: var(--type-14);
  color: var(--color-text-primary);
  font-weight: 700;
}
.split-tab__day-workout {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-3);
}

.split-days-toggle {
  min-height: 44px;
  padding: 0 var(--space-4);
  background: var(--color-bg-secondary);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  font: inherit;
  font-size: var(--type-14);
  font-weight: 600;
  cursor: pointer;
  margin-bottom: var(--space-3);
}

/* Метка «Упражнение» — заметнее и по центру */
.global-exercise-adder .calc-test__label {
  text-align: center;
  font-size: var(--type-16);
  font-weight: 600;
  color: var(--color-text-primary);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
}

.split-days-toggle:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}


/* ---- Week progress grid (8 weeks) ---- */
.week-progress-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}

.week-progress-grid__cell {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  border-radius: var(--radius-sm);
  font-size: var(--type-12);
  font-weight: 600;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-secondary);
  color: var(--color-text-secondary);
}

.week-progress-grid__cell--done {
  background: color-mix(in srgb, var(--color-success) 12%, var(--color-bg-secondary));
  color: var(--color-text-primary);
  border-color: var(--color-success);
}

.week-progress-grid__cell--current {
  background: color-mix(in srgb, var(--color-accent) 8%, var(--color-bg-secondary));
  border-color: var(--color-accent);
  color: var(--color-text-primary);
}

@media (max-width: 430px) {
  .week-progress-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (min-width: 900px) {
  .training-menu__grid--four {
    grid-template-columns: repeat(4, 1fr);
  }
}


@media (max-width: 430px) {
  .training-page-header__inner {
    padding: var(--space-1) var(--space-3);
    padding-top: max(var(--space-1), var(--sat, 0px));
  }
  .training-page-header__title {
    font-size: var(--type-16);
  }
  .training-page-header__back span {
    display: none;
  }
  .training-page-header__back {
    min-width: 44px;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .training-menu__primary,
  .training-menu__tile,
  .training-calculation-card {
    transition: none;
    transform: none;
  }
  .training-menu__primary:hover,
  .training-menu__tile:hover,
  .training-calculation-card:hover {
    transform: none;
  }
}
````

### `src/styles/components/ui/app-sheet.css`
````
/* СТРУКТУРА · не менять */
.app-sheet-root {
  position: fixed;
  inset: 0;
  z-index: 1200;
  pointer-events: none;
}

.app-sheet-backdrop {
  position: absolute;
  inset: 0;
  z-index: 1200;
  width: 100%;
  height: 100%;
  border: 0;
  padding: 0;
  pointer-events: auto;
  cursor: pointer;
}

.app-sheet {
  position: absolute;
  left: 0;
  right: 0;
  bottom: var(--keyboard-inset, 0px);
  z-index: 1201;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 560px;
  margin-inline: auto;
  overflow: hidden;
  pointer-events: auto;
  touch-action: none;
  will-change: transform, opacity;
}

.app-sheet.is-dragging {
  will-change: transform;
}

.app-sheet__grabber {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  margin: 0 auto;
  padding: 0;
  border: 0;
  touch-action: none;
  cursor: grab;
}

.app-sheet__grabber-bar {
  display: block;
  width: 38px;
  height: 5px;
  pointer-events: none;
}

.app-sheet__header {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  min-height: 44px;
  padding: 0 var(--space-4);
  touch-action: none;
}

.app-sheet__title {
  margin: 0;
  min-width: 0;
}

.app-sheet__close {
  flex: none;
  min-height: 44px;
  padding: 0 var(--space-2);
  border: 0;
  cursor: pointer;
}

.app-sheet__body {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 0 var(--space-4) max(var(--space-6), env(safe-area-inset-bottom, 0px));
  touch-action: pan-y;
}

@media (min-width: 768px) {
  .app-sheet {
    max-width: 520px;
  }
}

/* ВНЕШНОСТЬ · токены */
.app-sheet-root {
  --app-sheet-radius: 22px;
  --app-sheet-scrim: rgba(0, 0, 0, 0.28);
  --app-sheet-ease: cubic-bezier(0.32, 0.72, 0, 1);
  --app-sheet-enter: var(--duration-medium);
  --app-sheet-exit: var(--duration-short);
}

.app-sheet-backdrop {
  background: var(--app-sheet-scrim);
  opacity: 0;
  transition: opacity var(--app-sheet-exit) var(--ease-out);
}

.app-sheet-root.is-open .app-sheet-backdrop {
  opacity: 1;
}

/* Прозрачная подложка: блокирует клики по странице под листом,
   но не показывает затемнение и не является кнопкой «Закрыть». */
.app-sheet-backdrop--transparent {
  background: transparent;
  cursor: default;
  opacity: 1;
  pointer-events: auto;
}

.app-sheet {
  border-radius: var(--app-sheet-radius) var(--app-sheet-radius) 0 0;
  border: var(--border-width-hairline) solid var(--border);
  background: var(--surface-raised);
  box-shadow: 0 -8px 40px rgba(0, 0, 0, 0.16);
  color: var(--text);
}

.app-sheet.is-dragging {
  transition: none;
}

.app-sheet-root[data-reduced-motion='true'] .app-sheet {
  opacity: 0;
  transform: none !important;
  transition: opacity 200ms ease;
}

.app-sheet-root[data-reduced-motion='true'].is-open .app-sheet {
  opacity: 1;
}

.app-sheet__grabber {
  background: transparent;
  color: inherit;
}

.app-sheet__grabber-bar {
  border-radius: var(--radius-pill);
  background: var(--muted);
}

.app-sheet__title {
  font-size: var(--type-18);
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--text);
}

.app-sheet__close {
  background: transparent;
  color: var(--text-secondary);
  font-size: var(--type-14);
}

.app-sheet__close:active {
  transform: scale(0.98);
}

.app-sheet__grabber:focus-visible,
.app-sheet__close:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .app-sheet {
    transform: none !important;
    transition: opacity 200ms ease;
  }

  .app-sheet-backdrop {
    transition: opacity 200ms ease;
  }
}

@media (prefers-reduced-transparency: reduce) {
  .app-sheet {
    background: var(--surface-raised);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}

@media (prefers-contrast: more) {
  .app-sheet {
    border: 1px solid rgba(0, 0, 0, 0.35);
  }
}
````

### `src/styles/layouts/app-layout.css`
````
/* CONNECTION */
.connection-status {
  position: relative;
  z-index: 2;
  flex-shrink: 0;
  margin: 0;
  padding: 4px 16px;
  padding-top: calc(4px + env(safe-area-inset-top, 0px));
  background: var(--bg);
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  text-align: start;
}

@supports (padding: env(safe-area-inset-top)) {
  #root .connection-status {
    padding-top: 4px;
  }
}

.connection-status--online {
  color: var(--color-success, #3f9d62);
}

.connection-status--offline {
  color: var(--text-secondary);
}

.connection-status--pending,
.connection-status--syncing {
  color: var(--color-warning, #d97706);
}

/* SECTION */
.section {
  margin-bottom: 56px;
}
.section-header {
  display: flex;
  align-items: baseline;
  gap: 14px;
  margin-bottom: 24px;
  padding-bottom: 12px;
  border-bottom: var(--border-width-hairline) solid var(--border);
}
.section-num {
  font-family: var(--font-system);
  font-size: 12px;
  color: var(--accent);
  letter-spacing: 0.2em;
}
.section-title {
  font-family: var(--font-system);
  font-size: 32px;
  letter-spacing: 0.05em;
  color: var(--text-strong);
}

/* USER BAR */
.user-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-2);
  row-gap: var(--space-2);
  margin-block: 0;
  padding: var(--space-4) var(--space-5);
  background: var(--glass-bg-card);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  border: var(--border-width) solid var(--glass-border);
  border-radius: var(--glass-radius-inner);
  box-shadow: var(--glass-shadow);
}
.user-bar-identity {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
  flex: 0 1 auto;
}
.user-bar-actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex-shrink: 0;
  margin-left: auto;
}
.user-bar-label {
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--muted);
  white-space: nowrap;
  flex-shrink: 0;
}
.user-bar-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-strong);
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.user-bar .btn-sm {
  letter-spacing: 0;
  min-height: 44px;
  min-width: 44px;
  height: auto;
  aspect-ratio: auto;
  padding: 0 12px;
  font-size: var(--type-12);
  border-radius: var(--radius-sm);
  text-transform: none;
  white-space: nowrap;
}
.user-bar__billing-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 8px;
  font-size: var(--type-12);
  font-weight: 500;
  color: var(--color-text-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--glass-radius-badge);
}
.user-bar .btn-ghost {
  background: var(--overlay-subtle);
  border-color: var(--border-subtle);
  color: var(--text-soft);
}
@media (max-width: 480px) {
  /* Держим шапку в одну строку и разводим элементы по всей ширине:
     имя слева, действия — по центру и справа. */
  .user-bar {
    flex-wrap: nowrap;
  }
  .user-bar-actions {
    display: contents;
  }
}
@media (hover: hover) and (pointer: fine) {
  .user-bar .btn-ghost:hover {
    background: var(--overlay-soft);
    border-color: var(--border);
    color: var(--text-strong);
  }
}

/* INPUTS LAYOUT */
.input-grid {
  display: grid;
  grid-template-columns: minmax(220px, 2fr) minmax(110px, 1fr) minmax(110px, 1fr) auto;
  gap: 12px;
  align-items: end;
}
@media (max-width: 600px) {
  .input-grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
  .input-grid > :first-child,
  .input-grid > :last-child {
    grid-column: 1 / -1;
  }
}
.input-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* TABLE SCROLL */
.table-scroll {
  overflow-x: auto;
  overscroll-behavior-x: contain;
  -webkit-overflow-scrolling: touch;
}

.scrollable-container {
  overflow-y: auto;
  overscroll-behavior-y: contain;
  -webkit-overflow-scrolling: touch;
}

.horizontal-snap {
  overflow-x: auto;
  overscroll-behavior-x: none;
  scroll-snap-type: x mandatory;
  touch-action: pan-y;
  -webkit-overflow-scrolling: touch;
}

.tabs-scroll {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  touch-action: pan-x;
  -webkit-overflow-scrolling: touch;
}

.tabs-scroll::-webkit-scrollbar {
  display: none;
}

.tab-item {
  flex-shrink: 0;
  scroll-snap-align: start;
}

/* ===== TAB BAR ===== */
.tab-bar.ta-mode-nav {
  background: var(--glass-bg);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  border: var(--border-width) solid var(--glass-border);
  border-radius: var(--glass-radius-panel);
  box-shadow: var(--glass-shadow);
  display: flex;
  flex-wrap: nowrap;
  gap: var(--space-1, 4px);
  isolation: isolate;
  margin: 0 0 24px;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  padding: var(--space-1, 4px);
  /* position from .app-shell__nav — sticky (desktop) / fixed (mobile); do not set relative here */
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  width: 100%;
  -webkit-overflow-scrolling: touch;
}

.tab-bar.ta-mode-nav::-webkit-scrollbar {
  display: none;
}

.tab-btn {
  align-items: center;
  background: transparent;
  border: none;
  border-radius: 4px;
  color: var(--ta-text-dim, var(--muted));
  cursor: pointer;
  display: flex;
  flex: 1 1 0;
  font-family: var(
    --ta-display-font,
    -apple-system,
    BlinkMacSystemFont,
    'SF Pro Display',
    'Inter Display',
    'Inter',
    system-ui,
    sans-serif
  );
  font-size: var(--type-12, 12px);
  font-weight: 600;
  justify-content: center;
  letter-spacing: 0;
  line-height: 1.2;
  min-height: 44px;
  min-width: max(4.75rem, min-content);
  overflow: visible;
  padding: var(--space-2, 8px);
  position: relative;
  scroll-snap-align: center;
  text-align: center;
  touch-action: manipulation;
  transition:
    color var(--ta-duration-micro, var(--duration-micro)) var(--ta-ease-micro, var(--ease-micro)),
    opacity var(--ta-duration-micro, var(--duration-micro)) var(--ta-ease-micro, var(--ease-micro)),
    transform var(--ta-duration-micro, var(--duration-micro))
      var(--ta-ease-micro, var(--ease-micro));
}
.tab-btn::before {
  background: var(--ta-surface-2, var(--surface-raised));
  border: var(--border-width-hairline) solid var(--border-subtle, rgba(255, 255, 255, 0.1));
  border-radius: inherit;
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--ta-text, var(--text)) 5%, transparent);
  content: '';
  inset: 0;
  opacity: 0;
  position: absolute;
  transform: scale(0.98);
  transition:
    opacity var(--ta-duration-micro, var(--duration-short)) var(--ta-ease, var(--ease-out)),
    transform var(--ta-duration-micro, var(--duration-short)) var(--ta-ease, var(--ease-out));
  z-index: -1;
}
.tab-btn:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--ta-calc-accent, var(--accent)) 24%, transparent);
}
.tab-btn-label,
.tab-btn-meta {
  position: relative;
  z-index: 1;
}
.tab-btn-stack {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: var(--space-1, 4px);
  justify-content: center;
  max-width: 100%;
  min-width: 0;
  padding-block: var(--space-2, 8px);
}

.tab-btn-icon {
  align-items: center;
  color: inherit;
  display: inline-flex;
  flex-shrink: 0;
  justify-content: center;
  line-height: 0;
  transition: color var(--ta-duration-micro, var(--duration-micro))
    var(--ta-ease-micro, var(--ease-micro));
}

.tab-btn-icon__svg {
  display: block;
  height: 16px;
  width: 16px;
}

.tab-active .tab-btn-icon {
  color: var(--ta-calc-accent, var(--accent));
}
.tab-btn:has(.tab-btn-meta) {
  min-width: 5.5rem;
}
.tab-btn-label {
  display: block;
  max-width: 100%;
  overflow: visible;
  text-overflow: clip;
  white-space: nowrap;
}
.tab-btn-meta {
  align-items: center;
  background: color-mix(in srgb, var(--ta-text-muted, var(--muted)) 10%, transparent);
  border: var(--border-width) solid var(--ta-border, var(--border));
  border-radius: var(--glass-radius-badge, 6px);
  color: var(--ta-text-dim, var(--muted));
  display: inline-flex;
  flex-shrink: 0;
  font-size: var(--type-12, 12px);
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  line-height: 1.2;
  padding: var(--space-1, 4px) var(--space-2, 8px);
}

@media (min-width: 900px) {
  .tab-bar.ta-mode-nav {
    display: grid;
    gap: 4px;
    grid-template-columns: repeat(2, minmax(5.5rem, 1fr));
    margin: 0 auto 40px;
    max-width: 720px;
    overflow-x: visible;
    scroll-snap-type: none;
  }

  .tab-btn {
    flex: initial;
    font-size: 16px;
    line-height: 1.2;
    min-height: 64px;
    min-width: 0;
    overflow: hidden;
    padding: 12px 18px;
  }

  .tab-btn-label {
    overflow: hidden;
    text-overflow: ellipsis;
  }
}

@media (hover: hover) {
  .tab-btn:hover {
    color: var(--ta-text-muted, var(--text-soft));
  }
  .tab-btn:not(.tab-locked):hover {
    transform: translateY(-1px);
  }
}
.tab-btn:active {
  transform: scale(0.98);
}
.tab-active {
  color: var(--ta-text, var(--text));
}
.tab-active::before {
  border-color: color-mix(
    in srgb,
    var(--ta-calc-accent, var(--accent)) 28%,
    var(--border-subtle, rgba(255, 255, 255, 0.1))
  );
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--ta-text, var(--text)) 6%, transparent);
  opacity: 1;
  transform: scale(1);
}
.tab-locked {
  color: var(--ta-text-dim, var(--muted));
  cursor: not-allowed;
  opacity: 0.58;
}
.tab-locked .tab-btn-meta {
  color: var(--ta-text-dim, var(--muted));
}
.tab-locked:hover {
  color: var(--ta-text-dim, var(--muted));
}

@media (prefers-reduced-motion: reduce) {
  .tab-btn,
  .tab-btn::before {
    transition: none !important;
  }
  .tab-btn,
  .tab-btn:hover,
  .tab-btn:active {
    transform: none !important;
  }
}
.tab-locked .tab-btn-meta {
  color: var(--ta-text-dim, var(--muted));
}
.tab-locked:hover {
  color: var(--ta-text-dim, var(--muted));
}

@media (prefers-reduced-motion: reduce) {
  .tab-btn,
  .tab-btn::before {
    transition: none !important;
  }
  .tab-btn,
  .tab-btn:hover,
  .tab-btn:active {
    transform: none !important;
  }
}

/* ===== TRAINING PROGRESS BAR =====
 * ProgressHeader sits outside SectionBlock. At ≤899px the stack is full-bleed
 * (padding-inline: 0) so this block must carry the same 16px gutter as
 * .ta-calc-section__inner — otherwise both label spans and the bar hug the edges.
 */
.training-progress {
  box-sizing: border-box;
  margin-bottom: 32px;
  min-width: 0;
  padding-inline: max(var(--space-4), var(--sal)) max(var(--space-4), var(--sar));
  width: 100%;
}
@media (min-width: 900px) {
  /* Desktop stack already applies --ta-section-inset; don't double-pad. */
  .training-progress {
    padding-inline: 0;
  }
}
.training-progress-label {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-3);
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 8px;
  min-width: 0;
}
.training-progress-label > span:first-child {
  min-width: 0;
}
.training-progress-label > span:last-child {
  flex-shrink: 0;
  text-align: right;
  white-space: nowrap;
}
.training-progress-bar {
  height: 6px;
  background: var(--surface);
  border: var(--border-width) solid var(--border);
  border-radius: 8px;
  overflow: hidden;
  min-width: 0;
}
.training-progress-fill {
  height: 100%;
  width: 100%;
  background: var(--accent);
  border-radius: 8px;
  transform-origin: left center;
  transform: scaleX(var(--progress, 0));
  transition: transform var(--duration-medium) var(--ease-out);
  min-width: 0;
}

/* Next day label */
.next-day-label {
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 10px;
}

/* ===== LOCKED VIEW ===== */
.locked-view {
  text-align: center;
  padding: 64px 20px;
}
.locked-icon {
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.5;
}
.locked-title {
  font-family: var(--font-system);
  font-size: 24px;
  letter-spacing: 0.05em;
  color: var(--text-strong);
  margin-bottom: 8px;
}
.locked-desc {
  font-size: 12px;
  color: var(--muted);
  max-width: 420px;
  margin: 0 auto 24px;
  line-height: 1.6;
}
.locked-missing {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 320px;
  margin: 0 auto;
}
.locked-missing-item {
  font-size: 12px;
  color: var(--red);
  font-weight: 400;
}

/* ===== PROGRAM COMPLETE ===== */
.program-complete {
  text-align: center;
  padding: 48px 20px;
  background: var(--card);
  border: var(--border-width) solid var(--border);
  border-radius: 8px;
}
.program-complete-icon {
  font-size: 48px;
  margin-bottom: 16px;
}
.program-complete-title {
  font-family: var(--font-system);
  font-size: 32px;
  letter-spacing: 0.05em;
  color: var(--accent);
  margin-bottom: 10px;
}
.program-complete-stat {
  font-family: var(--font-system);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  letter-spacing: var(--tracking-caps);
  color: var(--muted);
  margin-bottom: 16px;
}
.program-complete-desc {
  font-size: 12px;
  color: var(--muted);
  max-width: 440px;
  margin: 0 auto;
  line-height: 1.6;
}

/* ===== Mobile bottom tab bar (iOS-style) ===== */
@media (max-width: 899px) {
  /*
   * Dock chrome (position, safe-area padding, glass fill) lives in ios-adaptation.css
   * on `.app-shell > nav.tab-bar.ta-mode-nav.app-shell__nav` — do NOT reset padding /
   * background here or the bar floats above a content gap on iPhone.
   * This block only tunes inner tab layout (gap, buttons).
   */
  .app-shell > nav.tab-bar.ta-mode-nav.app-shell__nav {
    gap: 0;
    border-radius: 0;
    overflow-x: visible;
    scroll-snap-type: none;
  }

  .tab-btn {
    border-radius: 4px;
    flex: 1 1 0;
    min-height: 64px;
    min-width: 0;
    padding: var(--space-2, 8px) var(--space-1, 4px);
  }

  .tab-btn::before {
    inset: var(--space-1, 4px);
    border-radius: 4px;
  }

  .tab-btn-icon__svg {
    height: 20px;
    width: 20px;
  }

  .tab-btn-label {
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.01em;
    line-height: 1.2;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .tab-btn-meta {
    font-size: 12px;
    padding: 4px 8px;
  }
}

/* ===== iPhone / mobile touch improvements ===== */
@media (max-width: 430px) {
  /* Layout — horizontal gutters owned by ≤899 full-bleed rule in ios-adaptation */
  #root {
    padding-top: max(32px, calc(var(--sat) + 16px));
    padding-bottom: max(32px, var(--sab));
  }

  #root:has(.app-shell) {
    padding-left: max(0px, var(--sal));
    padding-right: max(0px, var(--sar));
    padding-bottom: 0;
  }

  /* Hero — заголовок не обрезается */
  .hero {
    margin-bottom: 28px;
    padding-left: 16px;
  }
  .hero h1 {
    font-size: 32px;
    letter-spacing: 0;
    line-height: 1.1;
    text-wrap: balance;
  }
  .hero-label {
    font-size: 12px;
    letter-spacing: 0.25em;
    margin-bottom: 8px;
  }
  .hero p {
    font-size: 12px;
    line-height: 1.5;
    max-width: 100%;
  }

  /* Auth */
  .auth-card {
    padding: 24px 18px;
    max-width: 100%;
    border-radius: 8px;
  }
  .auth-tabs {
    margin-bottom: 22px;
  }
  .auth-tab {
    font-size: 16px;
    padding: 10px 16px;
  }

  /* Inputs — 16px prevents iOS zoom */
  .input-field {
    padding: 14px;
    font-size: 16px;
    border-radius: 8px;
  }
  .input-label {
    font-size: 12px;
    letter-spacing: 0.15em;
  }
  .input-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  /* Buttons */
  .btn {
    padding: 14px 24px;
    font-size: 12px;
    border-radius: 8px;
    min-height: 44px;
  }
  .btn-sm {
    padding: 8px 14px;
    font-size: 12px;
  }
  .btn-complete {
    padding: 0.75rem 1.5rem;
    font-size: 14px;
    border-radius: 0.75rem;
    min-height: 44px;
  }

  /* User bar */
  .user-bar {
    padding: 10px 12px;
    margin-block: 0;
    border-radius: 8px;
    gap: 8px;
  }
  .user-bar-label {
    font-size: 12px;
    letter-spacing: 0.16em;
  }
  .user-bar-name {
    font-size: 13px;
  }
  .user-bar .btn-sm {
    min-height: 44px;
    min-width: 44px;
    padding: 0 12px;
    font-size: 12px;
  }


  /* Sections */
  .section {
    margin-bottom: 36px;
  }
  .section-header {
    gap: 10px;
    margin-bottom: 18px;
    padding-bottom: 10px;
  }
  .section-num {
    font-size: 12px;
  }
  .section-title {
    font-size: 20px;
  }
}

/* iPhone SE / 8 / mini. */
@media (max-width: 375px) {
  #root {
    padding-top: max(40px, calc(var(--sat) + 16px));
  }

  .hero h1 {
    font-size: 40px;
  }

  .section-title {
    font-size: 24px;
  }
}

/* Current standard-width iPhones. Keep a fixed size instead of viewport-scaled type. */
@media (min-width: 390px) and (max-width: 429px) {
  .hero h1 {
    font-size: 48px;
  }
}

/* iPad portrait. */
@media (min-width: 768px) and (max-width: 1024px) {
  .theory-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (orientation: landscape) and (max-width: 932px) {
  /* Auth / guest may keep framed gutters; logged-in shell stays full-bleed */
  #root:not(:has(.app-shell)) {
    padding-left: max(24px, calc(var(--sal) + 16px));
    padding-right: max(24px, calc(var(--sar) + 16px));
  }
}

@media (min-width: 768px) and (pointer: coarse) {
  .btn {
    min-height: 48px;
    min-width: 48px;
  }
}

/* Tablet tabnav adjustments to prevent clipping */
@media (min-width: 768px) and (max-width: 900px) {
  .tab-btn {
    font-size: 11px;
    padding: 10px 6px;
  }
}


/* APP DOCK — theme + account, pinned to the top-right corner.
   One compact pill instead of a fixed toggle plus a floating account bar. */
.app-dock {
  position: fixed;
  top: max(12px, var(--sat, env(safe-area-inset-top, 0px)));
  right: max(12px, var(--sar, env(safe-area-inset-right, 0px)));
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  background: var(--glass-bg-card, color-mix(in srgb, var(--surface, #141415) 82%, transparent));
  backdrop-filter: blur(var(--glass-blur, 12px));
  -webkit-backdrop-filter: blur(var(--glass-blur, 12px));
  border: 1px solid var(--border, var(--glass-border));
  border-radius: var(--radius-md, 12px);
  box-shadow: var(--glass-shadow, 0 4px 20px rgba(0, 0, 0, 0.2));
}

/* Theme toggle becomes an inline segment of the dock. */
.app-dock .theme-toggle {
  position: static;
  top: auto;
  right: auto;
  left: auto;
  z-index: auto;
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 0 2px;
}

.app-dock .theme-toggle__track {
  width: 48px;
  height: 28px;
  border-radius: 6px;
}

.app-dock .theme-toggle__thumb {
  width: 22px;
  height: 22px;
  border-radius: 4px;
}

.app-dock .theme-toggle__thumb.is-light {
  transform: translateX(0);
}

.app-dock .theme-toggle__thumb.is-dark {
  transform: translateX(20px);
}

.app-dock .theme-toggle:active .theme-toggle__thumb.is-dark {
  transform: translateX(20px) scale(0.92);
}

/* Account controls ride inside the same pill — no second surface. */
.app-dock .account-menu,
.account-menu {
  position: static;
  z-index: auto;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 0;
  background: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  border: 0;
  box-shadow: none;
}

.account-menu__avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin-left: 2px;
  border-radius: var(--radius-sm, 8px);
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent);
  color: var(--text-strong);
  font-size: var(--type-12, 12px);
  font-weight: 600;
  text-transform: uppercase;
  flex: 0 0 auto;
}

.account-menu__name {
  font-size: var(--type-12, 12px);
  font-weight: 600;
  color: var(--text-secondary);
  max-width: 72px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0 4px;
}

.account-menu__badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  font-size: var(--type-14, 14px);
  font-weight: 600;
  color: var(--color-success);
  background: color-mix(in srgb, var(--color-success) 12%, transparent);
  border-radius: var(--radius-sm, 8px);
  flex: 0 0 auto;
}

.account-menu__exit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  background: transparent;
  border: 0;
  border-radius: var(--radius-sm, 8px);
  color: var(--text-secondary);
  cursor: pointer;
  flex: 0 0 auto;
}

.account-menu__exit:hover {
  color: var(--text-strong);
  background: var(--overlay-hover, color-mix(in srgb, var(--text) 4%, transparent));
}

.account-menu__exit:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}

.app-dock .account-menu .btn-sm {
  min-height: 44px;
  min-width: 0;
  padding: 0 10px;
  font-size: var(--type-12, 12px);
}

@media (max-width: 600px) {
  .account-menu__name {
    display: none;
  }
}
````

### `src/styles/main.css`
````
@import './base/variables.css';
@import './base/app-root.css';
@import './base/light-theme.css';
@import './base/reset.css';
@import './base/ios-adaptation.css';
@import './base/typography.css';
@import './layouts/app-layout.css';
@import './components/app/app-hero.css';
@import './components/app/app-ambient-background.css';
@import './components/app/tab-shell.css';
@import './components/billing/billing-panel.css';

/* ── Modular component styles ─────────────────────────── */
/* Shared / generic */
@import './components/shared/hero.css';
@import './components/shared/inputs.css';
@import './components/shared/buttons.css';
@import './components/shared/files.css';
@import './components/shared/insight.css';
@import './components/shared/note-box.css';
@import './components/shared/premium-input.css';
@import './components/shared/stepper.css';
@import './components/shared/motion-focus.css';
@import './components/shared/glass-surface.css';
@import './components/shared/theme-toggle.css';
@import './components/ui/app-sheet.css';

/* Calculator */
@import './components/calculator/calc-test-approach.css';
@import './components/calculator/locked-calculation-result.css';
@import './components/calculator/progression-table.css';
@import './components/calculator/volume-colors.css';
@import './components/calculator/exercise-select.css';
@import './components/calculator/volume-breakdown.css';

/* Auth */
@import './components/auth/auth.css';

/* SEO / share */
@import './components/seo/seo.css';

/* Shared ta-shell chrome — Calculator / Journal / Split / Theory
   (chapter body CSS stays lazy in theory-tab.css) */
@import './components/theory-apple.css';
````

### `src/styles/tabs/journal-tab.css`
````
@import '../components/journal/journal.css';
````

### `src/styles/tabs/split-tab.css`
````
@import '../components/split/split-constructor.css';
@import '../components/split/split-hub.css';
@import '../components/split/split-forecast-chart.css';
/* TrainingDayCard is shared with Split preview — keep card layout with this tab chunk. */
@import '../components/training/training-day-card.css';
````

### `src/styles/tabs/training-tab.css`
````
@import '../components/training/complete-button.css';
@import '../components/training/training-day-card.css';
@import '../components/training/progression-controls.css';
@import '../components/training/rest-card.css';
@import '../components/program-v3/program-v3.css';

/* ============================================================
   S3: индивидуальные таймеры упражнений в выполнении
   ============================================================ */
.exercise-timers {
  margin-bottom: var(--space-3);
  text-align: center;
}

.exercise-timers__hint {
  margin: 0 0 var(--space-2);
  color: var(--text-secondary);
  font-size: var(--type-12);
  line-height: 1.45;
}

.exercise-timers__list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  justify-content: center;
  list-style: none;
  margin: 0;
  overflow-x: hidden;
  padding: 0 0 var(--space-1);
}

.exercise-timers__list::-webkit-scrollbar {
  display: none;
}

.exercise-timers__chip {
  align-items: center;
  background: var(--surface);
  border: var(--border-width) solid var(--border-subtle);
  border-radius: var(--radius-pill);
  color: var(--text);
  cursor: pointer;
  display: inline-flex;
  gap: var(--space-2);
  min-height: 44px;
  padding: 0 var(--space-3);
  white-space: nowrap;
}

.exercise-timers__chip.is-running {
  background: color-mix(in srgb, var(--accent) 10%, var(--surface));
  border-color: var(--accent);
}

.exercise-timers__name {
  font-size: var(--type-12);
  max-width: 9rem;
  overflow: hidden;
  text-overflow: ellipsis;
}

.exercise-timers__time {
  font-size: var(--type-14);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

/* Фаза 4: блочный таймер сессии */
.block-timer {
  margin-bottom: var(--space-3);
  padding: var(--space-3);
  border: var(--border-width) solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06), 0 4px 12px rgba(0, 0, 0, 0.08);
  text-align: center;
}
.block-timer__row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  flex-wrap: wrap;
}
.block-timer__label {
  color: var(--text-secondary);
  font-size: var(--type-12);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.block-timer__value {
  font-size: var(--type-16, 16px);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.block-timer__sep {
  color: var(--text-secondary);
}
.block-timer__actions {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  flex-wrap: wrap;
  justify-content: center;
}
.block-timer__btn {
  min-height: 44px;
  padding: 0 var(--space-3);
  border: var(--border-width) solid var(--border-subtle);
  border-radius: var(--radius-sm);
  background: var(--surface-raised);
  color: var(--text);
  cursor: pointer;
  font-size: var(--type-14);
}
.block-timer__btn--ghost {
  background: transparent;
}
.block-timer__btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
````

### `src/theme/animations.ts`
````
import type {Transition, Variants} from 'framer-motion';

// ─── Easing ───────────────────────────────────────────────────────────────────

/** Standard material-style ease — deceleration on enter, acceleration on exit */
export const appleEase = [0.4, 0, 0.2, 1] as const;

/** Enter ease with a very subtle overshoot bounce */
export const appleEaseEnter = [0.34, 1.56, 0.64, 1] as const;

// ─── Transitions ──────────────────────────────────────────────────────────────

export const appleTransition: Transition = {
  duration: 0.56,
  ease: appleEase,
};

/** Spring matching the mobile ActionButton press animation (damping 18, stiffness 400) */
export const appleSpring: Transition = {
  type: 'spring',
  stiffness: 400,
  damping: 18,
  mass: 0.8,
  restDelta: 0.001,
};

// ─── Stagger container ────────────────────────────────────────────────────────

/**
 * Wrap a list of animated children in this variant.
 * Each child using `fadeInUp` will appear 120ms after the previous one.
 */
export const staggerContainer: Variants = {
  hidden: {opacity: 0},
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.06,
    },
  },
};

// ─── Item variants ────────────────────────────────────────────────────────────

/** Fade up from 20px with a simultaneous blur dissolve */
export const fadeInUp: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    filter: 'blur(6px)',
  },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: appleTransition,
  },
};

/** Scale + fade for cards and panels */
export const fadeInScale: Variants = {
  hidden: {opacity: 0, scale: 0.97},
  show: {
    opacity: 1,
    scale: 1,
    transition: appleTransition,
  },
};

/** Decorative line "drawing" reveal (scaleX 0 → 1) */
export const drawLine: Variants = {
  hidden: {scaleX: 0, opacity: 0},
  show: {
    scaleX: 1,
    opacity: 1,
    transition: {...appleTransition, delay: 0.4, duration: 0.7},
  },
};

/** App hero — accent digit pops in with spring */
export const appHeroNumPop: Variants = {
  hidden: {opacity: 0, scale: 0.6, y: 8},
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 320,
      damping: 22,
      delay: 0.18,
    },
  },
};

/** App hero — decorative ring scales in */
export const appHeroRingIn: Variants = {
  hidden: {opacity: 0, scale: 0.75, rotate: -24},
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {...appleTransition, delay: 0.28, duration: 0.85},
  },
};

// ─── Interactive ──────────────────────────────────────────────────────────────

/** Micro-scale for interactive surfaces */
export const subtleScale: Variants = {
  hover: {
    scale: 1.004,
    transition: {duration: 0.2, ease: appleEase},
  },
  tap: {
    scale: 0.988,
    transition: {duration: 0.1, ease: appleEase},
  },
};
````

### `src/theme/initTheme.ts`
````
import {applyTheme, getStoredTheme} from './theme';

export function initTheme(): void {
  applyTheme(getStoredTheme());
}
````

### `src/theme/theme.ts`
````
export const THEME_STORAGE_KEY = 'app-theme' as const;

export type ThemeMode = 'light' | 'dark';

export const THEME_META_COLORS: Record<ThemeMode, string> = {
  light: '#282c31',
  dark: '#0a0a0b',
} as const;

/** Auth screen always uses black canvas — overrides light theme-color */
export const AUTH_CANVAS_COLOR = '#0a0a0b' as const;

export function isValidTheme(value: string): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

export function getStoredTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored && isValidTheme(stored)) return stored;
  } catch {
    // localStorage unavailable (private mode, etc.)
  }
  return 'light';
}

export function applyTheme(theme: ThemeMode): void {
  const html = document.documentElement;
  html.dataset.theme = theme;
  html.style.colorScheme = theme;
  html.classList.toggle('theme-light', theme === 'light');
  html.classList.toggle('theme-dark', theme === 'dark');

  const onAuth = html.classList.contains('auth-open') || html.querySelector('.auth-screen');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', onAuth ? AUTH_CANVAS_COLOR : THEME_META_COLORS[theme]);
  }
}
````

### `src/types/index.ts`
````
export * from '@training/shared/types/index'
````

### `src/types/security.ts`
````
export type {
  PasswordCriteria,
  PasswordValidationResult,
  StrengthLabel,
  StrengthScore,
} from '@training/shared/types/security';
````

### `src/types/seo.ts`
````
export type OgPageKind = 'app' | 'chapter';

export interface OgMeta {
  title: string;
  description: string;
  image: string;
  url: string;
  type?: 'website' | 'article';
}
````

### `src/utils/api.ts`
````
import {createApiClient} from '@training/shared/utils/api';
import {resolveApiBase} from '../platform/resolveApiBase';

export const API = resolveApiBase();

const apiClient = createApiClient(API);

export const jwtName = apiClient.jwtName;
export const loadUser = apiClient.loadUser;
export const saveUser = apiClient.saveUser;
export const apiAuth = apiClient.apiAuth;
export const loadFileWorkspace = apiClient.loadFileWorkspace;
export const analyzeFileWorkspace = apiClient.analyzeFileWorkspace;
export const analyzeSingleWorkspaceFile = apiClient.analyzeSingleWorkspaceFile;
export const getBillingStatus = apiClient.getBillingStatus;
export const createCheckout = apiClient.createCheckout;
export const calculate = apiClient.calculate;
export const getCalculationHistory = apiClient.getCalculationHistory;
````

### `src/utils/calc.ts`
````
export * from '@training/shared/utils/calc'
````

### `src/utils/easings.ts`
````
export const EASINGS = {
  revealOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
  microOut:  'cubic-bezier(0.22, 1, 0.36, 1)',
  standard:  'cubic-bezier(0.4, 0, 0.2, 1)',
} as const

export const DURATIONS = {
  fast:   250,
  medium: 600,
  slow:   800,
  slower: 1200,
} as const

export type EasingKey  = keyof typeof EASINGS
export type DurationKey = keyof typeof DURATIONS
````

### `src/utils/geometry.ts`
````
export * from '@training/shared/utils/geometry'
````

### `src/utils/ogMeta.ts`
````
import type {ChapterId} from '../data/theoryChapters';
import {getTheoryChapter} from '../data/theoryChapters';
import type {OgMeta} from '../types/seo';

const DEFAULT_TITLE = 'Периодизация 8 недель';
const DEFAULT_DESCRIPTION = 'Тренировочный калькулятор: расчёт 1ПМ и 8-недельная периодизация.';

function siteOrigin(): string {
  const configured = import.meta.env.VITE_SITE_URL as string | undefined;
  if (configured?.trim()) return configured.trim().replace(/\/$/, '');
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin;
  }
  return 'https://localhost';
}

export function absoluteOgImage(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${siteOrigin()}${normalized}`;
}

export function buildAppOgMeta(tab?: string): OgMeta {
  const origin = siteOrigin();
  const url = new URL(origin);
  if (tab) url.searchParams.set('tab', tab);

  const isJournal = tab === 'journal';

  return {
    title: isJournal ? `Журнал — ${DEFAULT_TITLE}` : DEFAULT_TITLE,
    description: isJournal
      ? 'Личный лог подходов: вес, повторения и динамика прогресса.'
      : DEFAULT_DESCRIPTION,
    image: absoluteOgImage('/og/og-default.png'),
    url: url.toString(),
    type: 'website',
  };
}

export function buildChapterOgMeta(chapterId: ChapterId): OgMeta {
  const chapter = getTheoryChapter(chapterId);
  const origin = siteOrigin();
  const url = new URL(origin);
  url.searchParams.set('tab', 'theory');
  url.searchParams.set('chapter', chapterId);

  return {
    title: `${chapter.panelTitle} — ${DEFAULT_TITLE}`,
    description: chapter.summary,
    image: absoluteOgImage(
      chapter.kind === 'reading' ? '/og/og-default.png' : `/og/og-${chapterId}.png`,
    ),
    url: url.toString(),
    type: 'article',
  };
}
````

### `src/utils/passwordValidation.ts`
````
export {passwordPolicyError, validatePassword} from '@training/shared/utils/passwordValidation';
````

### `src/utils/programV3.ts`
````
import type {ActiveProgram, UserData} from '../types';

export function isProgramV3Enabled(): boolean {
  return import.meta.env.VITE_ENABLE_PROGRAM_V3 === 'true';
}

export function getActiveProgram(userData: UserData | null | undefined): ActiveProgram {
  return userData?.activeProgram ?? '2.0';
}

export function shouldPromptProgramSelector(userData: UserData | null | undefined): boolean {
  if (!userData || !isProgramV3Enabled()) return false;
  return userData.activeProgram === undefined;
}
````

### `src/utils/publicAsset.ts`
````
/** Resolve a file from Vite `public/` against `import.meta.env.BASE_URL`. */
export function publicAsset(relativePath: string): string {
  const env = import.meta.env as ImportMetaEnv | undefined;
  const base = env?.BASE_URL || '/';
  const path = relativePath.replace(/^\//, '');
  const prefix = base.endsWith('/') ? base : `${base}/`;
  return `${prefix}${path}`;
}
````

### `src/utils/training.ts`
````
export * from '@training/shared/utils/training'
````

### `src/utils/volume-breakdown.ts`
````
export * from '@training/shared/utils/volume-breakdown'
````

### `src/utils/webTokenStorage.ts`
````
import type { StoredSession, TokenStorage } from '@training/shared/types/index'
import { jwtName } from '@training/shared/utils/api'

const TOKEN_KEY = 'gym_token'
const USERNAME_KEY = 'gym_username'

export function readStoredSession(): StoredSession {
  if (typeof localStorage === 'undefined') {
    return { token: '', userName: '' }
  }

  const token = localStorage.getItem(TOKEN_KEY) ?? ''
  const storedUserName = localStorage.getItem(USERNAME_KEY) ?? ''
  const userName = storedUserName || (token ? (jwtName(token) || '') : '')

  if (token && userName && !storedUserName) {
    localStorage.setItem(USERNAME_KEY, userName)
  }

  return { token, userName }
}

export const webTokenStorage: TokenStorage = {
  async load(): Promise<StoredSession> {
    return readStoredSession()
  },

  async save(token: string, userName: string): Promise<void> {
    if (typeof localStorage === 'undefined') return
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USERNAME_KEY, userName)
  },

  async clear(): Promise<void> {
    if (typeof localStorage === 'undefined') return
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USERNAME_KEY)
  },
}
````
