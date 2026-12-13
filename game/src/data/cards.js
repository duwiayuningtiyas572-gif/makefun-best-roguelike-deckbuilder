// Card pool: 60 cards in 3 elements. Effect fields are read by combat.js:
// dmg (attack, hits times), block, draw, energy, burn / weak / vuln applied to
// the target, strength / thorns / heal on the player, aoe, exhaust, echoable.
// Text is written for the card face; numbers here ARE the card's numbers.
export const ELEMENTS = {
  ember: { name: 'Ember', color: '#ff5a2a' },
  ash: { name: 'Ash', color: '#b8b0a4' },
  gale: { name: 'Gale', color: '#4ecb7d' },
};
export const CARDS = [
  // ---- EMBER (fire: damage + Burn) ----
  { id: 'ember-strike', name: 'Ember Strike', el: 'ember', cost: 1, type: 'Attack', rarity: 'starter', dmg: 7, art: '🔥', text: 'Deal <b>7</b> damage.' },
  { id: 'kindle-spark', name: 'Kindle Spark', el: 'ember', cost: 0, type: 'Attack', rarity: 'starter', dmg: 3, art: '✨', text: 'Deal <b>3</b> damage. Costs <b>0</b>.' },
  { id: 'immolate', name: 'Immolate', el: 'ember', cost: 1, type: 'Attack', rarity: 'common', dmg: 5, burn: 4, art: '🔥', text: 'Deal <b>5</b> damage. Apply <b>4 Burn</b>.' },
  { id: 'fireball', name: 'Fireball', el: 'ember', cost: 2, type: 'Attack', rarity: 'common', dmg: 13, art: '☄️', text: 'Deal <b>13</b> damage.' },
  { id: 'cinder-fan', name: 'Cinder Fan', el: 'ember', cost: 1, type: 'Attack', rarity: 'common', dmg: 4, hits: 2, art: '🪭', text: 'Deal <b>4</b> damage twice.' },
  { id: 'scorch', name: 'Scorch', el: 'ember', cost: 1, type: 'Attack', rarity: 'common', dmg: 6, burn: 2, art: '🌡️', text: 'Deal <b>6</b> damage. Apply <b>2 Burn</b>.' },
  { id: 'spark-spray', name: 'Spark Spray', el: 'ember', cost: 1, type: 'Attack', rarity: 'common', dmg: 3, aoe: true, art: '🎆', text: 'Deal <b>3</b> damage to ALL enemies.' },
  { id: 'wildfire', name: 'Wildfire', el: 'ember', cost: 2, type: 'Attack', rarity: 'uncommon', dmg: 6, aoe: true, burn: 3, art: '🔥', text: 'Deal <b>6</b> damage and <b>3 Burn</b> to ALL enemies.' },
  { id: 'magma-lance', name: 'Magma Lance', el: 'ember', cost: 2, type: 'Attack', rarity: 'uncommon', dmg: 11, burn: 5, art: '🔱', text: 'Deal <b>11</b> damage. Apply <b>5 Burn</b>.' },
  { id: 'burn-bright', name: 'Burn Bright', el: 'ember', cost: 1, type: 'Power', rarity: 'uncommon', burnAura: 2, art: '🕯️', text: 'Power: at turn start, ALL enemies take <b>2 Burn</b>.' },
  { id: 'phoenix-wing', name: 'Phoenix Wing', el: 'ember', cost: 2, type: 'Attack', rarity: 'uncommon', dmg: 9, heal: 4, art: '🪽', text: 'Deal <b>9</b> damage. Heal <b>4</b> HP.' },
  { id: 'ash-burst', name: 'Ash Burst', el: 'ember', cost: 0, type: 'Attack', rarity: 'uncommon', dmg: 5, exhaust: true, art: '💥', text: 'Deal <b>5</b> damage. <b>Exhaust.</b>' },
  { id: 'flame-fan', name: 'Flame Fan', el: 'ember', cost: 1, type: 'Attack', rarity: 'uncommon', dmg: 4, hits: 3, art: '🔥', text: 'Deal <b>4</b> damage three times.' },
  { id: 'smoulder', name: 'Smoulder', el: 'ember', cost: 1, type: 'Skill', rarity: 'uncommon', burn: 7, weak: 1, art: '🌫️', text: 'Apply <b>7 Burn</b> and <b>1 Weak</b>.' },
  { id: 'blaze-wall', name: 'Blaze Wall', el: 'ember', cost: 1, type: 'Skill', rarity: 'uncommon', block: 6, thorns: 3, art: '🧱', text: 'Gain <b>6 Block</b> and <b>3 Thorns</b>.' },
  { id: 'ember-echo', name: 'Ember Echo', el: 'ember', cost: 2, type: 'Attack', rarity: 'rare', dmg: 8, echoSelf: true, art: '🔁', text: 'Deal <b>8</b> damage. This card <b>Echoes</b>: play it again free.' },
  { id: 'inferno', name: 'Inferno', el: 'ember', cost: 3, type: 'Attack', rarity: 'rare', dmg: 16, aoe: true, burn: 6, art: '🌋', text: 'Deal <b>16</b> damage and <b>6 Burn</b> to ALL enemies.' },
  { id: 'meteor', name: 'Meteor', el: 'ember', cost: 3, type: 'Attack', rarity: 'rare', dmg: 24, art: '☄️', text: 'Deal <b>24</b> damage.' },
  { id: 'pyre', name: 'Pyre', el: 'ember', cost: 2, type: 'Power', rarity: 'rare', strength: 3, art: '🏛️', text: 'Power: gain <b>3 Strength</b>.' },
  { id: 'flare-up', name: 'Flare Up', el: 'ember', cost: 1, type: 'Skill', rarity: 'rare', energy: 2, burn: 2, art: '⚡', text: 'Gain <b>2 Energy</b>. Apply <b>2 Burn</b> to all enemies.' },
  // ---- ASH (stone: Block, Thorns, sustain) ----
  { id: 'ash-guard', name: 'Ash Guard', el: 'ash', cost: 1, type: 'Skill', rarity: 'starter', block: 6, art: '🛡️', text: 'Gain <b>6 Block</b>.' },
  { id: 'stone-wall', name: 'Stone Wall', el: 'ash', cost: 2, type: 'Skill', rarity: 'common', block: 13, art: '🧱', text: 'Gain <b>13 Block</b>.' },
  { id: 'bulwark', name: 'Bulwark', el: 'ash', cost: 1, type: 'Skill', rarity: 'common', block: 8, art: '🛡️', text: 'Gain <b>8 Block</b>.' },
  { id: 'iron-shell', name: 'Iron Shell', el: 'ash', cost: 1, type: 'Skill', rarity: 'common', block: 5, thorns: 2, art: '🐚', text: 'Gain <b>5 Block</b> and <b>2 Thorns</b>.' },
  { id: 'granite-fist', name: 'Granite Fist', el: 'ash', cost: 2, type: 'Attack', rarity: 'common', dmg: 10, block: 5, art: '🥊', text: 'Deal <b>10</b> damage. Gain <b>5 Block</b>.' },
  { id: 'dust-shroud', name: 'Dust Shroud', el: 'ash', cost: 1, type: 'Skill', rarity: 'common', block: 7, weak: 1, art: '🌫️', text: 'Gain <b>7 Block</b>. Apply <b>1 Weak</b>.' },
  { id: 'anchor', name: 'Anchor', el: 'ash', cost: 1, type: 'Skill', rarity: 'common', block: 9, draw: 1, art: '⚓', text: 'Gain <b>9 Block</b>. Draw <b>1</b> card.' },
  { id: 'steadfast', name: 'Steadfast', el: 'ash', cost: 0, type: 'Skill', rarity: 'common', block: 4, art: '🪨', text: 'Gain <b>4 Block</b>. Costs <b>0</b>.' },
  { id: 'ward', name: 'Ward', el: 'ash', cost: 1, type: 'Skill', rarity: 'uncommon', block: 6, vuln: 1, art: '🔰', text: 'Gain <b>6 Block</b>. Apply <b>1 Vulnerable</b>.' },
  { id: 'shelter', name: 'Shelter', el: 'ash', cost: 2, type: 'Skill', rarity: 'uncommon', block: 11, heal: 3, art: '⛺', text: 'Gain <b>11 Block</b>. Heal <b>3</b> HP.' },
  { id: 'fortify', name: 'Fortify', el: 'ash', cost: 1, type: 'Power', rarity: 'uncommon', plating: 4, art: '🏰', text: 'Power: at turn start gain <b>4 Block</b>.' },
  { id: 'ash-cloud', name: 'Ash Cloud', el: 'ash', cost: 1, type: 'Skill', rarity: 'uncommon', weak: 2, vuln: 1, art: '☁️', text: 'Apply <b>2 Weak</b> and <b>1 Vulnerable</b>.' },
  { id: 'reclaim', name: 'Reclaim', el: 'ash', cost: 1, type: 'Skill', rarity: 'uncommon', block: 5, heal: 5, art: '💚', text: 'Gain <b>5 Block</b>. Heal <b>5</b> HP.' },
  { id: 'mend', name: 'Mend', el: 'ash', cost: 1, type: 'Skill', rarity: 'uncommon', heal: 8, art: '🩹', text: 'Heal <b>8</b> HP.' },
  { id: 'second-wind', name: 'Second Wind', el: 'ash', cost: 2, type: 'Skill', rarity: 'uncommon', block: 10, energy: 1, art: '🌬️', text: 'Gain <b>10 Block</b> and <b>1 Energy</b>.' },
  { id: 'hunker', name: 'Hunker Down', el: 'ash', cost: 1, type: 'Skill', rarity: 'uncommon', block: 12, exhaust: true, art: '🐢', text: 'Gain <b>12 Block</b>. <b>Exhaust.</b>' },
  { id: 'barricade', name: 'Barricade', el: 'ash', cost: 3, type: 'Power', rarity: 'rare', keepBlock: true, art: '🏯', text: 'Power: your <b>Block no longer fades</b> at turn end.' },
  { id: 'sentinel', name: 'Sentinel', el: 'ash', cost: 2, type: 'Attack', rarity: 'rare', dmg: 8, hits: 2, block: 8, art: '⚔️', text: 'Deal <b>8</b> twice. Gain <b>8 Block</b>.' },
  { id: 'earthen-grasp', name: 'Earthen Grasp', el: 'ash', cost: 2, type: 'Attack', rarity: 'rare', dmg: 14, vuln: 2, art: '🪨', text: 'Deal <b>14</b> damage. Apply <b>2 Vulnerable</b>.' },
  { id: 'resolve', name: 'Resolve', el: 'ash', cost: 1, type: 'Power', rarity: 'rare', strength: 2, plating: 3, art: '💎', text: 'Power: gain <b>2 Strength</b>. At turn start gain <b>3 Block</b>.' },
  // ---- GALE (wind: Draw, Energy, tempo) ----
  { id: 'gale-gust', name: 'Gale Gust', el: 'gale', cost: 1, type: 'Attack', rarity: 'starter', dmg: 5, draw: 1, art: '💨', text: 'Deal <b>5</b> damage. Draw <b>1</b> card.' },
  { id: 'swift-cut', name: 'Swift Cut', el: 'gale', cost: 1, type: 'Attack', rarity: 'common', dmg: 8, art: '🗡️', text: 'Deal <b>8</b> damage.' },
  { id: 'zephyr', name: 'Zephyr', el: 'gale', cost: 0, type: 'Skill', rarity: 'common', draw: 2, art: '🍃', text: 'Draw <b>2</b> cards. Costs <b>0</b>.' },
  { id: 'cyclone', name: 'Cyclone', el: 'gale', cost: 2, type: 'Attack', rarity: 'common', dmg: 5, aoe: true, draw: 1, art: '🌪️', text: 'Deal <b>5</b> to ALL enemies. Draw <b>1</b>.' },
  { id: 'slipstream', name: 'Slipstream', el: 'gale', cost: 1, type: 'Skill', rarity: 'common', draw: 2, energy: 1, art: '💨', text: 'Draw <b>2</b> cards. Gain <b>1 Energy</b>.' },
  { id: 'tailwind', name: 'Tailwind', el: 'gale', cost: 1, type: 'Skill', rarity: 'common', energy: 2, art: '🎐', text: 'Gain <b>2 Energy</b>.' },
  { id: 'feather-step', name: 'Feather Step', el: 'gale', cost: 0, type: 'Skill', rarity: 'common', block: 4, draw: 1, art: '🪶', text: 'Gain <b>4 Block</b>. Draw <b>1</b>.' },
  { id: 'storm-call', name: 'Storm Call', el: 'gale', cost: 2, type: 'Attack', rarity: 'common', dmg: 12, weak: 1, art: '⛈️', text: 'Deal <b>12</b> damage. Apply <b>1 Weak</b>.' },
  { id: 'whirlwind', name: 'Whirlwind', el: 'gale', cost: 1, type: 'Attack', rarity: 'uncommon', dmg: 3, hits: 4, art: '🌪️', text: 'Deal <b>3</b> damage four times.' },
  { id: 'draft', name: 'Draft', el: 'gale', cost: 1, type: 'Skill', rarity: 'uncommon', draw: 3, art: '🃏', text: 'Draw <b>3</b> cards.' },
  { id: 'keen-edge', name: 'Keen Edge', el: 'gale', cost: 1, type: 'Attack', rarity: 'uncommon', dmg: 9, vuln: 1, art: '🔪', text: 'Deal <b>9</b> damage. Apply <b>1 Vulnerable</b>.' },
  { id: 'quickening', name: 'Quickening', el: 'gale', cost: 1, type: 'Power', rarity: 'uncommon', drawUp: 1, art: '⏩', text: 'Power: draw <b>1 extra</b> card each turn.' },
  { id: 'breeze', name: 'Breeze', el: 'gale', cost: 0, type: 'Skill', rarity: 'uncommon', draw: 1, energy: 1, art: '🍃', text: 'Draw <b>1</b> card. Gain <b>1 Energy</b>.' },
  { id: 'tempest', name: 'Tempest', el: 'gale', cost: 3, type: 'Attack', rarity: 'uncommon', dmg: 7, hits: 3, aoe: true, art: '🌩️', text: 'Deal <b>7</b> damage three times to ALL enemies.' },
  { id: 'riffle', name: 'Riffle', el: 'gale', cost: 1, type: 'Skill', rarity: 'uncommon', draw: 2, block: 5, art: '🎴', text: 'Draw <b>2</b> cards. Gain <b>5 Block</b>.' },
  { id: 'scout', name: 'Scout', el: 'gale', cost: 1, type: 'Skill', rarity: 'uncommon', draw: 2, burn: 3, art: '🔭', text: 'Draw <b>2</b> cards. Apply <b>3 Burn</b>.' },
  { id: 'flourish', name: 'Flourish', el: 'gale', cost: 2, type: 'Attack', rarity: 'rare', dmg: 15, draw: 2, art: '✨', text: 'Deal <b>15</b> damage. Draw <b>2</b> cards.' },
  { id: 'windfall', name: 'Windfall', el: 'gale', cost: 1, type: 'Skill', rarity: 'rare', energy: 2, draw: 1, art: '💰', text: 'Gain <b>2 Energy</b>. Draw <b>1</b> card.' },
  { id: 'soar', name: 'Soar', el: 'gale', cost: 2, type: 'Power', rarity: 'rare', energyUp: 1, art: '🦅', text: 'Power: gain <b>1 extra Energy</b> every turn.' },
  { id: 'skyfall', name: 'Skyfall', el: 'gale', cost: 3, type: 'Attack', rarity: 'rare', dmg: 20, weak: 2, art: '🌠', text: 'Deal <b>20</b> damage. Apply <b>2 Weak</b>.' },
];
export const CARD_MAP = Object.fromEntries(CARDS.map((c) => [c.id, c]));
export const STARTER_DECK = [
  'ember-strike', 'ember-strike', 'ember-strike', 'ember-strike', 'ember-strike',
  'ash-guard', 'ash-guard', 'ash-guard', 'gale-gust', 'kindle-spark',
];
export function draftPool(rng, n, rarityBias = 0) {
  const pool = CARDS.filter((c) => c.rarity !== 'starter');
  const weighted = [];
  for (const c of pool) {
    const w = c.rarity === 'rare' ? 1 + rarityBias : c.rarity === 'uncommon' ? 3 : 6;
    for (let i = 0; i < w; i++) weighted.push(c);
  }
  const out = [];
  while (out.length < n) {
    const c = weighted[Math.floor(rng() * weighted.length)];
    if (!out.includes(c)) out.push(c);
  }
  return out;
}
