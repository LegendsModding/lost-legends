# Lost Legend 06: The Treetop... OF DOOM!

## Overview

"The Treetop... OF DOOM!" is the sixth Lost Legend, a unique challenge that takes the battle to the dizzying heights of a jungle canopy. Players must navigate a treacherous, vertically-oriented world, using special bounce pads to ascend and destroy three heavily fortified piglin bases. This legend emphasizes verticality, aerial maneuverability, and strategic base assaults from above. Success rewards players with the "Obsidian Beetle Skin" mount skin.

## Gameplay Mechanics

### Objective

The primary objective is to destroy all three piglin portals belonging to the Horde of the Spore before the 60-minute timer runs out.

* **Victory Condition**: Destroy all three piglin portals.
* **Failure Condition**: The 60-minute timer expires (`LL6Settings.TimeLimitMinutes * 60`). The game announces updates at 30, 15, and 5 minutes remaining.

### Vertical Gameplay & Traversal

This legend is defined by its verticality. The entire map is a towering jungle, and players must use special environmental features to navigate.

* **Bounce Pads (Bounce Caps)**: These are the primary means of vertical movement, allowing players to launch themselves high into the air to reach the treetop bases.
* **Big Beak Mount**: Players start with the Big Beak mount, which can glide, allowing for safe descents and long-distance aerial traversal between platforms.
* **Bridges**: Players can build long wooden bridges to create pathways between the towering trees and piglin structures.

### The Horde of the Spore

The sole antagonists in this legend are the Horde of the Spore, who have adapted their bases to the treetop environment.

* **Base Structure**: The piglin bases are multi-layered fortresses built high in the jungle canopy. They consist of a series of platforms and spires connected by bridges. There is a small, medium, and large base to conquer.
* **Lava Coils**: Each portal is protected by an invulnerability shield. To disable the shield, players must first destroy several Lava Coils scattered throughout the base.
* **Piglin Throwers**: A key threat in this legend is the Piglin Thrower (`tower_piglin_thrower.json`), a unique tower borrowed from the Horde of the Hunt that launches barrels (`proj_piglin_barrel.json`) filled with piglins directly at the player's location, creating constant pressure.
* **Unit Composition**: The horde primarily uses Grunters, Seekers, and Grenadiers.

### Resources & Structures

* **Starting Resources**: Players begin with a set amount of resources, including Wood, Stone, and Prismarine.
* **Treasure Chests**: Chests containing valuable resources, including Lapis Lazuli and Prismarine, are scattered throughout the jungle canopy, rewarding exploration.
* **Well of Fate**: Players can build a Well of Fate, which unlocks various upgrades, such as increasing Allay and Lure caps, improving building speed, and unlocking new resource gathering capabilities.
* **Player Structures**: Players can build standard defensive structures like Arrow Towers and spawners, as well as crucial bridges to navigate the environment.

### Cinematics & Audio

* **Introductory Cinematic (`ll06_c01`)**: An opening cinematic introduces the treetop setting and the piglin threat.
* **Music**: The legend features dynamic combat music that adapts to the player's engagement with the Horde of the Spore bases.
* **Audio Cues**: Specific sound effects provide feedback for key events, including timer warnings, portal destruction, and using bounce pads.

## Technical Details

### Behavior Pack (BP) Structure

The `lost_legend_06_bp` directory contains the core gameplay logic.

* **`biomes/`**: Defines the `nether_burnt_border_outer_edge.biome.json`, which controls the visual and generation parameters of the world's edge.
* **`buildables/`**: Contains JSON definitions for all structures, including the Well of Fate and its various upgrades (`increase_allay_cap_gather_build.json`, `unlock_poi_golem.json`, etc.),
player-built stairs and bridges, and piglin structures like the `tower_piglin_thrower.json`.
* **`cinematics/`**: Defines the introductory cinematic (`ll06_c01.json`) and the skip sequence (`ll06_skip.json`).
* **`entities/`**: Defines all entities, including the player (`player_ll6.json`) with modified sword damage, the AI entities for the Horde of the Spore (`ai_entity_rotters_*.json`), and the
projectiles used by piglin towers (`proj_piglin_barrel.json`).
* **`feature_rules/` & `features/`**: Control the procedural placement of world elements like jungle trees, treasure chests, and jump pads (`feature_poi_player_buff_jump.json`).
* **`gamelayer/`**:
  * `costs_legend6.json`: Defines various zone height cards used for procedural generation.
  * `placements_lost_legend_06.json`: Defines the explicit placement of the Well of Fate and the three piglin bases.
