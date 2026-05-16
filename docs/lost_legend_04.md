# Lost Legend 04: The Hunting Season

## Overview

"The Hunting Season" is the fourth Lost Legend, a survival challenge where the player must defend a series of five villages from a powerful, relentless boss known as "The Beast". The objective is to defeat The Beast before it can destroy all five village fountains. This legend emphasizes strategic defense, resource management, and adapting to a constantly moving threat. Success rewards players with the "Piglin Pursuer Hero" skin.

## Gameplay Mechanics

### Objective

The primary objective is to defeat "The Beast", a powerful Piglin Hammer Boss (`badger:piglin_hammer_boss`), before it destroys the fountains of all five villages on the map.

* **Victory Condition**: Defeat The Beast.
* **Failure Condition**: The Beast destroys the fountains of all five villages.

### The Beast

The Beast is the central antagonist of this legend. It is a highly durable and powerful version of the Piglin Hammer Boss.

* **Behavior**: The Beast spawns at the start of the legend and systematically moves from one village to the next, attempting to destroy its fountain. Once a fountain is destroyed, it moves on to the next closest village. It possesses a massive `max_health` of 20,000.
* **Attacks**: The Beast utilizes a massive `shape_area_damage` wedge sweep that deals 50 crush damage and knocks enemies back, alongside a 360-degree sphere smash dealing 50 crush damage. It also features a roar that applies the `stunned` status effect to enemies in a 10-block radius.
* **Spawning Piglins**: As The Beast takes damage or changes targets, it will periodically spawn squads of various Piglin units to assist it in its assault. The `maxNumberOfSpawnedPiglins` parameter restricts this to a maximum of 60 active minions at a time. The composition of these squads scales with the number of fountains destroyed. For instance, after four fountains are destroyed, the mid-battle squad consists of 10 Runts and 1 Pigmadilo, while a siege squad consists of 20 Runts, 20 Grunters, 4 Medics, 2 Portal Guards, and 2 Lava Launchers.

### Villages

There are five villages on the map, each with a fountain that must be protected.

* **Village Progression**: The Beast attacks the villages in a sequential order, generally moving to the nearest one after destroying a fountain.
* **Village Defenses**: Players must build defenses around each village to protect the fountain from The Beast and its spawned minions.
* **Indestructible Fountains**: Unlike other modes, the fountains in this legend cannot be repaired once destroyed.
* **Village Generation**: The villages are procedurally generated with varying sizes and layouts, including small, medium, and large houses, as well as decorative elements.

### Resources

* **Starting Resources**: Players begin with a substantial amount of resources: 1000 Wood, 1000 Stone, 500 Iron, 400 Coal, 400 Redstone, 400 Diamond, 300 Gold, and 200 Lapis (`emerald`). This is initialized in the `_LL4StarterResources()` block.
* **World Resources**: The world contains standard resource veins (Iron, Coal, Redstone, Diamond) and trees for players to gather additional materials.
* **Village Chests**: Each village contains a chest that provides 100 Lapis when opened (`lapisGivenPerChest: 100`).

### Points of Interest (POIs)

The map features several POIs that can provide players with powerful allies and towers to aid in their defense.

* **First Golems**: The homes of the First of Stone, Brick, Diorite, and Oak are scattered across the map. Finding and activating them will add these powerful allies to the player's army.
* **Power Towers**: The Blast Tower, Frost Tower, and Stun Tower can be found and unlocked, providing unique defensive capabilities.

### Cinematics & Audio

* **Introductory Cinematic (`ll04_c01`)**: An opening cinematic introduces the threat of The Beast.
* **Fountain Destroyed Cinematic (`ll04_c02`)**: A short cinematic plays each time a village fountain is destroyed.
* **Music**: The legend features dynamic music that changes based on the player's proximity to The Beast and the current combat situation. Audio cues and stingers signal key events like a fountain being
destroyed or The Beast being sighted.

## Technical Details

### Behavior Pack (BP) Structure

The `lost_legend_04_bp` directory contains the core gameplay logic.

