# Lost Legend 08: When Pigs Fly

## Overview

"When Pigs Fly" is the eighth Lost Legend, an intense, wave-based survival challenge set within a grand Colosseum. Players must fend off ten increasingly difficult waves of piglins, who are dramatically launched into the arena from surrounding towers. After each wave, players choose a powerful, permanent buff to aid them in their continued fight. The ultimate goal is to survive ten waves to earn the right to exit, though true legends can continue fighting indefinitely to see how long they can last. Success in this challenge rewards players with the "Emerald Cheetah" mount skin (`f3e8eb95-ffbc-4ac4-afac-1edb00a12eb2`).

## Gameplay Mechanics

### Objective

The primary objective is to survive 10 waves of piglin attacks in the Colosseum.

* **Victory Condition**: Survive 10 waves (`WavesToCompleteToWin`). After the 10th wave, an exit chest becomes available, allowing the player to leave victoriously.
* **Endless Mode**: After wave 10, players can choose to continue fighting against progressively harder waves to set a high score. The game transitions to the `BAE_mus_stinger_ll8_endless_mode_start` music track.
* **Failure Condition**: The player loses all three of their lives (`StartingLives: 3`). Players have a brief `RespawnInvincibilityTime` of 12 seconds when they respawn.

### The Colosseum

The battle takes place in a large, circular arena.

* **Piglin Launchers**: Three large towers are positioned around the arena. Instead of traditional portals, these towers launch piglins into the arena in barrels (`proj_piglin_barrel.json`), creating a chaotic and unpredictable battlefield. Piglin squads are directed to `NextWaveTarget` points via BSharp logic.
* **Bosses**: The three horde bosses (Hammer Boss, Magma Boss, Rotters Boss) are present on platforms around the arena from the start of the match, but they are invulnerable and do not participate in the fight. They serve as intimidating spectators to the player's trial.
* **Player Spawners**: Designated areas within the arena, marked by pillars of light, allow players to build their unit spawners.

### Waves & Buffs

This legend is structured around a wave-and-reward cycle defined in `legend_wave_mgr_settings.js` and `legend_stats_system_settings.js`.

* **Wave Progression**: Players face 10 core waves of piglins. The composition (`unitComps`) and difficulty of the piglin squads increase with each wave. There is a `costIncrease: 25` limit parameter that culls units from the composition if the cumulative cost exceeds the wave's maximum allowed cost.
* **Reward Chests**: After successfully defending against a wave, three chests appear in the center of the arena: a Combat Chest (`ll8_chest_combat.json`, red beam), a Defense Chest (`ll8_chest_defense.json`, blue beam), and a Utility Chest (`ll8_chest_utility.json`, yellow beam).
* **Player Buffs**: The player must choose **one** of the three chests. Each chest offers a unique, permanent upgrade (`STAT_TYPES.BUFF`, `STAT_TYPES.RESOURCE`) that persists for the rest of the run. These buffs can stack (e.g. `speed_level_player` stacks up to `maxLevel: 10`) and are crucial for surviving later waves. Examples include:
  * **Combat**: Increased sword damage, mob damage, or a knockback area-of-effect attack.
  * **Defense**: Increased player health, damage resistance, or a thorns-like damage reflection effect.
  * **Utility**: Increased movement speed, additional lives (`GV_LL8_CURRENT_LIVES`), or a higher mob spawn cap.

### Player & Resources

* **Lives**: The player has a limited number of lives (starting at 3). Each death removes one life. Running out of lives ends the legend in defeat.
* **Starting Resources**: Players begin with a generous supply of Wood, Stone, Iron, Coal, Diamond, and Redstone.
* **Lapis**: Used to spawn allied mobs. A loading tip suggests that players can remove their own spawners to reclaim some resources if they run low.

### Allied Mobs

Players have access to a wide variety of spawners from the start, allowing for diverse army compositions.

* **Golems**: Wood, Stone, Cavalry, and Support Golems.
* **Overworld Mobs**: Creepers, Skeletons, and Zombies.
* **Vindicators**: Available to spawn.

### Cinematics & Audio

* **Introductory Cinematic (`ll08_c01`)**: A dramatic opening cinematic showcases the Colosseum and the piglin-launching towers, setting the stage for the challenge.
* **Music**: The legend features a dynamic soundtrack that escalates with the wave progression, including special musical stingers for wave starts, wave ends, and other key events.
* **Audio Cues**: Specific sound effects provide feedback for chest spawns, buff selections, and life counter changes.

## Technical Details

### Behavior Pack (BP) Structure

The `lost_legend_08_bp` directory contains the core gameplay logic.

