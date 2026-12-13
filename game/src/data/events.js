// Events: 8 roadside encounters. Each offers 2-3 real choices with real
// costs and rewards — never a free lunch, never a dead end. The event text
// is shown in full on the event screen; choices resolve immediately.
export const EVENTS = [
  { id: 'shrine', title: 'Shrine of Embers', art: '⛩️',
    text: 'A small shrine glows in the ash. An old flame whispers: feed it a card, and it will feed you back.',
    choices: [
      { label: 'Offer a card (remove one)', kind: 'removeCard', detail: 'Remove a card from your deck, gain 40 gold.' },
      { label: 'Pray (heal 12 HP)', kind: 'heal', amount: 12, detail: 'Kneel. The flame warms your wounds.' },
      { label: 'Leave', kind: 'leave', detail: 'Walk on. The flame dims behind you.' },
    ] },
  { id: 'fountain', title: 'Fountain of Ash', art: '⛲',
    text: 'Grey water bubbles in a cracked basin. It smells of smoke and rain. Something glints at the bottom.',
    choices: [
      { label: 'Drink (heal 10 HP)', kind: 'heal', amount: 10, detail: 'Cold, gritty, and somehow kind.' },
      { label: 'Fish out the gold (+35)', kind: 'gold', amount: 35, detail: 'A drowned traveller’s purse.' },
      { label: 'Leave', kind: 'leave', detail: 'Some water is best left alone.' },
    ] },
  { id: 'cursed-chest', title: 'Cursed Chest', art: '🧰',
    text: 'A chest bound in black iron. The lock is already open. Inside: a relic, and a curse that bites.',
    choices: [
      { label: 'Take the relic (lose 8 HP)', kind: 'relicHurt', amount: 8, detail: 'Gain a random relic. The curse takes its price.' },
      { label: 'Smash it (+25 gold)', kind: 'gold', amount: 25, detail: 'Splinters and a few coins. No curse.' },
      { label: 'Leave', kind: 'leave', detail: 'An open chest in the ash is a trap with manners.' },
    ] },
  { id: 'old-sage', title: 'The Old Sage', art: '🧙',
    text: 'A sage sits by the road, shuffling a deck of blank cards. “Your deck is loud,” she says. “Let me quiet one card — or teach one to burn brighter.”',
    choices: [
      { label: 'Upgrade a card', kind: 'upgradeCard', detail: 'Pick a card: +4 damage or +4 Block, forever.' },
      { label: 'Remove a card', kind: 'removeCard', detail: 'Remove a card from your deck.' },
      { label: 'Leave', kind: 'leave', detail: 'She nods, already shuffling for the next climber.' },
    ] },
  { id: 'mirror', title: 'Mirror of Smoke', art: '🪞',
    text: 'A tall mirror stands where no wall should be. Your reflection plays a card you have never seen — and offers it to you, for a price in blood.',
    choices: [
      { label: 'Take the rare card (lose 6 HP)', kind: 'rareCardHurt', amount: 6, detail: 'Add a random rare card to your deck.' },
      { label: 'Shatter it (+20 gold)', kind: 'gold', amount: 20, detail: 'Seven years of luck, spent at once.' },
      { label: 'Leave', kind: 'leave', detail: 'Your reflection waves goodbye. Slowly.' },
    ] },
  { id: 'wanderer', title: 'Wandering Merchant', art: '🧳',
    text: 'A merchant with a cart of oddities flags you down. “Climber! One relic, one price, no haggling — I like your face, so the price is your health.”',
    choices: [
      { label: 'Buy a relic (lose 7 HP)', kind: 'relicHurt', amount: 7, detail: 'Gain a random relic.' },
      { label: 'Buy a potion (30 gold)', kind: 'buyPotion', amount: 30, detail: 'A healing draught, fairly priced.' },
      { label: 'Leave', kind: 'leave', detail: 'He shrugs and trundles into the ash.' },
    ] },
  { id: 'campfire-tale', title: 'Campfire Tale', art: '🔥',
    text: 'Another climber shares your fire for the night and tells you how she beat the Sovereign: “Kindle, kindle, kindle — then let the Phoenix do the talking.”',
    choices: [
      { label: 'Listen well (+1 max HP, heal 6)', kind: 'maxHp', amount: 6, detail: 'Her advice steadies your heart.' },
      { label: 'Trade stories (+30 gold)', kind: 'gold', amount: 30, detail: 'She pays for a good tale.' },
      { label: 'Leave', kind: 'leave', detail: 'The fire crackles on without you.' },
    ] },
  { id: 'trap-door', title: 'Trap Door', art: '🕳️',
    text: 'The floor gives way. You land in a cellar full of old climbing gear — and something nesting in the dark.',
    choices: [
      { label: 'Fight the nest (elite fight)', kind: 'eliteFight', detail: 'A hard fight, but the nest guards a relic.' },
      { label: 'Grab gear and run (+40 gold)', kind: 'gold', amount: 40, detail: 'Quick hands, quicker feet.' },
      { label: 'Leave quietly', kind: 'leave', detail: 'Some doors are better left unopened.' },
    ] },
];
export const EVENT_MAP = Object.fromEntries(EVENTS.map((e) => [e.id, e]));
