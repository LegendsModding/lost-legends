# Lost Legend 01: The Portal Pile

## Overview

"The Portal Pile" is the first Lost Legend, challenging players to defend a village fountain from 20 escalating waves of Piglins. It serves as an introduction to wave-based defense mechanics within the Lost Legends series. Success in this challenge rewards players with the "Portal Buster Hero" skin (`f27f88a9-4be8-447c-92d1-004118b4fbf6`). The narrative emphasizes the high number of Piglins attacking from multiple portals, requiring strategic defense and resource management.

## Gameplay Mechanics

### Objective

The primary objective is to protect the central village fountain (`badger:zoner_village_center_fountain`) from 20 waves of attacking Piglins. The fountain must survive all waves to earn the reward.

* **Victory Condition**: Survive all 20 waves (`Legend1GeneralConfig.numberOfWavesBeforeReward: 20`) and defeat all remaining Piglins. This triggers the `VICTORY_GAME_STATE_VALUE_LG1` BSharp state.
* **Failure Condition**: The village fountain is destroyed (reaches 0 `badger:health`). This triggers the `ll01_c02` cinematic and ends the match, entering `DEFEAT_GAME_STATE_VALUE_LG1`.

### Starting Conditions

* **Initial Timer**: The challenge begins with a `20`-second preparation timer, defined as `Legend1GeneralConfig.introTimer` in `lost_legend_01_config.js`, before the first wave. This is announced by the HUD message `lost_legend_01_welcome_message`.
* **Starting Resources**: Players begin with `250` Wood, `250` Stone, and `50` Lapis (referred to as `emerald` in game files). These values are explicitly defined in the `StartingResources` object within `lost_legend_01_config.js`. The initial hotbar configuration is set in `in_game_ui.json`.

### Waves

The Lost Legend features 20 distinct waves, each with increasing difficulty and unique compositions of Piglin archetypes. The core logic is managed by `lost_legend_01_main.js`, which reads wave data from
`lost_legend_01_config.js`.

* **Wave Progression**: Waves are numbered and announced via HUD messages (e.g., `lost_legend_01_current_wave`). A countdown timer (`waveCountdownTimer`) alerts the player before a wave begins. After a wave is defeated, there is a 10-second grace period before the timer for the *next* wave begins. The duration of the preparation timer for each wave is defined by `timeBeforeWaveBegins` (which is `20` seconds for all waves) in `HandcraftedWavesConfig` within `lost_legend_01_config.js`.
* **Wave Trigger**: The next wave is triggered when the number of living Piglins from the current wave drops to a threshold of `2`, as defined by `Legend1GeneralConfig.thresholdOfLivingPiglinsBeforeNextWaveBegins` in `lost_legend_01_config.js`.
* **Resources Granted**: After each wave, the village chest is replenished with a pre-defined set of resources, as specified in the `waveResources` array for each wave in `HandcraftedWavesConfig`. The player must interact with the chest to claim them.
* **Player Unlocks & Upgrades**: Completing specific waves unlocks new resources, increases resource caps, or unlocks new structures and units. These "tech unlocks" are defined in the `techUnlocked` array for each wave in `HandcraftedWavesConfig`. The actual effects (e.g., `gather_uncommon_resource` for Iron, `poi_tower_01_resource` for Blast Tower, `unlock_spawner_vindicator`) are managed by `gameresources.json` and announced via HUD messages defined in `hud_text_messages.json` (e.g., `l1_iron1`, `l1_blastTower1`).
* **Piglin Stat Buffs**: The `statsBuff` property in `HandcraftedWavesConfig` is set to `{ hp: 0, damage: 0 }` for all waves in LL01, indicating no dynamic stat buffs are applied to Piglins based on wave progression in this specific legend.
* **Dynamic Music**: The `lost_legend_01_main.js` script dynamically changes the music phase based on wave progression. The `badger:music_2d_emitter` component of the `badger:music_combat_ll1_village` entity transitions to `phase1` for key waves (5, 10, 15) and `phase2` for the final wave (20). Normal waves use `phase0`, and `incoming` and `ending` states are also defined.

