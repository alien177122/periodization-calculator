import {createPortal} from 'react-dom';
import {useState} from 'react';
import {THEORY_NEWS, type TheoryNewsItem} from '../../data/theory-news';
import '../../styles/components/theory/news-feed.css';

const GRADE_COLOR: Record<TheoryNewsItem['grade'], string> = {
  'РКИ': 'var(--ta-sec-02)',
  'мета-анализ': 'var(--ta-sec-03)',
  'обзор': 'var(--ta-sec-04)',
  'механизм/практика': 'var(--ta-text-muted)',
};

export function NewsFeed() {
  const [openItem, setOpenItem] = useState<TheoryNewsItem | null>(null);

  return (
    <>
      <section className="ta-news-feed" aria-label="Сводки исследований">
        <div className="ta-news-feed__head">
          <h3 className="ta-news-feed__title">Новости исследований</h3>
          <p className="ta-news-feed__lede">
            Свежие обзоры и РКИ → вывод для тренировки. Источник и грейд — у каждой сводки.
          </p>
        </div>
        <div className="ta-news-feed__list">
          {THEORY_NEWS.map(item => (
            <article
              key={item.id}
              className="ta-news-card ta-news-card--clickable"
              onClick={() => setOpenItem(item)}
              role="button"
              tabIndex={0}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setOpenItem(item);
                }
              }}>
              <div className="ta-news-card__head">
                <h4 className="ta-news-card__title">{item.title}</h4>
                <span
                  className="ta-news-card__grade"
                  style={{color: GRADE_COLOR[item.grade], borderColor: GRADE_COLOR[item.grade]}}>
                  {item.grade}
                </span>
              </div>
              <p className="ta-news-card__conclusion">{item.conclusion}</p>
              <p className="ta-news-card__source">
                {item.source}
                {item.link ? (
                  <>
                    {' · '}
                    <a href={item.link} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}>
                      DOI
                    </a>
                  </>
                ) : null}
              </p>
              <span className="ta-news-card__more">Подробнее →</span>
            </article>
          ))}
        </div>
      </section>

      {openItem
        ? createPortal(
            <div className="ta-news-modal-backdrop" onClick={() => setOpenItem(null)}>
              <div
                className="ta-news-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="ta-news-modal-title"
                onClick={e => e.stopPropagation()}>
                <header className="ta-news-modal__head">
                  <h3 id="ta-news-modal-title" className="ta-news-modal__title">
                    {openItem.title}
                  </h3>
                  <span
                    className="ta-news-card__grade"
                    style={{color: GRADE_COLOR[openItem.grade], borderColor: GRADE_COLOR[openItem.grade]}}>
                    {openItem.grade}
                  </span>
                  <button
                    type="button"
                    className="ta-news-modal__close"
                    onClick={() => setOpenItem(null)}
                    aria-label="Закрыть">
                    ×
                  </button>
                </header>
                <div className="ta-news-modal__body">
                  <p className="ta-news-modal__conclusion">{openItem.conclusion}</p>
                  <p className="ta-news-modal__details">{openItem.details}</p>
                  <p className="ta-news-modal__source">
                    {openItem.source}
                    {openItem.link ? (
                      <>
                        {' · '}
                        <a href={openItem.link} target="_blank" rel="noopener noreferrer">
                          DOI
                        </a>
                      </>
                    ) : null}
                  </p>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}