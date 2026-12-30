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
import {HintCard} from '../components/ui/HintCard';

interface SplitConstructorTabProps {
  userData: UserData;
  setUserData: (value: UserData) => void;
  token: string;
  onSaveError: (message: string) => void;
  onDone?: () => void;
}

export function SplitConstructorTab({
  userData,
  setUserData,
  token,
  onSaveError,
  onDone,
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
          <div className="split-constructor__layout">
            <SectionBlock num="01" title="Конструктор тренировки" variant="apple">
              <HintCard className="split-constructor__hint">
                Выберите дни недели и упражнения, затем нажмите «Сохранить и рассчитать план».
                Веса подхода можно ввести прямо в карточке упражнения.
              </HintCard>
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
                  className="btn btn-ghost"
                  onClick={() =>
                    void constructor.saveSplit().then(saved => {
                      if (saved) onDone?.();
                    })
                  }>
                  Сохранить сплит
                </button>
                <button
                  type="button"
                  className="btn calc-test__submit"
                  onClick={() =>
                    void constructor.calculateSplit().then(id => {
                      if (id) onDone?.();
                    })
                  }>
                  {calculateLabel}
                </button>
              </div>
            </SectionBlock>

            <SectionBlock num="02" title="Превью сплита" variant="apple">
              <div className="split-week-section--bare">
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
                  onFixedWeightChange={
                    constructor.activeCalculation ? constructor.setFixedWeight : undefined
                  }
                  onSetModeChange={(day, blockId, mode, cluster) =>
                    constructor.setBlockSetMode(day, blockId, mode, cluster)
                  }
                  onRemoveExercise={(exerciseKey, dayNumber) =>
                    constructor.removeExercise(exerciseKey, dayNumber as 1 | 2 | 3 | 4)
                  }
                />
              </div>
            </SectionBlock>
          </div>
        ) : null}
      </main>
    </div>
  );
}