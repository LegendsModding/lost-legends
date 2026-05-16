# Lost Legend 09: Snow Vs. Snouts

## Overview

"Snow Vs. Snouts" is the ninth and final Lost Legend, a unique challenge that places the player's focus entirely on the Redstone Launcher. The primary objective is to destroy the main Piglin portal, which is heavily defended by various Piglin structures and a formidable Hammer Boss. Players cannot build traditional spawners or rally mobs for assistance, emphasizing strategic use of the Redstone Launcher and careful resource management. Success in this challenge rewards players with the "Snow Guardian Hero" skin (`8a8efcd9-5d2f-4b11-a95e-f0c9efea8875`).

## Gameplay Mechanics

### Objective

The main goal is to destroy the central Piglin portal. This requires overcoming multiple layers of Piglin defenses, including armored towers and lava coils that protect the portal.

* **Victory Condition**: Destroy the main Piglin portal.
* **Failure Condition**: The village fountain is destroyed.

### Player Abilities & Limitations

This legend significantly alters core gameplay by restricting player options.

* **Redstone Launcher Focus**: The Redstone Launcher is the primary offensive tool. Players start with one Redstone Launcher and can build more.
* **No Mob Rallying**: Players cannot build traditional mob spawners or rally mobs for assistance, forcing a reliance on the Redstone Launcher and strategic placement of defensive structures.
* **Spawners in AI Mode**: Players can build spawners for Cavalry Golems, Creepers, Skeletons, Stone Golems, Support Golems, Vindicators, Wood Golems, and Zombies. However, these spawners are set to AI practice mode (`template_spawner_practice_ai`), meaning the mobs act autonomously and cannot be rallied by the player.
* **Denethering**: Players can use "denether" structures (`terraform_gather_surface_denether.json`) to clear Netherrack and transform the terrain into slag, potentially creating strategic advantages or clearing paths.

### Piglin Factions & Structures

The Piglins are a formidable force in this legend, employing various defensive and offensive strategies.

* **Piglin Faction**: The primary antagonist is the Attack Faction (`faction.pig.attack`), utilizing a range of units and structures.
* **Lava Coils**: The main Piglin portal is protected by invulnerable shields. These shields are disabled by destroying several Lava Coils (`pigCrystal`) scattered throughout the base. Destroying Lava Coils
triggers various Piglin responses, including spawning new pits, upgrading the base, and eventually summoning the Hammer Boss.
* **Shield Towers**: Armored towers (`pigShieldTower`) provide defense. Destroying these towers grants permanent buffs to the player's spawners and Redstone Launcher.
* **Piglin Super Nether Spreader**: A powerful Piglin upgrade structure that spreads Netherrack.
* **Hammer Boss**: A powerful Piglin Hammer Boss (`piglin_hammer_boss`) is present and will become active after 3 Lava Coils are destroyed (triggering `ll9_lava_coil_destroyed_3`). This boss has `max_health: 10000`, a massive `knockback_resistance`, and its heavy attacks deal up to 50 `crush` damage in an AoE with a 45 second `cooldown_time`.
* **Units**: Piglin units include Warboars (`piglin_piggo_warboar`) and Pigmadilos (`piglin_pigmadilo`), among others.
* **AI**: Piglin AI is managed by `ai_entity_horderunners_attack`, `ai_entity_horderunners_defend`, and `ai_entity_horderunners_siege`, which use influence maps for targeting.

### Resources

Resource management is crucial, especially for the Redstone Launcher.

* **Starting Resources**: Players start with 1 Redstone, ensuring they can build their first launcher.
* **Redstone Replenishment**: If the Redstone Launcher is destroyed, players can gather more Redstone from the village chest. A tutorial nudge will trigger after 3 minutes if the village chest has not been interacted with (`lt_ll9_pending_village_chest`).
* **Lapis Lazuli & Prismarine**: These are item entities that can be found or dropped.
* **Resource Caps**: The Redstone cap is dynamic and scales with the number of players. Traditional resource gathering (wood/stone/iron) is disabled via custom game rules setting densities to 0.

### Player Structures

