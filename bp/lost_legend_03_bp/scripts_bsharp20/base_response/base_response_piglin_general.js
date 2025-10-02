const piglinGeneralVal = {
    globals: {
        subStructureCinePlayed: "gv_sub_structure_cine_played_horde_",
        subStructureCount: "vv_sub_structure_count_for_cine", // redundant counter to allow special cine handling to be modular
        firstPortalDestroyed: "gv_first_portal_of_any_horde_destroyed",
        portalDestructionCinematicsOverridden: "gv_portal_destruction_cines_overridden_"
    },
    cinematics: {
        shieldDown: {
            [FACTION_NAME_ATTACK]: "hrd02_c50b_shield_down",
            [FACTION_NAME_DEFEND]: "hrd01_c50b_shield_down",
            [FACTION_NAME_OBSTACLE]: "hrd03_c50b_shield_down"
        },
        occupationPortalDestuction: {
            zombieOccupationCine: "mob02_c04_zombie_portaldestruction",
            skeletonOccupationCine: "mob03_c04_skeleton_portaldestruction",
            creeperOccupationCine: "mob01_c04_creeper_portaldestruction"
        },
        portalDestruction: {
            //if looking for the default cines, look in template_piglin_obstacle_territory for an example
            [FACTION_NAME_ATTACK]: {
                firstPortalDestroyedCine: "hrd02_c06_attack_portaldestruction_v3",
                bossMadCine: "hrd02_c06_attack_portaldestruction_v1b",
                lastPortalDestroyedCine: "hrd02_c04_attack_boss_leaves_nether_fmv"
            },
            [FACTION_NAME_DEFEND]: {
                firstPortalDestroyedCine: "hrd01_c06_defend_portaldestruction_v3",
                bossMadCine: "hrd01_c06_defend_portaldestruction_v1b",
                lastPortalDestroyedCine: "hrd01_c06_defend_portaldestruction_v2"
            },
            [FACTION_NAME_OBSTACLE]: {
                firstPortalDestroyedCine: "hrd03_c06_obs_portaldestruction_v3",
                bossMadCine: "hrd03_c06_obs_portaldestruction_v1b",
                lastPortalDestroyedCine: "hrd03_c06_obs_portaldestruction_v2"
            },
            [BASE_SIZE_PIGLIN_CREEPER]: {
                occupationCine: "mob01_c04_creeper_portaldestruction"
            },
            [BASE_SIZE_PIGLIN_SKELETON]: {
                occupationCine: "mob03_c04_skeleton_portaldestruction"
            },
            [BASE_SIZE_PIGLIN_ZOMBIE]: {
                occupationCine: "mob02_c04_zombie_portaldestruction"
            }
        }
    },
    VO: {
        postShieldDown: {
            [FACTION_NAME_ATTACK]: "piglin_post_lavacoil_destruction_attack",
            [FACTION_NAME_DEFEND]: "piglin_post_lavacoil_destruction_defend",
            [FACTION_NAME_OBSTACLE]: "piglin_post_lavacoil_destruction_obstacle"
        }
    }
}

SNIPPET_RuleInitialized(GAME_RULE_NAMES.campaignBasesEnabled, (rule) => {
    if (rule.value) {
        //Player stuff destroyed
        LISTENFOR_NonPopCappedEntityDestroyed({
            snippet: "ed_invasion_attack_player_structure_destroyed",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            includeTags: ["player_buildable", "spawner"],
            despawned: false
        })

        LISTENFOR_NonPopCappedEntityDestroyed({
            snippet: "ed_invasion_attack_player_structure_destroyed",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            includeTags: ["buildable_structure", "tower"],
            despawned: false
        })

        LISTENFOR_NonPopCappedEntityDestroyed({
            snippet: "ed_invasion_attack_player_structure_destroyed",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            includeTags: ["buildable_structure", "trebuchet"],
            despawned: false
        })

        LISTENFOR_VillageDestroyed({
            snippet: "vd_base_destroyed",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            despawned: false
        })
    }
})

//Listen to player stuff getting destroyed
SNIPPET_NonPopCappedEntityDestroyed("ed_invasion_attack_player_structure_destroyed", (destroyedEntity) => {
    // Filtering distance from a portal. If the structure was close enough to a building, play the stinger.
    const portalsInStingerRange = FILTER_ByDistance(QUERY_GetEntitiesWithTags(["portal_piglin"]), destroyedEntity, BASE_STINGER_RANGE)
    if (HasEntities(portalsInStingerRange)) {
        Logi("Playing stinger in response to player structure destroyed.")

        const closestPortal = ClosestEntity(portalsInStingerRange, destroyedEntity)
        const piglinFactionName = QUERY_GetFactionNameFromEntity(closestPortal)
        PlayStingerToClosePlayers(GetStingerForPiglinFaction(piglinFactionName, "danger"), closestPortal)
    }
})

SNIPPET_VillageDestroyed("vd_base_destroyed", (villageId, _payload) => {
    Logi("disabling compass icon")
    OUTPUT_SetIconOff(GetVillageEntityFromID(villageId))

    const factionName = QUERY_GetFactionNameFromVillageID(villageId)
    const factionPortalBasesAlive = GetAliveVillages(factionName, BASE_SIZE_ALL_PORTALS)
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)
    if (IsSmallOrGreater(baseSize)) {
        // increment gv for number of bases destroyed (used for vindicators triggers)
        IncrementGlobal(`gv_horde_bases_destroyed_${factionName}`)
    }
    Logi("vd_base_destroyed + " + factionName + " has " + factionPortalBasesAlive.length + " portal bases left")

    // Boss-pertaining logic (only for act 2 hordes)
    if (!FACTION_PIGLINS.includes(factionName)) {
        return
    }

    if (!HasEntities(factionPortalBasesAlive)) {
        if (QUERY_GetGlobalVariable(GV_STARTED_ACT_3_A) === 0 && QUERY_GetGlobalVariable(`${BOSS_BASE_VALS.globals.bossArrived}_${factionName}`) === 0) {
            OUTPUT_SetGlobalVariable(`${BOSS_BASE_VALS.globals.bossArrived}_${factionName}`, 1)
            // NOTE (mason) Attack horde doesnt have a boss base! Their boss participates in special, nightly village attacks (strength 4)
            if (factionName !== FACTION_NAME_ATTACK) {
                PlacePiglinBase(factionName, BASE_SIZE_BOSS)
                // Correct horde decks since one horde just went out of action
                ReplenishInvasionHordeDeck()
            }
        }
    }
})

SNIPPET_CinematicEvent("ce_portal_shield_off", (payload) => {
    Logi("~~~~~ ce_portal_shield_off ~~~~")
    const villageId = payload.ownerVillageId

    Logi("================MAIN STRUCTURE IS NOW VULNERABLE==============")
    SetPortalInvulnerable(villageId, false)

    Once()
})

SNIPPET_CinematicFinished("cf_substructure_cinematic_complete", (payload) => {
    if (HasEntities(payload.entities)) {
        OUTPUT_DestroyEntities(payload.entities)
    }

    Once()
})
