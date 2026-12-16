import {SplitCalculationHistory} from '../../split/SplitCalculationHistory';
import {Button} from '../../ui/Button';
import {HintCard} from '../../ui/HintCard';
import type {UserData} from '../../../types';

interface CalculationsPageProps {
  userData: UserData;
  /** Сделать стандартный расчёт главным тренировочным. */
  onSelectStandard: () => void;
  /** Сделать сохранённый расчёт главным тренировочным (без открытия модалки). */
  onSelectMainCalculation: (id: string) => void;
  onDeleteCalculation: (id: string) => void;
  /** Открыть модалку расчёта (null — стандартный расчёт). */
  onOpenCalculation: (calcId: string | null) => void;
  /** Открыть конструктор расчёта модалкой. */
  onOpenConstructor: () => void;
}

export function CalculationsPage({
  userData,
  onSelectStandard,
  onSelectMainCalculation,
  onDeleteCalculation,
  onOpenCalculation,
  onOpenConstructor,
}: CalculationsPageProps) {
  const calculations = userData.splitCalculations ?? [];
  const activeId = userData.activeSplitCalculationId ?? undefined;
  const standardActive = !activeId;

  return (
    <div className="training-calculations">
      <HintCard className="training-calculations__hint">
        <strong>Стандартный расчёт</strong> — готовая база на 8 недель. Добавьте свой расчёт, чтобы
        указать рабочие веса и получить личный план с прогрессией.
      </HintCard>

      <article
        className={`training-calculation-standard-wrap${standardActive ? ' is-active' : ''}`}>
        <button
          type="button"
          className={`training-calculation-card training-calculation-card--standard${
            standardActive ? ' is-active' : ''
          }${standardActive ? '' : ' has-select'}`}
          onClick={() => onOpenCalculation(null)}>
          <span className="training-calculation-card__eyebrow">Стандарт</span>
          <span className="training-calculation-card__title">Стандартный расчёт</span>
          <span className="training-calculation-card__meta">Базовые 8 недель · 3 дня</span>
          {standardActive ? (
            <span className="training-calculation-card__main-badge">Главный</span>
          ) : null}
        </button>
        {standardActive ? null : (
          <button
            type="button"
            className="training-calculation-card__select"
            aria-label="Сделать «Стандартный расчёт» главным тренировочным расчётом"
            onClick={onSelectStandard}>
            Выбрать
          </button>
        )}
      </article>

      {calculations.length > 0 ? (
        <SplitCalculationHistory
          calculations={calculations}
          activeId={activeId}
          onOpen={id => onOpenCalculation(id)}
          onSelect={id => onSelectMainCalculation(id)}
          onDelete={id => onDeleteCalculation(id)}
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
}
