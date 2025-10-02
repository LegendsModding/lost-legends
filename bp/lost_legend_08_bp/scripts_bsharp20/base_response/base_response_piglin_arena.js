SNIPPET_RuleInitialized(GAME_RULE_NAMES.campaignBasesEnabled, (rule) => {
    if (rule.value) {
        LISTENFOR_VillageGenerated({
            snippet: "vg_arena_base_generated",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            factionName: FACTION_NAME_DBB
        })
    }
})
/* 
-------------------------
>>>>> VILLAGE SETUP <<<<<
-------------------------
*/

const arenaData = {
    aiConfig: {
        attack: {
            controllerArchetype: "badger:ai_entity_piglin_arena",
            controllerTag: "arenaAi",
            waveReinforcementsEnabled: false,
            reinforcementPositionTagsToSearchFor: ["arenaRallyPoint"],
            reinforcementControlGroupTag: "not_available"
        }
    }
}

SNIPPET_VillageGenerated("vg_arena_base_generated", (villageId) => {
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)

    LISTENFOR_VillageFinishedBuilding({
        snippet: "vfb_arena_base_setup",
        ownerVillageId: villageId,
        villageId: villageId
    })

    let baseDeck = DECK_Empty()
    SetupBasicVillageClearingCards(baseDeck)
    baseDeck = _MakeArenaBase(villageId)

    OUTPUT_SetNamedDeck(INSTANT_BUILD_DECK_NAME + villageId, baseDeck)

    OUTPUT_SetGlobalVariable("gv_lg8_central_village_id", villageId)

    InitializeBaseAIs(villageId, arenaData.aiConfig)

    LISTENFOR_BuildingComplete({
        snippet: "bc_player_spawner",
        ownerVillageId: villageId,
        includeTags: ["spawner"],
        villageId: villageId
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_defense_chest",
        ownerVillageId: villageId,
        includeTags: ["ll8_chest_defense"],
        villageId: villageId
    })
    LISTENFOR_BuildingComplete({
        snippet: "bc_combat_chest",
        ownerVillageId: villageId,
        includeTags: ["ll8_chest_combat"],
        villageId: villageId
    })
    LISTENFOR_BuildingComplete({
        snippet: "bc_utility_chest",
        ownerVillageId: villageId,
        includeTags: ["ll8_chest_utility"],
        villageId: villageId
    })
    LISTENFOR_BuildingComplete({
        snippet: "bc_exit_chest_messaging",
        ownerVillageId: villageId,
        includeTags: ["ll8_chest_exit"],
        villageId: villageId
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_northtower",
        ownerVillageId: villageId,
        includeTags: ["northtower"],
        villageId: villageId
    })
    LISTENFOR_BuildingComplete({
        snippet: "bc_southeasttower",
        ownerVillageId: villageId,
        includeTags: ["southeasttower"],
        villageId: villageId
    })
    LISTENFOR_BuildingComplete({
        snippet: "bc_southwesttower",
        ownerVillageId: villageId,
        includeTags: ["southwesttower"],
        villageId: villageId
    })

    LISTENFOR_PlayerInteracted({
        snippet: "pi_finish_button",
        ownerVillageId: villageId,
        includeTags: ["exit_chest_interact"],
        villageId: villageId
    })
})

SNIPPET_VillageFinishedBuilding("vfb_arena_base_setup", (villageId) => {
    const start = FILTER_ByTagFilter(QUERY_GetEntitiesOwnedByVillage(villageId), ["PlayerStart"], [])
    const walls = QUERY_GetEntitiesWithTags(["piglin_wall"])
    const spawners = QUERY_GetEntitiesWithTags(["spawner", "player_buildable"])
    OUTPUT_SetTeam(spawners, TEAM_BLUE)
    OUTPUT_SetInvulnerable(spawners, true)
    OUTPUT_AddTag(spawners, "donotattack")
    OUTPUT_AddTag(walls, "donotattack")
    OUTPUT_AddTag(start, "donotattack")

    const throwerTowers = FILTER_ByTagFilter(QUERY_GetEntitiesOwnedByVillage(villageId), ["pigThrowerTower"], [])
    OUTPUT_SetInvulnerable(throwerTowers, true)

    LISTENFOR_EntitySpawned({
        snippet: "es_piglin_thrower_explosion",
        includeTags: ["piglin_barrel_spawn_target"],
        ownerVillageId: villageId,
        villageId: villageId
    })
})