* **`manifest.json`**: The manifest file for the behavior pack, with UUID `ad3b5725-0e92-46bb-84ba-f5dd3eee9bb5`.
* **`scripts_bsharp20/`**: Contains the core JavaScript logic.
  * `lost_legend_06_main.js`: The main script that manages the game state, the 60-minute timer, victory/defeat conditions, and tutorial-like suggestions.
  * `base_response/base_response_piglin_obstacle.js`: Contains the detailed logic for how the Horde of the Spore bases are generated, including the placement of platforms, spires, bridges, and
  objective structures like Lava Coils and the main portal.
  * `poi/poi_well_of_fate.js`: Manages the functionality of the Well of Fate and its upgrades.
* **`services/`**: Defines game services such as achievements, game resources, UI elements, and population caps.
* **`structures/`**: Contains the `.mcstructure` files for various in-game structures.
* **`villages/`**: Defines the `piglin_obstacle` village archetype used for generating the piglin bases.

### Resource Pack (RP) Structure

The `lost_legend_06_rp` directory contains all the client-side assets.

* **`custom_game_rules/` & `game_rules/`**: JSON files that configure specific game rules for this legend.
* **`dlc_data/`**: Contains metadata for the Lost Legend, including its name, icon, and the "Obsidian Beetle" reward image.
* **`entity/`**: Defines client-side music emitters for the legend's dynamic soundtrack.
* **`gamelayer/launcher/game_mode.json`**: Defines the game mode, linking the behavior and resource packs, and setting the marketplace reward ID.
* **`loading_messages/`**: Contains the loading screen tips.
* **`manifest.json`**: The manifest file for the resource pack, with UUID `d057d5c0-aa97-46b4-bdcd-bdac09d2af1a`.
* **`services/hud_text_messages.json`**: Defines all the HUD text messages for in-game announcements, such as timer warnings, objective updates, and tutorial suggestions.
* **`sounds/`**: Contains all sound bank definitions and sound events.
* **`texts/`**: Contains all localization files (`.lang`) for in-game text across multiple languages.

## Rewards

Upon successfully destroying all three piglin portals within the 60-minute time limit, players are rewarded with the **Obsidian Beetle** mount skin.

## Exhaustive Data Tables

### Tower & Hazard Stats
| Component | Value / Detail | Explanation |
|---|---|---|
| `tower_piglin_thrower.json` | Projectile Launcher | Fires `proj_piglin_barrel.json` which bursts into Piglins upon impact. |
| Time Limit | 60 Minutes | `LL6Settings.TimeLimitMinutes * 60`. Announcements at 30, 15, and 5 minutes. |
| Base Configuration | Small, Medium, Large | Horde of the Spore bases are heavily customized with height variation rules in `costs_legend6.json`. |

### BSharp Execution Flow
1. `SNIPPET_InheritsFromGameMode` initializes `LL6countdownTimer`.
2. As players approach a base (`spe_obstacle_base_player_entered`), `t_remind_player_build_spawner` and `t_remind_player_build_bridge` queue up tutorials.
3. Building a bridge (`bc_reminder_bridge_built`) immediately cancels the tutorial reminder via `OUTPUT_DeleteNamedTimer`.
4. Players must destroy `Lava Coils` (`hc_player_damaged_lava_coil`) to strip the main portal's invulnerability.
5. `vd_piglin_portal` triggers `CheckLL6WinCondition()`. If `destroyedBaseCount >= 3`, `_Victory()` is called.
