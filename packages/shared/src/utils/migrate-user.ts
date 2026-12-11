import type {
  Block,
  CustomSplit,
  SavedExercise,
  SplitDayNumber,
  UserData,
  SetMode,
  ClusterConfig,
} from '../types/index.ts';
import type {SplitCalculation} from '../types/index.ts';
import {createSplitFromPreset, getSplitPreset} from '../data/split-presets.ts';
import {splitExerciseKeys} from './split-weight-readiness.ts';

function blocksToSetModes(split: CustomSplit): CustomSplit['setModes'] | undefined {
  if (!split.blocksByDay) return split.setModes;
  const out: NonNullable<CustomSplit['setModes']> = {...(split.setModes ?? {})};
  for (const [dayStr, blocks] of Object.entries(split.blocksByDay)) {
    const day = Number(dayStr) as SplitDayNumber;
    if (!Array.isArray(blocks)) continue;
    for (const block of blocks as Block[]) {
      if (!block || block.setMode === 'linear' || !block.setMode) continue;
      const keys = block.exerciseKeys ?? [];
      const id = block.type === 'pair' && keys.length >= 2
        ? `pair:${keys[0]}+${keys[1]}`
        : `single:${keys[0]}`;
      const entry: {setMode: SetMode; cluster?: ClusterConfig} = {setMode: block.setMode};
      if (block.cluster) entry.cluster = block.cluster;
      out[`${day}|${id}`] = entry;
    }
  }
  return Object.keys(out).length ? out : undefined;
}

export function migrateUserData(u: UserData): UserData {
  const splits = u.splits ?? [];
  if (splits.length > 0 && splits.every(s => Array.isArray(s.oneRMs))) {
    // уже мигрировано; всё равно почистим старые поля ниже
  } else {
    // миграция
  }

  const calcs = (u as {splitCalculations?: SplitCalculation[]}).splitCalculations ?? [];
  const hasMigrationNeeded = splits.length === 0 || !splits.every(s => Array.isArray(s.oneRMs));

  let nextSplits = splits;
  if (hasMigrationNeeded) {
    const calcBySplit = new Map<string, SplitCalculation>();
    for (const c of calcs) {
      const sid = (c as {splitId?: string}).splitId ?? c.split.id;
      if (!calcBySplit.has(sid)) calcBySplit.set(sid, c);
    }

    if (splits.length === 0 && calcBySplit.size > 0) {
      nextSplits = [...calcBySplit.values()].map(c => {
        const base = c.split as CustomSplit;
        const keys = splitExerciseKeys(base);
        const pool = c.exercises ?? [];
        const migrated: CustomSplit = {
          ...base,
          oneRMs: pool.filter((e: SavedExercise) => keys.includes(e.exerciseKey)),
          setModes: blocksToSetModes(base) ?? base.setModes,
        };
        delete (migrated as {profileId?: unknown}).profileId;
        delete (migrated as {blocksByDay?: unknown}).blocksByDay;
        delete (migrated as {schemaVersion?: unknown}).schemaVersion;
        delete (migrated as {weightMode?: unknown}).weightMode;
        delete (migrated as {fixedWeights?: unknown}).fixedWeights;
        delete (migrated as {completedWeeks?: unknown}).completedWeeks;
        delete (migrated as {varyIntensity?: unknown}).varyIntensity;
        delete (migrated as {legExercises?: unknown}).legExercises;
        delete (migrated as {exerciseDayOverrides?: unknown}).exerciseDayOverrides;
        delete (migrated as {excludedExercisesByDay?: unknown}).excludedExercisesByDay;
        return migrated;
      });
    } else {
      nextSplits = splits.map(s => {
      const calc = calcBySplit.get(s.id);
      const base = (calc?.split ?? s) as CustomSplit;
      const keys = splitExerciseKeys(base);
      const pool =
        calc?.exercises ??
        ((u as {exercisesByProfileId?: Record<string, SavedExercise[]>}).exercisesByProfileId?.[
          (s as {profileId?: string}).profileId ?? ''
        ]) ??
        (u as {exercises?: SavedExercise[]}).exercises ??
        [];
      const migrated: CustomSplit = {
        ...base,
        oneRMs: pool.filter((e: SavedExercise) => keys.includes(e.exerciseKey)),
        setModes: blocksToSetModes(base) ?? base.setModes,
      };
      // удалить старые поля
      delete (migrated as {profileId?: unknown}).profileId;
      delete (migrated as {blocksByDay?: unknown}).blocksByDay;
      delete (migrated as {schemaVersion?: unknown}).schemaVersion;
      delete (migrated as {weightMode?: unknown}).weightMode;
      delete (migrated as {fixedWeights?: unknown}).fixedWeights;
      delete (migrated as {completedWeeks?: unknown}).completedWeeks;
      delete (migrated as {varyIntensity?: unknown}).varyIntensity;
      delete (migrated as {legExercises?: unknown}).legExercises;
      delete (migrated as {exerciseDayOverrides?: unknown}).exerciseDayOverrides;
      delete (migrated as {excludedExercisesByDay?: unknown}).excludedExercisesByDay;
      return migrated;
    });

    if (nextSplits.length === 0) {
      const preset = getSplitPreset('standard');
      if (preset) {
        nextSplits = [{...createSplitFromPreset(preset), oneRMs: []}];
      } else {
        nextSplits = [];
      }
    }
    }
  } else {
    // уже мигрировано: почистить старые поля
    nextSplits = splits.map(s => {
      const c = {...s};
      delete (c as {profileId?: unknown}).profileId;
      delete (c as {blocksByDay?: unknown}).blocksByDay;
      delete (c as {schemaVersion?: unknown}).schemaVersion;
      delete (c as {weightMode?: unknown}).weightMode;
      delete (c as {fixedWeights?: unknown}).fixedWeights;
      delete (c as {completedWeeks?: unknown}).completedWeeks;
      return c;
    });
  }

  const active = nextSplits.find(s => s.id === u.activeSplitId) ?? nextSplits[0];
  const rest = {...u} as Record<string, unknown>;
  delete rest.splitCalculations;
  delete rest.profiles;
  delete rest.activeProfileId;
  delete rest.exercisesByProfileId;
  delete rest.activeSplitCalculationId;

  const result: UserData = {
    ...(rest as unknown as UserData),
    splits: nextSplits,
    activeSplitId: active ? active.id : (u.activeSplitId ?? null),
  };
  if (u.learningProgress) result.learningProgress = u.learningProgress;
  return result;
}