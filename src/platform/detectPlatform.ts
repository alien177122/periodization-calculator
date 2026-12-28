import type {ApiPlatform} from '@training/shared/config/api';

/** Web-only root — native shell archived in `_archive-non-web/`. */
export function isNativeShell(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean((window as unknown as {__TAURI_INTERNALS__?: unknown}).__TAURI_INTERNALS__);
}

export function getNativePlatform(): 'ios' | 'android' | 'desktop' | null {
  if (!isNativeShell()) return null;
  return 'desktop';
}

export function resolveApiPlatform(): ApiPlatform {
  if (isNativeShell()) return 'electron';
  return 'web';
}
