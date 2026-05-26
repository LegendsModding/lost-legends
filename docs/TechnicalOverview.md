# Technical Overview of Minecraft Legends: Lost Legends

This document provides a detailed technical overview of the structure, data flow, and key systems within the Behavior Packs (BP) and Resource Packs (RP) of Minecraft Legends: Lost Legends. A deep understanding of this architecture is crucial for modding, analysis, or extending these challenges.

## 1. Core Architecture: BP and RP

Each Lost Legend is a self-contained experience composed of two interdependent packs.

* **Behavior Pack (BP)** (`bp/lost_legend_XX_bp/`): The "brain" of the challenge. It defines all server-side logic, entity behaviors, game rules, and data-driven configurations.
  * **`manifest.json`**: The pack's identity card. Contains UUIDs, version, and metadata. It declares a dependency on the corresponding Resource Pack by its UUID.
  * **`contents.json`**: Lists all files included in the behavior pack.
  * **`scripts_bsharp20/`**: The heart of the legend. Contains all custom gameplay logic written in JavaScript (BSharp), controlling everything from wave progression to victory conditions. Key files include `lost_legend_XX_main.js` (main orchestrator) and `lost_legend_XX_config.js` (data definitions).
  * **`entities/`**: Defines the components, properties, and AI of all entities (mobs, bosses, projectiles, special AI controllers). For example, `ai_entity_waves.json` defines the AI that targets the fountain in *LL01* using `badger:influence_map_ai` and `badger:persistent_entity_influence_source` components.
  * **`buildables/`**: Defines all player- and Piglin-built structures, including their costs, health, and special abilities. For example, `zoner_village_center_fountain.json` defines its `badger:health` (e.g., `600`), `badger:disable_by_health` (for visual degradation and cinematic trigger), `badger:fast_travel_point`, and `badger:targeting` (for healing aura).
  * **`cinematics/`**: JSON files that script in-game cutscenes, camera movements, and timed events (e.g., `ll01_c01.json` for the intro sequence).
  * **`factions/`**: Defines faction data, such as `villager_culture_001.json`.
  * **`falloff_textures/`**: Defines how textures are applied based on biome.
  * **`gamelayer/`**: A critical directory for world layout and game rules.
  * `world_placements/`: Defines the procedural generation and, more often, the explicit placement of villages, Piglin bases, and POIs (e.g., `placements_lost_legend_01.json`). Placement rules often use `precise_distance` and `chunk_distance_from_parent` to position elements. It also defines various biomes (e.g., drylands, wetlands, grasslands, jungle).
  * `costs_*.json`: Defines buildable units/structures available to factions.
  * **`services/`**: Configures core game systems.
  * `gameresources.json`: Defines all resources (Wood, Stone, Iron, etc.), their starting caps, and properties. Includes `category`, `telemetry_track`, and `journal_category` properties.
  * `in_game_ui.json`: Configures the initial state of the player's hotbar and build menus.
  * `pop_cap_service.json`: Manages population limits for different teams.
  * **`signatures.json`**: Contains file hashes for integrity verification.
  * **`villages/`**: Contains archetypes for Piglin and villager base generation, defining structure placement rules.
  * **`biomes/`**, **`feature_rules/`**, **`features/`**: These directories work together to control procedural world generation, including terrain shape, resource vein placement, and decorative elements.

* **Resource Pack (RP)** (`rp/lost_legend_XX_rp/`): The "body" of the challenge. It provides all client-side assets and configurations, defining the look, sound, and feel of the game.
  * **`manifest.json`**: The RP's identity card. It crucially defines a dependency on its corresponding Behavior Pack by UUID.
  * **`contents.json`**: Lists all files included in the resource pack.
  * **`dlc_data/`**: Contains metadata for the Lost Legend, including its name, icon, and reward image.
  * **`entity/`**: Client-side entity definitions. These files link the server-side entity from the BP to its visual model, animations, and sound emitters (e.g., linking a music emitter (`badger:music_2d_emitter`) to the dynamic wave music in *LL01*).
  * **`gamelayer/launcher/game_mode.json`**: The entry point for the game mode. It links the BP and RP UUIDs, defines the marketplace reward, and sets loading screen tips.
  * **`game_rules/` & `custom_game_rules/`**: JSON files that override default game rules (e.g., `dofogofwar`, `dodaylightcycle`, `doweathercycle`, `bsharpenabled`, `campaignactsenabled`, `mapenabled`, `enableunlocks`, `wavescalingdifficulty`). These are powerful tools for customizing the game experience.
  * **`loading_messages/`**: Contains loading screen tips for the legend.
  * **`services/hud_text_messages.json`**: Defines all pop-up HUD messages, including their text keys, `priority` (e.g., `6` for onboarding, `2` for high), `display_time`, `title`, `icon_path`, `is_alert`, `is_celebratory`, and `audio_event`.
  * **`signatures.json`**: Contains file hashes for integrity verification.
  * **`sounds/`**: Defines sound banks (`.bank`) and sound events (`sound_definitions.json`) for music, effects, and dialogue. `sound_definitions.json` maps internal event names to external FMOD GUIDs.
  * **`texts/`**: Contains `.lang` files for localization. All user-facing text (e.g., `lost_legend_01.introMessage=...`) is stored here, along with formatting conventions and dynamic argument placeholders.
  * **Asset Directories**: `textures/`, `models/`, `animations/`, `particles/`, `render_controllers/` hold the raw visual assets.