#### Detailed Wave Progression

This table provides a detailed breakdown of each wave's composition and the specific rewards and unlocks granted upon its completion. This data is primarily sourced from `lost_legend_01_config.js` and
`lost_legend_01_main.js`.

| Wave | Portals Used | Piglin Composition (Archetype: Quantity) | Resources Granted (Name: Quantity) | Player Unlocks & Upgrades |
|---|---|---|---|---|
| 1 | 1 | RUNT: 15, GRUNTER: 10 | EMERALD: 75, WOOD: 250, STONE: 250, IRON: 75 | **Unlocks Iron** gathering (`gather_uncommon_resource`) |
| 2 | 2 | RUNT: 30 | EMERALD: 75, WOOD: 250, STONE: 250, IRON: 75, COAL: 75 | **Unlocks Coal** gathering (`gather_coal`) |
| 3 | 1 | RUNT: 15, GRUNTER: 20, ENGINEER: 2, MEDIC: 4 | EMERALD: 75, WOOD: 250, STONE: 250, IRON: 75, COAL: 75 | Increases **Iron Cap** to 300 (`gather_uncommon_resource` again, but handled by `lost_legend_01_main.js` to increase cap) |
| 4 | 2 | GRUNTER: 40 | EMERALD: 75, WOOD: 250, STONE: 250, IRON: 75, COAL: 75 | Increases **Coal Cap** to 300 (`gather_coal` again, but handled by `lost_legend_01_main.js` to increase cap) |
| 5 | 2 | SEEKER: 15 | EMERALD: 75, WOOD: 250, STONE: 250, IRON: 75, COAL: 75, DIAMOND: 75 | **Unlocks Diamond** gathering (`gather_rare_resource`) |
| 6 | 1 | GRUNTER: 50, ENGINEER: 20, WARBOAR: 10 | EMERALD: 125, WOOD: 500, STONE: 500, IRON: 125, COAL: 125, REDSTONE: 125, DIAMOND: 125 | **Unlocks Redstone** gathering (`gather_redstone`) |
| 7 | 3 | RUNT: 150, MEDIC: 5 | EMERALD: 125, WOOD: 500, STONE: 500, IRON: 125, COAL: 125, REDSTONE: 125, DIAMOND: 125 | Increases **Diamond Cap** to 300 (`gather_rare_resource` again, but handled by `lost_legend_01_main.js` to increase cap) |
| 8 | 1 | GRUNTER: 75, MEDIC: 10, BRUISER: 15 | EMERALD: 125, WOOD: 500, STONE: 500, IRON: 125, COAL: 125, REDSTONE: 125, DIAMOND: 125 | Increases **Redstone Cap** to 300 (`gather_redstone` again, but handled by `lost_legend_01_main.js` to increase cap) |
| 9 | 2 | RUNT: 50, MEDIC: 3, LAVA_LAUNCHER: 1 | EMERALD: 125, WOOD: 500, STONE: 500, IRON: 125, COAL: 125, REDSTONE: 125, DIAMOND: 125 | Increases **Wood/Stone Cap** to 750 & **Emerald/XP Cap** to 200 (`ui_tracking_increase_starting_cap`) |
| 10 | 2 | GRENADIER: 10, WARBOAR: 25, BRUISER: 35 | EMERALD: 125, WOOD: 500, STONE: 500, IRON: 125, COAL: 125, REDSTONE: 125, DIAMOND: 125 | Increases **Wood/Stone Cap** to 1500 & **Emerald/XP Cap** to 400 (`ui_tracking_increase_starting_cap`) |
| 11 | 2 | RUNT: 35, GRUNTER: 35, MEDIC: 5, ENGINEER: 5 | EMERALD: 200, WOOD: 750, STONE: 750, IRON: 200, COAL: 200, REDSTONE: 200, DIAMOND: 200 | **Unlocks Blast Tower** (`poi_tower_01_resource`) |
| 12 | 2 | MEDIC: 5, ENGINEER: 5, SEEKER: 20, WARBOAR: 30 | EMERALD: 200, WOOD: 750, STONE: 750, IRON: 200, COAL: 200, REDSTONE: 200, DIAMOND: 200 | **Unlocks Stun Tower** (`poi_tower_04_resource`) |
| 13 | 2 | RUNT: 50, BRUISER: 20 | EMERALD: 200, WOOD: 750, STONE: 750, IRON: 200, COAL: 200, REDSTONE: 200, DIAMOND: 200 | **Unlocks Frost Tower** (`poi_tower_02_resource`) |
| 14 | 2 | GRUNTER: 20, ENGINEER: 10, GRENADIER: 25 | EMERALD: 200, WOOD: 750, STONE: 750, IRON: 200, COAL: 200, REDSTONE: 200, DIAMOND: 200 | **Unlocks Vindicator Spawner** (`unlock_spawner_vindicator`) |
| 15 | 3 | RUNT: 40, GRUNTER: 30, SEEKER: 5, WARBOAR: 50, PIGMADILO: 1 | EMERALD: 250, WOOD: 1000, STONE: 1000, IRON: 250, COAL: 250, REDSTONE: 250, DIAMOND: 250 | **Unlocks First of Diorite** (Carrier) Spawner (`unlock_spawner_first_carrier`) |
| 16 | 2 | GRUNTER: 20, GRENADIER: 30, LAVA_LAUNCHER: 2 | EMERALD: 250, WOOD: 1000, STONE: 1000, IRON: 250, COAL: 250, REDSTONE: 250, DIAMOND: 250 | **Unlocks First of Stone** (Fallen Warrior) Spawner (`unlock_spawner_first_fallen_warrior`) |
| 17 | 3 | RUNT: 75, GRUNTER: 75, MEDIC: 10, PORTAL_GUARD: 2 | EMERALD: 250, WOOD: 1000, STONE: 1000, IRON: 250, COAL: 250, REDSTONE: 250, DIAMOND: 250 | **Unlocks First of Brick** (Shield) Spawner (`unlock_spawner_first_shield`) |
| 18 | 3 | RUNT: 25, ENGINEER: 10, SEEKER: 15, BRUISER: 10, WARBOAR: 25, PIGMADILO: 3 | EMERALD: 250, WOOD: 1000, STONE: 1000, IRON: 250, COAL: 250, REDSTONE: 250, DIAMOND: 250 | **Unlocks First of Oak** (Sniper) Spawner (`unlock_spawner_first_sniper`) |
| 19 | 3 | GRUNTER: 25, MEDIC: 10, BRUISER: 15, GRENADIER: 25, LAVA_LAUNCHER: 3 | EMERALD: 250, WOOD: 1000, STONE: 1000, IRON: 250, COAL: 250, REDSTONE: 250, DIAMOND: 250 | Increases **Wood/Stone Cap** to 2000 & **Emerald/XP Cap** to 550 (`ui_tracking_increase_starting_cap`) |
| 20 | 3 | RUNT: 50, GRUNTER: 50, MEDIC: 3, BRUISER: 10, GRENADIER: 10, WARBOAR: 10, PORTAL_GUARD: 3, LAVA_LAUNCHER: 1, PIGMADILO: 1 | EMERALD: 250, WOOD: 1000, STONE: 1000, IRON: 250, COAL: 250, REDSTONE: 250, DIAMOND: 250 | - |

