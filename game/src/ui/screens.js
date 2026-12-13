// Non-combat screens: title, map, card draft, shop, rest site, event,
// victory and defeat. Each returns HTML; main.js binds the clicks.
import { CARD_MAP, draftPool } from '../data/cards.js';
import { RELICS } from '../data/relics.js';
import { FIELD_GUIDE } from '../data/guide.js';
import { POTIONS } from '../data/potions.js';
import { hudHtml } from './hud.js';

export function renderTitle(stage) {
  stage.innerHTML = `<div class="screen" style="justify-content:center">
    <h1 class="title">EMBERFALL<br>SPIRE<span class="sub">A KINDLE-CHAIN DECKBUILDER</span></h1>
    <p class="tagline">Climb the Ashen Spire. Every card you play <b>kindles an Ember</b> —
    play the <b>same element twice</b> in a row and the chain burns hotter: +1 Ember, +2 power.
    At <b>5 Ember</b> the meter ignites and your next card plays <b>twice</b> — the Phoenix Echo.
    Draft cards, buy relics, survive 15 rooms and slay <b>The Ashen Sovereign</b>.</p>
    <div style="display:flex;gap:14px;margin-top:26px">
      <button class="btn" data-act="start">🔥 Begin the Climb</button>
      <button class="btn ghost" data-act="howto">How to Play</button>
    </div>
    <p style="margin-top:22px;color:#b89b6d;font-size:14px">Mouse + keyboard · <span class="kbd">Enter</span> end turn · <span class="kbd">D</span> deck · 60 cards · 15 enemies · 12 relics · 8 events · 1 boss</p>
  </div>`;
}
export function renderHowto(stage) {
  stage.innerHTML = `<div class="screen" style="justify-content:center">
    <div class="panel" style="max-width:680px">
      <h2>How to Play</h2>
      <div class="howto">
        <p><b>1. Fight.</b> Each turn you get <b>3 Energy</b> and draw <b>5 cards</b>. Click a card, then an enemy. Enemies show their <b>intent</b> — Attack, Block, Power Up or Weaken — before they act.</p>
        <p><b>2. Kindle.</b> Every card adds <b>1 Ember</b>. Same element twice in a row: <b>+1 Ember and +2</b> to that card. At <b>5 Ember</b> your next card plays <b>twice</b>.</p>
        <p><b>3. Build.</b> After each fight, draft <b>1 of 3 cards</b>. Shops sell cards and relics; rest sites heal or upgrade; events offer hard choices.</p>
        <p><b>4. Climb.</b> Pick your road on the <b>map</b> — 15 rooms, then the <b>boss</b>. Die and the run ends; win and the Spire is yours.</p>
        <p>Elements: <span style="color:#ff7a2a"><b>Ember</b></span> burns, <span style="color:#d8d2c8"><b>Ash</b></span> shields, <span style="color:#7ae0a0"><b>Gale</b></span> draws and energises.</p>
        <h2 style="font-size:20px;margin-top:14px">Field Guide</h2>
        ${FIELD_GUIDE.map((g) => `<p><b>${g.title}.</b> ${g.tip}</p>`).join('')}
      </div>
      <div style="margin-top:16px"><button class="btn" data-act="start">🔥 Begin the Climb</button></div>
    </div>
  </div>`;
}
const NODE_ICON = { battle: '⚔️', elite: '💀', shop: '🛒', rest: '🔥', event: '❓', boss: '👑' };
const NODE_LABEL = { battle: 'BATTLE', elite: 'ELITE', shop: 'SHOP', rest: 'REST', event: 'EVENT', boss: 'BOSS' };
export function renderMap(stage, run) {
  const rows = run.map.rows.map((row) => {
    const nodes = row.map((n) => {
      const avail = run.map.currentRow + 1 === n.row;
      const cls = n.done ? 'done' : avail ? 'avail' : 'locked';
      return `<div class="node ${cls} ${n.type === 'boss' ? 'bossnode' : ''}" data-node="${n.id}">${NODE_ICON[n.type]}<span class="nl">${NODE_LABEL[n.type]}</span></div>`;
    }).join('');
    return `<div class="mapcol">${nodes}</div>`;
  }).join('');
  stage.innerHTML = `<div class="screen">
    ${hudHtml(run, null)}
    <h2 style="font-size:26px;color:#ffb347;margin:6px 0 2px">🗺️ The Road Up the Spire</h2>
    <p style="color:#d8b98a;font-size:15px;margin-bottom:8px">Choose your next room. Golden rooms are open to you now — every road ends at the Sovereign.</p>
    <div class="mapwrap"><div style="flex:1;display:flex">${rows}</div>
      <div class="mapside"><h2>Your Run</h2>
        <p>HP <b>${run.hp}/${run.maxHp}</b> · Gold <b>${run.gold}</b> · Deck <b>${run.deck.length}</b> cards<br>
        Fights won <b>${run.stats.wins}</b> · Kills <b>${run.stats.kills}</b></p>
        <div class="legend">⚔️ Battle — draft a card after<br>💀 Elite — harder fight, relic reward<br>🛒 Shop — buy cards &amp; relics<br>🔥 Rest — heal 30% or upgrade a card<br>❓ Event — a choice on the road<br>👑 Boss — The Ashen Sovereign</div>
        <div style="margin-top:14px"><button class="btn small ghost" data-act="deck">🃏 View Deck</button></div>
      </div>
    </div>
  </div>`;
}
export function renderDraft(stage, run, choices, title = '🏆 Victory! Draft a Card') {
  const cards = choices.map((c, i) => `
    <div class="card el-${c.el}${c.rarity === 'rare' ? ' rare' : ''}" data-draft="${i}" style="width:190px;height:250px">
      <div class="cost">${c.cost}</div><div class="cname">${c.name}</div>
      <div class="ctype">${c.el.toUpperCase()} · ${c.type.toUpperCase()}${c.rarity === 'rare' ? ' · ★ RARE' : ''}</div>
      <div class="art">${c.art}</div><div class="cdesc">${c.text}</div>
      <div class="cfoot">Click to add to your deck</div>
    </div>`).join('');
  stage.innerHTML = `<div class="screen">
    ${hudHtml(run, null)}
    <h2 style="font-size:28px;color:#ffb347;margin:10px 0 4px">${title}</h2>
    <p style="color:#d8b98a;font-size:16px;margin-bottom:14px">Choose <b>one</b> card to add to your deck — or skip, if none fits your plan.</p>
    <div class="choices">${cards}</div>
    <div style="text-align:center;margin-top:18px"><button class="btn ghost" data-act="skip-draft">Skip — keep my deck as it is</button></div>
  </div>`;
}
export function shopStock(run) {
  const rng = run.rng;
  const cards = draftPool(rng, 5);
  const relics = [...RELICS].sort(() => rng() - 0.5).filter((r) => !run.relics.includes(r.id)).slice(0, 2);
  return { cards, relics, potionPrice: 35, removePrice: 75 };
}
export function renderShop(stage, run, stock) {
  const cards = stock.cards.map((c, i) => `
    <div class="shopitem"><div class="card el-${c.el}" style="width:150px;height:196px;margin:0 auto;cursor:default">
      <div class="cost">${c.cost}</div><div class="cname">${c.name}</div>
      <div class="ctype">${c.el.toUpperCase()} · ${c.type.toUpperCase()}</div>
      <div class="art">${c.art}</div><div class="cdesc">${c.text}</div></div>
      <div class="price">${c.rarity === 'rare' ? 110 : c.rarity === 'uncommon' ? 70 : 45} 🪙</div>
      <button class="btn small" data-buy-card="${i}" ${run.gold >= (c.rarity === 'rare' ? 110 : c.rarity === 'uncommon' ? 70 : 45) ? '' : 'disabled'}>Buy</button></div>`).join('');
  const relics = stock.relics.map((r, i) => `
    <div class="shopitem"><div style="font-size:44px">${r.art}</div><div style="font-weight:800;font-size:16px">${r.name}</div>
      <div style="font-size:13.5px;color:#e8cfa5;line-height:1.4;margin-top:4px">${r.text}</div>
      <div class="price">120 🪙</div>
      <button class="btn small" data-buy-relic="${i}" ${run.gold >= 120 ? '' : 'disabled'}>Buy</button></div>`).join('');
  stage.innerHTML = `<div class="screen">
    ${hudHtml(run, null)}
    <h2 style="font-size:28px;color:#ffb347;margin:10px 0 4px">🛒 Spire Market</h2>
    <p style="color:#d8b98a;font-size:16px;margin-bottom:12px">Your gold: <b style="color:#ffd24d">${run.gold} 🪙</b> — spend it before the Sovereign spends you.</p>
    <div class="shopgrid">${cards}${relics}
      <div class="shopitem"><div style="font-size:44px">${POTIONS.heal.art}</div><div style="font-weight:800;font-size:16px">${POTIONS.heal.name}</div>
        <div style="font-size:13.5px;color:#e8cfa5;margin-top:4px">${POTIONS.heal.text}</div>
        <div class="price">${stock.potionPrice} 🪙</div>
        <button class="btn small" data-buy-potion="1" ${run.gold >= stock.potionPrice ? '' : 'disabled'}>Buy</button></div>
      <div class="shopitem"><div style="font-size:44px">✂️</div><div style="font-weight:800;font-size:16px">Card Removal</div>
        <div style="font-size:13.5px;color:#e8cfa5;margin-top:4px">Remove a card from your deck.</div>
        <div class="price">${stock.removePrice} 🪙</div>
        <button class="btn small" data-act="shop-remove" ${run.gold >= stock.removePrice ? '' : 'disabled'}>Remove…</button></div>
    </div>
    <div style="text-align:center;margin-top:18px"><button class="btn" data-act="leave-shop">Leave the Market → Map</button></div>
  </div>`;
}
export function renderRest(stage, run) {
  stage.innerHTML = `<div class="screen">
    ${hudHtml(run, null)}
    <h2 style="font-size:28px;color:#ffb347;margin:10px 0 4px">🔥 Rest Site</h2>
    <p style="color:#d8b98a;font-size:16px;margin-bottom:14px">A warm fire in the cold ash. You can only do one thing before moving on.</p>
    <div class="choices">
      <div class="panel" style="width:300px;text-align:center"><h2>😴 Rest</h2><p>Heal <b>${Math.round(run.maxHp * 0.3)} HP</b> by the fire.</p>
        <button class="btn" data-act="rest-heal">Rest (+${Math.round(run.maxHp * 0.3)} HP)</button></div>
      <div class="panel" style="width:300px;text-align:center"><h2>⚒️ Smith</h2><p>Upgrade a card: <b>+4 damage or +4 Block</b>, forever.</p>
        <button class="btn" data-act="rest-upgrade">Upgrade a Card</button></div>
    </div>
    <div style="text-align:center;margin-top:18px"><button class="btn ghost" data-act="leave-rest">Move On → Map</button></div>
  </div>`;
}
export function renderEvent(stage, run, ev) {
  const choices = ev.choices.map((c, i) => `
    <div class="panel" style="width:300px;text-align:center"><h2 style="font-size:20px">${c.label}</h2>
      <p>${c.detail}</p><button class="btn small" data-event-choice="${i}">Choose</button></div>`).join('');
  stage.innerHTML = `<div class="screen">
    ${hudHtml(run, null)}
    <h2 style="font-size:28px;color:#ffb347;margin:10px 0 4px">${ev.art} ${ev.title}</h2>
    <p style="font-size:17px;line-height:1.55;color:#f0dcbb;max-width:760px;margin-bottom:16px">${ev.text}</p>
    <div class="choices">${choices}</div>
  </div>`;
}
export function renderVictory(stage, run) {
  const s = run.stats;
  stage.innerHTML = `<div class="screen victory" style="justify-content:center;align-items:center;text-align:center">
    <h1>👑 THE SPIRE IS YOURS</h1>
    <p style="font-size:19px;color:#e8cfa5;max-width:640px;margin-top:10px">The Ashen Sovereign crumbles to embers at your feet. The Kindle you carried up the mountain now lights the whole valley.</p>
    <div class="statgrid">
      <div class="stat"><div class="v">${s.wins}</div><div class="k">FIGHTS WON</div></div>
      <div class="stat"><div class="v">${s.kills}</div><div class="k">ENEMIES SLAIN</div></div>
      <div class="stat"><div class="v">${s.cardsPlayed}</div><div class="k">CARDS PLAYED</div></div>
      <div class="stat"><div class="v">${s.damageDealt}</div><div class="k">DAMAGE DEALT</div></div>
      <div class="stat"><div class="v">${run.deck.length}</div><div class="k">FINAL DECK</div></div>
      <div class="stat"><div class="v">${run.gold} 🪙</div><div class="k">GOLD LEFT</div></div>
    </div>
    <div style="display:flex;gap:14px"><button class="btn" data-act="start">🔥 Climb Again (New Run)</button>
    <button class="btn ghost" data-act="deck">🃏 View Final Deck</button></div>
  </div>`;
}
export function renderDefeat(stage, run) {
  const s = run.stats;
  stage.innerHTML = `<div class="screen" style="justify-content:center;align-items:center;text-align:center">
    <h1 style="font-size:52px;color:#ff6a4d">💀 THE ASH CLAIMS YOU</h1>
    <p style="font-size:19px;color:#e8cfa5;max-width:640px;margin-top:10px">Your Kindle gutters out on room ${run.map.currentRow + 1} of 6. The Spire keeps its Sovereign — for now.</p>
    <div class="statgrid">
      <div class="stat"><div class="v">${s.wins}</div><div class="k">FIGHTS WON</div></div>
      <div class="stat"><div class="v">${s.kills}</div><div class="k">ENEMIES SLAIN</div></div>
      <div class="stat"><div class="v">${s.cardsPlayed}</div><div class="k">CARDS PLAYED</div></div>
    </div>
    <button class="btn" data-act="start">🔥 Try Again (New Run)</button>
  </div>`;
}
export function renderDeck(stage, run, backAct) {
  const minis = run.deck.map((c, i) => {
    const card = CARD_MAP[c.id];
    return `<span class="mini" data-deck-card="${i}">${card.art} ${card.name}${c.up ? ' +' : ''} <span style="color:#8a6a45">(${card.cost})</span></span>`;
  }).join('');
  stage.innerHTML = `<div class="screen">
    ${hudHtml(run, null)}
    <h2 style="font-size:28px;color:#ffb347;margin:10px 0 4px">🃏 Your Deck — ${run.deck.length} cards</h2>
    <p style="color:#d8b98a;font-size:15px;margin-bottom:12px">Click a card to see it. Relics: ${run.relics.length ? run.relics.map((id) => RELICS.find((r) => r.id === id).name).join(', ') : 'none yet'}.</p>
    <div class="decklist">${minis}</div>
    <div id="deck-detail" style="margin-top:16px"></div>
    <div style="margin-top:18px"><button class="btn" data-act="${backAct || 'back'}">← Back</button></div>
  </div>`;
}
export function deckDetailHtml(run, idx) {
  const inst = run.deck[idx]; if (!inst) return '';
  const c = CARD_MAP[inst.id];
  return `<div class="card el-${c.el}" style="width:190px;height:250px;cursor:default">
    <div class="cost">${c.cost}</div><div class="cname">${c.name}${inst.up ? ' +' : ''}</div>
    <div class="ctype">${c.el.toUpperCase()} · ${c.type.toUpperCase()} · ${c.rarity.toUpperCase()}</div>
    <div class="art">${c.art}</div><div class="cdesc">${c.text}</div>
    <div class="cfoot">${inst.up ? 'Upgraded: +4 damage / +4 Block' : 'Not upgraded'}</div></div>`;
}
