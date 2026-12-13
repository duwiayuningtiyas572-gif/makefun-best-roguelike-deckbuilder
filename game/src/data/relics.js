// Relics: 12 passive treasures. Each has a hook name the engine checks:
// onCombatStart, onTurnStart, onCardPlayed, onKill, onRest, onShop, passive.
// The relic bar in the HUD shows every relic the run has earned.
export const RELICS = [
  { id: 'ember-heart', name: 'Ember Heart', art: '❤️', hook: 'onCombatStart', text: 'Start each combat with <b>+1 Ember</b> on the Kindle meter.' },
  { id: 'ashen-idol', name: 'Ashen Idol', art: '🗿', hook: 'onCombatStart', text: 'Start each combat with <b>8 Block</b>.' },
  { id: 'gale-charm', name: 'Gale Charm', art: '🍃', hook: 'onTurnStart', text: 'Draw <b>1 extra</b> card on your first turn.' },
  { id: 'phoenix-feather', name: 'Phoenix Feather', art: '🪶', hook: 'onDeath', text: 'Once per run, survive a fatal blow at <b>1 HP</b>.' },
  { id: 'stone-patience', name: 'Stone of Patience', art: '🪨', hook: 'onTurnStart', text: 'Gain <b>3 Block</b> at the start of every turn.' },
  { id: 'coin-purse', name: 'Coin Purse', art: '👛', hook: 'onKill', text: 'Gain <b>+8 gold</b> after every fight.' },
  { id: 'whetstone', name: 'Whetstone', art: '🗡️', hook: 'passive', text: 'Your Attacks deal <b>+2 damage</b>.' },
  { id: 'thornmail', name: 'Thornmail', art: '🌵', hook: 'passive', text: 'You have <b>+3 Thorns</b> at all times.' },
  { id: 'lantern', name: 'Lantern of the Deep', art: '🏮', hook: 'onCombatStart', text: 'Enemies start combat with <b>2 Burn</b>.' },
  { id: 'hourglass', name: 'Hourglass', art: '⏳', hook: 'onTurnStart', text: 'Your first card each turn costs <b>0</b>.' },
  { id: 'blood-vial', name: 'Blood Vial', art: '🧪', hook: 'onKill', text: 'Heal <b>4 HP</b> after every fight.' },
  { id: 'lucky-dice', name: 'Lucky Dice', art: '🎲', hook: 'onDraft', text: 'Card drafts offer <b>4 choices</b> instead of 3.' },
];
export const RELIC_MAP = Object.fromEntries(RELICS.map((r) => [r.id, r]));
export function hasRelic(run, id) { return run.relics.includes(id); }
