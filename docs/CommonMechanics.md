# Common Mechanics Across Lost Legends

This document outlines gameplay mechanics, design patterns, and shared elements that are frequently encountered across multiple Minecraft Legends: Lost Legends challenges. Understanding these common components is crucial for both playing and modding the Lost Legends, as they form the foundational building blocks of each unique scenario.

## 1. Objective Types

While each legend has a unique narrative, the primary victory conditions generally fall into one of these categories:

* **Wave Defense**: Survive a predetermined number of enemy waves, often escalating in difficulty and composition. The primary objective is to protect a central structure, like a Village Fountain, until the final
  wave is defeated. This type of objective heavily emphasizes strategic defense, resource management, and efficient unit deployment. (e.g., *LL01: The Portal Pile*)
* **Boss Elimination**: Defeat one or more powerful, unique boss entities. This often involves managing a time limit, protecting key structures, defending a series of objectives (e.g., villages), battling through
  a gauntlet of chambers, or fighting a constantly moving threat. (e.g., *LL04: The Hunting Season*, *LL05: The Crucible*)
* **Base Destruction**: Destroy all primary Piglin structures (usually portals) on the map. This is often combined with a time limit that can be extended by destroying smaller bases, or may require freeing
  captured allies to assist in the assault. (e.g., *LL07: Creeper Clash*, *LL06: The Treetop... OF DOOM!*, *LL03: Legend of the Llama*)
* **Rescue & Assault**: Free captured allies from Piglin bases to unlock new units and abilities, then use those allies to destroy a final objective or defeat a powerful boss. This often involves navigating Piglin
  territories and strategically destroying portals to free nearby caged mobs, as seen in *LL02: The Breakout*.

## 2. Waves

Many Lost Legends feature a wave-based progression system, particularly in defense-oriented challenges. These waves are highly scripted and defined in data, not random.

