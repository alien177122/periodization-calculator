import type {Block, CustomSplit, SetMode, ClusterConfig, SplitDayNumber} from '../types/index.ts';
import {pairsForDay} from './split-pairs.ts';
import {autoPairDay, orderDayBlocks} from '../utils/pair-engine.ts';
import {exerciseKeysForDay} from '../utils/split-constructor.ts';

/** Единственный источник блоков дня. id: `pair:a+b` | `single:k`. */
export function blocksOfDay(split: CustomSplit, day: SplitDayNumber): Block[] {
  const keys = exerciseKeysForDay(split, day);
  const manual = pairsForDay(split, day);
  let base: Block[];
  if (manual.length > 0) {
    const used = new Set<string>();
    const pairs: Block[] = [];
    const singles: Block[] = [];
    for (const k of keys) {
      if (used.has(k)) continue;
      const p = manual.find(x => (x.a === k || x.b === k) && keys.includes(x.a) && keys.includes(x.b));
      if (p) {
        used.add(p.a); used.add(p.b);
        pairs.push({id: `pair:${p.a}+${p.b}`, type: 'pair', exerciseKeys: [p.a, p.b],
                    restHintSec: p.restAfterA, setMode: 'linear'});
      } else {
        used.add(k);
        singles.push({id: `single:${k}`, type: 'single', exerciseKeys: [k], setMode: 'linear'});
      }
    }
    // Связки всегда идут первыми, икры — последними.
    base = orderDayBlocks(pairs, singles);
  } else {
    base = autoPairDay(keys);
  }
  return base.map(b => ({...b, ...(split.setModes?.[`${day}|${b.id}`] ?? {})}));
}

export function withBlockSetMode(
  split: CustomSplit, day: SplitDayNumber, blockId: string,
  setMode: SetMode, cluster?: ClusterConfig,
): CustomSplit {
  return {
    ...split,
    setModes: {...split.setModes, [`${day}|${blockId}`]: {setMode, ...(cluster ? {cluster} : {})}},
    updatedAt: new Date().toISOString(),
  };
}