import {useCallback, useState} from 'react';
import type {BillingStatus} from '@training/shared/types/billing';
import type {BillingHookState} from '@training/shared/hooks/useBilling';

const LOCAL_BILLING: BillingStatus = {
  premium: true,
  freeLimit: 999999,
  used: 0,
  remaining: 999999,
  price: 0,
  currency: 'RUB',
  pendingPayment: false,
};

export function useBilling(_token: string) {
  const [state] = useState<BillingHookState>({status: 'ready', billing: LOCAL_BILLING});
  const [isPolling] = useState(false);
  const refresh = useCallback(async () => LOCAL_BILLING, []);
  const openCheckout = useCallback(async () => null, []);
  const handleReturnFromPayment = useCallback((_qp: string | null) => {}, []);
  const startPolling = useCallback(() => {}, []);
  const stopPolling = useCallback(() => {}, []);
  return {state, isPolling, refresh, openCheckout, handleReturnFromPayment, startPolling, stopPolling};
}