* **Wave Definition**: The precise composition, number of portals, resource rewards, and tech unlocks for each wave are typically defined in a dedicated JavaScript configuration file (e.g., `lost_legend_01_config.js`). This data-driven approach allows for detailed customization of each wave.
* **Wave Progression**: Waves are typically numbered and announced via HUD messages. A countdown timer (e.g., `waveCountdownTimer` in LL01) alerts the player before a wave begins, often with audio cues for the final seconds. After a wave is defeated, there is often a grace period (e.g., 10 seconds in *LL01*) before the timer for the next wave begins.
* **Wave Trigger**: The next wave is often triggered once the number of living piglins from the current wave drops below a certain threshold (e.g., `2` piglins in *LL01*, defined by `thresholdOfLivingPiglinsBeforeNextWaveBegins` in the legend's config file).
* **Resource Grants**: After successfully defending against a wave, players are frequently rewarded with resources. This is commonly handled by making a central village chest interactable, which, when opened, grants a pre-defined bundle of resources.
* **Tech Unlocks & Upgrades**: Certain waves act as milestones that unlock new technologies, units, structures, or provide permanent upgrades to resource storage caps. These unlocks are often managed by `gameresources.json` entries (e.g., `gather_uncommon_resource`, `poi_tower_01_resource`, `unlock_spawner_vindicator`) and announced via HUD messages defined in `hud_text_messages.json` (e.g., `l1_iron1`, `l1_blastTower1`). For example, in *LL01*, Wave 1 unlocks Iron gathering, Wave 9 increases the Wood/Stone cap, and Wave 14 unlocks the Vindicator Spawner.
* **Stat Buffs**: Piglin stats (e.g., HP, damage) can be dynamically buffed based on wave progression or overall difficulty settings, ensuring a continuous challenge.

## 3. Gauntlet & Chamber Progression

Some legends are structured as a linear progression through distinct chambers or gauntlets, each presenting unique challenges and requiring players to clear enemies to advance. (e.g., *LL05: The Crucible*)

* **Progression**: Players must typically defeat all enemies in a chamber to unlock the gate or path to the next one.
* **Themes**: Chambers can have specific themes, determining the types of enemies, environmental hazards, and structures within them (e.g., "Swarm", "Burning", "Smash N' Slice", "Elites").
* **Piglin Spawning**: Piglins often spawn from designated points (e.g., pits, barracks structures) within each chamber. Defeating all spawned Piglins is usually a prerequisite for advancement.
* **Resource Rewards**: After clearing a chamber, players are frequently rewarded with resources (e.g., Lapis, Prismarine), essential for spawning units and building structures.

## 5. Time Limits

Many legends feature a strict time limit to create urgency and a clear failure condition.

* **Fixed Timers**: A set amount of time is given to complete the primary objective. If the timer expires, the player loses. (e.g., *LL02: The Breakout*, *LL05: The Crucible*)
* **Dynamic Timers**: The player starts with a short amount of time, but can earn time extensions by completing intermediate objectives, such as destroying smaller Piglin bases. (e.g., *LL07: Creeper Clash* utilizes a `LL7_TIME_BONUS_TABLE` array that grants `LL7_ONE_MINUTE_IN_SECONDS` extensions).
* **Timer Announcements**: Critical time intervals (e.g., 45, 30, 20, 10, 5 minutes remaining, final seconds) are almost always announced via HUD messages and audio cues to alert the player. These are managed via BSharp `LISTENFOR_Timer` and `SNIPPET_Timer` pairs. Some legends feature specific announcements for critical windows, such as the `timer_announcement_attempt_boss` message in *LL02*.

## 6. Piglin Hordes: Factions and Units

Piglins are the primary antagonists and are organized into distinct factions, each with unique strategies, units, and base designs.

* **Horde of the Spore (Defend)**: Focuses on heavy fortifications and defensive units. Their bases often feature numerous towers, strong walls, and tough units like **Bruisers** and **Portal Guards**. This is the
  exclusive faction in *LL01: The Portal Pile*.
* **Horde of the Hunt (Attack)**: Emphasizes aggressive, fast-moving units and offensive tactics. They deploy units like **Warboars** and **Pigmadilos** to quickly overwhelm players.
* **Horde of the Bastion (Obstacle)**: Specializes in area denial and environmental hazards. Their bases are filled with structures like **Grenadier Towers** and **Knockback Towers** to disrupt player armies.

### Piglin AI, Archetypes, and Difficulty

* **Piglin AI**: Piglin AI is managed through various configurations. In wave-based modes, a specific AI controller entity (e.g., `badger:ai_entity_waves` in *LL01*) is often used. This controller utilizes a `badger:influence_map_ai` component for pathfinding and a `badger:persistent_entity_influence_source` component. The `persistent_entity_influence_source` is configured to specifically target entities with a specific tag (e.g., the `fountain` tag on the central village fountain) with a high `multiplier` and `propagation_decay`, giving high priority to attacking these entities.
* **Archetypes**: Piglins come in various archetypes, each with unique roles and abilities. Common examples include:
  * **Runts**: Basic melee units.
  * **Grunters**: More robust melee units.
  * **Medics**: Support units that heal other Piglins.
  * **Engineers**: Units that repair Piglin structures.
  * **Seekers**: Fast-moving units that target specific objectives.
  * **Warboars**: Aggressive, fast-moving offensive units.
  * **Bruisers**: Heavy, durable melee units.
  * **Grenadiers**: Ranged units that throw explosives.
  * **Lava Launchers**: Units that launch lava projectiles.
  * **Pigmadilos**: Rolling, armored units.
  * **Portal Guards**: Defensive units protecting portals.
* **Difficulty Modifiers**: Piglin health, damage, and accuracy are often scaled based on the game's difficulty setting (Peaceful, Easy, Normal, Hard), ensuring a varied challenge across playthroughs.

### Piglin Base Sizes

Piglin bases come in various sizes, each potentially featuring different structures, unit compositions, and escalation responses. Common sizes include Small, Medium, Large, Boss, and Outpost. Main bosses are
typically found within Boss-sized Piglin bases (e.g., The Unbreakable in *LL02*).

### Special Piglin Structures & Units

* **Lava Coils**: Key objective structures that often shield the main Piglin portal. These must be destroyed first to make the primary objective vulnerable. (*LL06, LL09, LL03*)
* **Piglin Throwers**: A unique tower that launches barrels filled with Piglins directly at the player's location, creating constant pressure from unexpected angles. (*LL06, LL08*)
* **Barracks**: Structures that spawn various Piglin units, contributing to the continuous pressure on the player. (*LL03*)
* **Towers**: Piglins utilize a variety of defensive towers, including Arrow Towers, Knockback Towers (to disrupt player armies), and Lava Thrower Towers (for area denial). (*LL03*)
* **Nether Spreaders**: Structures that terraform the surrounding area into a netherrack biome, altering the environment and potentially hindering player movement. (*LL03*)
* **Cages**: Structures used to imprison friendly units (e.g., llamas in *LL03*, various mobs in *LL02*).
* **Bosses**: Powerful, named Piglins that serve as the ultimate objective. Each has unique attack patterns and mechanics.
  * **Behavior**: Bosses can exhibit complex behaviors, such as systematically moving between objectives (e.g., The Beast in *LL04*), or remaining stationary in a final arena. They often have specific triggers
    for their activation or escalation.
  * **Attacks**: Bosses possess a variety of powerful attacks, including melee attacks (smashes, swipes, charges), ranged attacks (spear throws, puke attacks), and explosive attacks. They can also summon
    environmental hazards (e.g., geysers).
  * **Spawning Piglins**: Many bosses will periodically spawn squads of various Piglin units to assist them in their assault, with the composition and difficulty of these reinforcements often scaling with the
    boss's health or the duration of the fight.
  * **The Unbreakable** (*LL02*): A formidable boss that must be defeated to win.
  * **The Beast** (*LL04*): A relentless boss that moves from village to village, requiring the player to be mobile and adapt defenses.
  * **The Great Hog** (*LL05*): A massive boss waiting in the final chamber of a gauntlet.

## 7. Player Arsenal: Structures and Allies

Players utilize a variety of structures and allied mobs to achieve their objectives.

### Player Hero Abilities

Some Lost Legends feature a unique player character with specialized abilities that significantly alter gameplay. These abilities can range from unique attacks to enhanced mobility or interaction mechanics.

* **Spit Attack**: A ranged attack that deals minor damage to enemies but does not harm structures, often serving as a primary means of combat for specific hero types (e.g., the Llama in *LL03: Legend of the Llama*).
* **Lure**: The ability to attract and direct allied units to follow the player, forming a cohesive fighting force (e.g., luring freed llamas in *LL03*).
* **Unique Mobility**: Specialized movement physics, including sprint abilities, unique jumps, or gliding, designed to navigate specific environments or enhance combat (e.g., the Llama hero's mobility in *LL03*).
* **Player Lives**: In some challenges, players have a limited number of lives, with defeat occurring if all lives are lost (e.g., *LL08: When Pigs Fly*).
* **Permanent Buffs**: After completing certain objectives (e.g., defending a wave), players may be offered a choice of permanent, stacking buffs that enhance their abilities or army (e.g., *LL08: When Pigs Fly*).
* **Denethering**: The ability to clear Netherrack and transform terrain, creating strategic advantages or clearing paths (e.g., *LL09: Snow Vs. Snouts*).

### Key Structures

* **Village Fountain**: A central objective to protect in many challenges. It often has a `max_health` (e.g., `600` in *LL01*) and provides a healing aura for nearby friendly units within its radius (e.g., a `90`-block radius in *LL01*). Its destruction typically leads to defeat and may trigger a specific cinematic (e.g., `ll01_c02`). The fountain's entity file (e.g., `zoner_village_center_fountain.json`) often defines a `badger:disable_by_health` component, which handles its visual degradation by swapping blocks (like mossy stone for dead variants) when it is destroyed.
* **Spawners**: Structures that use Lapis Lazuli (referred to as `emerald` in game files) to spawn allied mobs. Spawners for different units are often unlocked progressively. Prismarine (referred to as `xp_common` in game files) is often used for building the spawners themselves. Specific spawner types include:
  * **Standard Golem Spawners**: For Wood, Stone, Cavalry (Grindstone), and Support (Mossy) Golems.
  * **"First" Golem Spawners**: For specialized Golems like Brick (Shield), Diorite (Carrier), Oak (Sniper), and Stone (Fallen Warrior).
  * **Overworld Mob Spawners**: For Creepers, Skeletons, and Zombies.
  * **Vindicator Spawners**: For powerful Illager allies.
  * **Creeper Spawners**: Specifically for Creepers, often costing Emeralds (e.g., *LL07: Creeper Clash*).
  * **AI Practice Spawners**: In some legends, spawners are initially set to AI practice mode, meaning they don't rally mobs for the player (e.g., *LL09: Snow Vs. Snouts*).
* **Redstone Launcher**: A powerful, player-aimed artillery piece crucial for high-damage, long-range attacks. It often features an aimable component for player control. Its strategic use is the entire focus
  of *LL09: Snow Vs. Snouts*.
* **Well of Fate**: A unique structure that allows the player to purchase permanent upgrades for their army and abilities. (*LL06*)
* **Towers & Zoners**: Players can build various defensive towers and "Zoner" structures that provide buffs or apply debuffs to enemies. Common types include:
  * **Defensive Towers**: Arrow, Shotgun, Anti-Siege (designed to intercept siege projectiles).
  * **Buff Zoners**: Mason (buffs player structures, increasing zone of influence and construction speed), Kaboomery (buffs structures with explosive projectiles), Crows Nest (buffs structures with increased
    projectile range), War Drums (buffs structures with rapid-fire projectiles), Carpenter (provides health regeneration to player structures).
  * **Debuff Zoners**: Apply Freeze (a trap that applies a freeze effect to enemies).
* **Terraform Gather Surface**: Structures used for gathering primary resources like wood and stone from the environment.

### Allied Mobs

* **Golems**: The backbone of many armies, each with a specialized role.
  * **Standard Golems**: Wood Golems (basic melee), Stone Golems (durable melee), Grindstone Golems (Cavalry, fast melee), and Mossy Golems (Support, healing/buffing).
  * **The Firsts**: Powerful, unique Golems that must be found and unlocked on the map. They cannot be spawned but are extremely durable and effective. Includes the First of Stone (Fallen Warrior, heavy melee),
    Brick (Shield, defensive), Diorite (Carrier, resource transport/utility), and Oak (Sniper, long-range).
* **Overworld Mobs**: Classic Minecraft mobs repurposed for strategy.
  * **Creepers**: High explosive damage, essential for destroying structures.
  * **Skeletons**: Ranged attackers.
  * **Zombies**: Melee attackers.
* **Vindicators**: Powerful Illager allies that excel in melee combat.
* **Rescued Allies**: In some legends, specific allies are found imprisoned within Piglin bases. Destroying the portal of a base typically frees these caged mobs, unlocking new spawning capabilities and resources for
  the player. For example, in *LL02: The Breakout*, destroying an Attack Faction base might free Creepers and unlock the Creeper Spawner, while also granting the ability to gather Coal.
* **Llamas**: In specific legends, llamas can be rescued from Piglin cages. Once freed, they can be lured to follow the player and will automatically attack enemy Piglins, forming a spitting
  army. (e.g., *LL03: Legend of the Llama*)

### Mounts

* **Mount Spawners**: The world often contains spawners for various mounts (e.g., Beetle, Bird, Tiger), which can be used by the player for improved mobility and traversal. (e.g., *LL03: Legend of the Llama*)

## 7. Resource Economy

Resources are fundamental to player progression. The economy is often customized for each challenge, with specific resource types, acquisition methods, and management mechanics.

* **Core Resources**:
  * **Wood & Stone**: Primary building materials for most structures.
  * **Iron, Coal, Redstone, Diamond**: Used for advanced structures, units, and upgrades.
  * **Gold**: A less common core resource, sometimes used for specific high-tier items or abilities.
  * **Lapis Lazuli**: The universal currency for spawning allied mobs from spawners. In game files, this is often referred to as `emerald`.
  * **Prismarine**: Often used for building spawners or special structures. In game files, this can be referred to as `xp_common`.
  * **Emeralds**: A special resource, sometimes used for unique spawners, specific unit types (e.g., Creepers), or as a reward.
* **Resource Acquisition**:
  * **Starting Resources**: Players almost always begin with a pre-defined amount of resources tailored to the challenge. For example, *LL01* starts players with 250 Wood, 250 Stone, and 50 Lapis, while *LL02*
    starts with 1000 Wood, 1000 Stone, and 200 Emeralds.
  * **World Gathering**: Standard gathering of wood, stone, and ore veins from the environment. This is sometimes disabled or modified for specific legends. Some legends feature special, harvestable wood
    resources. (e.g., *LL03*)
  * **Chests**: Village chests, and treasure chests hidden in the world, provide lump sums of resources, often as rewards for completing objectives or exploring. Village chests can also provide additional
    resources like Emeralds when interacted with (e.g., 200 Emeralds per chest in *LL02*), or Lapis (e.g., *LL04*). Treasure chests can be scattered throughout various biomes, containing valuable resources.
    (e.g., *LL03*)
  * **Objective Rewards**: Clearing waves, destroying bases, or completing other objectives are common ways to earn significant resource bonuses. In wave-based modes, this is often delivered via a village
    chest that becomes interactable after the wave is defeated.
  * **Resource Unlocks**: Specific actions (e.g., rescuing allies in *LL02*) or wave progressions can unlock new resource gathering capabilities or access to previously unavailable resources (e.g., coal,
    redstone, diamond, iron).
* **Resource Caps**: Each resource typically has a starting cap (e.g., 1000 for Wood/Stone in *LL01*), which can be increased through wave rewards, upgrades (e.g., Well of Fate), or specific `gameresources.json` entries like `ui_tracking_increase_starting_cap` or other in-game events.
* **Low Resource Warning**: Players often receive a warning via HUD messages and audio cues when a particular resource is running low, prompting strategic management.

## 8. World & Environment

* **Points of Interest (POIs)**: The world often contains optional objectives that provide significant advantages.
  * **First Golem Homes**: Discovering these unlocks the powerful "First" Golems (e.g., First of Stone, Brick, Diorite, Oak in *LL04*).
  * **Power Towers**: Unlocking these provides access to unique defensive towers like the Blast, Frost, or Stun Tower (e.g., *LL04*).
  * **Mounts**: Players can often find and unlock different mounts (e.g., Beetle, Bird, Tiger) for improved mobility.
* **Procedural Generation**: Villages and Piglin bases are often procedurally generated based on pre-defined rules and archetypes, providing variety in layout. This can include varying sizes and layouts
  for villages (e.g., small, medium, large houses in *LL04*).
* **Unique Traversal**: Some legends introduce special ways to navigate the world, such as the **Bounce Pads** and emphasis on gliding in *LL06: The Treetop... OF DOOM!*

## 9. Village Mechanics

Friendly villages serve as crucial hubs for players, offering defense, resources, and strategic advantages.

* **Village Fountain**: A central objective in many challenges. It often has a `max_health` (e.g., `600` in *LL01*) and provides a healing aura for nearby friendly units within its radius (e.g., a `90`-block radius in *LL01*). Its destruction typically leads to defeat and may trigger a specific cinematic (e.g., `ll01_c02`). The fountain's entity file (e.g., `zoner_village_center_fountain.json`) often defines a `badger:disable_by_health` component, which handles its visual degradation by swapping blocks (like mossy stone for dead variants) when it is destroyed.
* **Village Defenses**: Players are often required to build defenses around villages to protect the fountain and other structures from Piglin attacks. (e.g., *LL04*)
* **Respawn Points**: Friendly villages often act as respawn points for players, allowing them to quickly return to the action after defeat. (e.g., *LL02: The Breakout*)
* **Fast Travel**: The village fountain frequently acts as a fast travel point, enabling players to quickly traverse the map between friendly villages. This is often enabled by a `badger:fast_travel_point` component in its entity definition.
* **Village Influence**: Player-built structures contribute to the village's overall influence, which can impact various game mechanics.
* **Village Culture**: A mechanic that can influence villager behavior and potentially other game aspects, reflecting the state and prosperity of the village.
* **Villager/Illager Behavior**: Entities within villages (Villagers and sometimes Illagers) exhibit different behaviors (e.g., scared, heavy scared, sad, cheer, greet) based on the village's state and
  ongoing events, providing dynamic feedback to the player.
* **Village Chests**: These chests are frequently replenished with resources after completing objectives (e.g., defending a wave), providing essential rewards to the player. Their interactability is often managed by BSharp scripts. Interacting with village chests can also grant specific resources like Emeralds when interacted with (e.g., *LL02*), or Lapis (e.g., *LL04*).

## 10. Game Rules and Configuration

Each legend heavily modifies the base game's rules, typically found in `game_rules_llX.json` and `custom_game_rules_llX.json`.

* **Common Overrides**:
  * `invasionenabled`: Often set to `false` when the legend uses a scripted wave or objective system instead of the standard invasion mechanic.
  * `daylightcycle` / `weathercycle`: Frequently disabled to maintain a consistent mood and difficulty.
  * `custom_resource_density`: Adjusted to control the availability of resources in the world.
  * `bsharpenabled: true`: Essential for enabling the JavaScript logic that powers the legend.
  * `enableunlocks: false`: Used to prevent the standard campaign unlock progression and restrict the player to the legend's specific arsenal.

## 12. Cinematics and Audio

Lost Legends frequently utilize cinematics and dynamic audio cues to enhance narrative immersion, provide critical feedback, and escalate tension.

* **Cinematics**: Short, scripted sequences are often triggered at key moments, such as:
  * **Introductions**: Setting the stage for the challenge (e.g., `ll01_c01`, `ll02_c01`, `ll03_c01`, `ll04_c01`).
  * **Event-Based**: Triggered by specific in-game events like objective completion, fountain destruction (e.g., `ll01_c02`, `ll04_c02`), boss arrivals (e.g., `hrd01_c05_defend_boss_arrives`), or boss
    deaths (e.g., `hrd01_c05_defend_boss_death`). Some legends also include cinematics for skipping intros (e.g., `ll02_skip`).
  * **Narrative Enhancement**: Used to convey story beats or highlight significant moments (e.g., Dark Beacon Base intro `mst04_c04b_the_angry_mob_fmv`).
* **Audio**: Dynamic music and sound effects are integral to the player experience.
  * **Dynamic Music**: Combat music often changes based on the phase of engagement, proximity to enemies (e.g., to a boss like The Beast in *LL04*), specific wave progressions (e.g., `phase0`, `phase1`, `phase2`,
    `phase3` in *LL01*), or even the specific Piglin faction being engaged (e.g., Attack, Defend, Obstacle in *LL02*, or specific tracks for each of the three Piglin factions in *LL03*). This is often controlled by a client-side entity with a `badger:music_2d_emitter` component (e.g., `music_combat_ll1_village.entity.json` in *LL01*), which transitions through defined `music_states` (e.g., `incoming`, `ending`, `phase0`, `phase1`, `phase2`, `phase3`).
  * **Stingers**: Short, impactful audio cues signal important events. These are defined in `sound_definitions.json` and triggered by BSharp scripts. Examples include:
  * Wave starts: `BAE_mus_stinger_ll1_normal_wave_start` (regular), `BAE_mus_stinger_ll1_special_wave_start` (key waves).
  * Wave complete: `BAE_mus_stinger_ll1_normal_wave_complete` (regular), `BAE_mus_stinger_ll1_special_wave_complete` (key waves), `BAE_mus_stinger_ll1_final_wave_complete` (final wave).
  * Player/Fountain events: `BAE_mus_stinger_ll1_hero_death` (hero death/fountain destroyed).
  * UI/Feedback: `BAE_ui_ig_ll1_wave_start_countdown` (pre-wave countdown), `BAE_ui_spawn_cost_required` (low resources), bonus successes, timer announcements, mob rescues, freeing allies, destroying portals, or boss sightings.
  * **Emitter States**: Audio emitters can change states based on game events (e.g., `incoming`, `ending`, `initial_attack`, `phase1_attack`, `phase2_attack`, `phase3_attack`, `phase4_attack`) to provide contextual soundscapes.

## 13. Deep Dive: Faction AI Logic

The AI for Piglin bases is heavily scripted in the `base_response` directory for each legend.

* **Escalation Levels**: Bases track "escalation," which dictates how aggressively they spawn defenders. When a player triggers a spatial partition (e.g., `spe_act1_camp_initial_escalation`), the base's internal escalation value increases.
* **Barracks Configurations**: Scripts like `base_response_piglin_defend.js` contain complex arrays for barracks spawning (e.g., `FighterBarracksConfig_DefendFaction`). These arrays dictate exactly how many units, and of which archetype, spawn based on the current escalation level and base size.
* **Control Groups**: Piglins are often assigned to BSharp Control Groups (CGs) like `DEFEND_SIEGE_AI.CG_0`. This allows the script to coordinate group movements and targeting across the map, rather than relying solely on individual mob AI.

## 14. Deep Dive: The POI Network

Points of Interest (POIs) such as the Firsts (Fallen Warrior, Shield, Carrier, Sniper) and powerful towers (Blast, Stun, Frost) operate via a dedicated BSharp framework.

* **Trigger Volumes**: When a POI is built (`SNIPPET_BuildingComplete("bc_poi_tower")`), BSharp spawns invisible spatial trigger volumes (`badger:spatial_trigger_poi_ally_proximity`) around the structure.
* **Interaction**: Players entering these volumes trigger BSharp snippets (`spe_poi_ally_question_mark_icon_conditional`) that reveal icons on the map or trigger "investigation" cinematics. Interacting with the POI spawns the actual allied unit or makes the tower functional.