### Piglins

Piglins are the primary antagonists, attacking in waves from three portals positioned around the central village.

* **Faction**: All Piglins in this legend belong to the **Horde of the Spore** (`faction.pig.defend`), which is configured in `base_response_piglin_defend.js`.
* **AI**: The Piglin AI is driven by the `badger:ai_entity_waves` entity (`entities/ai_entity_waves.json`). This entity utilizes a `badger:influence_map_ai` component for pathfinding (`map_resolution: 15`, `map_decay: 0.02`, `perception_radius: 1000`) and a `badger:persistent_entity_influence_source` component. The `persistent_entity_influence_source` is configured to specifically target entities with the `fountain` tag (e.g., the village fountain) with a high `multiplier` of `500` and a `propagation_decay` of `0.75`, making the village fountain the primary objective for attacking Piglins. The AI entity is tagged with `scriptedAi`, `piglin`, `wavesAi`, and `wavesSiegeAi`.
* **Archetypes**: A wide variety of Piglin archetypes are used throughout the 20 waves, including Runts, Grunters, Medics, Engineers, Seekers, Warboars, Bruisers, Grenadiers, Lava Launchers, Pigmadilos, and
  Portal Guards.
* **Difficulty Modifiers**: Piglin health, damage, and accuracy are scaled based on the game's difficulty setting (Peaceful, Easy, Normal, Hard), as defined in the entity files (e.g., `entities/piglin_runt.json`).

