# Lost Legend 02: The Breakout

## Overview

"The Breakout" is the second Lost Legend, challenging players to rescue imprisoned allies from Piglin bases and defeat the Unbreakable within a 60-minute time limit. Success in this challenge rewards players with the "Prison Break Big Beak" mount skin (`bc742574-f7bc-4631-9a9b-1c9790f477de`). The narrative emphasizes strategic rescue operations and efficient combat against various Piglin factions, with custom game rules like `custom_stone_density: 5` encouraging rapid scaling.

## Gameplay Mechanics

### Objective

The primary objective is to rescue various allies from Piglin bases to build an army and ultimately defeat the Unbreakable boss within a 60-minute time limit.

### Time Limit

The Lost Legend features a strict 60-minute timer, managed by `lost_legend_02_main.js`. The `timerConfig` object in this script defines the `totalTime` (`60*60` seconds), `timeToAttemptBoss` (`30*60` seconds), and various announcement thresholds. The script triggers announcements and audio cues at key intervals.

* **Timer Announcements**: The game provides announcements using keys from `hud_text_messages.json`:
  * `45`, `20`, and `10` minutes remaining (`timer_announcement_minutes`)
  * `5` minutes remaining (`timer_announcement_minutes_low`)
  * `60` seconds remaining (`timer_announcement_seconds`)
  * Critical final seconds (10 down to 1) are announced with specific audio events like `BAE_ui_ig_ll2_final_countdown_09`.
* **Boss Attempt Window**: At `30` minutes remaining, a special announcement (`timer_announcement_attempt_boss`) and audio stinger (`BAE_mus_stinger_ll2_time_30`) urge the player to focus on the boss.
* **Victory Condition**: Defeating the Unbreakable within the time limit leads to victory.
* **Failure Condition**: If the timer reaches zero, the `t_timer_end` script snippet is called, ending the match in defeat, triggering `BAE_mus_stinger_ll2_lose`, and setting the global state `GV_LG2_GAME_STATE_TRACKER` to `DEFEAT_GAME_STATE_VALUE_LG2` (which is `2`).

### Ally Rescue & Reward System

Players must rescue various mob allies from Piglin bases. The core of this mechanic is defined in `a_lost_legend_02_rewards_list.js`, which contains the `lost_legend_02` object. This object maps each rescued ally to a specific set of rewards, including resources, tickets, HUD messages, and the archetype of the caged mob. Destroying a base's portal frees the mobs inside and grants the player the associated unlocks.

| Base Faction & Size | Caged Ally | Unlocked Spawner | Unlocked Resource Gathering | HUD Message Key | Caged Mob Archetype | Caged Mob Amount |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Attack (Small) | Creepers (x10) | Creeper Spawner | Coal | `reward_creeper` | `badger:mob_creeper` | `10` |
| Defend (Small) | Zombies (x10) | Zombie Spawner | Redstone | `reward_zombie` | `badger:mob_zombie` | `10` |
| Obstacle (Small) | Skeletons (x10) | Skeleton Spawner | Diamond | `reward_skeleton` | `badger:mob_skeleton` | `10` |
| Attack (Medium) | Mossy Golems (x10) | Support Golem Spawner | Iron | `reward_support` | `badger:mob_golem_support` | `10` |
| Defend (Medium) | Grindstone Golems (x10) | Cavalry Golem Spawner | Iron | `reward_cavalry` | `badger:mob_golem_cavalry` | `10` |
| Obstacle (Medium) | First of Stone (x1) | Lure Fallen Warrior | - | `reward_fallen_warrior` | `badger:mob_fallen_warrior` | `1` |
| Attack (Large) | First of Brick (x1) | Lure Shield Golem | - | `reward_shield` | `badger:mob_golem_shield` | `1` |
| Defend (Large) | First of Oak (x1) | Lure Sniper Golem | - | `reward_sniper` | `badger:mob_golem_sniper` | `1` |
| Obstacle (Large) | First of Diorite (x1) | Lure Carrier Golem | - | `reward_carrier` | `badger:mob_golem_carrier` | `1` |

* **Rescue Mechanic**: Allies are found in `mob_alliance_mob_cage` structures within Piglin bases. Destroying the base's portal despawns the cages and triggers the reward script, which grants the specified `resources` and `tickets` (e.g., `gather_coal`, `unlock_spawner_creeper`). The `cageOpenMessage` (e.g., `lost_legend_02_cage_open_creeper`) is also triggered.
* **Map Tooltips**: The world map provides hints about which ally is in which base, using entity tooltips like `wmap_lost_legend_02_base_creeper_tooltip.json`.

### Piglin Factions

Piglins are the primary antagonists, organized into three main factions, each with distinct behaviors and base types defined in their respective `base_response_piglin_*.js` files (e.g., `base_response_piglin_attack.js`).

