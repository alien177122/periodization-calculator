import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STANDARD_SPLIT_ID,
  applyCalculationSplitChange,
  applyStandardSplitChange,
  buildStandardSplit,
  deleteCalculation,
  firstIncompleteWeek,
  resolveStandardSplit,
  selectMainCalculation,
  selectStandardCalculation,
} from '../packages/shared/src/utils/split-tab-state.ts';
import {applyToggleCompletedWeek} from '../packages/shared/src/utils/split-progress.ts';
import type {CustomSplit, SplitCalculation, UserData} from '../packages/shared/src/types/index.ts';

const NOW = '2026-12-16T10:00:00.000Z';

function makeUser(overrides: Partial<UserData> = {}): UserData {
  return {name: 'tester', exercises: [], ...overrides};
}

function makeSplit(id: string, extra: Partial<CustomSplit> = {}): CustomSplit {
  const base = buildStandardSplit(NOW);
  return {...base, id, name: `Split ${id}`, ...extra};
}

function makeCalculation(id: string, split: CustomSplit): SplitCalculation {
  return {
    id,
    splitId: split.id,
    calculatedAt: NOW,
    split,
    exercises: [{exerciseKey: 'bench', testWeight: 80, testReps: 6, oneRM: 96}],
  };
}

test('buildStandardSplit uses stable id and name', () => {
  const split = buildStandardSplit(NOW);
  assert.equal(split.id, STANDARD_SPLIT_ID);
  assert.equal(split.name, 'Стандартный расчёт');
  assert.equal(split.days.length, 3);
});

test('resolveStandardSplit returns stored standard split with progress', () => {
  const stored = makeSplit(STANDARD_SPLIT_ID, {completedWeeks: [0]});
  const user = makeUser({splits: [stored]});
  assert.equal(resolveStandardSplit(user, NOW).completedWeeks?.[0], 0);
});

test('applyStandardSplitChange persists progress under the standard id', () => {
  const other = makeSplit('other');
  const user = makeUser({splits: [other]});
  const next = {...buildStandardSplit(NOW), id: 'alien-id', completedWeeks: [0, 1]};
  const updated = applyStandardSplitChange(user, next);
  const standard = updated.splits?.find(split => split.id === STANDARD_SPLIT_ID);
  assert.ok(standard);
  assert.deepEqual(standard!.completedWeeks, [0, 1]);
  assert.ok(updated.splits?.some(split => split.id === 'other'));
});

test('selectStandardCalculation sets standard as main and stores it', () => {
  const user = makeUser({
    activeSplitId: 'calc-split',
    activeSplitCalculationId: 'calc-1',
    splits: [makeSplit('calc-split')],
  });
  const updated = selectStandardCalculation(user);
  assert.equal(updated.activeSplitCalculationId, null);
  assert.equal(updated.activeSplitId, STANDARD_SPLIT_ID);
  assert.ok(updated.splits?.some(split => split.id === STANDARD_SPLIT_ID));
});

test('selectMainCalculation makes a saved calculation main', () => {
  const split = makeSplit('split-of-calc');
  const calc = makeCalculation('calc-1', split);
  const user = makeUser({splitCalculations: [calc]});
  const updated = selectMainCalculation(user, 'calc-1');
  assert.ok(updated);
  assert.equal(updated!.activeSplitCalculationId, 'calc-1');
  assert.equal(updated!.activeSplitId, 'split-of-calc');
  assert.ok(updated!.splits?.some(entry => entry.id === 'split-of-calc'));
  assert.equal(selectMainCalculation(user, 'missing'), null);
});

test('applyCalculationSplitChange matches split copy by split id, not calculation id', () => {
  const split = makeSplit('split-of-calc');
  const calc = makeCalculation('calc-1', split);
  const user = makeUser({
    splits: [split],
    splitCalculations: [calc],
    activeSplitCalculationId: 'calc-1',
    activeSplitId: split.id,
  });

  const next = applyToggleCompletedWeek(split, 0);
  const updated = applyCalculationSplitChange(user, 'calc-1', next);

  assert.deepEqual(updated.splitCalculations?.[0]?.split.completedWeeks, [0]);
  assert.deepEqual(
    updated.splits?.find(entry => entry.id === 'split-of-calc')?.completedWeeks,
    [0],
  );
  assert.equal(updated.activeSplitId, 'split-of-calc');
});

test('applyCalculationSplitChange keeps non-active calculations out of splits list', () => {
  const split = makeSplit('split-of-calc');
  const calc = makeCalculation('calc-1', split);
  const user = makeUser({splitCalculations: [calc]});
  const updated = applyCalculationSplitChange(user, 'calc-1', applyToggleCompletedWeek(split, 0));
  assert.deepEqual(updated.splitCalculations?.[0]?.split.completedWeeks, [0]);
  assert.equal(updated.splits, undefined);
});

test('firstIncompleteWeek skips completed weeks and clamps to week 8', () => {
  const fresh = buildStandardSplit(NOW);
  assert.equal(firstIncompleteWeek(fresh), 0);

  let split = fresh;
  for (let week = 0; week < 3; week += 1) split = applyToggleCompletedWeek(split, week);
  assert.equal(firstIncompleteWeek(split), 3);

  for (let week = 3; week < 8; week += 1) split = applyToggleCompletedWeek(split, week);
  assert.equal(firstIncompleteWeek(split), 7);
});

test('deleteCalculation clears active id and removes its split copy', () => {
  const split = makeSplit('split-of-calc');
  const calc = makeCalculation('calc-1', split);
  const user = makeUser({
    splits: [split],
    splitCalculations: [calc],
    activeSplitCalculationId: 'calc-1',
    activeSplitId: split.id,
  });
  const updated = deleteCalculation(user, 'calc-1');
  assert.equal(updated.splitCalculations?.length, 0);
  assert.equal(updated.activeSplitCalculationId, null);
  assert.equal(updated.activeSplitId, STANDARD_SPLIT_ID);
  assert.ok(updated.splits?.some(entry => entry.id === STANDARD_SPLIT_ID));
  assert.ok(!updated.splits?.some(entry => entry.id === 'split-of-calc'));

  const otherActive = deleteCalculation(
    makeUser({splitCalculations: [calc], activeSplitCalculationId: 'other'}),
    'calc-1',
  );
  assert.equal(otherActive.activeSplitCalculationId, 'other');
  assert.equal(otherActive.activeSplitId, undefined);
});

test('deleteCalculation keeps a split that is still referenced by another calculation', () => {
  const split = makeSplit('split-of-calc');
  const calcA = makeCalculation('calc-a', split);
  const calcB = makeCalculation('calc-b', split);
  const user = makeUser({
    splits: [split],
    splitCalculations: [calcA, calcB],
    activeSplitCalculationId: 'calc-a',
  });
  const updated = deleteCalculation(user, 'calc-a');
  assert.equal(updated.splitCalculations?.length, 1);
  assert.ok(updated.splits?.some(entry => entry.id === 'split-of-calc'));
});