## 2. BSharp Scripting Architecture (`scripts_bsharp20/`)

The majority of a legend's unique logic resides in JavaScript files executed by the game's BSharp engine. Several common patterns and files appear across the legends.

* **Main Logic & Config Files**: A common pattern is to have a pair of scripts for the core logic:
  * `lost_legend_XX_main.js`: Serves as the central orchestrator. It initializes the game state via `SNIPPET_InheritsFromGameMode`, manages the primary objective (using `LISTENFOR_Timer`), triggers unlocks (`OUTPUT_AddOrRemoveTeamResource`), and calls victory or defeat conditions (`OUTPUT_EndMatch`).
  * `lost_legend_XX_config.js` or `a_lost_legend_XX_rewards_list.js`: Acts as a data file for the main script, defining large data structures like wave compositions (`archetype`, `quantity`), resource rewards, and starting conditions. This separation of logic and data is a key design principle.

* **Base & AI Logic (`base_response/`)**: This sub-directory is fundamental to Piglin behavior.
  * `base_response_piglin_[faction].js`: Defines the AI, unit composition, structure layout, and escalation logic for a specific Piglin faction (Attack, Defend, Obstacle).
  * `aaaa_piglin_base_helpers.js`: A common utility script providing functions for managing Piglin bases, such as unit spawning and structure management.
  * `aaaaa_base_variations.js`: Manages variations in base layout and objectives.

* **World & Village Generation**: Scripts that control the procedural generation of the game world.
  * `village/aaaa_village_mono_generation.js`: Handles the procedural placement of structures within friendly villages.
  * `world/world_definition.js`: Defines filters and rules for biome and feature placement during world generation.

* **Event-Driven Logic**: Scripts are often designed to respond to game events using `LISTENFOR_` functions (e.g., `LISTENFOR_VillageGenerated`, `LISTENFOR_EntityDisabled`). This is how complex sequences are
  triggered, such as starting the main timer after the intro cinematic or triggering the defeat sequence when the fountain is destroyed.

* **Data-Driven Scripting**: Scripts frequently load and interpret data from within the script itself. For example, the `lost_legend_01_main.js` script iterates through the `HandcraftedWavesConfig` array
  defined in `lost_legend_01_config.js`. Similarly, `lost_legend_02_main.js` uses the `lost_legend_02` data object in `a_lost_legend_02_rewards_list.js` to determine which rewards to grant when a base is
  destroyed. This allows complex behaviors to be defined almost entirely as data, making them easier to read and modify.

## 3. Data-Driven Design Philosophy

Minecraft Legends is heavily data-driven. This means most gameplay elements are defined in JSON files, not hardcoded, making them highly accessible for modding.

* **Entity Component System (ECS)**: Entities are defined by a collection of components using the `badger:` namespace in their JSON files. For example, in `zoner_village_center_fountain.json`, the `badger:health` component sets the fountain's `max_health` to 600, `badger:disable_by_health` controls block state transitions when destroyed, and `badger:fast_travel_point` flags it for the player. The `badger:influence_map_ai` component (used heavily in AI entities) sets up pathfinding properties like `map_resolution` and `perception_radius`.
* **Game Rules**: The `game_rules/game_rules_llX.json` and `custom_game_rules_llX.json` files modify the base game engine. Simple boolean flags in these files disable random invasions (`invasionenabled: false`), stop the day/night cycle (`dodaylightcycle: false`), and enable the BSharp scripts (`bsharpenabled: true`).
* **Buildable Costs**: The `costs_*.json` files in the BP's `gamelayer` directory define which structures and units are available to be built and what they cost, effectively controlling the tech tree for each faction by defining `ticket_cost`.
* **HUD Messages**: The `services/hud_text_messages.json` file in the RP is a central registry for all on-screen text alerts. A BP script can trigger any message by referencing its key (e.g., `OUTPUT_Announce("reward_creeper", ...)`
  in *LL02*), and the RP handles the localization, display time, and associated sound.