Players can build a limited set of structures to aid their defense and offense.

* **Redstone Launcher**: The core offensive structure (`redstone_launcher.json`). It uses the `badger:aimable` component with a `min_range` of 10 and a `max_range` of 115.0. It shoots `proj_redstone_launcher` projectiles which explode in a massive 200 radius wedge (`proj_redstone_launcher_impact_aoe.json`), dealing 50 explosion damage and immense knockback (`force: 50000`). It has a 0.5 second `shot_cooldown_time`.
* **Village Fountain**: The central objective to protect. It can heal nearby friendly units.
* **Terraform Gather Surface (Denether, Stone, Wood)**: Structures for gathering resources and denethering terrain.
* **Buff Zoners**: `zoner_piglin_increased_range_missiles` (Crows Nest) can buff structures with increased range.

### Buffs

Destroying Piglin Shield Towers grants permanent buffs:

* **Batch Size Increase**: Spawners will field more mobs at a time (e.g., 2 or 3 mobs per batch).
* **Redstone Launcher Range**: The Redstone Launcher's range is increased by 40%.
* **Spawn Rate Increase**: Reinforcements spawn faster.

### Cinematics & Audio

* **Introductory Cinematic (`ll09_c01`)**: An opening cinematic sets the stage for the legend.
* **Victory/Failure Cinematics**: Specific cinematics are triggered upon victory or defeat.
* **Dynamic Music**: Music changes based on the game state, including combat phases and the presence of the Hammer Boss.
* **Audio Cues**: Stingers and announcements for key events like Redstone Launcher destruction, Redstone replenishment, spawner attacks, Lava Coil destruction, and the Hammer Boss's arrival.

## Technical Details

### Behavior Pack (BP) Structure

The `lost_legend_09_bp` directory contains the core gameplay logic.

* **`biomes/`**: Defines custom biomes like `denether` (for transformed Netherrack) and `frostlands` (the primary biome).
* **`buildables/`**: Contains JSON definitions for all structures, including cinematic stages (`cine_ll09_stage01`, `cine_ll09_stage02`), the `piglin_super_nether_spreader`, `redstone_launcher`,
`spatial_trigger_village_nearby`, various player spawners (`spawner_cavalry_golem_ai_LL9`, `spawner_creeper_LL9_ai`, etc.), `template_portal_piglin`, `template_spawner_practice_ai`, `terraform_gather_surface_denether`,
`terraform_gather_surface_stone`, `terraform_gather_surface_wood`, `tower_piglin_shield`, `zoner_piglin_increased_range_missiles`, and `zoner_village_center_fountain`.
* **`cinematics/`**: Defines the introductory cinematic (`ll09_c01.json`).
* **`contents.json`**: Lists all files in the behavior pack.
* **`entities/`**: Defines various entities, including AI entities (`ai_entity_horderunners_attack`, `ai_entity_horderunners_defend`, `ai_entity_horderunners_siege`, `ai_entity_mobs_ll9`),
item entities (`item_lapis_lazuli`, `item_prismarine`), mob entities (`mob_creeper_practice_ai`, `mob_golem_cavalry_practice_ai`, `mob_golem_stone_practice_ai`, `mob_golem_support_practice_ai`,
`mob_golem_wood_practice_ai`, `mob_illager_axe`, `mob_skeleton_practice_ai`, `mob_zombie_practice_ai`), music emitters (`music_combat_attack_base_large_template`, `music_combat_ll9_village`), the
`piglin_hammer_boss`, `piglin_piggo_warboar`, `piglin_pigmadilo`, `proj_redstone_launcher`, and `spatial_trigger_generic_small`.
* **`falloff_textures/`**: Defines how textures are applied based on biome.
* **`feature_rules/` & `features/`**: Control the procedural placement of world elements like ice tree clusters, snowy fir trees, snowmen, and treasure chests.
* **`gamelayer/`**: Manages build costs (`costs_legend9.json`), netherrack spreading (`netherrack_spreading.json`), and world placements (`placements_legend_9.json`).
* **`manifest.json`**: The manifest file for the behavior pack, with UUID `c389c274-1bb9-481f-b2f8-abb523944608`.
* **`proj_redstone_launcher_impact_aoe.json`**: Defines the area-of-effect impact of the Redstone Launcher projectile.
* **`scripts_bsharp20/`**: Contains the core JavaScript logic for the legend, including:
  * `lost_legend_9_main.js`: Manages the overall game state, victory/defeat conditions, cinematic triggers, Redstone Launcher mechanics, and tutorial nudges. It also handles the dynamic spawning of
  AI entities for both player mobs and Piglins.
  * `aaaa_ai_helpers.js`: Provides helper functions for AI setup, control group management, and unit assignment.
  * `base_response/base_response_piglin_attack.js`: Handles the generation and behavior of Piglin bases, including the placement of structures and the response to player actions.
  * `invasion_attacks_v2_occupation.js`: Contains logic for village occupation, including spawning occupying Piglins, managing reinforcements, and handling player presence.
  * `village/aaaa_village_mono_generation.js`: Defines the generation of the player's village, including the fountain and initial spawners.
