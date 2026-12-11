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
