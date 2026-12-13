// App shell: screens, clicks, keyboard, combat events, shot staging and
// the autopilot hook. The game is DOM + one FX canvas; no network, no build.
import { newRun, addLog, heal, addCard, addRelic } from './state.js';
import { availableNodes, nodeById, markNode } from './mapgen.js';
import { Combat, encounterFor } from './combat.js';
import { CARD_MAP, draftPool } from './data/cards.js';
import { RELICS, RELIC_MAP, hasRelic } from './data/relics.js';
import { EVENTS } from './data/events.js';
import { ENEMY_MAP } from './data/enemies.js';
import { initFx, tickFx, burst, floatText, emberDrift, shake } from './fx.js';
import { sfx, setMuted } from './audio.js';
import { hudHtml, toast } from './ui/hud.js';
import { renderCombat } from './ui/combat-ui.js';
import * as S from './ui/screens.js';
import { runAutopilot } from './autopilot.js';

const stage = document.getElementById('stage');
const params = new URLSearchParams(location.search);
const app = {
  run: null, screen: 'title', combat: null, selected: null, target: 0,
  combatLog: '', draftChoices: [], shop: null, event: null,
  deckMode: null, // 'view' | 'remove' | 'upgrade'
  returnTo: 'map', muted: false,
};
window.__app = app;

