export type TelegramUser = {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
  language_code?: string;
};

export type TelegramWebApp = {
  ready: () => void;
  expand: () => void;
  close: () => void;
  initData: string;
  initDataUnsafe: {user?: TelegramUser; [key: string]: unknown};
  themeParams: Record<string, string>;
  colorScheme: 'light' | 'dark';
  platform: string;
  version: string;
  isExpanded: boolean;
  viewportHeight: number;
  viewportStableHeight: number;
  MainButton: {setText: (t: string) => void; show: () => void; hide: () => void; onClick: (cb: () => void) => void};
  BackButton: {show: () => void; hide: () => void; onClick: (cb: () => void) => void};
  HapticFeedback: {impactOccurred: (s: string) => void; notificationOccurred: (s: string) => void};
  setHeaderColor: (c: string) => void;
  setBackgroundColor: (c: string) => void;
};

declare global {
  interface Window {
    Telegram?: {WebApp?: TelegramWebApp};
  }
}

export function getTelegramWebApp(): TelegramWebApp | null {
  if (typeof window === 'undefined') return null;
  return window.Telegram?.WebApp ?? null;
}

export function isTelegramMiniApp(): boolean {
  const wa = getTelegramWebApp();
  return Boolean(wa && wa.initData);
}

export function initTelegramWebApp(): TelegramWebApp | null {
  const wa = getTelegramWebApp();
  if (!wa) return null;
  try {
    wa.ready();
    wa.expand();
    if (wa.themeParams?.bg_color) {
      document.documentElement.style.setProperty('--tg-bg', wa.themeParams.bg_color);
    }
    if (wa.colorScheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (e) {
    console.warn('Telegram WebApp init failed', e);
  }
  return wa;
}

export function getTelegramUser(): TelegramUser | null {
  return getTelegramWebApp()?.initDataUnsafe?.user ?? null;
}