import {useState} from 'react';
import type {ConnectionPhase} from '@training/shared/utils/offlineOutbox';

export function useServerConnection(_userName: string) {
  const [phase] = useState<ConnectionPhase>('online');
  const [pending] = useState(false);
  return {phase, pending};
}