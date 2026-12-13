// HUD: HP bar, gold, deck size, relics, floor, and the Kindle meter —
// the meter is the game's signature, so it is always the biggest thing
// on the right of the bar.
import { RELIC_MAP } from '../data/relics.js';
export function hudHtml(run, combat) {
  const hpPct = Math.max(0, Math.round((run.hp / run.maxHp) * 100));
  const kindle = combat ? combat.kindle : 0;
  const echo = combat ? combat.echoReady : false;
  const embers = [0, 1, 2, 3, 4].map((i) => `<span class="ember${i < kindle ? ' lit' : ''}"></span>`).join('');
  const relics = run.relics.map((id) => {
    const r = RELIC_MAP[id];
    return `<span class="relic" title="${r.name}: ${r.text.replace(/<[^>]+>/g, '')}">${r.art}</span>`;
  }).join('') || '<span style="color:#8a6a45;font-size:13px">no relics yet</span>';
  const floor = run.map.currentRow < 0 ? 'Base Camp' : `Room ${run.map.currentRow + 1} / 6`;
  return `<div class="hud">
    <span class="hp">❤️ ${run.hp}/${run.maxHp}<span class="bar"><i style="width:${hpPct}%"></i></span></span>
    <span class="chip gold">🪙 <b>${run.gold}</b></span>
    <span class="chip">🃏 Deck <b>${run.deck.length}</b></span>
    <span class="chip">🧪 Potions <b>${run.potions.length}</b></span>
    <span class="relics">${relics}</span>
    <span class="floor">${floor}</span>
    <span class="kindle"><span class="label">KINDLE</span><span class="embers">${embers}</span>
    <span class="echo${echo ? ' on' : ''}">${echo ? '🔥 PHOENIX ECHO READY — next card plays twice!' : '5 Ember = Phoenix Echo'}</span></span>
  </div>`;
}
export function toast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200);
}
