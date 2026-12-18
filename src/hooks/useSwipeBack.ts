import {useEffect, useRef} from 'react';
import {navigateSearch} from './useURLState';

const EDGE = 36; // зона старта у левого края экрана, px
const THRESHOLD = 72; // минимальная длина свайпа вправо, px
const LEAVE_MS = 200;

/**
 * Свайп «назад» (как в iOS): от левого края вправо.
 * Текущий экран уезжает направо, открывается предыдущий:
 *  - открыта модалка упражнения → закрывается она (возврат в модалку расчёта);
 *  - открыта модалка расчёта/конструктора → history.back();
 *  - внутренний экран вкладки (base/breakdown) → «Расчёты»;
 *  - иначе — history.back().
 */
export function useSwipeBack(enabled = true) {
  const busyRef = useRef(false);

  useEffect(() => {
    if (!enabled || typeof document === 'undefined') return;

    let tracking = false;
    let moved = false;
    let startX = 0;
    let startY = 0;

    const root = document.documentElement;
    const appRoot = document.getElementById('root');

    const clearDrag = () => {
      root.classList.remove('is-swipe-back');
      root.style.removeProperty('--swipe-back-offset');
    };

    const performBack = () => {
      if (busyRef.current) return;
      busyRef.current = true;

      // 1. Вторая модалка (разбор упражнения) — закрываем её кнопкой «Назад».
      const exerciseBack = document.querySelector<HTMLButtonElement>('.training-load-modal__back');
      const historyState = window.history.state as {splitModal?: boolean} | null;
      const params = new URLSearchParams(window.location.search);
      const tab = params.get('tab');
      const view = params.get('view');

      const finish = () => {
        if (exerciseBack) {
          exerciseBack.click();
        } else if (historyState && typeof historyState === 'object' && historyState.splitModal === true) {
          window.history.back();
        } else if (tab === 'split' && view && view !== 'calculations') {
          navigateSearch({view: 'calculations'});
        } else if (window.history.length > 1) {
          window.history.back();
        }
        window.setTimeout(() => {
          appRoot?.classList.remove('is-swipe-back-leaving');
          document.body.classList.remove('is-swipe-back-leaving');
          busyRef.current = false;
        }, 80);
      };

      appRoot?.classList.add('is-swipe-back-leaving');
      document.body.classList.add('is-swipe-back-leaving');
      window.setTimeout(finish, LEAVE_MS);
    };

    const onTouchStart = (event: TouchEvent) => {
      if (busyRef.current || event.touches.length !== 1) return;
      const touch = event.touches[0];
      if (touch.clientX > EDGE) return;
      tracking = true;
      moved = false;
      startX = touch.clientX;
      startY = touch.clientY;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!tracking || event.touches.length !== 1) return;
      const touch = event.touches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      // вертикальный скролл важнее — отпускаем жест
      if (!moved && Math.abs(dy) > Math.abs(dx)) {
        tracking = false;
        clearDrag();
        return;
      }
      if (dx > 10) {
        moved = true;
        const shift = Math.min(dx * 0.4, 56);
        root.style.setProperty('--swipe-back-offset', `${shift}px`);
        root.classList.add('is-swipe-back');
      }
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (!tracking) return;
      tracking = false;
      const touch = event.changedTouches[0];
      const dx = touch ? touch.clientX - startX : 0;
      clearDrag();
      if (!moved || dx < THRESHOLD) return;
      performBack();
    };

    const onTouchCancel = () => {
      tracking = false;
      clearDrag();
    };

    document.addEventListener('touchstart', onTouchStart, {passive: true});
    document.addEventListener('touchmove', onTouchMove, {passive: true});
    document.addEventListener('touchend', onTouchEnd, {passive: true});
    document.addEventListener('touchcancel', onTouchCancel, {passive: true});
    return () => {
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('touchend', onTouchEnd);
      document.removeEventListener('touchcancel', onTouchCancel);
      clearDrag();
      appRoot?.classList.remove('is-swipe-back-leaving');
      document.body.classList.remove('is-swipe-back-leaving');
    };
  }, [enabled]);
}