SNIPPET_EntitySpawned("es_piglin_thrower_explosion", (explosionEntity, payload) => {
    const villageId = payload.ownerVillageId
    let piglinThrowerTarget = undefined
    if (QUERY_HasTags(explosionEntity, ["north_spawn"])) {
        piglinThrowerTarget = RandomEntity(GetEntitiesWithTagsAndVillage(["WaveTarget", "NorthPiglins"], villageId))
        OUTPUT_RemoveTag(piglinThrowerTarget, "NorthPiglins")
    } else if (QUERY_HasTags(explosionEntity, ["south_spawn"])) {
        piglinThrowerTarget = RandomEntity(GetEntitiesWithTagsAndVillage(["WaveTarget", "SouthPiglins"], villageId))
        OUTPUT_RemoveTag(piglinThrowerTarget, "SouthPiglins")
    } else if (QUERY_HasTags(explosionEntity, ["west_spawn"])) {
        piglinThrowerTarget = RandomEntity(GetEntitiesWithTagsAndVillage(["WaveTarget", "WestPiglins"], villageId))
        OUTPUT_RemoveTag(piglinThrowerTarget, "WestPiglins")
    } else {
        throw new Error("Unable to tell source thrower")
    }
    // Remove the wavetarget to get the thrower tower to stop targetting.
    OUTPUT_RemoveTag(piglinThrowerTarget, ["WaveTarget"])
    OUTPUT_AddTag(piglinThrowerTarget, ["NextWaveTarget"])

    const spawnedPiglins = SpawnWaveGroup(explosionEntity, villageId)
    PiglinWaveSpawned(spawnedPiglins)
})

SNIPPET_PlayerInteracted("pi_finish_button", (_playerEntity, _finishButton, _payload) => {
    _Victory()
})

SNIPPET_BuildingComplete("bc_player_spawner", (buildingEntity, payload) => {
    OUTPUT_SetTeam(buildingEntity, TEAM_BLUE)
    // apply visual effect to ground beside spawner. to use `badger:netherrack_spreading` denethering the entity needs to be destroyed.
    const entity = SpawnEntitiesAt(buildingEntity, "badger:spawner_denether", 1, TEAM_BLUE, payload.ownerVillageId, undefined)
    DelayedDestroy(entity, 0, payload.ownerVillageId)
})

SNIPPET_BuildingComplete("bc_finish_button", (buildingEntity, _payload) => {
    OUTPUT_SetTeam(buildingEntity, TEAM_BLUE)
})

SNIPPET_BuildingComplete("bc_defense_chest", (buildingEntity, payload) => {
    const defChest = FILTER_ByTagFilter(buildingEntity, "ll8_chest_defense", [])
    const defChestTV = SpawnTriggerVolumeWithMultipleTagsets(defChest, defChest, "badger:spatial_trigger_zone", TEAM_ORANGE, payload.ownerVillageId, true, TAGSET_PLAYER)
    Logi("TRIGGER VOLUMES PLACED DEFENSE")

    LISTENFOR_SpatialPartitionEntered({
        snippet: "spe_l8_defense_chest_tv_entered",
        ownerVillageId: payload.ownerVillageId,
        triggerEntity: defChestTV
    })
})

SNIPPET_BuildingComplete("bc_combat_chest", (buildingEntity, payload) => {
    const cbtChest = FILTER_ByTagFilter(buildingEntity, "ll8_chest_combat", [])
    const cbtChestTV = SpawnTriggerVolumeWithMultipleTagsets(cbtChest, cbtChest, "badger:spatial_trigger_zone", TEAM_ORANGE, payload.ownerVillageId, true, TAGSET_PLAYER)
    Logi("TRIGGER VOLUMES PLACED COMBAT")

    LISTENFOR_SpatialPartitionEntered({
        snippet: "spe_l8_combat_chest_tv_entered",
        ownerVillageId: payload.ownerVillageId,
        triggerEntity: cbtChestTV
    })

    OUTPUT_SetObjectiveHealthBarVisible(buildingEntity, false)
})

