# Lost Legend 05: The Crucible

## Overview

"The Crucible" is the fifth Lost Legend, a demanding combat trial set within the fiery depths of the Nether. Players must battle through a gauntlet of nine increasingly difficult chambers, each with unique piglin compositions and environmental hazards. The ultimate goal is to defeat the formidable Great Hog, a powerful boss, waiting in the final chamber, all within a 30-minute time limit. Success rewards players with the "Crucible Champion" hero skin (`4ef89bb0-b54d-4c87-964f-f9c635cc223c`). This legend tests the player's combat prowess, strategic unit composition, and ability to manage resources under pressure.

## Gameplay Mechanics

### Objective

The primary objective is to battle through nine distinct chambers (`legend5ChamberData`) and defeat the Great Hog at the center of the Crucible before the 30-minute timer expires (`timerConfig.totalTime: 30 * 60`).

* **Victory Condition**: Defeat the Great Hog.
* **Failure Condition**: The 30-minute timer runs out. Timers for 20, 10, 5, and 1 minutes remaining notify the player.

### Chambers

The legend is structured as a linear progression through nine chambers (`[0]` to `[8]` in `legend5ChamberData`), each presenting a unique challenge.

* **Progression**: Players must defeat all piglins in a chamber to unlock the gate (`pigGateInner`) to the next one. This logic is driven by the BSharp `_DestroyNextGates` function that triggers 5 seconds after clearing the room (or 11 seconds for chamber 1).
* **Themes**: Each chamber has a specific theme, determining the types of enemies and structures within it. Enemy wave batches are managed by parameters like `numSpawnBatches` and `rate`.
* **Piglin Spawning**: Piglins spawn from pits within each chamber, controlled by barracks structures (`BARRACKS_NAME_FIGHTER`, `BARRACKS_NAME_SIEGER`). Defeating all spawned piglins in a chamber (`deo_lg5_piglin_counter`) is required to advance.
* **Resources**: After clearing a chamber, players are rewarded with Lapis and Prismarine, essential for spawning units and building spawners. This is triggered by `_GrantChamberResources()` and accompanied by `BAE_mus_stinger_ll5_chamber_cleared`.

### The Great Hog

The final boss of The Crucible, the Great Hog, is a massive and powerful piglin (`badger:piglin_final_boss`) with a variety of devastating attacks.

* **Attacks**: The Great Hog can perform melee attacks, a spinning charge attack, ranged spear throws, and can summon geysers to disrupt and damage player units.
* **Spawning Allies**: Throughout the fight, The Great Hog will periodically spawn waves of piglin reinforcements. Every 30 seconds, it triggers `lt_l5_activate_boss_spawn` which spawns up to 20 units randomly selected from specific archetype pools (`bossSpawnGroup1`, `bossSpawnGroup2`, `bossSpawnGroup3` in `base_response_piglin_defend.js`). These minions are tagged with `axeSpawns`.
* **Arena**: The final encounter takes place in a dedicated boss chamber at the center of the map.

### Player and Resources

* **Legendary Sword**: Players wield an extra-powerful sword that deals significant damage, helping to cut through the piglin hordes.
* **Spawners**: Players can build spawners for various allied mobs (Creepers, Skeletons, Zombies, Golems, Vindicators) on designated de-nethered ground, marked by pillars of light.
* **Lapis**: Used to spawn allied mobs from the spawners. The amount of Lapis awarded increases as players clear more chambers.
* **Prismarine**: Used to build the spawners themselves.
* **Respawn Mechanic**: If the player dies, they will respawn with a small amount of Lapis to help them get back into the fight.

### Allied Mobs

Players can spawn a variety of allied mobs to assist them in combat:

* **Golems**: Wood, Stone, Cavalry, and Support Golems.
* **Overworld Mobs**: Creepers, Skeletons, and Zombies.
* **Vindicators**: Powerful melee allies.
* **First Golems**: The four First Golems (Fallen Warrior, Carrier, Shield, Sniper) can be found and unlocked to join the player's army.

### Cinematics & Audio

* **Introductory Cinematic (`ll05_c01`)**: An opening cinematic introduces the challenge of The Crucible.
* **Music**: The legend features a dynamic music system with different tracks and intensity levels for each chamber, culminating in a unique boss theme for the fight against the Great Hog.
* **Audio Cues**: Specific sound effects and stingers provide feedback for key events, such as chamber completion, timer warnings, and boss attacks.

## Technical Details

### Behavior Pack (BP) Structure

The `lost_legend_05_bp` directory contains the core gameplay logic for the legend.

