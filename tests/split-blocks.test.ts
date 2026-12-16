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