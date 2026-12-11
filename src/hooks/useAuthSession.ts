import {useEffect, useState} from 'react';
import type {UserData} from '../types';
import {getTelegramUser, isTelegramMiniApp} from '../telegram/initTelegram';

const DEFAULT_USER_DATA: UserData = {
  name: '',
  exercises: [],
  splits: [],
  profiles: [],
  splitCalculations: [],
};

function storageKey(name: string) {
  return `gym_user_data_${name}`;
}

function loadLocalUserData(name: string): UserData {
  if (typeof localStorage === 'undefined') return {...DEFAULT_USER_DATA, name};
  try {
    const raw = localStorage.getItem(storageKey(name));
    if (raw) {
      const parsed = JSON.parse(raw) as UserData;
      return {...DEFAULT_USER_DATA, ...parsed, name};
    }
  } catch {
    // ignore
  }
  return {...DEFAULT_USER_DATA, name};
}

function saveLocalUserData(name: string, data: UserData) {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(storageKey(name), JSON.stringify({...data, name}));
  } catch {
    // ignore
  }
}

export function useAuthSession() {
  const tgUser = isTelegramMiniApp() ? getTelegramUser() : null;
  const initialName = tgUser
    ? `tg_${tgUser.id}`
    : typeof localStorage !== 'undefined'
      ? localStorage.getItem('tg_guest_name') || 'guest'
      : 'guest';

  const token = 'local';
  const [userName] = useState(initialName);
  const [userData, setUserDataState] = useState<UserData | null>(null);
  const [sessionLoading, setSessionLoading] = useState(true);
  const sessionError = '';

  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [nameInput, setNameInput] = useState('');
  const [passInput, setPassInput] = useState('');
  const [pass2Input, setPass2Input] = useState('');
  const [authError, setAuthError] = useState('');
  const authLoading = false;

  useEffect(() => {
    const data = loadLocalUserData(userName);
    setUserDataState(data);
    setSessionLoading(false);
    if (!tgUser && typeof localStorage !== 'undefined') {
      localStorage.setItem('tg_guest_name', userName);
    }
  }, [userName, tgUser]);

  const setUserData = (value: UserData | null) => {
    setUserDataState(value);
    if (value && userName) saveLocalUserData(userName, value);
  };

  async function handleAuth() {
    // No-op in local mode
    setAuthError('');
  }

  async function handleLogout() {
    setUserDataState(null);
  }

  return {
    token,
    userName,
    userData,
    setUserData,
    sessionLoading,
    sessionError,
    authMode,
    setAuthMode,
    nameInput,
    setNameInput,
    passInput,
    setPassInput,
    pass2Input,
    setPass2Input,
    authError,
    setAuthError,
    authLoading,
    handleAuth,
    handleLogout,
  };
}