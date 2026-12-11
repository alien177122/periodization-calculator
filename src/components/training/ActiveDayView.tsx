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
