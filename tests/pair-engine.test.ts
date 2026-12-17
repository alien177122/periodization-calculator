import test from 'node:test';
import assert from 'node:assert/strict';
import {verdictPair, suggestPartners, autoPairDay, orderDayBlocks, isCalfExercise} from '../packages/shared/src/utils/pair-engine.ts';

test('verdictPair: same muscle group -> not ok', () => {
  const v = verdictPair('bench', 'dbPress');
  assert.equal(v.ok, false);
  assert.match(v.reason ?? '', /Обе на chest/);
});

test('verdictPair: deadlift + dips -> ok', () => {
  const v = verdictPair('deadlift', 'dips');
  assert.equal(v.ok, true);
});

test('verdictPair: deadlift + row -> not ok (spinal)', () => {
  const v = verdictPair('deadlift', 'row');
  assert.equal(v.ok, false);
  assert.match(v.reason ?? '', /поясницу/);
});

test('verdictPair: deadlift + pullUp -> ok with grip warning', () => {
  const v = verdictPair('deadlift', 'pullUp');
  assert.equal(v.ok, true);
  assert.ok(v.warn);
});

test('autoPairDay: [deadlift,dips,legPress,row] -> two pairs', () => {
  const blocks = autoPairDay(['deadlift', 'dips', 'legPress', 'row']);
  assert.equal(blocks.length, 2);
  assert.equal(blocks[0].type, 'pair');
  assert.deepEqual(blocks[0].exerciseKeys, ['deadlift', 'dips']);
  assert.equal(blocks[1].type, 'pair');
  assert.deepEqual(blocks[1].exerciseKeys, ['legPress', 'row']);
});

test('autoPairDay: single exercise -> single block', () => {
  const blocks = autoPairDay(['bench']);
  assert.equal(blocks.length, 1);
  assert.equal(blocks[0].type, 'single');
  assert.deepEqual(blocks[0].exerciseKeys, ['bench']);
});
test('autoPairDay: pairs come before singles', () => {
  const blocks = autoPairDay(['curl', 'bench', 'squat']);
  assert.deepEqual(blocks.map(b => b.id), ['pair:squat+bench', 'single:curl']);
});
test('autoPairDay: calves stay last as single when no partner', () => {
  const blocks = autoPairDay(['seatedCalfRaise', 'squat', 'bench']);
  assert.deepEqual(blocks.map(b => b.id), ['pair:squat+bench', 'single:seatedCalfRaise']);
});
test('autoPairDay: calves pair with accessory upper and stay last', () => {
  const blocks = autoPairDay(['seatedCalfRaise', 'squat', 'bench', 'lateralRaise']);
  assert.deepEqual(blocks.map(b => b.id), [
    'pair:squat+bench',
    'pair:seatedCalfRaise+lateralRaise',
  ]);
});
test('autoPairDay: max matching keeps two pairs when deadlift cannot pair with row', () => {
  const blocks = autoPairDay(['squat', 'deadlift', 'bench', 'row']);
  assert.equal(blocks.length, 2);
  assert.ok(blocks.every(b => b.type === 'pair'));
  const pairKeys = blocks.flatMap(b => b.exerciseKeys).sort();
  assert.deepEqual(pairKeys, ['bench', 'deadlift', 'row', 'squat']);
  // Тяжёлый низ в каждой связке, вертикальная тяга не с парной поясницей.
  assert.ok(blocks.every(b => b.exerciseKeys.some(k => k === 'squat' || k === 'deadlift')));
  assert.ok(!blocks.some(b => b.id === 'pair:deadlift+row'));
});
test('autoPairDay: heavy lower pairs with compound upper, calves get accessory', () => {
  const blocks = autoPairDay(['squat', 'dbPress', 'curl', 'seatedCalfRaise']);
  assert.deepEqual(blocks.map(b => b.id), [
    'pair:squat+dbPress',
    'pair:seatedCalfRaise+curl',
  ]);
});
test('autoPairDay: duplicate keys do not duplicate blocks', () => {
  const blocks = autoPairDay(['squat', 'squat', 'bench']);
  assert.deepEqual(blocks.map(b => b.id), ['pair:squat+bench']);
});
test('autoPairDay: calves alone after single lower', () => {
  const blocks = autoPairDay(['seatedCalfRaise', 'squat']);
  assert.deepEqual(blocks.map(b => b.id), ['single:squat', 'single:seatedCalfRaise']);
});
test('autoPairDay: calves pair with upper after deadlift single', () => {
  const blocks = autoPairDay(['deadlift', 'row', 'seatedCalfRaise']);
  assert.deepEqual(blocks.map(b => b.id), ['single:deadlift', 'pair:seatedCalfRaise+row']);
});
test('autoPairDay: calves pair with leftover accessory after main pairs', () => {
  const blocks = autoPairDay(['squat', 'bench', 'curl', 'seatedCalfRaise']);
  assert.deepEqual(blocks.map(b => b.id), [
    'pair:squat+bench',
    'pair:seatedCalfRaise+curl',
  ]);
});
test('orderDayBlocks: main pairs -> main singles -> calf pairs -> calf singles', () => {
  const blocks = orderDayBlocks(
    [
      {id: 'pair:seatedCalfRaise+lateralRaise', type: 'pair', exerciseKeys: ['seatedCalfRaise', 'lateralRaise'], setMode: 'linear'},
      {id: 'pair:squat+bench', type: 'pair', exerciseKeys: ['squat', 'bench'], setMode: 'linear'},
    ],
    [
      {id: 'single:seatedCalfRaise', type: 'single', exerciseKeys: ['seatedCalfRaise'], setMode: 'linear'},
      {id: 'single:row', type: 'single', exerciseKeys: ['row'], setMode: 'linear'},
    ],
  );
  assert.deepEqual(blocks.map(b => b.id), [
    'pair:squat+bench',
    'single:row',
    'pair:seatedCalfRaise+lateralRaise',
    'single:seatedCalfRaise',
  ]);
});
test('isCalfExercise detects calves by key and name', () => {
  assert.equal(isCalfExercise('seatedCalfRaise'), true);
  assert.equal(isCalfExercise('squat'), false);
});
test('suggestPartners prefers accessory partner for calves', () => {
  const partners = suggestPartners('seatedCalfRaise', ['squat', 'bench', 'curl', 'lateralRaise']);
  assert.equal(partners[0], 'lateralRaise');
  assert.ok(!partners.includes('squat'));
});
test('suggestPartners puts calf accessories before compound uppers', () => {
  const partners = suggestPartners('seatedCalfRaise', ['bench', 'dbPress', 'curl']);
  assert.deepEqual(partners, ['curl', 'dbPress', 'bench']);
});

test('suggestPartners returns up to 3', () => {
  const partners = suggestPartners('deadlift', ['dips', 'bench', 'row', 'ohp', 'legPress']);
  assert.ok(partners.length <= 3);
  assert.ok(!partners.includes('deadlift'));
  assert.ok(!partners.includes('row')); // spinal conflict
});