import {EXERCISES} from '@training/shared/data/exercises';
import {calc1RM} from '@training/shared/utils/calc';
import type {UserData} from '../types';
import type {CalculationRequestPayload, CalculationSuccessResponse} from '@training/shared/types/billing';

export const API = '';

export const jwtName = '';
export const loadUser = async (_name: string, _token: string) => null;
export const apiAuth = async (_mode: string, _payload: {name: string; password: string}) => ({token: 'local', name: 'guest'});
export const loadFileWorkspace = async () => null;
export const analyzeFileWorkspace = async () => null;
export const analyzeSingleWorkspaceFile = async () => null;
export const getBillingStatus = async (_token: string) => ({premium: true, freeLimit: 999999, used: 0, remaining: 999999, price: 0, currency: 'RUB', pendingPayment: false});
export const createCheckout = async (_token: string) => ({transactionId: '', paymentUrl: ''});
export const getCalculationHistory = async (_token: string) => [];

export const saveUser = async (data: UserData, _token: string) => {
  if (typeof localStorage !== 'undefined' && data?.name) {
    try {
      localStorage.setItem(`gym_user_data_${data.name}`, JSON.stringify(data));
    } catch {
      // ignore
    }
  }
  return {ok: true};
};

function roundOneRm(value: number): number {
  return Math.round(value * 10) / 10;
}

export const calculate = async (payload: CalculationRequestPayload, _token: string): Promise<CalculationSuccessResponse> => {
  const config = EXERCISES[payload.exerciseKey];
  const testWeight =
    config?.usesBodyWeight || config?.isPullup
      ? (payload.testBodyWeight ?? 0) + (payload.testExtraWeight ?? 0)
      : (payload.testWeight ?? 0);
  const oneRM = roundOneRm(calc1RM(testWeight, payload.testReps));
  return {
    exerciseKey: payload.exerciseKey,
    testWeight: payload.testWeight ?? testWeight,
    testReps: payload.testReps,
    oneRM,
    date: new Date().toISOString(),
    ...(payload.testBodyWeight !== undefined ? {bodyWeight: payload.testBodyWeight} : {}),
  };
};