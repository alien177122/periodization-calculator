import {Button} from '../ui/Button';
import type {BillingHookState} from '@training/shared/hooks/useBilling';

interface AccountMenuProps {
  userName: string;
  billingState?: BillingHookState;
  checkoutDisabled?: boolean;
  isPolling?: boolean;
  onLogout: () => void;
  onOpenCheckout?: () => void;
  onRefreshBilling?: () => void;
}

function ExitIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10 8l-4 4 4 4M6 12h9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AccountMenu({
  userName,
  billingState,
  checkoutDisabled = false,
  isPolling = false,
  onLogout,
  onOpenCheckout,
  onRefreshBilling,
}: AccountMenuProps) {
  const billingReady = billingState?.status === 'ready' ? billingState.billing : null;
  const initial = userName.trim().charAt(0).toUpperCase() || '?';

  let billingLabel = 'Безлимит';
  let billingAction: (() => void) | undefined = onOpenCheckout;
  let billingDisabled = checkoutDisabled || isPolling;

  if (billingReady?.premium) {
    billingLabel = 'Безлимит';
    billingAction = undefined;
    billingDisabled = true;
  } else if (billingReady?.pendingPayment) {
    billingLabel = isPolling ? '…' : 'Проверить';
    billingAction = onRefreshBilling;
  }

  return (
    <div className="account-menu" role="group" aria-label="Аккаунт">
      <span className="account-menu__avatar" aria-hidden="true">
        {initial}
      </span>
      <span className="account-menu__name" title={userName}>
        {userName}
      </span>
      {billingState && billingAction ? (
        <Button
          size="sm"
          variant="ghost"
          className="account-menu__billing"
          disabled={billingDisabled}
          onClick={billingAction}
          title={billingLabel}>
          {billingLabel}
        </Button>
      ) : billingState && billingReady?.premium ? (
        <span className="account-menu__badge" title="Безлимит" aria-label="Безлимит">
          ∞
        </span>
      ) : null}
      <button
        type="button"
        className="account-menu__exit"
        onClick={onLogout}
        aria-label="Выйти"
        title="Выйти">
        <ExitIcon />
      </button>
    </div>
  );
}
