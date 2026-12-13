// Run state: everything a run owns — HP, gold, deck, relics, potions, map
// position and run statistics. A fresh run is built from a seed; the same
// seed always builds the same map, the same drafts and the same fights.
import { makeRng, hashSeed, shuffle } from './rng.js';
import { STARTER_DECK } from './data/cards.js';
import { generateMap } from './mapgen.js';

export function newRun(seedStr) {
  const seed = hashSeed(seedStr || ('run-' + Date.now()));
  const rng = makeRng(seed);
  return {
    seed, rng,
    hp: 70, maxHp: 70, gold: 40,
    deck: STARTER_DECK.map((id) => ({ id, up: 0 })),
    relics: [], potions: [],
    map: generateMap(rng),
    row: -1, nodeId: null,
    stats: { wins: 0, kills: 0, cardsPlayed: 0, damageDealt: 0, goldEarned: 0, elites: 0, turns: 0, drafts: 0 },
    log: [],
    bossBeaten: false, dead: false, phoenixUsed: false,
  };
}
export function addLog(run, msg) { run.log.unshift(msg); run.log = run.log.slice(0, 6); }
export function addGold(run, n) { run.gold += n; run.stats.goldEarned += n; }
export function heal(run, n) { run.hp = Math.min(run.maxHp, run.hp + n); }
export function addCard(run, id) { run.deck.push({ id, up: 0 }); }
export function removeCardAt(run, idx) { run.deck.splice(idx, 1); }
export function upgradeCardAt(run, idx) { run.deck[idx].up = 1; }
export function addRelic(run, id) { if (!run.relics.includes(id)) run.relics.push(id); }
export function deckCount(run) { return run.deck.length; }
export function shuffledDeck(run) { return shuffle(run.rng, run.deck); }
