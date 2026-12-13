// Autopilot: plays a full run with no human input — the cold-play test.
// It drives the same clicks a player makes (nodes, cards, drafts, shops,
// rests, events) and reports whether the run ends in victory or defeat.
// Used by ?auto=1 in the browser and by the local playtest harness.
import { CARD_MAP } from './data/cards.js';
import { availableNodes } from './mapgen.js';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function cardScore(app, inst, idx) {
  const c = app.combat; const card = CARD_MAP[inst.id];
  let s = 0;
  const target = c.aliveEnemies()[0];
  if (!target) return -999;
  if (card.dmg) {
    s += card.dmg * (card.hits || 1) * (card.aoe ? c.aliveEnemies().length : 1);
    if (target.hp <= card.dmg) s += 40; // lethal first
    if (card.burn) s += card.burn * 2;
  }
  if (card.block) {
    const incoming = c.aliveEnemies().reduce((sum, e) => sum + (e.intent && e.intent.kind === 'attack' ? (e.intent.dmg || 0) : 0), 0);
    s += Math.min(card.block, Math.max(0, incoming - c.player.block)) * 1.2 + 1;
  }
  if (card.draw) s += card.draw * 4;
  if (card.energy) s += card.energy * 6;
  if (card.heal) s += app.run.hp < app.run.maxHp * 0.6 ? 12 : 2;
  if (card.type === 'Power') s += 10;
  if (card.vuln || card.weak) s += 8;
  if (c.echoReady) s += 6;
  if (card.cost === 0) s += 2;
  return s;
}
async function playCombat(app) {
  const c = app.combat;
  let guard = 0;
  while (!c.over && guard++ < 400) {
    // Play the best affordable card, lowest-HP target.
    let best = -1; let bestScore = 0;
    for (let i = 0; i < c.hand.length; i++) {
      if (!c.canPlay(i)) continue;
      const s = cardScore(app, c.hand[i], i);
      if (s > bestScore) { bestScore = s; best = i; }
    }
    if (best >= 0) {
      let ti = 0; let minHp = Infinity;
      c.aliveEnemies().forEach((e, i) => { if (e.hp < minHp) { minHp = e.hp; ti = i; } });
      c.playCard(best, ti);
      await sleep(15);
      continue;
    }
    if (app.run.potions.length && app.run.hp < app.run.maxHp * 0.5) c.usePotion(0);
    c.endTurn();
    await sleep(15);
    if (c.over) break;
  }
  return c.victory;
}
export async function runAutopilot(app, hooks) {
  const log = [];
  if (!app.run) hooks.startRun('auto-seed-1');
  let guard = 0;
  while (guard++ < 60) {
    await sleep(30);
    if (app.screen === 'victory') return { result: 'victory', stats: app.run.stats, hp: app.run.hp, deck: app.run.deck.length, log };
    if (app.screen === 'defeat' || app.run.dead) return { result: 'defeat', stats: app.run.stats, hp: app.run.hp, deck: app.run.deck.length, log };
    if (app.screen === 'combat' && app.combat) {
      const won = await playCombat(app);
      log.push(`combat ${won ? 'won' : 'lost'} turn ${app.combat.turn}`);
      if (!won) return { result: 'defeat', stats: app.run.stats, hp: app.run.hp, deck: app.run.deck.length, log };
      hooks.afterCombatVictory();
      await sleep(30);
      continue;
    }
    if (app.screen === 'draft') {
      // Pick the rarest / highest-value card.
      let bi = 0; let bv = -1;
      app.draftChoices.forEach((card, i) => {
        const v = (card.rarity === 'rare' ? 30 : card.rarity === 'uncommon' ? 15 : 5) + (card.dmg || 0) + (card.block || 0);
        if (v > bv) { bv = v; bi = i; }
      });
      const card = app.draftChoices[bi];
      app.run.deck.push({ id: card.id, up: 0 });
      log.push(`drafted ${card.name}`);
      hooks.show('map'); await sleep(30); continue;
    }
    if (app.screen === 'shop') {
      const stock = app.shop;
      const affordable = stock.cards.map((card, i) => ({ card, i,
        price: card.rarity === 'rare' ? 110 : card.rarity === 'uncommon' ? 70 : 45 }))
        .filter((x) => app.run.gold >= x.price + 40)
        .sort((a, b) => b.price - a.price)[0];
      if (affordable) {
        app.run.gold -= affordable.price;
        app.run.deck.push({ id: affordable.card.id, up: 0 });
        stock.cards.splice(affordable.i, 1);
        log.push(`bought ${affordable.card.name}`);
      }
      hooks.show('map'); await sleep(30); continue;
    }
    if (app.screen === 'rest') {
      if (app.run.hp < app.run.maxHp * 0.55) { app.run.hp = Math.min(app.run.maxHp, app.run.hp + Math.round(app.run.maxHp * 0.3)); log.push('rested'); }
      else { const i = Math.floor(Math.random() * app.run.deck.length); app.run.deck[i].up = 1; log.push('upgraded a card'); }
      hooks.show('map'); await sleep(30); continue;
    }
    if (app.screen === 'event') {
      const ch = app.event.choices.find((c) => c.kind === 'gold' || c.kind === 'heal' || c.kind === 'leave') || app.event.choices[2];
      if (ch.kind === 'gold') { app.run.gold += ch.amount; }
      if (ch.kind === 'heal') { app.run.hp = Math.min(app.run.maxHp, app.run.hp + ch.amount); }
      log.push(`event ${app.event.id}: ${ch.kind}`);
      hooks.show('map'); await sleep(30); continue;
    }
    if (app.screen === 'map') {
      const avail = availableNodes(app.run);
      if (!avail.length) return { result: 'stuck', stats: app.run.stats, hp: app.run.hp, deck: app.run.deck.length, log };
      const pref = ['boss', 'elite', 'battle', 'shop', 'rest', 'event'];
      avail.sort((a, b) => pref.indexOf(a.type) - pref.indexOf(b.type));
      const node = avail[0];
      log.push(`enter ${node.type} ${node.id}`);
      hooks.enterNode(node);
      await sleep(30); continue;
    }
    if (app.screen === 'deck') { hooks.show('map'); await sleep(30); continue; }
    await sleep(50);
  }
  return { result: 'guard', stats: app.run.stats, hp: app.run.hp, deck: app.run.deck.length, log };
}
