import test from 'node:test';
import assert from 'node:assert/strict';
import {blocksOfDay, withBlockSetMode} from '../packages/shared/src/data/split-blocks.ts';
import {createSplitFromPreset, getSplitPreset} from '../packages/shared/src/data/split-presets.ts';
import {withExercisePair} from '../packages/shared/src/data/split-pairs.ts';

const NOW = '2026-11-17T10:00:00.000Z';

function baseSplit() {
  return createSplitFromPreset(getSplitPreset('short-4plus2')!, {id: 'split-1', now: NOW});
}

test('blocksOfDay produces blocks for day', () => {
  const split = baseSplit();
  const blocks = blocksOfDay(split, 1);
  assert.ok(Array.isArray(blocks));
  assert.ok(blocks.length > 0);
  assert.ok(blocks.every(b => b.type === 'single' || b.type === 'pair'));
});

test('blocksOfDay groups a pair into one pair block', () => {
  const split = withExercisePair({split: baseSplit(), dayNumber: 1, a: 'deadlift', b: 'dips'});
  const blocks = blocksOfDay(split, 1);
  const pair = blocks.find(b => b.type === 'pair');
  assert.ok(pair, 'есть pair-блок');
  assert.deepEqual(pair!.exerciseKeys.sort(), ['deadlift', 'dips']);
});

test('blocksOfDay manual pairs: pairs first, singles after, calves last', () => {
  const split = withExercisePair({split: baseSplit(), dayNumber: 1, a: 'deadlift', b: 'dips'});
  const blocks = blocksOfDay(split, 1);
  assert.equal(blocks[0].type, 'pair');
  assert.deepEqual(blocks[0].exerciseKeys, ['deadlift', 'dips']);
  assert.equal(blocks[blocks.length - 1].id, 'single:seatedCalfRaise');
  const firstSingle = blocks.findIndex(b => b.type === 'single' && !b.exerciseKeys.includes('seatedCalfRaise'));
  const pairIdx = blocks.findIndex(b => b.type === 'pair');
  assert.ok(pairIdx < firstSingle);
});
test('blocksOfDay manual pairs: calf pair stays after main singles', () => {
  let split = withExercisePair({split: baseSplit(), dayNumber: 1, a: 'deadlift', b: 'dips'});
  split = withExercisePair({split, dayNumber: 1, a: 'seatedCalfRaise', b: 'lateralRaise'});
  const blocks = blocksOfDay(split, 1);
  assert.deepEqual(blocks.map(b => b.id), [
    'pair:deadlift+dips',
    'single:bench',
    'single:row',
    'pair:seatedCalfRaise+lateralRaise',
  ]);
});
test('withBlockSetMode writes setModes', () => {
  const split = baseSplit();
  const blocks = blocksOfDay(split, 1);
  const id = blocks[0].id;
  const next = withBlockSetMode(split, 1, id, 'pyramid');
  assert.equal(next.setModes?.[`1|${id}`]?.setMode, 'pyramid');
});

test('blocksOfDay applies setModes', () => {
  const split = baseSplit();
  const blocks = blocksOfDay(split, 1);
  const id = blocks[0].id;
  const next = withBlockSetMode(split, 1, id, 'pyramid');
  const applied = blocksOfDay(next, 1).find(b => b.id === id);
  assert.equal(applied?.setMode, 'pyramid');
});