* **`services/`**: Defines game services such as achievements, game resources, game tickets, in-game UI, loot tables, player spawn, and pop cap.
* **`signatures.json`**: Contains file hashes for integrity verification.
* **`structures/`**: Contains `.mcstructure` files for cinematic stages and snowmen.
* **`villages/`**: Defines village archetypes, such as `piglin_attack_large` and `villager_village_001`.

### Resource Pack (RP) Structure

The `lost_legend_09_rp` directory contains all the client-side assets.

* **`animation_controllers/` & `animations/`**: Defines animations and animation controllers for the Redstone Launcher.
* **`blocks/`**: Defines custom blocks like `block_slag` and `block_slag_var02` for denethered terrain.
* **`contents.json`**: Lists all files in the resource pack.
* **`custom_game_rules/`**: Defines custom game rules specific to Lost Legend 09.
* **`decorations/`**: Defines decorations like `deco_slag_grass` and `deco_slag_grass_var01`.
* **`dlc_data/`**: Contains metadata and icons related to the DLC, including the reward icon.
* **`entity/`**: Defines client-side entities, including the Redstone Launcher, music emitters, the Hammer Boss, and its projectile.
* **`game_rules/`**: Defines game rules specific to Lost Legend 09.
* **`gamelayer/launcher/game_mode.json`**: Defines the game mode, linking the behavior and resource packs, and setting the marketplace reward ID.
* **`loading_messages/`**: Contains loading screen tips.
* **`manifest.json`**: The manifest file for the resource pack, with UUID `0fb19d18-bb7a-4517-86c1-4cb2651c5f8f`.
* **`materials/`**: Defines meta-materials for particles.
* **`models/`**: Defines the model for the Redstone Launcher.
* **`particles/`**: Contains particle effect definitions for the Redstone Launcher's impact (ice flares, dust, shockwave, smoke, snow parts) and trail.
* **`render_controllers/`**: Defines render controllers for the Redstone Launcher.
* **`services/hud_text_messages.json`**: Defines all HUD text messages for in-game announcements, warnings, and buffs.
* **`signatures.json`**: Contains file hashes for integrity verification.
* **`sounds/`**: Contains sound bank definitions for various platforms and sound definitions for cinematics, Redstone Launcher actions, and music stingers.
* **`texts/`**: Contains localization files (`.lang`) for various languages, defining all in-game text.
* **`textures-hbui/icons/messages/legend_lives.png`**: HUD icon for legend lives.
* **`textures/`**: Contains textures for blocks and particles.

### Manifests

* **Behavior Pack Manifest (`bp/lost_legend_09_bp/manifest.json`)**:
  * `uuid`: `c389c274-1bb9-481f-b2f8-abb523944608`
  * `version`: `[1,0,29]`
* **Resource Pack Manifest (`rp/lost_legend_09_rp/manifest.json`)**:
  * `uuid`: `0fb19d18-bb7a-4517-86c1-4cb2651c5f8f`
  * `version`: `[1,0,29]`

