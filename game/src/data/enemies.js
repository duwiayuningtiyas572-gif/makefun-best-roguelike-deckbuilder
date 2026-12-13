// Enemies: 12 normal, 2 elite, 1 boss = 15 foes. Each has an intent table:
// the game rolls one move per turn and SHOWS it before the enemy acts, so
// the player plans around it. hp is a [min, max] roll at encounter time.
export const ENEMIES = [
  { id: 'cinder-rat', name: 'Cinder Rat', art: '🐀', hp: [22, 28], gold: [12, 18], tier: 'normal',
    moves: [{ kind: 'attack', dmg: 5 }, { kind: 'attack', dmg: 7 }, { kind: 'debuff', weak: 1 }] },
  { id: 'ash-mite', name: 'Ash Mite', art: '🪲', hp: [18, 24], gold: [10, 16], tier: 'normal',
    moves: [{ kind: 'attack', dmg: 4 }, { kind: 'attack', dmg: 4 }, { kind: 'block', block: 8 }] },
  { id: 'ember-wisp', name: 'Ember Wisp', art: '👻', hp: [20, 26], gold: [12, 18], tier: 'normal',
    moves: [{ kind: 'attack', dmg: 6 }, { kind: 'debuff', vuln: 1 }, { kind: 'attack', dmg: 8 }] },
  { id: 'soot-bat', name: 'Soot Bat', art: '🦇', hp: [24, 30], gold: [13, 19], tier: 'normal',
    moves: [{ kind: 'attack', dmg: 5 }, { kind: 'attack', dmg: 5 }, { kind: 'attack', dmg: 9 }] },
  { id: 'slag-hound', name: 'Slag Hound', art: '🐺', hp: [30, 38], gold: [15, 22], tier: 'normal',
    moves: [{ kind: 'attack', dmg: 8 }, { kind: 'attack', dmg: 6 }, { kind: 'buff', strength: 2 }] },
  { id: 'gale-hawk', name: 'Gale Hawk', art: '🦅', hp: [26, 34], gold: [14, 20], tier: 'normal',
    moves: [{ kind: 'attack', dmg: 7 }, { kind: 'attack', dmg: 7 }, { kind: 'debuff', weak: 1 }] },
  { id: 'dust-imp', name: 'Dust Imp', art: '😈', hp: [22, 28], gold: [12, 18], tier: 'normal',
    moves: [{ kind: 'debuff', vuln: 1 }, { kind: 'attack', dmg: 6 }, { kind: 'attack', dmg: 6 }] },
  { id: 'crag-beetle', name: 'Crag Beetle', art: '🪳', hp: [34, 42], gold: [16, 23], tier: 'normal',
    moves: [{ kind: 'block', block: 10 }, { kind: 'attack', dmg: 7 }, { kind: 'attack', dmg: 9 }] },
  { id: 'flame-sprite', name: 'Flame Sprite', art: '🧚', hp: [24, 30], gold: [14, 21], tier: 'normal',
    moves: [{ kind: 'attack', dmg: 6 }, { kind: 'buff', strength: 2 }, { kind: 'attack', dmg: 10 }] },
  { id: 'hollow-squire', name: 'Hollow Squire', art: '🛡️', hp: [36, 44], gold: [17, 24], tier: 'normal',
    moves: [{ kind: 'block', block: 12 }, { kind: 'attack', dmg: 8 }, { kind: 'attack', dmg: 8 }] },
  { id: 'spire-warden', name: 'Spire Warden', art: '🗿', hp: [40, 48], gold: [18, 26], tier: 'normal',
    moves: [{ kind: 'attack', dmg: 9 }, { kind: 'block', block: 10 }, { kind: 'buff', strength: 3 }] },
  { id: 'coal-serpent', name: 'Coal Serpent', art: '🐍', hp: [32, 40], gold: [16, 24], tier: 'normal',
    moves: [{ kind: 'attack', dmg: 7 }, { kind: 'debuff', weak: 1 }, { kind: 'attack', dmg: 11 }] },
  // ---- Elites ----
  { id: 'magma-colossus', name: 'Magma Colossus', art: '🗿', hp: [68, 76], gold: [35, 45], tier: 'elite',
    moves: [{ kind: 'attack', dmg: 12 }, { kind: 'attack', dmg: 9 }, { kind: 'buff', strength: 3 }, { kind: 'block', block: 14 }] },
  { id: 'storm-herald', name: 'Storm Herald', art: '🌩️', hp: [64, 72], gold: [35, 45], tier: 'elite',
    moves: [{ kind: 'attack', dmg: 10 }, { kind: 'debuff', vuln: 1 }, { kind: 'attack', dmg: 14 }, { kind: 'buff', strength: 2 }] },
  // ---- Boss ----
  { id: 'ashen-sovereign', name: 'The Ashen Sovereign', art: '👑', hp: [130, 130], gold: [0, 0], tier: 'boss',
    moves: [{ kind: 'attack', dmg: 14 }, { kind: 'attack', dmg: 11 }, { kind: 'buff', strength: 3 },
      { kind: 'debuff', weak: 1 }, { kind: 'block', block: 16 }, { kind: 'attack', dmg: 18 }] },
];
export const ENEMY_MAP = Object.fromEntries(ENEMIES.map((e) => [e.id, e]));
export const NORMAL_IDS = ENEMIES.filter((e) => e.tier === 'normal').map((e) => e.id);
export const ELITE_IDS = ENEMIES.filter((e) => e.tier === 'elite').map((e) => e.id);
export const BOSS_ID = 'ashen-sovereign';
