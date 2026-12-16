import type {ReactNode} from 'react';
import '../../styles/components/ui/hint-card.css';

interface HintCardProps {
  children: ReactNode;
  className?: string;
}

/** Выделенная подсказка-контейнер (совет по экрану/разделу). */
export function HintCard({children, className}: HintCardProps) {
  return (
    <aside className={`hint-card${className ? ` ${className}` : ''}`}>
      <span className="hint-card__icon" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 7.2V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="8" cy="4.9" r="0.9" fill="currentColor" />
        </svg>
      </span>
      <div className="hint-card__text">{children}</div>
    </aside>
  );
}
