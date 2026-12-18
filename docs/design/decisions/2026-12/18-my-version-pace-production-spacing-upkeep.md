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
