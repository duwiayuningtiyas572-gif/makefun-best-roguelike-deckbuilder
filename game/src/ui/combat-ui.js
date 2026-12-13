// Combat screen: enemies with intents on top, energy + chain banner in the
// middle, the fanned hand at the bottom. Click a card, then click an enemy
// (or just click the card — it hits the first living enemy). End Turn ends it.
import { CARD_MAP } from '../data/cards.js';
import { ENEMY_LORE } from '../data/lore.js';
import { hudHtml } from './hud.js';

export function statusHtml(e) {
  const bits = [];
  if (e.burn) bits.push(`🔥 Burn ${e.burn}`);
  if (e.weak) bits.push(`💀 Weak ${e.weak}`);
  if (e.vuln) bits.push(`🎯 Vuln ${e.vuln}`);
  if (e.strength) bits.push(`💪 Str ${e.strength}`);
  if (e.block) bits.push(`🛡️ ${e.block}`);
  return bits.map((b) => `<span class="st">${b}</span>`).join('');
}
export function playerStatusHtml(c) {
  const bits = [];
  if (c.player.block) bits.push(`🛡️ Block ${c.player.block}`);
  if (c.player.strength) bits.push(`💪 Str ${c.player.strength}`);
  if (c.player.thorns) bits.push(`🌵 Thorns ${c.player.thorns}`);
  if (c.player.weak) bits.push(`💀 Weak ${c.player.weak}`);
  if (c.player.vuln) bits.push(`🎯 Vuln ${c.player.vuln}`);
  if (c.player.powers.length) bits.push(`✨ ${c.player.powers.map((p) => p.id.replace(/-/g, ' ')).join(', ')}`);
  return bits.join(' &nbsp; ');
}
export function cardHtml(inst, idx, combat, selected) {
  const card = CARD_MAP[inst.id];
  const up = inst.up ? ' <span style="color:#7ae0a0">+</span>' : '';
  const cost = combat.cardCost(inst);
  const playable = combat.canPlay(idx);
  return `<div class="card el-${card.el}${card.rarity === 'rare' ? ' rare' : ''}${playable ? '' : ' unplayable'}${selected === idx ? ' selected' : ''}"
      data-hand="${idx}" data-el="${card.el}">
    <div class="cost">${cost}</div>
    <div class="cname">${card.name}${up}</div>
    <div class="ctype">${card.el.toUpperCase()} · ${card.type.toUpperCase()}${card.rarity === 'rare' ? ' · ★ RARE' : ''}</div>
    <div class="art">${card.art}</div>
    <div class="cdesc">${card.text}</div>
    <div class="cfoot">${combat.lastEl === card.el && combat.lastEl ? '&gt;&gt; CHAINED — +1 Ember, +2 power' : 'Kindle +1 Ember'}</div>
  </div>`;
}
export function renderCombat(stage, app) {
  const { run, combat } = app;
  const enemies = combat.enemies.map((e, i) => `
    <div class="enemy ${e.tier} ${app.target === i ? 'targeted' : ''}" data-enemy="${i}" title="${ENEMY_LORE[e.id] || ''}" style="${e.alive ? '' : 'opacity:.25;filter:grayscale(1)'}">
      <div class="art">${e.art}</div>
      <div class="ename">${e.name}${e.tier === 'elite' ? ' ★ ELITE' : ''}${e.tier === 'boss' ? ' 👑 BOSS' : ''}</div>
      <div class="ehp">${e.hp} / ${e.maxHp} HP<span class="bar"><i style="width:${Math.round((e.hp / e.maxHp) * 100)}%"></i></span></div>
      <div class="intent ${e.intent && e.intent.kind !== 'attack' ? 'buff' : ''}">${e.alive ? combat.intentText(e) : '💀 Defeated'}</div>
      <div class="statuses">${statusHtml(e)}</div>
    </div>`).join('');
  const chain = combat.lastEl
    ? `&gt;&gt; Last card: <span class="el-${combat.lastEl}">${combat.lastEl.toUpperCase()}</span> — play the same element again for +1 Ember &amp; +2 power`
    : '&gt;&gt; Play a card to start a Kindle Chain — same element twice = +1 Ember &amp; +2 power';
  stage.innerHTML = `<div class="screen">
    ${hudHtml(run, combat)}
    <div class="battle">
      <div class="enemies">${enemies}</div>
      <div class="midrow">
        <div class="energy"><div class="orb">${combat.energy}</div><div class="lbl">ENERGY<br>${combat.energy}/${combat.energyMax}</div></div>
        <div class="chain">${chain}</div>
        <div class="piles">
          <span data-pile="draw">📥 Draw ${combat.drawPile.length}</span>
          <span data-pile="discard">📤 Discard ${combat.discardPile.length}</span>
          <span data-pile="exhaust">🔥 Exhaust ${combat.exhaustPile.length}</span>
          <span>${playerStatusHtml(combat)}</span>
        </div>
      </div>
      <div class="hand">${combat.hand.map((inst, i) => cardHtml(inst, i, combat, app.selected)).join('') || '<div style="color:#8a6a45;font-size:18px">No cards in hand — end your turn.</div>'}</div>
      <div class="endrow">
        <button class="btn" data-act="endturn">End Turn ⏎</button>
        <button class="btn small ghost" data-act="potion">🧪 Use Potion (${run.potions.length})</button>
        <button class="btn small ghost" data-act="deck">🃏 View Deck</button>
        <button class="btn small ghost" data-act="flee" ${combat.turn > 1 ? '' : 'disabled'}>🏳️ Flee (from turn 2)</button>
      </div>
      <div class="log">${app.combatLog || 'Your turn — click a card, then an enemy. Same element twice in a row kindles a chain.'}</div>
    </div>
  </div>`;
}
