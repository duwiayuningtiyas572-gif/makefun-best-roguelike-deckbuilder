// Combat engine — the heart of the game. Turn structure:
// player turn (play cards, Kindle builds, Echo fires) -> end turn ->
// Burn ticks -> enemies act on their shown intents -> new player turn.
// The KINDLE CHAIN: every card played adds 1 Ember. Playing a card of the
// same element as the previous card adds a 2nd Ember and +2 to its numbers.
// At 5 Ember the meter ignites: your NEXT card plays twice (Phoenix Echo).
import { CARD_MAP } from './data/cards.js';
import { ENEMY_MAP } from './data/enemies.js';
import { hasRelic } from './data/relics.js';
import { POTIONS } from './data/potions.js';
import { shuffle, clamp } from './rng.js';
import { KINDLE_THRESHOLD, CHAIN_BONUS, BASE_ENERGY, HAND_SIZE } from './balance.js';

export class Combat {
  constructor(run, enemyIds, emit) {
    this.run = run; this.rng = run.rng; this.emit = emit || (() => {});
    this.enemies = enemyIds.map((id) => {
      const def = ENEMY_MAP[id];
      const hp = def.hp[0] + Math.floor(this.rng() * (def.hp[1] - def.hp[0] + 1));
      return { def, id, name: def.name, art: def.art, tier: def.tier,
        hp, maxHp: hp, block: 0, burn: 0, weak: 0, vuln: 0, strength: 0,
        intent: null, alive: true };
    });
    this.player = { block: 0, strength: 0, thorns: hasRelic(run, 'thornmail') ? 3 : 0,
      weak: 0, vuln: 0, powers: [] };
    this.drawPile = shuffle(this.rng, run.deck.map((c) => ({ ...c })));
    this.hand = []; this.discardPile = []; this.exhaustPile = [];
    this.energyMax = BASE_ENERGY;
    this.energy = this.energyMax;
    this.kindle = 0; this.lastEl = null; this.echoReady = false;
    this.turn = 0; this.over = false; this.victory = false;
    this.firstCardFree = false;
    this.applyStartRelics();
    this.startTurn();
  }
  applyStartRelics() {
    const run = this.run;
    if (hasRelic(run, 'ember-heart')) { this.kindle = 1; }
    if (hasRelic(run, 'ashen-idol')) { this.player.block += 8; }
    if (hasRelic(run, 'lantern')) { for (const e of this.enemies) e.burn += 2; }
    this.energy = this.energyMax;
  }
  rollIntent(e) {
    e.intent = e.def.moves[Math.floor(this.rng() * e.def.moves.length)];
  }
  intentText(e) {
    const m = e.intent; if (!m) return '…';
    if (m.kind === 'attack') return `⚔️ Attack ${this.intentDmg(e)}`;
    if (m.kind === 'block') return `🛡️ Block ${m.block}`;
    if (m.kind === 'buff') return '✨ Power Up';
    if (m.kind === 'debuff') return m.weak ? '💀 Weaken' : '🎯 Expose';
    return '…';
  }
  intentDmg(e) {
    let d = e.intent.dmg + e.strength;
    if (e.weak > 0) d = Math.floor(d * 0.75);
    return Math.max(0, d);
  }
  drawCards(n) {
    for (let i = 0; i < n; i++) {
      if (this.drawPile.length === 0) {
        if (this.discardPile.length === 0) break;
        this.drawPile = shuffle(this.rng, this.discardPile); this.discardPile = [];
        this.emit('shuffle', {});
      }
      this.hand.push(this.drawPile.pop());
    }
    this.emit('draw', { n });
  }
  startTurn() {
    this.turn++;
    this.run.stats.turns++;
    // Powers tick at turn start.
    for (const p of this.player.powers) {
      if (p.plating) { this.player.block += p.plating; }
      if (p.burnAura) { for (const e of this.enemies) if (e.alive) e.burn += p.burnAura; }
    }
    if (hasRelic(this.run, 'stone-patience')) this.player.block += 3;
    this.energy = this.energyMax;
    if (hasRelic(this.run, 'hourglass')) this.firstCardFree = true;
    const drawN = HAND_SIZE + (this.player.powers.some((p) => p.drawUp) ? 1 : 0)
      + (this.turn === 1 && hasRelic(this.run, 'gale-charm') ? 1 : 0);
    this.drawCards(drawN);
    for (const e of this.enemies) if (e.alive) this.rollIntent(e);
    this.emit('turn', { turn: this.turn });
  }
  cardCost(inst) {
    if (this.firstCardFree) return 0;
    return CARD_MAP[inst.id].cost;
  }
  canPlay(i) {
    if (this.over) return false;
    const inst = this.hand[i]; if (!inst) return false;
    return this.cardCost(inst) <= this.energy;
  }
  aliveEnemies() { return this.enemies.filter((e) => e.alive); }
  // Resolve one card's effects. isEcho = the free Phoenix replay.
  resolveCard(inst, target, isEcho) {
    const card = CARD_MAP[inst.id];
    const up = inst.up ? 4 : 0;
    const chain = !isEcho && this.lastEl && this.lastEl === card.el;
    const bonus = chain ? CHAIN_BONUS : 0;
    let tgt = target && target.alive ? target : this.aliveEnemies()[0];
    if (card.dmg) {
      let dmg = card.dmg + up + bonus + this.player.strength
        + (hasRelic(this.run, 'whetstone') ? 2 : 0);
      if (this.player.weak > 0) dmg = Math.floor(dmg * 0.75);
      const hits = card.hits || 1;
      const targets = card.aoe ? this.aliveEnemies() : (tgt ? [tgt] : []);
      for (const t of targets) {
        for (let h = 0; h < hits; h++) {
          let d = dmg;
          if (t.vuln > 0) d = Math.floor(d * 1.5);
          this.damageEnemy(t, d);
        }
      }
    }
    if (card.block) this.player.block += card.block + up + bonus;
    if (card.draw) this.drawCards(card.draw);
    if (card.energy) this.energy += card.energy;
    if (card.heal) { this.run.hp = Math.min(this.run.maxHp, this.run.hp + card.heal); this.emit('heal', { n: card.heal }); }
    if (card.burn || card.weak || card.vuln) {
      const targets = card.aoe ? this.aliveEnemies() : (tgt ? [tgt] : []);
      for (const t of targets) {
        if (card.burn) t.burn += card.burn;
        if (card.weak) t.weak += card.weak;
        if (card.vuln) t.vuln += card.vuln;
      }
      if (card.burn && !card.dmg) this.emit('burn', { n: card.burn });
    }
    if (card.strength) this.player.strength += card.strength;
    if (card.thorns) this.player.thorns += card.thorns;
    if (card.plating || card.burnAura || card.drawUp || card.energyUp || card.keepBlock) {
      this.player.powers.push({ id: card.id, plating: card.plating, burnAura: card.burnAura,
        drawUp: card.drawUp, keepBlock: card.keepBlock });
      if (card.energyUp) this.energyMax += 1;
    }
    if (!isEcho) {
      // Kindle Chain: +1 Ember per card, +1 more on a same-element chain.
      this.kindle += 1;
      if (chain) { this.kindle += 1; this.emit('chain', { el: card.el }); }
      else this.emit('kindle', { n: 1 });
      this.lastEl = card.el;
      if (this.kindle >= KINDLE_THRESHOLD) {
        this.kindle -= KINDLE_THRESHOLD; this.echoReady = true;
        this.emit('echoReady', {});
      }
    }
    if (card.echoSelf && !isEcho) this.resolveCard(inst, tgt, true);
    this.run.stats.cardsPlayed++;
  }
  playCard(handIdx, targetIdx) {
    if (this.over || !this.canPlay(handIdx)) return false;
    const inst = this.hand[handIdx];
    const card = CARD_MAP[inst.id];
    const cost = this.cardCost(inst);
    this.energy -= cost;
    if (this.firstCardFree) this.firstCardFree = false;
    this.hand.splice(handIdx, 1);
    const target = this.aliveEnemies()[targetIdx ?? 0];
    const echo = this.echoReady;
    if (echo) this.echoReady = false;
    this.emit('play', { card, echo });
    this.resolveCard(inst, target, false);
    if (echo) { this.emit('echo', { card }); this.resolveCard(inst, target, true); }
    if (card.exhaust) this.exhaustPile.push(inst);
    else if (!card.keepBlock && card.type !== 'Power') this.discardPile.push(inst);
    else if (card.type === 'Power') this.exhaustPile.push(inst);
    else this.discardPile.push(inst);
    this.checkEnd();
    return true;
  }
  damageEnemy(e, amount) {
    let dmg = amount;
    if (e.block > 0) { const absorbed = Math.min(e.block, dmg); e.block -= absorbed; dmg -= absorbed; }
    if (dmg > 0) {
      e.hp -= dmg; this.run.stats.damageDealt += dmg;
      this.emit('damage', { enemy: e, n: dmg });
      if (e.hp <= 0) { e.hp = 0; e.alive = false; this.run.stats.kills++; this.emit('kill', { enemy: e }); }
    } else this.emit('blocked', { enemy: e });
  }
  damagePlayer(amount) {
    let dmg = amount;
    if (this.player.vuln > 0) dmg = Math.floor(dmg * 1.5);
    if (this.player.block > 0) { const a = Math.min(this.player.block, dmg); this.player.block -= a; dmg -= a; }
    if (dmg > 0) {
      this.run.hp -= dmg;
      this.emit('hurt', { n: dmg });
      if (this.run.hp <= 0) {
        if (hasRelic(this.run, 'phoenix-feather') && !this.run.phoenixUsed) {
          this.run.phoenixUsed = true; this.run.hp = 1;
          this.run.relics = this.run.relics.filter((r) => r !== 'phoenix-feather');
          this.emit('phoenix', {});
        } else { this.run.hp = 0; this.over = true; this.victory = false; this.run.dead = true; this.emit('defeat', {}); }
      }
    }
  }
  enemyAct(e) {
    const m = e.intent; if (!m || !e.alive) return;
    if (m.kind === 'attack') {
      const dmg = this.intentDmg(e);
      this.damagePlayer(dmg);
      // Thorns bite back.
      if (this.player.thorns > 0 && e.alive) this.damageEnemy(e, this.player.thorns);
    } else if (m.kind === 'block') { e.block += m.block; }
    else if (m.kind === 'buff') { e.strength += m.strength; }
    else if (m.kind === 'debuff') {
      if (m.weak) this.player.weak += m.weak;
      if (m.vuln) this.player.vuln += m.vuln;
    }
    if (e.weak > 0) e.weak--;
    this.emit('enemyAct', { enemy: e, move: m });
  }
  endTurn() {
    if (this.over) return;
    // Discard the hand.
    this.discardPile.push(...this.hand); this.hand = [];
    // Burn ticks on every enemy, then it halves.
    for (const e of this.enemies) {
      if (e.alive && e.burn > 0) {
        const n = e.burn; this.damageEnemy(e, n); e.burn = Math.floor(e.burn / 2);
        this.emit('burnTick', { enemy: e, n });
      }
    }
    if (this.checkEnd()) return;
    // Enemies act on their shown intents.
    for (const e of this.enemies) { if (e.alive) this.enemyAct(e); if (this.over) return; }
    // Block fades unless Barricade holds it.
    if (!this.player.powers.some((p) => p.keepBlock)) this.player.block = 0;
    if (this.player.weak > 0) this.player.weak--;
    if (this.player.vuln > 0) this.player.vuln--;
    this.startTurn();
  }
  checkEnd() {
    if (this.aliveEnemies().length === 0) {
      this.over = true; this.victory = true;
      this.run.stats.wins++;
      for (const e of this.enemies) { const g = e.def.gold; this.run.gold += g[0] + Math.floor(this.rng() * (g[1] - g[0] + 1)); }
      if (hasRelic(this.run, 'coin-purse')) this.run.gold += 8;
      if (hasRelic(this.run, 'blood-vial')) this.run.hp = Math.min(this.run.maxHp, this.run.hp + 4);
      this.emit('victory', {});
      return true;
    }
    return false;
  }
  usePotion(idx) {
    const id = this.run.potions[idx]; if (!id) return false;
    const p = POTIONS[id]; if (!p) return false;
    this.run.potions.splice(idx, 1);
    if (p.heal) { this.run.hp = Math.min(this.run.maxHp, this.run.hp + p.heal); this.emit('heal', { n: p.heal }); }
    if (p.energy) { this.energy += p.energy; this.emit('energy', { n: p.energy }); }
    if (p.damage) { for (const e of this.aliveEnemies()) this.damageEnemy(e, p.damage); this.checkEnd(); }
    return true;
  }
}
export function encounterFor(run, nodeType) {
  const rng = run.rng;
  if (nodeType === 'boss') return ['ashen-sovereign'];
  if (nodeType === 'elite') {
    const elite = ['magma-colossus', 'storm-herald'][Math.floor(rng() * 2)];
    return [elite];
  }
  const normals = ['cinder-rat', 'ash-mite', 'ember-wisp', 'soot-bat', 'slag-hound', 'gale-hawk',
    'dust-imp', 'crag-beetle', 'flame-sprite', 'hollow-squire', 'spire-warden', 'coal-serpent'];
  const n = rng() < 0.35 ? 2 : 1;
  const out = [];
  while (out.length < n) {
    const id = normals[Math.floor(rng() * normals.length)];
    if (!out.includes(id)) out.push(id);
  }
  return out;
}
