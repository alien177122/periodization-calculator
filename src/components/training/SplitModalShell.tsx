import {useCallback, useRef, type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import {useBodyScrollLock} from '../../hooks/useBodyScrollLock';
import {useFocusTrap} from '../../hooks/useFocusTrap';

interface SplitModalShellProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  /** Доп. класс для тела модалки (например, компактный верх у конструктора). */
  bodyClassName?: string;
}

/**
 * Полноэкранная модалка вкладки «Тренировка»: header с «Назад», скролл внутри,
 * Escape/backdrop закрывают (Escape игнорируется, если поверх открыт разбор упражнения).
 */
export function SplitModalShell({title, onClose, children, bodyClassName}: SplitModalShellProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const requestClose = useCallback(() => {
    if (typeof document !== 'undefined' && document.querySelector('.training-load-modal-backdrop')) {
      return;
    }
    onClose();
  }, [onClose]);

  useFocusTrap(true, dialogRef, requestClose);
  useBodyScrollLock(true);

  return createPortal(
    <div className="split-calc-modal-backdrop" onClick={requestClose}>
      <div
        ref={dialogRef}
        className="split-calc-modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        onClick={event => event.stopPropagation()}>
        <header className="split-calc-modal__head">
          <button type="button" className="split-calc-modal__back" onClick={requestClose}>
            Назад
          </button>
          <h1 className="split-calc-modal__title">{title}</h1>
          <span className="split-calc-modal__spacer" aria-hidden="true" />
        </header>
        <div className={`split-calc-modal__body${bodyClassName ? ` ${bodyClassName}` : ''}`}>
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