SNIPPET_BuildingComplete("bc_utility_chest", (buildingEntity, payload) => {
    const utiChest = FILTER_ByTagFilter(buildingEntity, "ll8_chest_utility", [])
    const utiChestTV = SpawnTriggerVolumeWithMultipleTagsets(utiChest, utiChest, "badger:spatial_trigger_zone", TEAM_ORANGE, payload.ownerVillageId, true, TAGSET_PLAYER)
    Logi("TRIGGER VOLUMES PLACED UTILITY")

    LISTENFOR_SpatialPartitionEntered({
        snippet: "spe_l8_utility_chest_tv_entered",
        ownerVillageId: payload.ownerVillageId,
        triggerEntity: utiChestTV
    })
})

SNIPPET_BuildingComplete("bc_exit_chest_messaging", (buildingEntity, payload) => {
    const exitChest = QUERY_GetEntitiesWithTags(["exit_chest"])
    OUTPUT_SetInteractionState(exitChest, false)
    SetBuildingInvulnerable(exitChest, true)

    const exitChestTV = SpawnTriggerVolumeWithMultipleTagsets(buildingEntity, exitChest, "badger:spatial_trigger_zone", TEAM_ORANGE, payload.ownerVillageId, true, TAGSET_PLAYER)
    Logi("TRIGGER VOLUMES PLACED EXIT")

    LISTENFOR_SpatialPartitionEntered({
        snippet: "spe_l8_exit_chest_tv_entered",
        ownerVillageId: payload.ownerVillageId,
        triggerEntity: exitChestTV
    })
})

SNIPPET_BuildingComplete("bc_northtower", (buildingEntity, payload) => {
    const towerNorth = FILTER_ByTagFilter(buildingEntity, "northtower", [])
    const bossEntity = SpawnEntitiesNear(towerNorth, "badger:piglin_hammer_boss", 1, TEAM_ORANGE, payload.villageId)
    OUTPUT_SetInvulnerable(bossEntity, true)
})
SNIPPET_BuildingComplete("bc_southeasttower", (buildingEntity, payload) => {
    const towerSouthEast = FILTER_ByTagFilter(buildingEntity, "southeasttower", [])
    LISTENFOR_CinematicFinished({
        snippet: "cf_spawn_defend_boss",
        ownerVillageId: payload.ownerVillageId,
        payloadEntities: towerSouthEast,
        cinematicName: ll8Opening
    })
})
SNIPPET_BuildingComplete("bc_southwesttower", (buildingEntity, payload) => {
    const towerSouthWest = FILTER_ByTagFilter(buildingEntity, "southwesttower", [])

    LISTENFOR_CinematicFinished({
        snippet: "cf_spawn_obstacle_boss",
        ownerVillageId: payload.ownerVillageId,
        payloadEntities: towerSouthWest,
        cinematicName: ll8Opening
    })
})

SNIPPET_CinematicFinished("cf_spawn_defend_boss", (payload) => {
    Logv("Defend boss spawn")
    const bossEntity = SpawnEntitiesNear(payload.entities, "badger:piglin_magma_boss", 1, TEAM_ORANGE, payload.ownerVillageId)
    OUTPUT_SetInvulnerable(bossEntity, true)
})

SNIPPET_CinematicFinished("cf_spawn_obstacle_boss", (payload) => {
    Logv("Obstacle boss spawn")
    const bossEntity = SpawnEntitiesNear(payload.entities, "badger:piglin_rotters_boss", 1, TEAM_ORANGE, payload.ownerVillageId)
    OUTPUT_SetInvulnerable(bossEntity, true)
})

const statChestPresenceData = {
    Defense: {
        announceMessage: "l8_defense_chest_proximity"
    },
    Combat: {
        announceMessage: "l8_combat_chest_proximity"
    },
    Utility: {
        announceMessage: "l8_utility_chest_proximity"
    }
}