* **Attack Faction (`faction.pig.attack`)**: Focuses on offensive strategies, with unit compositions and responses defined in `base_response_piglin_attack.js`.
* **Defend Faction (`faction.pig.defend`)**: Focuses on defensive strategies.
* **Obstacle Faction (`faction.pig.obstacle`)**: Focuses on creating obstacles and hindering player progress.
* **Boss Faction (`faction.pig.dbb`)**: A special "Dark Beacon Base" faction defined in `base_response_piglin_dbb.js` houses the final boss, The Unbreakable.
* **Base Sizes**: Piglin bases come in various sizes: Small, Medium, Large, Boss, and Outpost. Each size may have different structures, unit compositions, and escalation responses.
* **The Unbreakable**: The main boss of this Lost Legend, found in a Boss-sized Piglin base.

### Resources

The game features a customized resource economy defined in `services/gameresources.json`.

* **Starting Resources**: Players begin with `1000` Wood, `1000` Stone, and `200` Emeralds (Lapis). Wood and Stone Golem spawners are also unlocked initially, as set by the `_SetStarterResources()` function in `lost_legend_02_main.js`.
* **Unlocked Resources**: Rescuing specific allies unlocks the ability to gather Coal, Redstone, Diamond, and Iron. These unlocks are managed through `gameresources.json` entries (e.g., `gather_coal`, `gather_redstone`, `gather_rare_resource`, `gather_uncommon_resource`).
* **Village Chests**: Friendly village chests provide a lump sum of `200` Emeralds (`lapisGivenPerChest` in `lg2Val`) when interacted with. The `_LG2SetupVillageChest` function in `lost_legend_02_main.js` manages their interactability.

### Village Mechanics

Friendly villages serve as respawn points and resource hubs.

* **Respawn Points**: Friendly villages act as respawn points for players. These are enabled by `OUTPUT_SetVillageRespawnPointsEnabled(villageId, true)` in `lost_legend_02_main.js` after the intro cinematic.
* **Fast Travel**: Fast travel is enabled for all friendly villages via `OUTPUT_SetFastTravelEnabled(villageId, true)` in `lost_legend_02_main.js`.
* **Village Chests**: Interacting with village chests grants `200` Emeralds (`lg2Val.lapisGivenPerChest`). The `_LG2SetupVillageChest` function in `lost_legend_02_main.js` sets up the chest interaction.

### Cinematics

Several cinematics are triggered during the Lost Legend to enhance the narrative and player experience.

* `ll02_c01`: An introductory cinematic that plays at the start of the legend, triggered by `OUTPUT_TriggerCinematic(lg2Val.cinematic.llOpening, ...)` in `lost_legend_02_main.js`. Its audio is defined by `BAE_cine_ll02_c01` in `sound_definitions.json`.
* `ll02_skip`: A cinematic used for skipping the intro.
* `hrd01_c05_defend_boss_death`: Cinematic for the Defend faction boss death.
* `hrd01_c05_defend_boss_arrives`: Cinematic for the Defend faction boss arrival.
* `mst04_c04b_the_angry_mob_fmv`: Cinematic for the Dark Beacon Base (DBB) intro.

### Audio

The Lost Legend incorporates various audio cues to provide feedback and immerse the player.

* **Music**: Dynamic combat music changes based on the Piglin faction (Attack, Defend, Obstacle) and the phase of engagement. Music emitters (e.g., `music_combat_attack_base_large_template.entity.json`) are used to control these transitions. Specific global events like `BAE_ll02_saved_game_load` and `BAE_ll02_saved_game_load_last_5_minutes` are used to set music parameters on game load.
* **Stingers**: Audio stingers for events like timer announcements (e.g., `BAE_mus_stinger_ll2_time_30`, `BAE_mus_stinger_ll2_time_10`, `BAE_mus_stinger_ll2_time_5`, `BAE_mus_stinger_ll2_time_1`), mob rescues, and victory (`BAE_mus_stinger_ll2_win`) / defeat (`BAE_mus_stinger_ll2_lose`).
* **Emitter States**: Audio emitters can change states based on game events (e.g., `initial_attack`, `phase1_attack`, `phase2_attack`, `phase3_attack`, `phase4_attack` for Attack faction) to provide contextual soundscapes.

## Technical Details

### Behavior Pack (BP) Structure

The `lost_legend_02_bp` directory contains the behavior pack for Lost Legend 02.

