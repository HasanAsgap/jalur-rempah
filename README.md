# JALUR REMPAH — Indonesian Spice Route

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/HasanAsgap/jalur-rempah/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/HasanAsgap/jalur-rempah/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600)

A roguelike deckbuilder on the Indonesian spice route. Captain a Pinisi,
build a deck of spice, wind, poison, and plunder cards, sail a branching
island map through three acts, and bring down the Cursed Spice King.

## Real content

- **64 cards** — 28 attacks, 27 skills, 9 powers; 28 common, 24 uncommon, 12 rare
- **24 relics** with passive effects that change each run
- **27 enemies** — 18 normal enemies, 6 elites, and 3 act bosses
- **14 events** with two-choice outcomes
- **3 acts** — Malacca Strait, Banda Sea, and Spice Ocean
- **39 floors** and **108 islands** across the full route
- **Signature mechanics** — Plunder Ducats on attacks, Wind-scaling damage,
  mid-combat Ducat spending, Poison detonation, and provisions that heal 10

## Play

Open `game/index.html` in desktop Chrome, or run:

```text
node serve.ts
```

Then open `http://localhost:8080`.

- Click a card to play it; click an enemy to choose the target.
- Space ends the turn. D views the deck. Esc closes overlays.
- Win combat to draft 1 of 3 cards; elites and bosses also grant a relic.
- Rest to heal or forge a card. Visit markets to buy cards and relics or
  remove a card. Events force trade-offs between Ducats, health, max HP,
  and relics.
- Lose when hull health reaches zero. Win by defeating the Act 3 boss.

## Structure

```text
main.ts                  # make.fun entrypoint: copies game/ + screenshots/
serve.ts                 # local static server
game/
  index.html             # 1280x800 canvas
  src/
    data.js              # cards, relics, enemies, events, acts
    engine.js            # run state, combat, map, rewards, shop, events
    render.js            # all canvas art and UI
    main.js              # input, loop, screenshot states
vendor/
  makefun-game.ts        # make.fun library, unmodified
screenshots/             # real browser renders of the game
```

Built for make.fun `best-roguelike-deckbuilder-game-20261211-1600` by
JIN BLACK for HASAN ASGAP.

## License

MIT — see `LICENSE`.

## Systems outline
- MONSOON_WIND_CYCLE
- SPICE_CARGO_HOLD_OR_EXPORT
- MID_COMBAT_DUCAT_MARKET
- POISON_DETONATION_ENGINE
- LIVE_CARD_PREVIEW_PIPELINE
- CARD_CATALOG_64
- RELIC_CATALOG_24
- ENEMY_ROSTER_27
- ARCHIPELAGO_108_ISLANDS_3_ACTS
- PAINTERLY_WOODCUT_RENDERER

SEALED_CARGO_VS_BURN ACT3_BESPOKE_BOSS_PHASES MONSOON_WIND_CYCLE

ACT3_BESPOKE_BOSS_BANDA_API MID_COMBAT_DUCAT_MARKET LIVE_CARD_PREVIEW_PIPELINE CARD_CATALOG_64 RELIC_CATALOG_24 ENEMY_ROSTER_27 ARCHIPELAGO_108_ISLANDS_3_ACTS