const _arenaChestPresenceEntered = (chestCategory, triggerEntity, intruderEntity, ownerVillageId) => {
    Logi("TRIGGER VOLUMES ENTERED")
    const rewardChest = LostLegendStats[GetLegendStatReward(chestCategory)]

    if (QUERY_GetGlobalVariable(GV_LL8_WAVE_ACTIVE) < 1 && QUERY_GetGlobalVariable(GV_LL8_CHEST_STATUS) > 0) {
        OUTPUT_AnnouncePlayer(statChestPresenceData[chestCategory].announceMessage, [rewardChest.displayName, String(QUERY_GetTeamResource(TEAM_BLUE, rewardChest.resource) + 1), rewardChest.description], intruderEntity)

        LISTENFOR_SpatialPartitionExited({
            snippet: "spx_l8_chest_tv_exited",
            ownerVillageId: ownerVillageId,
            triggerEntity: triggerEntity
        })

        const maxStatsToDisplay = 9

        const allCollectedStats = GetLegendAllCollectedStats()
        const displayStats = []
        for (let i = 0; i <= Math.min(allCollectedStats.length - 1, maxStatsToDisplay); i++) {
            const stat = allCollectedStats[i]
            displayStats.push(stat.statData.displayName)
            displayStats.push("lost_legend_08.buff_level_count")
            displayStats.push(String(stat.statCount))
        }
        for (let i = allCollectedStats.length; i <= maxStatsToDisplay; i++) {
            displayStats.push("")
            displayStats.push("")
            displayStats.push("")
        }
        const curWave = CurrentWave()
        displayStats.push(String(curWave))
        if (allCollectedStats.length > 0) {
            if (curWave > WavesToCompleteToWin) {
                OUTPUT_Announce("l8_all_stats_endless_output", displayStats)
            } else {
                OUTPUT_Announce("l8_all_stats_output", displayStats)
            }
        }
    }
}

SNIPPET_SpatialPartitionEntered("spe_l8_defense_chest_tv_entered", (triggerEntity, intruderEntity, payload) => {
    _arenaChestPresenceEntered("Defense", triggerEntity, intruderEntity, payload.ownerVillageId)
})
SNIPPET_SpatialPartitionEntered("spe_l8_combat_chest_tv_entered", (triggerEntity, intruderEntity, payload) => {
    _arenaChestPresenceEntered("Combat", triggerEntity, intruderEntity, payload.ownerVillageId)
})
SNIPPET_SpatialPartitionEntered("spe_l8_utility_chest_tv_entered", (triggerEntity, intruderEntity, payload) => {
    _arenaChestPresenceEntered("Utility", triggerEntity, intruderEntity, payload.ownerVillageId)
})

SNIPPET_SpatialPartitionEntered("spe_l8_exit_chest_tv_entered", (triggerEntity, intruderEntity, payload) => {
    Logi("TRIGGER VOLUMES ENTERED")

    if (QUERY_GetGlobalVariable(GV_LL8_WAVE_ACTIVE) < 1) {
        if (QUERY_GetGlobalVariable(GV_LL8_BUILT_FINISH_BUTTON) < 1) {
            OUTPUT_AnnouncePlayer("l8_exit_chest_proximity", [], intruderEntity)
        } else {
            OUTPUT_AnnouncePlayer("l8_exit_chest_unlocked", [], intruderEntity)
        }
    }
    LISTENFOR_SpatialPartitionExited({
        snippet: "spx_l8_exit_chest_tv_exited",
        ownerVillageId: payload.ownerVillageId,
        triggerEntity: triggerEntity
    })
})

SNIPPET_SpatialPartitionExited("spx_l8_chest_tv_exited", (_triggerEntity, intruderEntity, _payload) => {
    Logi("TRIGGER VOLUMES EXITED")

    if (QUERY_GetGlobalVariable(GV_LL8_BUFF_PICKED) < 1) {
        OUTPUT_AnnounceInterruptPlayer(2, intruderEntity)
    }
})

SNIPPET_SpatialPartitionExited("spx_l8_exit_chest_tv_exited", (_triggerEntity, intruderEntity, _payload) => {
    Logi("TRIGGER VOLUMES EXITED")
    OUTPUT_AnnounceInterruptPlayer(2, intruderEntity)
})