* **`biomes/`**: Defines biome properties.
* **`buildables/`**: Defines player-buildable structures, their components, requirements, and behaviors.
* **`cinematics/`**: Contains JSON files defining cinematic sequences, camera movements, entity spawns, and audio events.
* **`contents.json`**: Lists all files included in the behavior pack.
* **`entities/`**: Defines all entities, including the rescued mobs (`mob_creeper.json`, `mob_golem_shield.json`, etc.), the Unbreakable boss, and the map tooltips that hint at their locations. `mob_creeper.json` defines components like `badger:spawn_costs` (coal, emerald), `badger:health` (55), `badger:targeting` (creeper_special_attack), and `badger:damage_receiver` (explosion resistance 0.5, ranged 1.25). `mob_golem_shield.json` defines `badger:health` (600), `badger:lured` (unlock_poi_golem_resource_shield), and `badger:targeting` (ally_shield_spawn, attack_melee).
* **`feature_rules/`**: Defines rules for feature placement.
* **`gamelayer/world_placements/placements_lost_legend_02_overworld_assemble.json`**: Defines the placement of all Piglin bases and friendly villages on the map. It uses `distance` rules with `chunk_distance_from_parent` and `tag_parent` (e.g., `wellOfFate`, `base`, `village`) to procedurally place various sizes of Piglin bases (Attack, Defend, Obstacle factions) and villages.
* **`manifest.json`**: The manifest file for the behavior pack, with UUID `f1d4369a-d3c2-480e-af2e-9b11baa2a46e`.
* **`scripts_bsharp20/`**: Contains the core JavaScript logic.
  * `lost_legend_02_main.js`: The main script for Lost Legend 02, primarily responsible for managing the 60-minute timer, triggering victory/defeat conditions, and setting up initial resources. It also defines `lg2Val.possibleCombinations` for reward combinations.
  * `a_lost_legend_02_rewards_list.js`: A critical data file that defines the rewards (resources, spawner unlocks, etc.) granted for rescuing each type of ally. Each entry specifies `resources`, `tickets`, `hudMessage`, `cageOpenMessage`, `cagedMobArchetype`, and `cagedMobAmount`.
  * `base_response/`: Contains scripts defining the AI, unit compositions, and base layouts for the Attack (`base_response_piglin_attack.js`), Defend, Obstacle, and DBB (boss) factions.
* **`services/gameresources.json`**: Defines all available game resources and their starting caps. It includes resources like `wood` (cap 5000), `stone` (cap 5000), `iron` (cap 2000), `coal` (cap 250), `diamond` (cap 250), `redstone` (cap 250), `emerald` (Lapis, cap 1600), and `xp_common` (Prismarine, cap 0). It also defines various `unlock` resources for spawners and POI golems.
* **`signatures.json`**: Contains file hashes for integrity verification.
* **`structures/`**: Contains `.mcstructure` files for various in-game structures.

### Resource Pack (RP) Structure

The `lost_legend_02_rp` directory contains the resource pack for Lost Legend 02.

* **`custom_game_rules/custom_game_rules_ll2.json`**: Defines custom game rules, such as enabling campaign-style bases (`campaignbasesenabled: true`) and setting custom resource densities.
* **`gamelayer/launcher/game_mode.json`**: The entry point for the game mode, linking the BP and RP UUIDs and defining the marketplace reward.
* **`manifest.json`**: The manifest file for the resource pack, with UUID `f9a06609-700e-46ca-a714-51be8e08da31`.
* **`services/hud_text_messages.json`**: Defines all HUD text messages, including timer warnings and ally rescue notifications.
* **`texts/en_US.lang`**: Contains the English localization strings for all in-game text.

## Rewards

Upon successfully completing "The Breakout" within the 60-minute time limit, players are rewarded with the "Prison Break Big Beak" mount skin, which can be claimed from the marketplace.

## Exhaustive Data Tables

### Detailed Boss & Structure Stats
| Unit / Structure | File / ID | Max Health | Key Mechanics |
|---|---|---|---|
| The Unbreakable | `badger:piglin_defend_boss` | Variable | High knockback resistance, massive `crush` damage |
| Player Creepers | `mob_creeper.json` | 55 | `badger:spawn_costs` (coal, emerald), Explosion resistance 0.5 |
| Shield Golem | `mob_golem_shield.json` | 600 | Unlocked via `unlock_poi_golem_resource_shield` |

### BSharp Execution Flow
1. `SNIPPET_InheritsFromGameMode` initializes `timerConfig.totalTime` to `60*60` (3600 seconds).
2. `SNIPPET_Timer` listeners are attached for 45m, 30m, 20m, 10m, 5m, and final 10 seconds.
3. Bases are procedurally placed via `placements_lost_legend_02_overworld_assemble.json` using `chunk_distance_from_parent`.
4. Portal destruction triggers `a_lost_legend_02_rewards_list.js` data mapping to grant immediate unlocks (e.g. `gather_coal`).
5. Defeating the boss invokes `cf_lg2_boss_dead` which fires `OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll2_win")`.
