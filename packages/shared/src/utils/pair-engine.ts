/**
 * Движок автопар (Фаза 2 плана training-minimal-plan).
 *
 * Чистые функции: verdictPair, suggestPartners, autoPairDay.
 * Использует CATALOG_EXERCISES (primaryMuscle) + простые эвристики.
 *
 * Правила сборки дня:
 * - Связки идут первыми, одиночные упражнения — после основных связок.
 * - Икры — подсобка и всегда стоят последними. В связке икры соединяются
 *   с упражнением верха (после приседаний/становой можно почти с любым).
 * - Внутри связки — два разных упражнения (две станции); одна и та же
 *   станция/оборудование может повторяться в других связках тренировки,
 *   потому что связки выполняются последовательно.
 * - Тяжёлые базовые упражнения подбираются раньше подсобки.
 */
import {CATALOG_EXERCISES} from '../data/exercises.ts';
import type {Block} from '../types/index.ts';
export interface PairVerdict {
  ok: boolean;
  reason?: string;
  warn?: string;
}
/** Порядок приоритета типов: база A → B → C → изоляция D. */
const TYPE_ORDER: Record<string, number> = {A: 0, B: 1, C: 2, D: 3};
/** Ключи икроножных упражнений (икры — всегда подсобка в конце дня). */
const CALF_KEYS = new Set(['seatedCalfRaise']);
/** Икроножное упражнение? Проверяем и ключ, и название для новых упражнений. */
export function isCalfExercise(key: string): boolean {
  if (CALF_KEYS.has(key)) return true;
  const name = CATALOG_EXERCISES[key]?.name ?? '';
  return /икр/i.test(name);
}
function typeRank(key: string): number {
  const type = CATALOG_EXERCISES[key]?.type;
  if (!type || !(type in TYPE_ORDER)) return 4;
  return TYPE_ORDER[type];
}
function sortByPriority(keys: string[]): string[] {
  return [...keys].sort((a, b) => typeRank(a) - typeRank(b));
}
/** Тяжёлая осевая нагрузка на поясницу (становая, тяга в наклоне). */
export function isSpinalLoad(key: string): boolean {
  return key === 'deadlift' || key === 'row';
}
/** Тяжёлый хват (становая, подтягивания, тяга). */
export function gripHeavy(key: string): boolean {
  return key === 'deadlift' || key === 'pullUp' || key === 'row';
}
/** Вердикт пары: можно ли связать два упражнения. */
export function verdictPair(a: string, b: string): PairVerdict {
  const A = CATALOG_EXERCISES[a];
  const B = CATALOG_EXERCISES[b];
  if (!A || !B) return {ok: false, reason: 'нет в каталоге'};
  if (a === b) return {ok: false, reason: 'одно и то же упражнение'};
  if (A.primaryMuscle === B.primaryMuscle)
    return {ok: false, reason: `Обе на ${A.primaryMuscle} — не отдыхают друг друга`};
  if (isSpinalLoad(a) && isSpinalLoad(b))
    return {ok: false, reason: 'Обе грузят поясницу — замени тягу на вариант с упором'};
  if (gripHeavy(a) && gripHeavy(b))
    return {ok: true, warn: 'Хват устанет в обоих — следи за кистями'};
  return {ok: true};
}
/** Приоритет верх/низ: разная группа + верх/низ. */
function isLower(key: string): boolean {
  const cfg = CATALOG_EXERCISES[key];
  return cfg?.primaryMuscle === 'legs';
}
/** Автоподбор партнёров для упражнения a из списка dayKeys (до 3). */
export function suggestPartners(a: string, dayKeys: string[]): string[] {
  const aCfg = CATALOG_EXERCISES[a];
  if (!aCfg) return [];
  const aIsCalf = isCalfExercise(a);
  const candidates = dayKeys.filter(k => k !== a && CATALOG_EXERCISES[k]);
  const scored = candidates.map(b => {
    const v = verdictPair(a, b);
    if (!v.ok) return null;
    const bCfg = CATALOG_EXERCISES[b]!;
    let score = 0;
    // разная группа мышц
    if (bCfg.primaryMuscle !== aCfg.primaryMuscle) score += 2;
    // верх/низ предпочтительнее
    if (isLower(a) !== isLower(b)) score += 3;
    if (aIsCalf) {
      // Икры — подсобка: в пару лучше лёгкая подсобка (махи, бицепс), чем база.
      score += bCfg.type === 'A' ? -1 : 2 + typeRank(b) * 0.5;
    } else if (aCfg.type === 'A' && !isCalfExercise(b) && bCfg.type === 'A') {
      // Тяжёлая база хорошо чередуется с другой базой.
      score += 1;
    }
    // предупреждение снижает приоритет
    if (v.warn) score -= 1;
    return {key: b, score};
  }).filter(Boolean) as {key: string; score: number}[];
  scored.sort((x, y) => y.score - x.score);
  return scored.slice(0, 3).map(s => s.key);
}
function pairBlock(a: string, b: string): Block {
  return {
    id: `pair:${a}+${b}`,
    type: 'pair',
    exerciseKeys: [a, b],
    setMode: 'linear',
  };
}
function singleBlock(key: string): Block {
  return {
    id: `single:${key}`,
    type: 'single',
    exerciseKeys: [key],
    setMode: 'linear',
  };
}
function isCalfBlock(block: Block): boolean {
  return block.exerciseKeys.some(isCalfExercise);
}
/**
 * Порядок блоков дня: основные связки → одиночные основные упражнения →
 * связки с икрами → одиночные икры. Икры всегда последние.
 */