### Player Structures

Players can construct various structures to defend the village fountain. Key structures are defined in the `buildables/` directory.

* **Redstone Launcher**: A powerful military building with high damage, requiring wood, stone, and redstone. It has an aimable component for player control.
* **Spawners**: A wide variety of spawners are unlocked throughout the waves, including:
  * Standard Golems (Wood, Stone, Cavalry, Support)
  * The four "First" Golems (Shield, Carrier, Sniper, Fallen Warrior)
  * Vindicators
* **Towers**: Standard defensive towers (Shotgun, Anti-Siege) and powerful POI towers (Blast, Stun, Frost) are unlocked progressively.
* **Improvement Hubs (Zoners)**: Players can build structures that provide buffs to nearby buildings, such as the Mason (increased construction speed), Kaboomery (explosive projectiles), Crows Nest (increased
  range), War Drums (rapid-fire), and Carpenter (health regeneration).
* **Walls and Gates**: Standard defensive structures to protect the village.

### Resource Economy

The resource flow is tightly controlled by the wave progression.

* **Starting Resources**: Players begin with 250 Wood, 250 Stone, and 50 Lapis (`emerald`).
* **Wave Rewards**: After each wave, the village chest is filled with a specific amount of Wood, Stone, Emeralds, and other resources like Iron, Coal, Diamond, and Redstone, as detailed in the wave table.
* **Resource Unlocks**: The ability to gather advanced resources (Iron, Coal, Diamond, Redstone) is unlocked at specific wave milestones. These are managed by `gameresources.json` entries such as `gather_uncommon_resource` (Iron), `gather_coal` (Coal), `gather_rare_resource` (Diamond), and `gather_redstone` (Redstone).
* **Resource Caps**: Resource caps start at `1000` for Wood/Stone and `150` for most other resources (Iron, Coal, Gold, Diamond, Redstone, Emerald). These caps are increased at waves 9, 10, and 19, reaching `750` Wood/Stone and `200` Emerald/XP at wave 9, `1500` Wood/Stone and `400` Emerald/XP at wave 10, and `2000` Wood/Stone and `550` Emerald/XP at wave 19.
* **Low Resource Warning**: A HUD message (`lost_legend_01_resources_low`) and audio cue (`BAE_ui_spawn_cost_required`) are triggered when a resource drops below `50`, as defined by `Legend1GeneralConfig.resourceLowWarningThreshold`.

### Village Mechanics

The central village and its fountain are the heart of the challenge.

