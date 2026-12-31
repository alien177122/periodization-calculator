import {lazy, Suspense, useCallback, useEffect, useMemo, useState} from 'react';
import {useURLState, navigateSearch} from '../hooks/useURLState';
import {TabPanelFallback} from '../components/app/TabPanelFallback';
import '../styles/tabs/split-tab.css';
import '../styles/components/training/training-nav.css';
import '../styles/components/training/split-calc-modal.css';
import type {CustomSplit, ProgramSettings, UserData} from '../types';
import type {CalculatorTabProps} from './CalculatorTab';
import {saveUser} from '../utils/api';
import {TrainingHero} from '../components/training/TrainingHero';
import {SplitCalculationModal} from '../components/training/SplitCalculationModal';
import {SplitModalShell} from '../components/training/SplitModalShell';
import {
  applyCalculationSplitChange,
  applyStandardSplitChange,
  deleteCalculation,
  resolveStandardSplit,
  selectMainCalculation,
  selectStandardCalculation,
} from '@training/shared/utils/split-tab-state';

const SplitConstructorTab = lazy(() =>
  import('./SplitConstructorTab').then(module => ({default: module.SplitConstructorTab})),
);
const CalculatorTab = lazy(() =>
  import('./CalculatorTab').then(module => ({default: module.default})),
);
const CalculationsPage = lazy(() =>
  import('../components/training/hub/CalculationsPage').then(module => ({default: module.CalculationsPage})),
);

type SplitView = 'base' | 'calculations' | 'breakdown';

/** Значение URL-параметра calc для «Стандартного расчёта». */
const STANDARD_CALC_PARAM = 'standard';

function normalizeView(value: string | null): SplitView {
  if (value === 'breakdown') return value;
  // Стартовый экран вкладки — «Расчёты» (главная страница тренировок).
  return 'calculations';
}

/** Стек модалок: расчёт (внутри него — разбор упражнения), конструктор. */
type CalcModal =
  | {kind: 'calculation'; calcId: string | null}
  | {kind: 'constructor'}
  | null;

interface SplitTabProps {
  userData: UserData;
  token: string;
  setUserData: (value: UserData) => void;
  onSaveError: (message: string) => void;
  programSettings: ProgramSettings;
  calculator: Omit<CalculatorTabProps, 'userData' | 'programSettings'>;
}