export function orderDayBlocks(pairs: Block[], singles: Block[]): Block[] {
  return [
    ...pairs.filter(block => !isCalfBlock(block)),
    ...singles.filter(block => !isCalfBlock(block)),
    ...pairs.filter(isCalfBlock),
    ...singles.filter(isCalfBlock),
  ];
}
/**
 * Автосборка дня: тяжёлый низ + верх первыми связками, затем остальные
 * совместимые пары, затем одиночные; икры — последними (в паре с верхом,
 * если есть свободный партнёр, иначе одиночным упражнением).
 */
export function autoPairDay(keys: string[]): Block[] {
  const valid = keys.filter(k => CATALOG_EXERCISES[k]);
  if (valid.length === 0) return [];
  const calves = valid.filter(isCalfExercise);
  const main = valid.filter(k => !isCalfExercise(k));
  const lowers = sortByPriority(main.filter(isLower));
  const uppers = sortByPriority(main.filter(k => !isLower(k)));
  const mainPairs: [string, string][] = [];
  const used = new Set<string>();
  // 1. База: низ + верх, тяжёлые раньше; в паре — две разные станции.
  const uppersLeft = [...uppers];
  for (const lower of lowers) {
    const partnerIndex = uppersLeft.findIndex(upper => verdictPair(lower, upper).ok);
    if (partnerIndex === -1) continue;
    const upper = uppersLeft[partnerIndex];
    uppersLeft.splice(partnerIndex, 1);
    mainPairs.push([lower, upper]);
    used.add(lower);
    used.add(upper);
  }
  // 2. Оставшиеся основные упражнения тоже связываем, если совместимы
  //    (например, два упражнения верха, когда низ уже в связках).
  const leftovers = sortByPriority(main.filter(k => !used.has(k)));
  for (let i = 0; i < leftovers.length; i += 1) {
    const a = leftovers[i];
    if (used.has(a)) continue;
    for (let j = i + 1; j < leftovers.length; j += 1) {
      const b = leftovers[j];
      if (used.has(b) || !verdictPair(a, b).ok) continue;
      mainPairs.push([a, b]);
      used.add(a);
      used.add(b);
      break;
    }
  }
  // 3. Икры — подсобка в конце: если остался свободный верх, связываем
  //    с ним (предпочитая лёгкую подсобку), иначе оставляем одиночными.
  const calfPairs: [string, string][] = [];
  for (const calf of calves) {
    const candidates = main
      .filter(k => !used.has(k) && !isLower(k) && verdictPair(calf, k).ok)
      .sort((a, b) => typeRank(b) - typeRank(a));
    const partner = candidates[0];
    if (partner) {
      used.add(calf);
      used.add(partner);
      calfPairs.push([calf, partner]);
    }
  }
  const pairs: Block[] = [
    ...mainPairs.map(([a, b]) => pairBlock(a, b)),
    ...calfPairs.map(([a, b]) => pairBlock(a, b)),
  ];
  const singles: Block[] = [
    ...sortByPriority(main.filter(k => !used.has(k))).map(singleBlock),
    ...calves.filter(k => !used.has(k)).map(singleBlock),
  ];
  return orderDayBlocks(pairs, singles);
}
