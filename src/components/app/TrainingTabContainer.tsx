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
