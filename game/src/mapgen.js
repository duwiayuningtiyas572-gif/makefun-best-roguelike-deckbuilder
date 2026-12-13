// Map generation: 5 rows of 3 rooms plus a boss room. Row types are fixed
// in order so every run visits every system — battle, choice, shop, elite,
// rest — then the boss. Nodes in a row are all reachable from any node in
// the previous row; the map screen draws the road between them.
import { sampleN } from './rng.js';
const ROW_TYPES = [
  ['battle', 'battle', 'event'],
  ['battle', 'event', 'battle'],
  ['shop', 'battle', 'shop'],
  ['elite', 'battle', 'elite'],
  ['rest', 'shop', 'rest'],
];
export function generateMap(rng) {
  const rows = [];
  for (let r = 0; r < ROW_TYPES.length; r++) {
    const types = sampleN(rng, ROW_TYPES[r], 3);
    rows.push(types.map((type, c) => ({ id: `r${r}c${c}`, row: r, col: c, type, done: false })));
  }
  rows.push([{ id: 'boss', row: 5, col: 1, type: 'boss', done: false }]);
  return { rows, currentRow: -1 };
}
export function availableNodes(run) {
  const next = run.map.currentRow + 1;
  if (next >= run.map.rows.length) return [];
  return run.map.rows[next];
}
export function nodeById(run, id) {
  for (const row of run.map.rows) for (const n of row) if (n.id === id) return n;
  return null;
}
export function markNode(run, id) {
  const n = nodeById(run, id);
  if (n) { n.done = true; run.map.currentRow = n.row; run.nodeId = id; }
}
