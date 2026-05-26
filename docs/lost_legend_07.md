# Lost Legend 07: Creeper Clash

## Overview

"Creeper Clash" is the seventh Lost Legend, a fast-paced challenge that forces players to rely on a single, explosive unit: the Creeper. The objective is to destroy all piglin portals on the map before the timer runs out. Each destroyed portal grants a time extension, creating a frantic race against the clock. Success rewards players with the "Spooky Swathe Hero" skin (`7dba042d-9990-4c2b-bc1d-6a52ea402612`).

## Gameplay Mechanics

### Objective

The primary objective is to destroy all piglin portals before the initial 5-minute timer expires.

* **Victory Condition**: Destroy all piglin portals.
* **Failure Condition**: The timer reaches zero.

### Time Limit & Extensions

This legend is heavily time-based. Players must strategically destroy bases to extend their time and reach the final objectives.

* **Starting Time**: 5 minutes (`5 * 60` seconds).
* **Time Bonuses**: Destroying piglin bases adds time to the clock, as defined in `LL7_TIME_BONUS_TABLE`:
  * **Vanguard**: +2 minutes
  * **Frontline**: +3 minutes
  * **Small Base**: +5 minutes
  * **Medium Base**: +6 minutes

### Creeper-Only Combat

In this legend, the player's only offensive unit is the Creeper.

* **Creeper Spawner**: Players start with the ability to build Creeper spawners, which cost Emeralds.
* **Explosive Power**: Players must leverage the Creepers' explosive damage to destroy piglin structures and portals.

### The Piglin Hordes

The piglin bases are a mix of the three main hordes: the Horde of the Spore, the Horde of the Hunt, and the Horde of the Bastion. This results in a diverse range of enemy units and structures.

* **Regenerating Portals**: Portals in medium-sized bases have a health regeneration mechanic, requiring focused and sustained attacks to destroy.
* **Varied Defenses**: Players will face a mix of all piglin towers and structures, including Arrow Towers, Piglin Throwers, Knockback Towers, and Shield Towers.

### Resources & Structures

* **Starting Resources**: Players begin with a small amount of Emeralds.
* **Resource Gathering**: The primary way to obtain more resources is by destroying piglin structures, which drop Emeralds.
* **Player Structures**: Besides the Creeper spawner, players can build standard defensive and utility structures like walls and stairs.

### Cinematics & Audio

* **Introductory Cinematic (`ll07_c01`)**: An opening cinematic sets the stage for the Creeper-focused challenge.
* **Music**: The legend features a dynamic soundtrack that escalates as the timer runs down and as the player engages with piglin bases.
* **Audio Cues**: Specific sound effects and musical stings alert the player to key events, such as time extensions, low time warnings, and the final countdown.

## Technical Details

### Behavior Pack (BP) Structure

The `lost_legend_07_bp` directory contains the core gameplay logic.

* **`biomes/`**: Defines the biome properties for the Forest, Jungle, and Wetlands environments where the legend takes place.
* **`buildables/`**: Contains JSON definitions for all structures, including the Creeper Spawner (`spawner_creeper.json`), various piglin walls and gates, and special structures like the regenerating
portals (`zoner_piglin_..._med_health.json`).
* **`cinematics/`**: Defines the introductory cinematic (`ll07_c01.json`).
* **`entities/`**: Defines all entities, including a modified player entity (`player.json`), the Creeper mob (`mob_creeper.json`), and various piglin units like the Pigmadilo and Portal Guard.
* **`feature_rules/` & `features/`**: Control the procedural generation of the world, including the placement of trees, buffs, and animal spawners.
* **`gamelayer/`**: Contains the core logic for the game mode.
  * `placements_legend_07.json`: Defines the placement of all piglin bases and other points of interest on the map.
  * `costs_...json`: These files define the build costs and decks for the different piglin factions, determining how their bases are constructed.
* **`manifest.json`**: The manifest file for the behavior pack, with UUID `4174b7a7-f818-446d-b7f0-96468c543fa4`.
* **`scripts_bsharp20/`**: Contains the core JavaScript logic.
  * `lost_legend_07_main.js`: The main script for the legend, though it is largely empty, indicating that most logic is handled by other specialized scripts.
  * `lost_legend_07_time_limit_logic.js`: Manages the 5-minute timer, tracks time bonuses from destroying bases, and handles the defeat condition when time runs out.
  * `lost_legend_07_win_condition_logic.js`: Checks for the victory condition when all piglin portals are destroyed.
  * `lost_legend_07_objective_indicator.js`: Manages the on-screen objective text, updating it as portals are destroyed.
  * `base_response/`: This folder contains the AI and response logic for the piglin bases, separated by horde type (Attack, Defend, Obstacle).

### Resource Pack (RP) Structure

The `lost_legend_07_rp` directory contains all the client-side assets.

* **`dlc_data/`**: Contains metadata for the Lost Legend, including its name, icon, and the "Spooky Swathe" reward image.
* **`game_rules/` & `custom_game_rules/`**: JSON files that configure specific game rules for this legend, such as disabling roaming mounts.
* **`gamelayer/launcher/game_mode.json`**: Defines the game mode, linking the behavior and resource packs, and setting the marketplace reward ID.
* **`loading_messages/`**: Contains the loading screen tips.
* **`manifest.json`**: The manifest file for the resource pack, with UUID `c0687fa1-cbf1-4623-ad6b-d986e8f703f2`.
* **`services/hud_text_messages.json`**: Defines all the HUD text messages for in-game announcements, such as time extensions and objective updates.
* **`sounds/`**: Contains all sound bank definitions and sound events for the legend's unique audio cues and music.
* **`texts/`**: Contains all localization files (`.lang`) for in-game text across multiple languages.

## Rewards

Upon successfully destroying all piglin portals before the timer expires, players are rewarded with the **Spooky Swathe Hero** skin.

## Exhaustive Data Tables

### Time Extension Bonuses
| Base Type | BSharp Key | Time Bonus Added |
|---|---|---|
| Vanguard | `vanguardA` | 120 Seconds (+2 mins) |
| Frontline | `frontlineA` | 180 Seconds (+3 mins) |
| Small Base | `small` | 300 Seconds (+5 mins) |
| Medium Base | `medium` | 360 Seconds (+6 mins) |

### BSharp Execution Flow
1. `lost_legend_07_pr_starting_time_limit` initializes `LL7_GLOBAL_TIMER_NAME` to exactly 300 seconds (5 minutes).
2. The script listens for `lost_legend_07_base_destroyed`.
3. When a base is destroyed, BSharp pauses the timer, waits 5 seconds via `lost_legend_07_deferred_time_extension`, and then injects the time bonus from `LL7_TIME_BONUS_TABLE`.
4. `LL7_TIMER_COUNTDOWN_BAES` array iterates to hook audio stingers (`BAE_ll7_time_low`) precisely at 59 seconds and other critical countdown marks.
