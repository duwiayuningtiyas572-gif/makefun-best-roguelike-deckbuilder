// Potions: three brews, each with a real in-combat effect. The shop sells
// the Healing Draught; the other two are found in events and elite rewards.
// Combat reads the effect table; the HUD lists what the player carries.
export const POTIONS = {
  heal: { name: 'Healing Draught', art: '🧪', text: 'Heal 15 HP in combat.', heal: 15 },
  energy: { name: 'Surge Tonic', art: '⚡', text: 'Gain 2 Energy in combat.', energy: 2 },
  fire: { name: 'Phoenix Flask', art: '🔥', text: 'Deal 12 damage to ALL enemies.', damage: 12 },
};
export const POTION_IDS = Object.keys(POTIONS);