### Game Rules

The `custom_game_rules_ll9.json` and `game_rules_ll9.json` files define specific game rules for Lost Legend 09, overriding default settings for:

* `campaignbasesenabled`: `true`
* `matchstartbyhqsbuilt`: `false`
* `matchendbylasthqstanding`: `false`
* `autoplacehqsontimer`: `false`
* `teamcount`: `1`
* `invasionenabled`: `false` (This is interesting, as there are invasion-related scripts. It might mean invasions are handled differently or are not the primary focus.)
* `custom_stone_density`, `custom_iron_density`, `custom_redstone_density`, `custom_coal_density`, `custom_diamond_density`: All set to `0`, indicating resources are not gathered in the traditional way.
* `roaming_animals`, `roaming_piglins`, `piglins_guard_resources`, `world_mobs`: All set to `false`, suggesting a controlled environment.
* `prevent_obstacles_on_poi_graph`: `true`
* `bsharpenabled`: `true`
* `campaignactsenabled`: `false`
* `enableunlocks`: `false`
* `wavescalingdifficulty`: `true`

### Scripts

The JavaScript files (`.js`) in the `scripts_bsharp20` directory implement the core logic and behaviors of the Lost Legend. Key scripts include:

* `lost_legend_9_main.js`: Manages the overall game state, victory/defeat conditions, cinematic triggers, Redstone Launcher mechanics, and tutorial nudges. It also handles the dynamic spawning of AI
entities for both player mobs and Piglins.
* `aaaa_ai_helpers.js`: Provides helper functions for AI setup, control group management, and unit assignment.
* `base_response/base_response_piglin_attack.js`: Handles the generation and behavior of Piglin bases, including the placement of structures and the response to player actions.
* `invasion_attacks_v2_occupation.js`: Contains logic for village occupation, including spawning occupying Piglins, managing reinforcements, and handling player presence.
* `village/aaaa_village_mono_generation.js`: Defines the generation of the player's village, including the fountain and initial spawners.

### Localization

The `.lang` files provide localized text for all in-game messages, titles, descriptions, and tutorial hints across multiple languages. These files define the display text for various gameplay elements, including:

* Legend title ("Snow Vs. Snouts") and marketplace description.
* Objective messages ("Destroy the portal base").
* Introductory messages ("Fire away!", "All you have is a redstone launcher. Make it count!").
* Notifications for Redstone Launcher destruction, Redstone replenishment, and spawner attacks.
* Messages related to Lava Coil destruction and the Hammer Boss's appearance.
* Tutorial nudges for building Redstone Launchers and denethering.
* Victory and failure messages.

## Rewards

Upon successfully destroying the main Piglin portal, players are rewarded with the **Snow Guardian hero skin**.

## Exhaustive Data Tables

### Redstone Launcher & Boss Stats
| Component | Value / Definition | Impact |
|---|---|---|
| `badger:aimable` | Min Range: 10, Max: 115, Aim Speed: 1.5 | Dictates exactly how the player controls the `redstone_launcher.json`. |
| `badger:auto_fire` | Cooldown: 0.5s | Rapid fire capability for the Redstone Launcher. |
| `proj_redstone_launcher_impact_aoe` | Damage: 50 | Explosion type, Massive knockback (`force: 50000`) in a 120-degree wedge (radius 200). |
| `badger:piglin_hammer_boss` | `max_health`: 10000 | The boss has massive knockback resistance and deals 50 crush damage on a 45s cooldown. |

### BSharp Execution Flow
1. `_BeginLL9()` triggers `lt_ll9_intro_timer_message_buffer`.
2. As players build and place their first Redstone Launcher, `GV_LL9_RSL_HAS_BEEN_PLACED` is flagged, clearing the `lt_ll9_tutorial_nudge`.
3. Destroying Lava Coils updates the BSharp state (`ll9_lava_coil_destroyed_3`), eventually spawning the Hammer Boss and triggering `BAE_mus_stinger_ll9_boss_arrives`.
4. Defeating the Hammer Boss and Portal triggers `cf_ll9_victory_cine`, ending the match.
