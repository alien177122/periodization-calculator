import {useState} from 'react';
import {SplitWeekSection} from './SplitWeekSection';
import {SplitModalShell} from './SplitModalShell';
import {withBlockSetMode} from '@training/shared/data/split-blocks';
import {firstIncompleteWeek} from '@training/shared/utils/split-tab-state';
import type {CustomSplit, SplitCalculation} from '../../types';

interface SplitCalculationModalProps {
  /** Сохранённый расчёт; null — «Стандартный расчёт». */
  calculation: SplitCalculation | null;
  /** Стандартный сплит из userData.splits или свежий из пресета. */
  standardSplit: CustomSplit;
  /** Мутации прогресса/режимов внутри расчёта. */
  onSplitChange: (next: CustomSplit) => void;
  onClose: () => void;
}

/**
 * Модалка расчёта почти на весь экран: недельный степпер + дни + упражнения.
 * Назад слева сверху; Escape/тап по фону закрывают.
 */
export function SplitCalculationModal({
  calculation,
  standardSplit,
  onSplitChange,
  onClose,
}: SplitCalculationModalProps) {
  const split = calculation ? calculation.split : standardSplit;
  const title = split.name || (calculation ? 'Расчёт' : 'Стандартный расчёт');
  const [initialWeek] = useState(() => firstIncompleteWeek(split));
  const savedExercises = calculation ? calculation.exercises : (standardSplit.oneRMs ?? []);

  return (
    <SplitModalShell title={title} onClose={onClose}>
      <SplitWeekSection
        split={split}
        savedExercises={savedExercises}
        initialWeek={initialWeek}
        onSplitChange={onSplitChange}
        onSetModeChange={(dayNumber, blockId, setMode, cluster) =>
          onSplitChange(withBlockSetMode(split, dayNumber, blockId, setMode, cluster))
        }
        bare
      />
    </SplitModalShell>
  );
}
