// Balance: every number that shapes a run lives here, so tuning is one
// file, not a hunt through the engine. Combat reads these; nothing else
// hard-codes them.
export const KINDLE_THRESHOLD = 5; // Ember needed to ignite a Phoenix Echo
export const CHAIN_BONUS = 2; // +damage / +Block on a same-element chain
export const BASE_ENERGY = 3; // energy per turn
export const HAND_SIZE = 5; // cards drawn per turn
export const PLAYER_MAX_HP = 70;
export const PLAYER_START_GOLD = 40;
export const REST_HEAL_FRACTION = 0.3;
export const MAP_ROWS = 5; // rows before the boss room
export const DRAFT_CHOICES = 3;
export const SHOP_CARD_PRICES = { common: 45, uncommon: 70, rare: 110 };
export const SHOP_RELIC_PRICE = 120;
export const SHOP_POTION_PRICE = 35;
export const SHOP_REMOVE_PRICE = 75;