* **Fountain**: The main objective, defined by the entity `badger:zoner_village_center_fountain` (`buildables/zoner_village_center_fountain.json`), has a `max_health` of `600`. It provides a healing aura to friendly units within a `90`-block radius, as configured by the `badger:targeting` component with the `fountain_healing` priority. Its destruction triggers a failure state. The `badger:buildable_requirement` component defines its recipe (1660 Gold, 315 Stone, 365 Wood) and invalid placement blocks/tags. The `badger:owned_territory` component sets its influence zone to `90` and prevents overlap with other `fountain` tags. It also has a `build_time` of `15` seconds.
* **Fountain Degradation**: When the fountain's health drops to zero, it enters a "disabled" state, triggering the `ll01_c02` cinematic. The `badger:disable_by_health` component in `zoner_village_center_fountain.json` defines a visual transformation where specific blocks (e.g., `badger:block_water`) are replaced with `minecraft:air`, and mossy blocks (e.g., `badger:block_gold_moss`) are replaced with "dead" variants (e.g., `badger:block_gold_moss_dead`).
* **Village Chest**: A single chest, identified by the tag `village_treasure_chest_interact`, is used to grant resources after each wave. The `lost_legend_01_main.js` script manages its state, making it interactive only after a wave is cleared and enabling it via the `_EnableChest()` function.
* **Fast Travel**: The village fountain acts as a fast travel point, enabled by the `badger:fast_travel_point` component in `zoner_village_center_fountain.json`. It allows fast travel for entities with `can_fast_travel` alliance rule filter and includes `luredirect` and `special` tags.

### Cinematics

* **`ll01_c01`**: The introductory cinematic, triggered when the player first enters the village. It showcases the three Piglin portals and the central fountain, setting the stage for the defense.
* **`ll01_c02`**: A short cinematic triggered when the fountain is disabled, showing its destruction and leading to the defeat screen.

### Audio

The Lost Legend uses a dynamic audio system to provide feedback and build atmosphere.

* **Music**: The combat music is controlled by the client-side entity `badger:music_combat_ll1_village` (`entity/music_combat_ll1_village.entity.json`). This entity's `badger:music_2d_emitter` component has a `priority` of `50` and a `max_distance` of `200.0`. The `lost_legend_01_main.js` script sets the emitter state to `phase0` for normal waves, `phase1` for key waves (5, 10, 15), and `phase2` for the final wave (20). Other states like `incoming` and `ending` are also defined.
* **Stingers**: Specific audio cues are triggered for key events, defined in `sounds/sound_definitions.json`:
  * `BAE_mus_stinger_ll1_normal_wave_start`: For regular waves (external event `event:/music/stingers/mus_stinger_ll1_normal_wave_start`).
  * `BAE_mus_stinger_ll1_special_wave_start`: For key waves (5, 10, 15, 20) (external event `event:/music/stingers/mus_stinger_ll1_special_wave_start`).
  * `BAE_mus_stinger_ll1_hero_death`: When the fountain is destroyed (external event `event:/music/stingers/mus_stinger_ll1_hero_death`).
  * `BAE_mus_stinger_ll1_normal_wave_complete`: After a regular wave is defeated (external event `event:/music/stingers/mus_stinger_ll1_normal_wave_complete`).
  * `BAE_mus_stinger_ll1_special_wave_complete`: After a key wave is defeated (external event `event:/music/stingers/mus_stinger_ll1_special_wave_complete`).
  * `BAE_mus_stinger_ll1_final_wave_complete`: After the final wave is defeated (external event `event:/music/stingers/mus_stinger_ll1_final_wave_complete`).
  * `BAE_ui_ig_ll1_wave_start_countdown`: A ticking sound for the pre-wave countdown (external event `event:/ui/ig/ll1_wave_start_countdown`).
  * `BAE_ui_spawn_cost_required`: Triggered for low resource warnings.

## Technical Details

### Behavior Pack (BP) Structure

The `lost_legend_01_bp` directory contains the behavior pack for Lost Legend 01.

