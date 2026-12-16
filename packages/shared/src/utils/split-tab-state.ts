import type {CustomSplit, UserData} from '../types/index.ts';
import {
  createSplitFromPreset,
  getSplitPreset,
  PROGRAM_SPLIT_PRESET_ID,
  STANDARD_SPLIT_PRESET_ID,
} from '../data/split-presets.ts';
import {isWeekEffectivelyDone} from './split-progress.ts';

/** Стабильный id «Стандартного расчёта» в userData.splits. */
export const STANDARD_SPLIT_ID = 'program-default-split';
export const STANDARD_SPLIT_NAME = 'Стандартный расчёт';
export const WEEKS_IN_PROGRAM = 8;

export function buildStandardSplit(now?: string): CustomSplit {
  const preset =
    getSplitPreset(PROGRAM_SPLIT_PRESET_ID) ?? getSplitPreset(STANDARD_SPLIT_PRESET_ID);
  if (!preset) throw new Error('Standard split preset is missing');
  return createSplitFromPreset(preset, {id: STANDARD_SPLIT_ID, name: STANDARD_SPLIT_NAME, now});
}

/** Сохранённый стандартный сплит (с прогрессом) или свежий из пресета. */
export function resolveStandardSplit(userData: UserData, now?: string): CustomSplit {
  const stored = (userData.splits ?? []).find(split => split.id === STANDARD_SPLIT_ID);
  return stored ?? buildStandardSplit(now);
}

/** Первая невыполненная неделя — стартовая точка модалки расчёта. */
export function firstIncompleteWeek(split: CustomSplit): number {
  for (let week = 0; week < WEEKS_IN_PROGRAM; week += 1) {
    if (!isWeekEffectivelyDone(split, week)) return week;
  }
  return WEEKS_IN_PROGRAM - 1;
}

function upsertSplit(splits: CustomSplit[] | undefined, split: CustomSplit): CustomSplit[] {
  const list = splits ?? [];
  return list.some(entry => entry.id === split.id)
    ? list.map(entry => (entry.id === split.id ? split : entry))
    : [...list, split];
}

/** Прогресс/режимы стандартного расчёта сохраняются в userData.splits. */
export function applyStandardSplitChange(userData: UserData, next: CustomSplit): UserData {
  const standard: CustomSplit = {...next, id: STANDARD_SPLIT_ID};
  return {...userData, splits: upsertSplit(userData.splits, standard)};
}

export function selectStandardCalculation(userData: UserData): UserData {
  const standard = resolveStandardSplit(userData);
  return {
    ...userData,
    splits: upsertSplit(userData.splits, standard),
    activeSplitId: STANDARD_SPLIT_ID,
    activeSplitCalculationId: null,
  };
}

/** Делает сохранённый расчёт главным; null — расчёт не найден. */
export function selectMainCalculation(userData: UserData, id: string): UserData | null {
  const calculation = (userData.splitCalculations ?? []).find(entry => entry.id === id);
  if (!calculation) return null;

  const nextSplit = calculation.split;
  return {
    ...userData,
    splits: upsertSplit(userData.splits, nextSplit),
    activeSplitId: nextSplit.id,
    activeSplitCalculationId: calculation.id,
  };
}

/**
 * Обновляет прогресс/режимы расчёта. Важно: id расчёта (calculation.id) и id
 * сплита (calculation.split.id / splitId) различаются, поэтому копия в splits
 * ищется по id обновлённого сплита, а не по id расчёта.
 */
export function applyCalculationSplitChange(
  userData: UserData,
  calcId: string,
  next: CustomSplit,
): UserData {
  const isActive = userData.activeSplitCalculationId === calcId;
  const hasSplitCopy = (userData.splits ?? []).some(entry => entry.id === next.id);
  const splits = isActive || hasSplitCopy ? upsertSplit(userData.splits, next) : userData.splits;

  return {
    ...userData,
    splitCalculations: (userData.splitCalculations ?? []).map(entry =>
      entry.id === calcId ? {...entry, split: next} : entry,
    ),
    splits,
    ...(isActive ? {activeSplitId: next.id} : {}),
  };
}

export function deleteCalculation(userData: UserData, id: string): UserData {
  const removed = (userData.splitCalculations ?? []).find(entry => entry.id === id);
  const wasActive = userData.activeSplitCalculationId === id;
  const splitCalculations = (userData.splitCalculations ?? []).filter(entry => entry.id !== id);
  const removedSplitId = removed ? (removed.splitId ?? removed.split.id) : null;
  const splitStillUsed =
    removedSplitId !== null &&
    splitCalculations.some(entry => (entry.splitId ?? entry.split.id) === removedSplitId);
  const splits =
    removedSplitId && !splitStillUsed
      ? (userData.splits ?? []).filter(split => split.id !== removedSplitId)
      : userData.splits;

  const next: UserData = {
    ...userData,
    splitCalculations,
    splits,
    activeSplitCalculationId: wasActive ? null : userData.activeSplitCalculationId,
  };
  // Удалили главный расчёт — главным снова становится стандартный.
  return wasActive ? selectStandardCalculation(next) : next;
}