* **`biomes/`**: Defines the `nether_piglin.biome.json` used for the arena environment.
* **`buffs/`**: Contains a large number of JSON files defining the various player buffs available from the reward chests, such as `buff_damage_level.json`, `buff_health_regen_10.json`,
and `buff_knockback_aoe_05.json`.
* **`buildables/`**: Defines all structures, including the three types of reward chests (`ll8_chest_combat.json`, `ll8_chest_defense.json`, `ll8_chest_utility.json`), the exit chest (`ll8_chest_exit.json`),
and the piglin-launching towers (`tower_piglin_thrower.json`).
* **`cinematics/`**: Contains the definition for the introductory cinematic (`ll08_c01.json`).
* **`entities/`**: Defines all entities, including the three boss spectators (`piglin_hammer_boss.json`, `piglin_magma_boss.json`, `piglin_rotters_boss.json`), the projectiles for the piglin
barrels (`proj_piglin_barrel.json`), and the entity structures for the reward chests.
* **`gamelayer/`**:
  * `costs_legend8.json`: Defines the buildable cards and tags for placing the arena structures and defining zones.
  * `placements_legend_08.json`: Defines the central placement of the Colosseum.
* **`manifest.json`**: The manifest file for the behavior pack, with UUID `85a0b668-baaf-45d6-b987-7ef3ceb6eae0`.
* **`scripts_bsharp20/`**: Contains the core JavaScript logic.
  * `lost_legend_08_main.js`: The main script that manages the game state, player lives, wave progression, victory/defeat conditions, and the reward system.
  * `legend_stats_system_settings.js`: Defines the properties of all available player buffs, including their max level, stat type, and effect.
  * `legend_stats_system_rewards.js`: Defines the reward tables for the Combat, Defense, and Utility chests, including the weighting for each potential buff.
  * `legend_wave_mgr_settings.js`: Contains the detailed configuration for each wave, including piglin compositions, difficulty scaling, and horde themes.
  * `base_response/base_response_piglin_arena.js`: Manages the setup of the arena, placement of spawners and chests, and the logic for the piglin-launching towers.

### Resource Pack (RP) Structure

The `lost_legend_08_rp` directory contains all the client-side assets.

* **`dlc_data/`**: Contains metadata for the Lost Legend, including its name, icon, and the "Emerald Cheetah" reward image.
* **`entity/`**: Defines client-side entities, including the visual models for the different reward chests and the music emitters.
* **`gamelayer/launcher/game_mode.json`**: Defines the game mode, linking the behavior and resource packs, and setting the marketplace reward ID.
* **`loading_messages/`**: Contains the loading screen tip for the legend.
* **`manifest.json`**: The manifest file for the resource pack, with UUID `3eb6a70c-5471-40c2-bcd3-6d15a173f789`.
* **`particles/`**: Contains the particle effect definitions for the colored beams of light that identify the reward chests (`fx_attractor_red`, `fx_attractor_blue`, `fx_attractor_yellow`).
* **`services/hud_text_messages.json`**: Defines all the HUD text messages for in-game announcements, such as wave counters, buff selections, and life warnings.
* **`sounds/`**: Contains all sound bank definitions and sound events, including unique stingers for wave start/end, chest proximity, and victory/defeat.
* **`texts/`**: Contains all localization files (`.lang`) for in-game text across multiple languages, including the names and descriptions for all the player buffs.

## Rewards

Upon successfully surviving ten waves and choosing to exit the Colosseum, players are rewarded with the **Emerald Cheetah** mount skin.

## Exhaustive Data Tables

### Wave Configuration & Limits
| Parameter | Value | Description |
|---|---|---|
| `StartingLives` | 3 | Set in `GV_LL8_CURRENT_LIVES`. Dropping to 0 triggers `lt_lg8_fail`. |
| `costIncrease` | 25 | The cost limit increment applied per wave to cull units from `unitComps`. |
| `RespawnInvincibilityTime` | 12 | Seconds of `badger:health` immunity granted upon player death. |
| Buff Chests | `ll8_chest_combat`, `ll8_chest_defense`, `ll8_chest_utility` | Tied to `STAT_TYPES.BUFF` providing persistent, stacking rules. |

### BSharp Execution Flow
1. `cf_start_waves` fires after the introductory cinematic (`ll08_c01`), calling `FirstWave()`.
2. `lt_lg8_wave_start` selects target points (e.g., `NorthPiglins`) and instructs the Launcher Towers to fire barrels.
3. `PiglinWaveSpawned` assigns the spawned units to the `arenaAi` control group.
4. When `lwms_wave_piglin_counter` detects 0 remaining piglins, `_onWaveFinished` spawns the 3 Buff Chests and pauses the combat cycle.
5. Picking a buff (`GV_LL8_BUFF_PICKED`) triggers `StartNextWave()`, looping the cycle or transitioning to Endless Mode after wave 10.