* **`buildables/`**: Defines player-buildable structures, their components, requirements, and behaviors. For example, `zoner_village_center_fountain.json` defines the fountain's `badger:buildable_requirement` (recipe: 1660 Gold, 315 Stone, 365 Wood; ticket_cost, invalid_blocks/tags), `badger:owned_territory` (zone `90`, prevent_overlap_tag_set "fountain"), `badger:buildable_structure` (build_time `15`), `badger:health` (max_health `600`), `badger:disable_by_health` (cine_id `ll01_c02`, block conversions), `badger:fast_travel_point` (with `incoming_alliance_rule_filter: "can_fast_travel"` and `outgoing_tag_filter` for `luredirect` and `special`), and `badger:targeting` (healing action with `damage_amount: -0.05` and `apply_status: healing` within a `180x180x20` box).
* **`cinematics/`**: Contains JSON files defining cinematic sequences, camera movements, entity spawns, and audio events.
* **`contents.json`**: Lists all files included in the behavior pack.
* **`entities/`**: Defines various entities, including the main AI controller `ai_entity_waves.json` (which uses `badger:influence_map_ai` with `map_resolution: 15`, `map_decay: 0.02`, `perception_radius: 1000` and `badger:persistent_entity_influence_source` components to target the fountain with `multiplier: 500`, `propagation_decay: 0.75`) and various mob entities like `piglin_runt.json`. The `ai_entity_waves` entity is tagged with `scriptedAi`, `piglin`, `wavesAi`, `wavesSiegeAi`.
* **`factions/`**: Defines faction data, such as `villager_culture_001.json`.
* **`falloff_textures/`**: Defines how textures are applied based on biome.
* **`gamelayer/world_placements/`**: `placements_lost_legend_01.json` defines the fixed placement of the central village (`center_village`) and the three surrounding Piglin bases (`piglin_bases`). It uses `precise_distance` (`[11,11]`) and `chunk_distance_from_parent` (`[0,0]`) to position these elements relative to a central point. It also defines the placement of various biomes (drylands, wetlands, grasslands, jungle, brokenlands, mountains, forest, frostlands).
* **`manifest.json`**: The manifest file for the behavior pack, with UUID `c734085c-681c-42aa-85c9-a7f64c7a0f7d`.
* **`scripts_bsharp20/`**: Contains the core JavaScript logic.
  * `lost_legend_01_config.js`: Contains the main configuration for Lost Legend 01, including wave definitions (`HandcraftedWavesConfig`), starting resources (`StartingResources`), and general settings (`Legend1GeneralConfig`).
  * `lost_legend_01_main.js`: The main script for Lost Legend 01, managing game state, wave progression, resource warnings, and victory/defeat conditions. It orchestrates the game flow using `LISTENFOR_` and `OUTPUT_` functions, and handles dynamic resource cap increases and tech unlocks based on wave progression.
  * `village/aaaa_village_mono_generation.js`: Handles the procedural generation of the central village's structures and layout.
* **`services/`**: Defines game services like `gameresources.json` (defining all available resources, their `category` (e.g., `unlock`, `core`), `default_amount`, `starting_cap`, `telemetry_track`, and `journal_category` (e.g., `resources`)) and `pop_cap_service.json`.
* **`signatures.json`**: Contains file hashes for integrity verification.
* **`villages/`**: Defines village archetypes, such as `piglin_defend`, used for the Piglin bases.

### Resource Pack (RP) Structure

The `lost_legend_01_rp` directory contains the resource pack for Lost Legend 01.

