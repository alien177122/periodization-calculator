import {useAuthSession as useAuthSessionCore} from '@training/shared/hooks/useAuthSession';
import type {StoredSession, TokenStorage} from '@training/shared/types/index';
import {API} from '../utils/api';
import {webTokenStorage} from '../utils/webTokenStorage';
import {isNativeShell} from '../platform/detectPlatform';

const nativeTokenStorage: TokenStorage = {
  async load(): Promise<StoredSession> {
    return {token: '', userName: ''};
  },
  async save(): Promise<void> {},
  async clear(): Promise<void> {},
};

export function useAuthSession() {
  const native = isNativeShell();

  const core = useAuthSessionCore({
    storage: native ? nativeTokenStorage : webTokenStorage,
    apiBaseUrl: native ? '' : API,
  });

  if (!native) return core;

  return {
    ...core,
    sessionError: '',
    handleAuth: async () => {
      core.setAuthError('Аккаунты недоступны в офлайн-версии приложения.');
    },
  };
}