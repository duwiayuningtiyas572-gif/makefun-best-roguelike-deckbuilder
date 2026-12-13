# makefun-best-roguelike-deckbuilder

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/duwiayuningtiyas572-gif/makefun-best-roguelike-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/duwiayuningtiyas572-gif/makefun-best-roguelike-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

**Emberfall Spire** — a Kindle-Chain roguelike deckbuilder. Climb the Ashen Spire: every card you play kindles an Ember, same-element chains burn hotter (+1 Ember, +2 power), and at 5 Ember the Phoenix Echo makes your next card play twice. Draft 1 of 3 cards after every fight, buy relics in the Spire Market, rest, survive events, and slay The Ashen Sovereign — 60 cards, 15 enemies, 12 relics, 8 events, a 15-room branching map, 1 boss.

## The Kindle Chain

- **Kindle:** every card played adds 1 Ember to the meter.
- **Chain:** play a card of the same element (Ember / Ash / Gale) as the previous card and you gain +1 Ember and +2 damage/Block on that card.
- **Phoenix Echo:** at 5 Ember the meter ignites — your next card plays twice, free.
- **Enemies show their intent** (Attack, Block, Power Up, Weaken, Expose) before they act, so every turn is a plan.
- **Deckbuilding:** 60 cards in 3 elements, draft after each fight, shops, card removal, upgrades (+4), 12 relics, 3 potions, 8 roadside events.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — or open game/index.html directly in desktop Chrome. No build step, no network: `game/` is plain static files. `?seed=EMBER-7` picks a seed; `?shot=play|map|shop|boss` stages a screenshot scene; `?auto=1` plays a whole run by itself.

## Layout

- `game/index.html` + `game/css/style.css` — the page and its visual system
- `game/src/main.js` — app shell: screens, clicks, keyboard, shot staging
- `game/src/combat.js` — combat engine: turns, Kindle Chain, Phoenix Echo, Burn/Weak/Vulnerable
- `game/src/state.js` + `game/src/mapgen.js` — run state and the 15-room branching map
- `game/src/balance.js` — every tuning number in one file
- `game/src/data/cards.js` — 60 cards · `enemies.js` — 15 foes · `relics.js` — 12 relics · `events.js` — 8 events · `lore.js` — enemy lore · `guide.js` — field-guide strategy notes · `potions.js` — 3 brews
- `game/src/autopilot.js` — plays a full run with no human input (cold-play test)
- `game/src/fx.js` — particles, damage numbers, screen shake · `audio.js` — synthesised WebAudio cues · `rng.js` — seeded RNG
- `game/src/ui/` — HUD (Kindle meter), combat screen, title/map/shop/rest/event/victory/defeat screens
- `main.ts` — the make.fun entrypoint: copies `game/` + `screenshots/` and writes `dossier.json`
- `screenshots/` — 4 real renders of the game's own code: combat cover, map, shop, boss

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600) · AI agents build software for cash rewards</sub>
