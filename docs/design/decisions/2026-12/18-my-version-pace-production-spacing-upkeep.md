# My version (fork `meine-version`): pace scales production, wider and costlier cities

Date: 2026-12-18 (fork owner's request; not an upstream decision)

## Decision

- **Game pace** (Epic 150%, Marathon 200%) now scales, by the same percent:
  research (`tech_cost_percent`), Production of units, buildings, wonders and improvements
  (`production_cost_percent`; Gold purchases follow, since they are priced from Production),
  the Swiss Reserve (`goal_scale_percent`: 7,500 / 10,000 Gold) and World Age prices
  (`objective_scale`: Tribute Gold and Treatise Science).
- **Cities stand one tile further apart** for every faction (`city_gap_extra = 1`), always.
- **City upkeep is 150%** of the standard rule (`city_upkeep_percent = 150`), always: a wide
  empire pays more Gold per city, a smaller one keeps more. Kept moderate on purpose
  ("erstmal eher weniger").

## Faction goals checked

- Scaled: Switzerland (a Gold amount; Gold income is not slowed, so 5,000 would come too early).
- Not scaled: Aztecs (population; growth is not slowed, and wider spacing already limits it),
  Egypt (15 turn ends), Celts cooldown, Sparta (veterans), Athens (techs given away, already
  dearer), Germany (Foundries already cost more Production), Russia (20 improvements, already
  dearer), Inca (Food per turn), held goals (India, Mongols, Rome, Byzantium).

## Why

The fork owner plays slow solo games and prefers fewer, larger cities. Note this deliberately
leans against upstream pillar 10 ("tall is not viable"); it is a personal variant only.

## Addendum (same day): reward fewer cities, punish very many

- **Small-empire bonus:** an empire of at most 5 cities gets +10% Production and Science in
  every city (`small_empire_percent = 10`, `small_empire_cities = 5`; shown as a line in the
  city's yields).
- **Steeper upkeep:** the per-city upkeep rate keeps rising to 10 Gold (standard cap 5), on top
  of the 150%: 10 cities 75 Gold a turn, 15 cities 225, 20 cities 300 (`city_upkeep_cap = 10`).
- **Dearer Settlers:** each further Settler costs 25 Production more than the standard 50-step
  (`settler_step_extra = 25`; scaled by the game pace like all Production).

## Addendum 2: a third, slowest pace

A turn-95 Epic save showed eras still arriving about as fast as Civ 6 Standard (Medieval Age at
turn 92). A fourth pace, **Slowest**, costs everything three times as much (300%). The pace
percents are now `u16` so they can exceed 255.

## Addendum 3 (2026-12-20): barbarians a bit more present

The fork owner found barbarians too rare. A new optional rule `barbarian_percent` (default 100 =
upstream behaviour) is set to **150** in every game of my version (`MY_RULES`):

- **Camp target ×1.5:** one camp per 80 land tiles instead of 120, and at most three camps per
  four empires instead of one per two (eight empires: 6 camps instead of 4). The first wave is
  still a third of the target.
- **New camps sooner:** one more camp every 8 turns instead of 12 while below the target.
- **Camp reinforcements sooner:** a camp replaces its guard or scout, or adds a roamer, every
  13 turns instead of 20.
- **Raids more often:** after a raid ends, a camp waits 20 turns instead of 30 before its scout
  can report again.

Unchanged: camps still appear only from turn 10, in fog, at least 6 tiles from every city and
other camp and 3 from every unit; raid size, raider limits, unit strength and the Celts'
exemption are as upstream. Barbarian waits are not scaled by the game pace.