## 4. Key Systems & Interdependencies

* **Manifest Linkage**: The entire system hinges on the `manifest.json` files. The RP manifest *must* declare a dependency on the BP manifest's UUID for the game to load them as a single experience.
* **Entity Synchronization**: An entity must be defined in the BP to exist logically. For it to be visible and audible, a corresponding client-side entity file must exist in the RP, linking the entity's
  name to its model, textures, animations, and sounds.
* **Localization Flow**: This is a multi-step process that connects a gameplay event to on-screen text.
  1. **Script (BP)**: A BSharp script calls an announcement with a specific key. Example: `OUTPUT_Announce("reward_creeper")` in `lost_legend_02_main.js` after a portal is destroyed.
  2. **HUD Service (RP)**: The `services/hud_text_messages.json` file maps this key to a localization key and defines its properties. Example: `"reward_creeper"` maps to the message `lost_legend_02.creeper` and
    is given a celebratory icon.
  3. **Language File (RP)**: The `texts/en_US.lang` file translates the localization key into the actual text displayed to the user. Example: `lost_legend_02.creeper=You have unlocked the ability to spawn creepers.`
* **Cinematic Triggers**: A BSharp script in the BP will trigger a cinematic by its name (e.g., `OUTPUT_TriggerCinematic("ll01_c01", ...)`). The corresponding file in the `cinematics/` directory (e.g.,
  `ll01_c01.json`) then defines the sequence of camera shots, entity animations, and sound events. The sounds themselves are defined in the RP's `sound_definitions.json`.

By understanding these technical foundations, modders and developers can effectively navigate the Lost Legends content, diagnose issues, implement new features, and contribute to the ongoing preservation and evolution
of these unique challenges.

## 5. Detailed BSharp Hook Reference

The BSharp scripting system heavily relies on specific event hooks (SNIPPETs and LISTENFORs). Some of the most critical include:

* **Initialization**: `SNIPPET_InheritsFromGameMode` is the entry point for most legend-specific setup. `SNIPPET_PlayersReady` is used to trigger events once all players are spawned and have control.
* **Timers**: `LISTENFOR_LocalTimer` and `SNIPPET_LocalTimer` are used extensively for delays (e.g., waiting 5 seconds before playing a stinger). `LISTENFOR_Timer` and `SNIPPET_Timer` manage named, global game timers (e.g., the 60-minute countdown in LL02).
* **Entities**: `SNIPPET_EntitySpawned`, `SNIPPET_EntityDisabled`, and `SNIPPET_NonPopCappedEntityDestroyed` track the lifecycle of mobs, bosses, and players.
* **Building**: `SNIPPET_BuildingComplete` triggers when a player finishes constructing a spawner or tower, often used to unlock resources or spawn specific interactions (like the POI Allay interactions in LL04).
* **Cinematics**: `LISTENFOR_CinematicFinished` and `SNIPPET_CinematicFinished` are critical for resuming gameplay logic, starting timers, or making entities vulnerable after a cutscene concludes.
* **Spatial Triggers**: `SNIPPET_SpatialPartitionEntered` and `SNIPPET_PresenceEntered` are used to detect when a player enters a specific area (like a Piglin base or a POI zone), triggering AI escalation or HUD messages.

## 6. Key ECS Components

* **`badger:health`**: Defines `max_health`.
* **`badger:damage_receiver`**: Maps incoming damage types (e.g., `crush`, `melee`, `ranged`) to specific damage multipliers.
* **`badger:targeting`**: Array of targeting priorities with custom shapes (boxes, wedges, spheres) and filters (e.g., `alliance_rule_filter: enemy`).
* **`badger:target_actions`**: Links targeting priorities to actual behaviors, such as applying damage amounts, calculating knockback angles and forces, and applying status effects (like `stunned` or `feared`).
* **`badger:buildable_structure`**: Defines `build_time` and interaction components.