export function SplitTab({
  userData,
  token,
  setUserData,
  onSaveError,
  programSettings,
  calculator,
}: SplitTabProps) {
  const viewState = useURLState('view');
  const calcParam = useURLState('calc');
  const modalParam = useURLState('modal');
  const rawView = viewState.value;
  const legacyConstructor = rawView === 'constructor';
  const view = normalizeView(rawView);

  const calculations = userData.splitCalculations ?? [];

  // Модалка живёт в URL: системная «Назад» и deep-link (?calc=..., ?modal=constructor) работают.
  let modal: CalcModal = null;
  if (legacyConstructor || modalParam.value === 'constructor') {
    modal = {kind: 'constructor'};
  } else if (calcParam.value) {
    const calcId = calcParam.value === STANDARD_CALC_PARAM ? null : calcParam.value;
    const exists = calcId === null || calculations.some(entry => entry.id === calcId);
    if (exists) modal = {kind: 'calculation', calcId};
  }

  const missingCalcParam = Boolean(
    calcParam.value &&
      calcParam.value !== STANDARD_CALC_PARAM &&
      !calculations.some(entry => entry.id === calcParam.value),
  );

  useEffect(() => {
    if (legacyConstructor) navigateSearch({view: 'calculations', modal: 'constructor'});
  }, [legacyConstructor]);

  useEffect(() => {
    if (missingCalcParam) navigateSearch({calc: null});
  }, [missingCalcParam]);

  // Не сбрасываем позицию прокрутки при смене подвкладки — пользователь
  // остаётся на том же месте страницы.

  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  const go = (next: SplitView) => {
    const order: SplitView[] = ['calculations', 'breakdown'];
    const prevIdx = order.indexOf(view);
    const nextIdx = order.indexOf(next);
    setDirection(nextIdx >= prevIdx ? 'forward' : 'back');
    navigateSearch({view: next});
  };

  const pushModal = useCallback((updates: Record<string, string | null>) => {
    navigateSearch(updates, true);
    const state = window.history.state;
    const base = state && typeof state === 'object' ? state : {};
    window.history.replaceState({...base, splitModal: true}, '', window.location.href);
  }, []);

  const standardSplit = useMemo(() => resolveStandardSplit(userData), [userData]);

  const openCalculationModal = useCallback(
    (calcId: string | null) => {
      // Стандартный расчёт без введённых упражнений: отправляем в калькулятор.
      if (calcId === null) {
        const required = [
          'bench', 'legPress', 'legExt', 'curl', 'lateralRaise',
          'squat', 'dbPress', 'pullUp', 'ohp', 'row', 'gluteBridge', 'legCurl',
        ];
        const have = new Set((standardSplit.oneRMs ?? []).map(e => e.exerciseKey));
        const missing = required.some(key => !have.has(key));
        if (missing) {
          go('breakdown');
          return;
        }
      }
      pushModal({calc: calcId ?? STANDARD_CALC_PARAM, modal: null});
    },
    [pushModal, standardSplit],
  );

  const openConstructorModal = useCallback(() => {
    pushModal({calc: null, modal: 'constructor'});
  }, [pushModal]);

  const closeModal = useCallback(() => {
    const state = window.history.state;
    if (state && typeof state === 'object' && state.splitModal === true) {
      window.history.back();
      return;
    }
    navigateSearch({calc: null, modal: null});
  }, []);

  function handleSelectMainCalculation(id: string) {
    const updated = selectMainCalculation(userData, id);
    if (!updated) return;
    setUserData(updated);
    void saveUser(updated, token);
  }

  function handleSelectStandard() {
    const updated = selectStandardCalculation(userData);
    setUserData(updated);
    void saveUser(updated, token);
  }

  function handleDeleteCalculation(id: string) {
    const updated = deleteCalculation(userData, id);
    setUserData(updated);
    void saveUser(updated, token);
  }

  /** Прогресс недель/дней внутри открытого расчёта — сразу в userData и на сервер. */
  function handleCalculationSplitChange(calcId: string, next: CustomSplit) {
    const updated = applyCalculationSplitChange(userData, calcId, next);
    setUserData(updated);
    void saveUser(updated, token);
  }

  function handleStandardSplitChange(next: CustomSplit) {
    const updated = applyStandardSplitChange(userData, next);
    setUserData(updated);
    void saveUser(updated, token);
  }

  const calcProps = {...calculator, userData, programSettings};

  // Панель «где мы находимся» — на всех экранах вкладки.
  const headerConfig: Record<SplitView, {title: string; onBack?: () => void}> = {
    calculations: {title: 'Расчёты'},
    base: {title: 'База силовых', onBack: () => go('calculations')},
    breakdown: {title: 'Разбор', onBack: () => go('calculations')},
  };
  void headerConfig;

  const activeCalculationModal = modal?.kind === 'calculation' ? modal : null;
  const calculation = activeCalculationModal?.calcId
    ? (calculations.find(entry => entry.id === activeCalculationModal.calcId) ?? null)
    : null;
  const calculationModal = activeCalculationModal ? (
    <SplitCalculationModal
      calculation={activeCalculationModal.calcId ? calculation : null}
      standardSplit={standardSplit}
      onSplitChange={next => {
        if (activeCalculationModal.calcId) {
          handleCalculationSplitChange(activeCalculationModal.calcId, next);
        } else {
          handleStandardSplitChange(next);
        }
      }}
      onClose={closeModal}
    />
  ) : null;

  const constructorModal =
    modal?.kind === 'constructor' ? (
      <SplitModalShell
        title="Конструктор расчёта"
        onClose={closeModal}
        bodyClassName="split-calc-modal__body--constructor">
        <Suspense fallback={<TabPanelFallback tab="split" />}>
          <SplitConstructorTab
            userData={userData}
            setUserData={setUserData}
            token={token}
            onSaveError={onSaveError}
            onDone={closeModal}
          />
        </Suspense>
      </SplitModalShell>
    ) : null;

  return (
    <div className="split-tab">
      <div className="split-tab__glow" aria-hidden="true" />
      <TrainingHero />
      <div className="split-view-switch-wrap">
        <div className="split-view-switch" role="group" aria-label="Разделы тренировки">
          <button
            type="button"
            className={`split-view-switch__btn${view === 'calculations' ? ' is-active' : ''}`}
            aria-pressed={view === 'calculations'}
            onClick={() => go('calculations')}>
            Расчёты
          </button>
          <button
            type="button"
            className={`split-view-switch__btn${view === 'breakdown' ? ' is-active' : ''}`}
            aria-pressed={view === 'breakdown'}
            onClick={() => go('breakdown')}>
            Калькулятор
          </button>
          <button
            type="button"
            className="split-view-switch__btn"
            onClick={openConstructorModal}>
            Конструктор
          </button>
        </div>
      </div>

      <div key={view} className={`training-page-view training-page-view--${direction}`}>
        <Suspense fallback={<TabPanelFallback tab="split" />}>
          {view === 'calculations' ? (
            <CalculationsPage
              userData={userData}
              onSelectMainCalculation={handleSelectMainCalculation}
              onSelectStandard={handleSelectStandard}
              onDeleteCalculation={handleDeleteCalculation}
              onOpenCalculation={openCalculationModal}
              onOpenConstructor={openConstructorModal}
            />
          ) : (
            <CalculatorTab {...calcProps} />
          )}
        </Suspense>
      </div>

      {calculationModal}
      {constructorModal}
    </div>
  );
}