* **`biomes/`**: Defines the `grasslands.biome.json` which controls the primary biome's generation parameters.
* **`buildables/`**: Contains definitions for player structures (Fountain, Houses, Buff Zonners) and the Piglin Portal from which The Beast emerges.
* **`cinematics/`**: Defines the introductory (`ll04_c01.json`) and fountain destruction (`ll04_c02.json`) cinematics.
* **`entities/`**: Defines the two boss entities, `piglin_hammer_boss.json` (The Beast) and `piglin_rotters_boss.json`, as well as various world map tooltips.
* **`factions/`**: Defines the `villager_culture_001.json` faction for the villages.
* **`feature_rules/` & `features/`**: Control the procedural placement of resources like trees, stone, and ore veins throughout the world.
* **`gamelayer/`**:
  * `costs_cultures.json`: Defines the build costs for village structures.
  * `placements_lost_legend_04.json`: Defines the explicit placement of the five villages, the central Piglin Portal, and various POI anchors.
* **`manifest.json`**: The manifest file for the behavior pack, with UUID `0d9dc18e-d94f-4b76-8fbd-0873b5d387a7`.
* **`scripts_bsharp20/`**: Contains the core JavaScript logic for the legend.
  * `lost_legend_4_main.js`: The main script that manages the game state, tracks destroyed villages, controls The Beast's targeting, and triggers victory or defeat conditions.
  * `village/aaaa_village_mono_generation.js`: Contains the logic for procedurally generating the layout of the five villages.
  * `base_response/base_response_piglin_attack.js`: Defines the AI responses and unit compositions for the piglin hordes.
  * `poi/poi_allies.js` & `poi/poi_towers.js`: Manage the logic for discovering and unlocking the First Golems and Power Towers.
* **`services/`**: Defines game services such as achievements, resources, UI elements, and population caps.
* **`villages/`**: Contains JSON definitions for the different types of villages and POIs.

### Resource Pack (RP) Structure

The `lost_legend_04_rp` directory contains all the client-side assets.

* **`custom_game_rules/` & `game_rules/`**: JSON files that configure specific game rules for this legend, such as resource scaling and preventing obstacles on the POI graph.
* **`dlc_data/`**: Contains metadata for the Lost Legend, including its name, icon, and the "Piglin Pursuer Hero" reward image.
* **`entity/`**: Defines the client-side appearance and music emitters for entities, including The Beast.
* **`gamelayer/`**: Contains client-side configurations for tutorials and the game mode itself.
* **`manifest.json`**: The manifest file for the resource pack, with UUID `ddbc57e8-a407-483e-ab59-921b49f7d6c9`.
* **`services/hud_text_messages.json`**: Defines all the HUD text messages for in-game announcements, such as "Beast Sighted" and "A village was lost".
* **`sounds/`**: Contains all sound bank definitions and sound events for the legend.
* **`texts/`**: Contains all localization files (`.lang`) for in-game text, providing translations for all UI elements, objectives, and messages across multiple languages.

## Rewards

Upon successfully defeating The Beast before it can destroy all five villages, players are rewarded with the **Piglin Pursuer Hero** skin.

## Exhaustive Data Tables

### The Beast (Hammer Boss) Stats
| Component | Value / Detail | Explanation |
|---|---|---|
| `badger:health` | 20,000 | The Beast has a massive health pool, requiring sustained damage. |
| `badger:damage_receiver` | Fire: 0.5, Ranged: 0.25 | Highly resistant to ranged and fire damage. |
| `shape_area_damage` | 50 `crush` damage | Primary 360-degree sphere smash (radius 5) and 70-degree wedge sweep (radius 6). |
| `apply_status` | `stunned` | The roar attack stuns units in a 10-block radius with a 1.0 chance. |

### BSharp Execution Flow
1. `SNIPPET_InheritsFromGameMode` kicks off `_LL4StarterResources()` granting 1000 Wood/Stone and 200 Emeralds.
2. The boss is spawned and targeted towards the closest `fountain` tag.
3. As the boss takes damage, `hc_powerful_enemy_damaged` triggers `_PowerfulEnemySpawnEnemies`, looking up `piglinSquadCompositionsMidBattle` or `Siege`.
4. The BSharp `maxNumberOfSpawnedPiglins` variable strictly caps these spawned reinforcements at 60.
5. If a fountain reaches 0 health, `_PlayLegend4FountainDestroyed` plays the `ll04_c02` cinematic and re-routes the boss to `_SetupNextTarget()`.