* **`contents.json`**: Lists all files included in the resource pack.
* **`dlc_data/`**: Contains metadata for the Lost Legend, including its name, icon, and reward image.
* **`entity/`**: Defines client-side entities, such as music emitters (`music_combat_ll1_village.entity.json`), which controls the dynamic music based on game state. The `badger:music_2d_emitter` component has a `priority` of `50` and a `max_distance` of `200.0`, with `music_states` for `incoming`, `ending`, `phase0`, `phase1`, `phase2`, `phase3`.
* **`game_rules/game_rules_ll1.json`**: Overrides default game rules, setting `dofogofwar: true`, `dodaylightcycle: true`, `doweathercycle: true`, `bsharpenabled: true`, `campaignactsenabled: false`, `mapenabled: true`, `enableunlocks: true`, and `wavescalingdifficulty: true`.
* **`gamelayer/launcher/game_mode.json`**: The entry point for the game mode. It links the BP UUID (`c734085c-681c-42aa-85c9-a7f64c7a0f7d`) and RP UUID (`b25b3931-6bf1-41a7-b8f1-be004d513176`), and defines the marketplace reward ID (`f27f88a9-4be8-447c-92d1-004118b4fbf6`).
* **`loading_messages.json`**: Contains loading screen tips, including a default tip (`tips.lost_legend_01.description`).
* **`manifest.json`**: The manifest file for the resource pack, with UUID `b25b3931-6bf1-41a7-b8f1-be004d513176`.
* **`services/hud_text_messages.json`**: Defines all HUD text messages, their `priority` (e.g., `6` for onboarding, `2` for high priority), `display_time`, `title`, `icon_path`, `is_alert`, `is_celebratory`, `persist`, and `audio_event`. Examples include `lost_legend_01_welcome_message`, `lost_legend_01_current_wave`, `lost_legend_01_resources_low`, and various wave reward messages (`l1_iron1`, `l1_blastTower1`).
* **`signatures.json`**: Contains file hashes for integrity verification.
* **`sounds/sound_definitions.json`**: Contains sound event definitions for music, stingers, and cinematic audio, mapping internal event names to external FMOD GUIDs (e.g., `BAE_cine_ll01_c01` maps to `event:/cinematics/ll01/cine_ll01_c01`). Specific stinger events include `BAE_mus_stinger_ll1_normal_wave_start`, `BAE_mus_stinger_ll1_special_wave_start`, `BAE_mus_stinger_ll1_hero_death`, `BAE_mus_stinger_ll1_normal_wave_complete`, `BAE_mus_stinger_ll1_special_wave_complete`, `BAE_mus_stinger_ll1_final_wave_complete`, `BAE_ui_ig_ll1_wave_start_countdown`, and `BAE_ui_spawn_cost_required`.
* **`texts/en_US.lang`**: Contains the English localization strings for all in-game text, mapping keys from other files (like `hud_text_messages.json`) to human-readable content. It also defines the legend's title, objective, and reward name, confirming the reward is "Portal Buster Hero".

## Rewards

Upon successfully completing all 20 waves of Lost Legend 01, players are rewarded with the **"Portal Buster Hero"** skin, which can be claimed from the marketplace.

## Exhaustive Data Tables

### Detailed Unit Stats
| Unit | File | Max Health | Key Components |
|---|---|---|---|
| Runt | `piglin_runt.json` | 15 (Base) | Scales via `badger:component_difficulty_modifiers_piglin` |
| Grunter | `piglin_grunter.json` | 25 (Base) | Scales via `badger:component_difficulty_modifiers_piglin` |
| Bruiser | `piglin_bruiser.json` | 80 (Base) | High melee damage multiplier |
| Village Fountain | `zoner_village_center_fountain.json` | 600 | `badger:disable_by_health`, `healing` aura (-0.05 dmg) |
| AI Controller | `ai_entity_waves.json` | N/A | Targets `fountain` with 500x multiplier |

### BSharp Execution Flow
1. `SNIPPET_InheritsFromGameMode` fires, bootstrapping the legend.
2. `SNIPPET_PlayersReady` starts the sequence `lt_lg1_intro_timer_message_buffer`.
3. The 20 second timer triggers `lt_lg1_intro_timer`, starting `waveCountdownTimer`.
4. `lt_begin_wave` parses `HandcraftedWavesConfig` and calls `_WaveBuilder()`.
5. Wave loop repeats until `deo_lg1_piglin_counter` hits 0 remaining Piglins.