* **`biomes/`**: Defines the various Nether biomes for each of the nine chambers, including `nether_piglin_chamber_00` through `nether_horderunner_chamber_08`, and the final boss chambers.
* **`buildables/`**: Contains JSON definitions for all structures, including the cinematic stages (`cine_ll05_stage01`, `cine_ll05_stage02`), piglin gates, and all player-buildable spawners.
* **`cinematics/`**: Defines the introductory cinematic sequence (`ll05_c01.json`).
* **`entities/`**: Defines all entities in the legend. This includes the player entity with modified damage resistances, the Great Hog boss (`piglin_final_boss.json`), all allied mobs, and various piglin units.
* **`factions/`**: Defines the `piglin_defend_faction` used in this legend.
* **`feature_rules/` & `features/`**: Control the procedural placement of decorative features within the Nether chambers, such as fossils and mushrooms.
* **`gamelayer/`**:
  * `costs_ll5.json`: Defines the build costs and placement preferences for structures specific to this legend.
  * `placements_lost_legend_05.json`: Defines the layout of the world, including the central starting point and the surrounding biomes where chambers are generated.
* **`manifest.json`**: The manifest file for the behavior pack, with UUID `e8b95163-80c7-4c7d-827c-30cab6eb2aab`.
* **`scripts_bsharp20/`**: Contains the core JavaScript logic.
  * `base_response/base_response_piglin_defend.js`: The main script for The Crucible. It manages the 30-minute timer, chamber progression, spawning of piglin waves for each chamber, resource rewards, and
  the final boss encounter.
  * `base_response/aaaa_barracks_config_defend.js`: Configures the piglin units that spawn from barracks in different base sizes and phases.
* **`services/`**: Defines game services such as achievements, game resources (Lapis, Prismarine), UI elements, loot tables, and population caps.
* **`structures/`**: Contains the `.mcstructure` files for various in-game structures, including cinematic stages and piglin buildings.
* **`villages/`**: Defines the `piglin_defend` village archetype used for generating the piglin bases.

### Resource Pack (RP) Structure

The `lost_legend_05_rp` directory contains all the client-side assets for The Crucible.

* **`buildables/`**: Contains client-side entity files for piglin structures, adding presentation events like destruction audio.
* **`dlc_data/`**: Contains metadata for the Lost Legend, including its name, icon, and the "Crucible Champion" reward image.
* **`entity/`**: Defines client-side music emitters that control the dynamic music for each chamber.
* **`game_rules/`**: `game_rules_ll5.json` configures game rules specific to this legend.
* **`gamelayer/launcher/game_mode.json`**: Defines the game mode, linking the behavior and resource packs, and setting the marketplace reward ID.
* **`loading_messages/`**: Contains the loading screen tips for the legend.
* **`manifest.json`**: The manifest file for the resource pack, with UUID `281d13fe-ea7b-40f6-bdb9-de7016338bb0`.
* **`services/hud_text_messages.json`**: Defines all the HUD text messages for in-game announcements, such as timer warnings, objective updates, and victory/defeat messages.
* **`sounds/`**: Contains all sound bank definitions and sound events, including the unique music tracks for each chamber and the boss fight.
* **`texts/`**: Contains all localization files (`.lang`) for in-game text, providing translations for all UI elements, objectives, and messages across multiple languages.

## Rewards

Upon successfully defeating the Great Hog and conquering The Crucible, players are rewarded with the **Crucible Champion Hero** skin.

## Exhaustive Data Tables

### The Great Hog Stats
| Component | Value / Detail | Explanation |
|---|---|---|
| `badger:health` | 20,000 | Massive health pool requiring heavy sustained damage. |
| `badger:damage_receiver` | Lava: 12.0 | Extremely vulnerable to Lava damage, though resistant to fire and ranged. |
| Minion Spawning | `lt_l5_activate_boss_spawn` | Fires every 30 seconds, spawning up to 20 `axeSpawns` tagged minions. |
| Chamber Configuration | `legend5ChamberData` | Maps out `gate1Tag`, `units`, and `numSpawnBatches` for each of the 9 chambers. |

### BSharp Execution Flow
1. `lt_l5_timer_display` starts the 30-minute `LL5countdownTimer`.
2. As players clear chambers, `lt_chamber_cleared_stinger_delay` fires, granting Lapis and Prismarine (`_GrantChamberResources`).
3. `lt_destroy_gates` runs 5 seconds after clearance (11s for Chamber 1), opening the path forward.
4. When players reach the center, `lt_l5_activate_boss_spawn` begins its 30-second repeating loop to pull from `bossSpawnGroup1-3`.
5. Boss death triggers `ed_l5_boss_death` -> `_Victory()`, ending the match and prompting the reward sequence.
