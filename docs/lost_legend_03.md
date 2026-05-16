# Lost Legend 03: Legend of the Llama

## Overview

"Legend of the Llama" is the third Lost Legend, where players take on the role of a heroic Llama. The mission is to rescue fellow llamas from the clutches of the piglin hordes and destroy their portals. This legend emphasizes stealth, ranged combat, and strategic use of unique llama abilities. Success rewards players with the "Honorary Camelid Horse" mount skin.

## Gameplay Mechanics

### Objective

The primary objective is to destroy all piglin portals within a 45-minute time limit. To achieve this, players must first free captured llamas from cages within piglin bases. These freed llamas will then assist
the player in their quest. A secondary objective involves destroying Lava Coils that shield the main portals.

### Time Limit

The legend operates on a 45-minute timer, managed by `lost_legend_03_main.js`. The `lost_legend_03_global_timer` timer counts down from 45 minutes, with audio stingers playing at key thresholds: 5 minutes, 1 minute, and every second from 15 down to 1. Failure to destroy all portals within this time limit results in defeat.
sense of urgency. Failure to destroy all portals within this time limit results in defeat.

### The Llama Hero

The player controls a special Llama hero defined in `player_llama_ll3_gameplay.json`, which grants a unique set of abilities and movement physics, replacing the standard hero.

* **Spit Attack**: The primary ranged attack, defined by the `llama_ranged_attack` action. It deals `damage_amount: 20` to entities tagged with `ll3_player` and does not damage structures.
  * **Damage**: 20
  * **Range**: 50 blocks
* **Lure**: Players can lure freed llamas to follow them using the `lure_instant_all_trigger` action, creating a powerful spitting army.
* **Mobility**: The Llama hero has significantly enhanced mobility.
  * **Move Speed**: `10.15` (defined in `badger:movement` component).
  * **Sprint**: A powerful sprint ability is available via the `badger:sprint` component.
  * **Jump**: A high-powered jump defined in the `badger:jump` component allows for greater vertical movement.
* **Health & Resistance**: The hero has `max_health: 50`, but resists specific debuffs (like `spore_healed` for 5 seconds).

### Game Rules

A critical rule change in this legend, defined in `custom_game_rules_ll3.json`, is **`mapenabled: false`**. This means the player cannot open the world map, forcing them to rely on exploration, memory, and
compass objectives to navigate the world and find the piglin bases.

### Allies

* **Llamas**: Found in cages within piglin bases. Initially, they are passive, using `behavior_llama_caged.json`. Once freed by the player, they switch to their standard `animal_llama.json` behavior, which
  includes the `llama_enemy_attack` targeting priority, allowing them to attack piglins.
* **Mounts**: The world contains spawners for Beetle, Bird, and Tiger mounts, which can be used by the player for faster traversal.

### Piglin Factions & Structures

The piglins are divided into three factions, each with distinct bases and strategies:

* **Horde of the Spore (Defend)**: Utilizes defensive structures and units like Bruisers and Portal Guards.
* **Horde of the Hunt (Attack)**: Focuses on aggressive, fast-moving units like Warboars and Pigmadilos.
* **Horde of the Bastion (Obstacle)**: Employs structures and units that hinder player movement and create obstacles, such as Grenadiers and Knockback Towers.

Key piglin structures include:

* **Portals**: The main objective. They are initially shielded by Lava Coils.
* **Lava Coils**: These structures, defined in the `buildables/` directory (likely as `piglin_crystal.json` or a similar variant), must be destroyed to make the main portals vulnerable to attack.
* **Barracks**: Spawn various piglin units.
* **Towers**: Arrow Towers, Knockback Towers, and Lava Thrower Towers provide defensive firepower.
* **Nether Spreaders**: Terraform the surrounding area into a netherrack biome.
* **Cages**: Imprison the friendly llamas that players must rescue.

### Resources

* **Starting Resources**: Players begin with 1200 Wood.
* **World Resources**: The map contains special wood resources that can be harvested.
* **Treasure Chests**: Scattered throughout the various biomes (Brokenlands, Drylands, Forest, Frostlands, Jungle, Mountains, Wetlands), containing valuable resources.

### Cinematics & Audio

* **Introductory Cinematic (`ll03_c01`)**: An opening cinematic sets the stage for the legend.
* **Music**: The legend features a dynamic music system with specific tracks for combat against each of the three piglin factions.
* **Audio Cues**: Various sound effects and stingers provide feedback for events like freeing llamas, destroying portals, and timer warnings.

## Technical Details

### Behavior Pack (BP) Structure

The `lost_legend_03_bp` directory contains the core gameplay logic.

* **`entities/player_llama_ll3_gameplay.json`**: The single most important file for this legend, defining the custom Llama hero's abilities, movement, and combat parameters.
* **`entities/animal_llama.json`**: Defines the behavior of the allied llamas once they are freed.
* **`behaviors/behavior_llama_caged.json`**: A simple behavior file that makes caged llamas passive until they are rescued.
* **`scripts_bsharp20/lost_legend_03_main.js`**: The main script managing the 45-minute timer, victory/defeat conditions, and tutorial nudges.
* **`gamelayer/world_placements/placements_lost_legend_03.json`**: Defines the layout of the world, including the placement of the three main piglin bases.
* **`manifest.json`**: The manifest file for the behavior pack, with UUID `8e44f119-75a4-4a1d-8b84-334045fc46c5`.

### Resource Pack (RP) Structure

The `lost_legend_03_rp` directory contains all the client-side assets.

* **`custom_game_rules/custom_game_rules_ll3.json`**: Contains the critical `mapenabled: false` rule override.
* **`entity/player_llama_ll3.entity.json`**: The client-side definition for the Llama hero, linking it to its model, animations, and sound effects.
* **`models/player_llama.geo.json`**: The geometry file for the Llama hero model.
* **`animations/player_llama.animation.json`**: Contains the animations for the Llama hero's movements and attacks.
* **`manifest.json`**: The manifest file for the resource pack, with UUID `9d456e8e-bc02-48ca-a223-d974c30dbfa2`.
* **`texts/en_US.lang`**: Contains all localization strings, including the names of abilities and objectives.

## Rewards

Upon successfully destroying all piglin portals within the 45-minute time limit, players are rewarded with the **"Honorary" Camelid Horse** mount skin.

## Exhaustive Data Tables

### Detailed Llama Hero Stats
| Component | Value / Definition | Description |
|---|---|---|
| `badger:health` | 50 | Base health of the Llama hero. |
| `badger:movement` | 10.15 | Extremely high base movement speed. |
| `badger:jump` | High | Custom jump multiplier allowing for vertical traversal. |
| `llama_ranged_attack` | 20 `damage_amount` | Primary spit attack; 50 block range; does not damage structures. |

### BSharp Execution Flow
1. `SNIPPET_InheritsFromGameMode` sets up the initial environment.
2. `custom_game_rules_ll3.json` overrides `mapenabled: false` to force exploration.
3. The timer `lost_legend_03_global_timer` is instantiated for 45 minutes.
4. As players approach cages (`behavior_llama_caged.json`), the llamas remain passive until the localized Piglin base portal is destroyed.
5. Once freed, llamas transition to `animal_llama.json` behavior, engaging enemies automatically via `llama_enemy_attack` priority.