function show(screen) { app.screen = screen; render(); }
function render() {
  const run = app.run;
  if (app.screen === 'title') return S.renderTitle(stage);
  if (app.screen === 'howto') return S.renderHowto(stage);
  if (!run) return S.renderTitle(stage);
  if (app.screen === 'map') return S.renderMap(stage, run);
  if (app.screen === 'combat' && app.combat) return renderCombat(stage, app);
  if (app.screen === 'draft') return S.renderDraft(stage, run, app.draftChoices, app.draftTitle);
  if (app.screen === 'shop') return S.renderShop(stage, run, app.shop);
  if (app.screen === 'rest') return S.renderRest(stage, run);
  if (app.screen === 'event') return S.renderEvent(stage, run, app.event);
  if (app.screen === 'victory') return S.renderVictory(stage, run);
  if (app.screen === 'defeat') return S.renderDefeat(stage, run);
  if (app.screen === 'deck') return S.renderDeck(stage, run, app.returnTo);
}
function enemyCenter(i) {
  const el = document.querySelector(`.enemy[data-enemy="${i}"] .art`);
  if (!el) return { x: 640, y: 150 };
  const r = el.getBoundingClientRect(); const a = document.getElementById('app').getBoundingClientRect();
  return { x: r.left - a.left + r.width / 2, y: r.top - a.top + r.height / 2 };
}
function combatEmit(type, p) {
  const c = app.combat; if (!c) return;
  if (type === 'play') {
    app.combatLog = `Played <b>${p.card.name}</b>${p.echo ? ' — <b style="color:#ff9a2a">PHOENIX ECHO! It plays twice!</b>' : ''}`;
    sfx.play();
  }
  if (type === 'damage' && p.enemy) {
    const pos = enemyCenter(app.combat.enemies.indexOf(p.enemy));
    floatText(pos.x, pos.y - 40, `-${p.n}`, '#ff8d6a', 30);
    burst(pos.x, pos.y, '#ff7a2a', 10, 2.5); shake(3, 90); sfx.hit();
  }
  if (type === 'kindle') { sfx.kindle(); }
  if (type === 'chain') { app.combatLog = `&gt;&gt; <b>CHAIN!</b> Same element again — +1 Ember, +2 power.`; sfx.kindle(); }
  if (type === 'echoReady') { app.combatLog = '🔥 <b>KINDLE IGNITED!</b> Your next card plays twice!'; sfx.echo(); burst(640, 90, '#ffd24d', 26, 4); }
  if (type === 'echo') { app.combatLog = `🔥 <b>PHOENIX ECHO</b> — ${p.card.name} plays again, free!`; }
  if (type === 'kill') { app.combatLog = `💀 <b>${p.enemy.name}</b> defeated!`; sfx.coin(); }
  if (type === 'hurt') { shake(5, 130); sfx.hit(); }
  if (type === 'heal') { app.combatLog = `💚 Healed ${p.n} HP.`; sfx.heal(); }
  if (type === 'victory') { sfx.victory(); }
  if (type === 'defeat') { sfx.defeat(); }
  if (type === 'phoenix') { app.combatLog = '🪶 <b>PHOENIX FEATHER!</b> You survive at 1 HP!'; sfx.echo(); }
  if (type === 'burnTick' && p.enemy) {
    const pos = enemyCenter(app.combat.enemies.indexOf(p.enemy));
    floatText(pos.x, pos.y - 60, `🔥 -${p.n}`, '#ff9a2a', 24);
  }
  if (app.screen === 'combat') render();
}
function startCombat(enemyIds, nodeType) {
  app.combat = new Combat(app.run, enemyIds, combatEmit);
  app.selected = null; app.target = 0; app.combatLog = '';
  app.combatNodeType = nodeType;
  if (nodeType === 'boss') sfx.boss();
  show('combat');
}
function afterCombatVictory() {
  const run = app.run; const nodeType = app.combatNodeType;
  const wasBoss = nodeType === 'boss';
  const wasElite = nodeType === 'elite';
  if (wasBoss) { run.bossBeaten = true; show('victory'); return; }
  if (wasElite) {
    const pool = RELICS.filter((r) => !run.relics.includes(r.id));
    if (pool.length) { const relic = pool[Math.floor(run.rng() * pool.length)]; addRelic(run, relic.id); toast(`💀 Elite slain! Relic gained: ${relic.name}`); }
  }
  const n = hasRelic(run, 'lucky-dice') ? 4 : 3;
  app.draftChoices = draftPool(run.rng, n);
  app.draftTitle = wasElite ? '💀 Elite Slain! Draft a Card' : '🏆 Victory! Draft a Card';
  run.stats.drafts++;
  show('draft');
}
function enterNode(node) {
  const run = app.run;
  markNode(run, node.id);
  if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') {
    startCombat(encounterFor(run, node.type), node.type);
  } else if (node.type === 'shop') {
    app.shop = S.shopStock(run); show('shop');
  } else if (node.type === 'rest') { show('rest'); }
  else if (node.type === 'event') {
    app.event = EVENTS[Math.floor(run.rng() * EVENTS.length)];
    show('event');
  }
}
function resolveEventChoice(choice) {
  const run = app.run;
  const kind = choice.kind;
  if (kind === 'heal') { heal(run, choice.amount); toast(`💚 Healed ${choice.amount} HP`); show('map'); }
  else if (kind === 'gold') { run.gold += choice.amount; run.stats.goldEarned += choice.amount; toast(`🪙 +${choice.amount} gold`); show('map'); }
  else if (kind === 'leave') { show('map'); }
  else if (kind === 'removeCard' || kind === 'upgradeCard') {
    app.deckMode = kind === 'removeCard' ? 'remove' : 'upgrade'; app.returnTo = 'map'; show('deck');
  } else if (kind === 'relicHurt') {
    const pool = RELICS.filter((r) => !run.relics.includes(r.id));
    if (pool.length) { const relic = pool[Math.floor(run.rng() * pool.length)]; addRelic(run, relic.id); toast(`✨ Relic gained: ${relic.name} (−${choice.amount} HP)`); }
    run.hp = Math.max(1, run.hp - choice.amount); show('map');
  } else if (kind === 'rareCardHurt') {
    const rares = draftPool(run.rng, 1, 99).filter((c) => c.rarity === 'rare');
    const card = rares[0] || draftPool(run.rng, 1)[0];
    addCard(run, card.id); run.hp = Math.max(1, run.hp - choice.amount);
    toast(`🃏 Rare card gained: ${card.name} (−${choice.amount} HP)`); show('map');
  } else if (kind === 'buyPotion') {
    if (run.gold >= choice.amount) { run.gold -= choice.amount; run.potions.push('heal'); toast('🧪 Healing Draught bought'); }
    show('map');
  } else if (kind === 'maxHp') {
    run.maxHp += 1; heal(run, choice.amount); toast('❤️ Max HP +1, healed 6'); show('map');
  } else if (kind === 'eliteFight') {
    startCombat(encounterFor(run, 'elite'), 'elite');
  }
}
function startRun(seedStr) {
  app.run = newRun(seedStr || ('run-' + Math.floor(Math.random() * 1e9)));
  app.combat = null; app.selected = null;
  show('map');
  toast('🔥 The climb begins — pick a room!');
}
// ---- clicks ----
stage.addEventListener('click', (ev) => {
  const t = ev.target.closest('[data-act],[data-node],[data-hand],[data-enemy],[data-draft],[data-buy-card],[data-buy-relic],[data-buy-potion],[data-event-choice],[data-deck-card],[data-pile]');
  if (!t) return;
  const run = app.run;
  if (t.dataset.act) {
    const act = t.dataset.act;
    if (act === 'start') return startRun(params.get('seed') || undefined);
    if (act === 'howto') return show('howto');
    if (act === 'endturn' && app.combat) {
      app.combat.endTurn();
      if (app.combat.over) return app.combat.victory ? afterCombatVictory() : show('defeat');
      app.selected = null; render(); return;
    }
    if (act === 'potion' && app.combat) {
      if (!run.potions.length) return toast('No potions — buy one at a shop.');
      app.combat.usePotion(0); render(); return;
    }
    if (act === 'deck') { app.deckMode = 'view'; app.returnTo = app.screen === 'combat' ? 'combat' : 'map'; show('deck'); return; }
    if (act === 'back') return show(app.returnTo === 'combat' && app.combat ? 'combat' : 'map');
    if (act === 'leave-shop' || act === 'leave-rest') return show('map');
    if (act === 'skip-draft') return show('map');
    if (act === 'flee' && app.combat) { app.combat = null; toast('🏳️ You fled back to the map.'); return show('map'); }
    if (act === 'rest-heal') { heal(run, Math.round(run.maxHp * 0.3)); sfx.heal(); toast(`💚 Rested — healed ${Math.round(run.maxHp * 0.3)} HP`); return show('map'); }
    if (act === 'rest-upgrade') { app.deckMode = 'upgrade'; app.returnTo = 'map'; return show('deck'); }
    if (act === 'shop-remove') { app.deckMode = 'remove'; app.returnTo = 'shop'; return show('deck'); }
  }
  if (t.dataset.node) {
    const node = nodeById(run, t.dataset.node);
    if (!node || node.done) return;
    if (run.map.currentRow + 1 !== node.row) return toast('That room is not on your road yet.');
    return enterNode(node);
  }
  if (t.dataset.hand !== undefined && app.combat) {
    const idx = Number(t.dataset.hand);
    if (app.selected === idx) { app.selected = null; render(); return; }
    if (!app.combat.canPlay(idx)) { toast('Not enough energy for that card.'); return; }
    app.selected = idx;
    // Clicking a card with a target already chosen plays it at once.
    const played = app.combat.playCard(idx, app.target);
    app.selected = null;
    if (played && app.combat.over) return app.combat.victory ? afterCombatVictory() : show('defeat');
    render(); return;
  }
  if (t.dataset.enemy !== undefined && app.combat) {
    const idx = Number(t.dataset.enemy);
    app.target = idx;
    if (app.selected !== null) {
      const played = app.combat.playCard(app.selected, idx);
      app.selected = null;
      if (played && app.combat.over) return app.combat.victory ? afterCombatVictory() : show('defeat');
    }
    render(); return;
  }
  if (t.dataset.draft !== undefined) {
    const card = app.draftChoices[Number(t.dataset.draft)];
    addCard(run, card.id); toast(`🃏 Added ${card.name} to your deck`); sfx.draw();
    return show('map');
  }
  if (t.dataset.buyCard !== undefined) {
    const card = app.shop.cards[Number(t.dataset.buyCard)];
    const price = card.rarity === 'rare' ? 110 : card.rarity === 'uncommon' ? 70 : 45;
    if (run.gold < price) return;
    run.gold -= price; addCard(run, card.id); app.shop.cards.splice(Number(t.dataset.buyCard), 1);
    sfx.coin(); toast(`🃏 Bought ${card.name}`); render(); return;
  }
  if (t.dataset.buyRelic !== undefined) {
    const relic = app.shop.relics[Number(t.dataset.buyRelic)];
    if (run.gold < 120) return;
    run.gold -= 120; addRelic(run, relic.id); app.shop.relics.splice(Number(t.dataset.buyRelic), 1);
    sfx.coin(); toast(`✨ Bought ${relic.name}`); render(); return;
  }
  if (t.dataset.buyPotion !== undefined) {
    if (run.gold < app.shop.potionPrice) return;
    run.gold -= app.shop.potionPrice; run.potions.push('heal'); sfx.coin(); toast('🧪 Healing Draught bought'); render(); return;
  }
  if (t.dataset.eventChoice !== undefined) {
    return resolveEventChoice(app.event.choices[Number(t.dataset.eventChoice)]);
  }
  if (t.dataset.deckCard !== undefined) {
    const idx = Number(t.dataset.deckCard);
    if (app.deckMode === 'remove') {
      const card = CARD_MAP[run.deck[idx].id];
      run.deck.splice(idx, 1); toast(`✂️ Removed ${card.name} from your deck`);
      app.deckMode = 'view'; return show(app.returnTo === 'shop' ? 'shop' : 'map');
    }
    if (app.deckMode === 'upgrade') {
      run.deck[idx].up = 1; const card = CARD_MAP[run.deck[idx].id];
      toast(`⚒️ Upgraded ${card.name} (+4)`); app.deckMode = 'view'; return show('map');
    }
    const detail = document.getElementById('deck-detail');
    if (detail) detail.innerHTML = S.deckDetailHtml(run, idx);
    return;
  }
  if (t.dataset.pile) {
    const pile = t.dataset.pile;
    const list = pile === 'draw' ? app.combat.drawPile : pile === 'discard' ? app.combat.discardPile : app.combat.exhaustPile;
    toast(`${pile}: ${list.map((c) => CARD_MAP[c.id].name).join(', ') || 'empty'}`);
  }
});
// ---- keyboard ----
document.addEventListener('keydown', (ev) => {
  if (app.screen === 'combat' && app.combat) {
    if (ev.key === 'Enter') {
      app.combat.endTurn();
      if (app.combat.over) return app.combat.victory ? afterCombatVictory() : show('defeat');
      render();
    }
    if (ev.key >= '1' && ev.key <= '9') {
      const idx = Number(ev.key) - 1;
      if (app.combat.canPlay(idx)) {
        app.combat.playCard(idx, app.target);
        if (app.combat.over) return app.combat.victory ? afterCombatVictory() : show('defeat');
        render();
      }
    }
  }
  if (ev.key === 'd' || ev.key === 'D') {
    if (app.run && (app.screen === 'map' || app.screen === 'combat')) {
      app.deckMode = 'view'; app.returnTo = app.screen; show('deck');
    }
  }
  if (ev.key === 'm' || ev.key === 'M') { app.muted = !app.muted; setMuted(app.muted); toast(app.muted ? '🔇 Muted' : '🔊 Sound on'); }
});
// ---- FX loop ----
initFx(document.getElementById('fx'));
(function loop(now) {
  tickFx(now || performance.now());
  if (Math.random() < 0.06) emberDrift();
  requestAnimationFrame(loop);
})(performance.now());
// ---- shot staging: deterministic scenes for screenshots ----
function stageShot(shot) {
  const seed = params.get('seed') || 'shot-seed-7';
  if (shot === 'start') { show('title'); return; }
  startRun(seed);
  const run = app.run;
  if (shot === 'map') {
    run.map.rows[0][0].done = true; run.map.currentRow = 0; run.hp = 58;
    run.relics.push('ember-heart'); run.gold = 86; show('map'); return;
  }
  if (shot === 'shop') {
    run.map.rows[0][0].done = true; run.map.currentRow = 0; run.gold = 214;
    run.relics.push('ember-heart', 'whetstone'); run.hp = 61;
    app.shop = S.shopStock(run); show('shop'); return;
  }
  if (shot === 'play' || shot === 'boss') {
    const ids = shot === 'boss' ? ['ashen-sovereign'] : ['slag-hound', 'ember-wisp'];
    startCombat(ids, shot === 'boss' ? 'boss' : 'battle');
    const c = app.combat;
    if (shot === 'play') {
      c.kindle = 4; c.lastEl = 'ember';
      c.hand = [{ id: 'fireball', up: 0 }, { id: 'wildfire', up: 0 }, { id: 'ember-echo', up: 0 }, { id: 'ash-guard', up: 0 }, { id: 'gale-gust', up: 0 }];
      c.enemies[0].hp = 14; c.enemies[0].burn = 5; c.enemies[0].vuln = 1;
      c.enemies[1].hp = 9; c.enemies[1].weak = 1;
      c.player.block = 9; c.player.strength = 2;
      run.hp = 52; run.gold = 86; run.relics.push('ember-heart'); run.map.currentRow = 1;
      app.combatLog = '&gt;&gt; CHAIN! Ember again — +1 Ember, +2 power. One more Ember and the Phoenix Echo ignites!';
    } else {
      c.kindle = 5; c.echoReady = true;
      c.hand = [{ id: 'meteor', up: 0 }, { id: 'inferno', up: 0 }, { id: 'sentinel', up: 0 }, { id: 'flame-fan', up: 0 }, { id: 'zephyr', up: 0 }];
      c.enemies[0].hp = 74; c.enemies[0].burn = 9; c.enemies[0].weak = 1; c.enemies[0].vuln = 2;
      c.player.block = 12; c.player.strength = 3; c.player.thorns = 3;
      run.hp = 41; run.gold = 132; run.relics.push('ember-heart', 'thornmail', 'whetstone'); run.map.currentRow = 5;
      app.combatLog = '🔥 PHOENIX ECHO READY — your next card plays twice! The Sovereign burns for 9.';
      burst(640, 200, '#ff7a2a', 30, 4); burst(300, 150, '#ffd24d', 20, 3);
    }
    render(); return;
  }
  if (shot === 'victory') {
    run.bossBeaten = true; run.stats.wins = 9; run.stats.kills = 21; run.stats.cardsPlayed = 148;
    run.stats.damageDealt = 1240; run.hp = 23; run.gold = 187;
    show('victory'); return;
  }
  show('title');
}
// ---- boot ----
const shot = params.get('shot');
if (shot) stageShot(shot);
else show('title');
if (params.get('auto')) {
  setTimeout(() => {
    runAutopilot(app, { startRun, enterNode, afterCombatVictory, show, render }).then((res) => {
      window.__runResult = res;
      console.log('AUTOPILOT RESULT', JSON.stringify(res));
    });
  }, 400);
}
window.__stageShot = stageShot;
