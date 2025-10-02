const Legend4Config = {
    totalNumberOfVillages: 5,
    powerfulEnemyArchetype: "badger:piglin_hammer_boss",
    powerfulEnemyFocusedAttackDelay: 10,
    maxNumberOfSpawnedPiglins: 60,
    introCinematic: "ll04_c01",
    lapisGivenPerChest: 100,
    stragglersMaxDistance: 120
}

const piglinSquadCompositionsSiege = [
    squad0 = [
        { archetype: PIGLIN_ARCHETYPE.RUNT, quantity: 40 },
        { archetype: PIGLIN_ARCHETYPE.WARBOAR, quantity: 10 },
    ],
    squad1 = [
        { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 35 },
        { archetype: PIGLIN_ARCHETYPE.ENGINEER, quantity: 10 },
        { archetype: PIGLIN_ARCHETYPE.MEDIC, quantity: 2 },
        { archetype: PIGLIN_ARCHETYPE.LAVA_LAUNCHER, quantity: 1 }
    ],
    squad2 = [
        { archetype: PIGLIN_ARCHETYPE.MEDIC, quantity: 4 },
        { archetype: PIGLIN_ARCHETYPE.SEEKER, quantity: 10 },
        { archetype: PIGLIN_ARCHETYPE.BRUISER, quantity: 10 },
        { archetype: PIGLIN_ARCHETYPE.GRENADIER, quantity: 10 },
        { archetype: PIGLIN_ARCHETYPE.WARBOAR, quantity: 10 }
    ],
    squad3 = [
        { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 30 },
        { archetype: PIGLIN_ARCHETYPE.MEDIC, quantity: 4 },
        { archetype: PIGLIN_ARCHETYPE.BRUISER, quantity: 20 },
        { archetype: PIGLIN_ARCHETYPE.PORTAL_GUARD, quantity: 1 }
    ],
    squad4 = [
        { archetype: PIGLIN_ARCHETYPE.RUNT, quantity: 20 },
        { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 20 },
        { archetype: PIGLIN_ARCHETYPE.MEDIC, quantity: 4 },
        { archetype: PIGLIN_ARCHETYPE.PORTAL_GUARD, quantity: 2 },
        { archetype: PIGLIN_ARCHETYPE.LAVA_LAUNCHER, quantity: 2 }
    ]
]

const piglinSquadCompositionsMidBattle = [
    squad0 = [
        { archetype: PIGLIN_ARCHETYPE.RUNT, quantity: 20 },
        { archetype: PIGLIN_ARCHETYPE.WARBOAR, quantity: 5 }
    ],
    squad1 = [
        { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 20 },
        { archetype: PIGLIN_ARCHETYPE.ENGINEER, quantity: 5 }
    ],
    squad2 = [
        { archetype: PIGLIN_ARCHETYPE.MEDIC, quantity: 2 },
        { archetype: PIGLIN_ARCHETYPE.BRUISER, quantity: 5 },
        { archetype: PIGLIN_ARCHETYPE.GRENADIER, quantity: 5 },
        { archetype: PIGLIN_ARCHETYPE.WARBOAR, quantity: 5 }
    ],
    squad3 = [
        { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 10 },
        { archetype: PIGLIN_ARCHETYPE.BRUISER, quantity: 5 }
    ],
    squad4 = [
        { archetype: PIGLIN_ARCHETYPE.RUNT, quantity: 10 },
        { archetype: PIGLIN_ARCHETYPE.PIGMADILO, quantity: 1 }
    ]
]

const GV_LG4_DESTROYED_VILLAGES_COUNT = "gv_lg4_destroyed_villages_count"
const GV_LG4_GAME_OVER = "gv_lg4_game_over"
const GV_LG4_NEXT_TARGET = "gv_lg4_next_target"

const _LL4StarterResources = () => {
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "wood", 1000, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "stone", 1000, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "iron", 500, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "coal", 400, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "redstone", 400, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "diamond", 400, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "gold", 300, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "emerald", 200, false)
}

SNIPPET_InheritsFromGameMode("lost_legend_04", () => {
    LISTENFOR_VillageGenerated({
        snippet: "vg_lg4_villages_placed",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        factionName: CULTURE_NAME_VILLAGERS
    })

    LISTENFOR_VillageGenerated({
        snippet: "vg_lg4_piglin_portal",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        factionName: FACTION_NAME_ATTACK
    })

    LISTENFOR_PlayersReady({
        snippet: "pr_lg4_game_starts",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    LISTENFOR_CinematicFinished({
        snippet: "cf_ll4_intro_cinematic_finished",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: Legend4Config.introCinematic
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_villageFountainLowHealth",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["fountain"],
        normalizedThreshold: 0.25,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })
})

SNIPPET_PlayerConnected("pc_load_lost_legend_4", (_playerEntity, _isReconnecting, _payload) => {
    const currentTarget = QUERY_GetGlobalVariable(GV_LG4_NEXT_TARGET)
    if (QUERY_HasTags(currentTarget, ["fountain"])) {
        OUTPUT_SendGlobalEventToAll("BAE_ll04_saved_game_load_fountain_targeted", "Music")
    } else {
        OUTPUT_SendGlobalEventToAll("BAE_ll04_saved_game_load", "Music")
    }
})

SNIPPET_PlayersReady("pr_lg4_game_starts", (_payload) => {
    // SetRoamingInvisibleSpawnersState(false)
    SetMobWorldSpawnersState(true)
    // SetMountWorldSpawnerState(false)
    _LL4StarterResources()

    LISTENFOR_PlayerConnected({
        snippet: "pc_load_lost_legend_4",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })
    Once()
})

SNIPPET_CinematicFinished("cf_ll4_intro_cinematic_finished", () => {
    LISTENFOR_LocalTimer({
        snippet: "lt_lg4_intro_timer_message_buffer",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 2
    })
    Once()
})

SNIPPET_LocalTimer("lt_lg4_intro_timer_message_buffer", (_payload) => {
    OUTPUT_Announce("lost_legend_04_welcome_message", [])
    LISTENFOR_LocalTimer({
        snippet: "lt_lg4_intro_timer",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
})

SNIPPET_LocalTimer("lt_lg4_intro_timer", (_payload) => {
    _SpawnPowerfulEnemy()
    _SetupNextTarget()
    OUTPUT_Announce("lost_legend_04_monster_spawned", [])
})

SNIPPET_VillageGenerated("vg_lg4_piglin_portal", (villageId, _payload) => {
    LISTENFOR_BuildingComplete({
        snippet: "bc_lg4_portal_built",
        ownerVillageId: villageId,
        includeTags: TAG_PORTAL_PIGLIN,
        payloadInt: villageId
    })
    Once()
})

SNIPPET_BuildingComplete("bc_lg4_portal_built", (portal, payload) => {
    SetPortalInvulnerable(payload.int, true)
    Logi("Setting Portal Invulnerable")
    OUTPUT_SetObjectiveHealthBarVisible(portal, false)
    const nearFountain = FILTER_ByClosest(QUERY_GetEntitiesWithTags(["fountain"]), portal, 1)
    const nearFountainId = QUERY_GetVillageIDFromEntity(nearFountain)
    LISTENFOR_PlayerEnteredVillage({
        snippet: "pev_play_l4_opening_nis",
        ownerVillageId: nearFountainId,
        villageId: nearFountainId,
        threshold: 1
    })
    Once()
})

SNIPPET_PlayerEnteredVillage("pev_play_l4_opening_nis", (villageId) => {
    const fountain = GetVillageCentralStructures(villageId)
    const portal = FILTER_ByClosest(QUERY_GetEntitiesWithTags([TAG_PORTAL_PIGLIN]), fountain, 1)
    OUTPUT_TriggerCinematic(Legend4Config.introCinematic, [portal, fountain])
    Once()
})

const _SpawnPowerfulEnemy = () => {
    Logi("trying to spawn enemy")

    LISTENFOR_EntitySpawned({
        snippet: "es_powerful_enemy_spawned",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"]
    })

    const portalBase = RandomEntity(FILTER_ByTeam(QUERY_GetAllVillages(), TEAM_ORANGE))
    const portalBaseId = QUERY_GetVillageIDFromEntity(portalBase)

    const powerfulEnemy = SpawnEntitiesInVillage(Legend4Config.powerfulEnemyArchetype, 1, TEAM_ORANGE, portalBaseId, 15, 20, undefined)
    OUTPUT_AddTag(powerfulEnemy, "powerfulEnemy")

    const friendlyVillages = GetAllFriendlyVillages()
    const closeVillage = FILTER_ByClosest(friendlyVillages, powerfulEnemy, 1)
    const closeVillageId = QUERY_GetVillageIDFromEntity(closeVillage)

    OUTPUT_SetVillageOccupied(closeVillageId, true, FACTION_NAME_ATTACK)
    OUTPUT_SetOwnerVillageById(powerfulEnemy, closeVillageId)

    const fountain = GetVillageCentralStructures(closeVillageId)
    OUTPUT_SetObjectiveHealthBarVisible(fountain, true)
    OUTPUT_SetOwnerVillageById(powerfulEnemy, closeVillageId)
    OUTPUT_SetVillageOccupied(closeVillageId, true, FACTION_NAME_ATTACK)

    OUTPUT_MoveAttackEntity(powerfulEnemy, fountain, "mc_powerful_enemy_arrived")
}

SNIPPET_EntitySpawned("es_powerful_enemy_spawned", (_entity, _payload) => {
    LISTENFOR_HealthChanged({
        snippet: "hc_powerful_enemy_destroyed",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        factionName: FACTION_NAME_ATTACK,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_LocalTimer({
        snippet: "lt_powerful_enemy_behaviour_loop",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: Legend4Config.powerfulEnemyFocusedAttackDelay
    })

    _SetupHCListeners()
    Once()
})

SNIPPET_LocalTimer("lt_powerful_enemy_behaviour_loop", (_payload) => {
    if (HasEntities(QUERY_GetEntitiesWithTags("powerfulEnemy"))) {
        _SendPiglinsToNextTarget()
    }
})

const _PowerfulEnemySpawnEnemies = (isSiege) => {
    const spawnsCount = QUERY_GetEntitiesCount(QUERY_GetEntitiesWithTags("spawn"))
    const spawnsCountMax = Legend4Config.maxNumberOfSpawnedPiglins

    if (spawnsCount > spawnsCountMax) {
        Logi("SKIPPING THIS SPAWN")
        return
    }

    Logi("Powerful enemy is spawning a piglin squad")

    const powerfulEnemy = QUERY_GetEntitiesWithTags("powerfulEnemy")

    if (!HasEntities(powerfulEnemy)) {
        return
    }

    const fountainsDestroyed = QUERY_GetGlobalVariable(GV_LG4_DESTROYED_VILLAGES_COUNT)
    const villageId = QUERY_GetVillageIDFromEntity(powerfulEnemy)
    const nextTarget = QUERY_GetGlobalVariable(GV_LG4_NEXT_TARGET)

    OUTPUT_SetAttackMode(powerfulEnemy, "melee_smash", true)

    const spawnedSquad = isSiege ? piglinSquadCompositionsSiege[fountainsDestroyed] : piglinSquadCompositionsMidBattle[fountainsDestroyed]
    if (spawnedSquad.length > 0) {
        for (const composition of spawnedSquad) {
            const newSpawns = SpawnEntitiesAt(powerfulEnemy, composition.archetype, composition.quantity, TEAM_ORANGE, villageId, undefined)
            OUTPUT_AddTag(newSpawns, "spawn")
            OUTPUT_MoveAttackEntity(newSpawns, nextTarget, CALLBACK_NONE)
        }
    }
}

const _SetupNextTarget = () => {
    if (QUERY_GetGlobalVariable(GV_LG4_GAME_OVER)) {
        return
    }
    const powerfulEnemy = RandomEntity(QUERY_GetEntitiesWithTags("powerfulEnemy"))
    const remainingFountains = QUERY_GetEntitiesWithTagFilter("fountain", "donotattack")
    const remainingHouses = QUERY_GetEntitiesWithTagFilter("midWayHouse", "donotattack")
    const remainingTargets = OPER_Append(remainingFountains, remainingHouses)
    const nextTarget = FILTER_ByClosest(remainingTargets, powerfulEnemy, 1)
    const nextTargetId = QUERY_GetVillageIDFromEntity(nextTarget)

    const hasAliveFountain = HasEntities(FILTER_ByTagFilter(QUERY_GetEntitiesOwnedByVillage(nextTargetId), "fountain", "donotattack"))
    if (hasAliveFountain) {
        const villageEntity = GetVillageEntityFromID(nextTargetId)
        OUTPUT_MapSetKeyValue(villageEntity, MAP_KEY.ACT1_VILLAGE_STATE, MAP_ICON_STATE.UNDER_ATTACK)
        OUTPUT_MapSetKeyValue(villageEntity, MAP_KEY.ATTACKING_FACTION, FACTION_NAME_ATTACK)
    }

    OUTPUT_SetGlobalVariable(GV_LG4_NEXT_TARGET, nextTarget)
}

const _SendPiglinsToNextTarget = () => {
    if (QUERY_GetGlobalVariable(GV_LG4_GAME_OVER)) {
        return
    }

    const powerfulEnemy = RandomEntity(QUERY_GetEntitiesWithTags("powerfulEnemy"))
    const spawnedPiglins = QUERY_GetEntitiesWithTags("spawn")
    const piglinsNearPowerfulEnemy = FILTER_ByDistance(spawnedPiglins, powerfulEnemy, Legend4Config.stragglersMaxDistance)

    let piglinsNearPlayers = EMPTY_ENTITY_GROUP
    const players = GetPlayers()
    ForEachEntities(players, (player) => {
        const pliglinsNearPlayer = FILTER_ByDistance(spawnedPiglins, player, Legend4Config.stragglersMaxDistance)
        piglinsNearPlayers = OPER_Union(piglinsNearPlayers, pliglinsNearPlayer)
    })
    const piglinsNear = OPER_Union(piglinsNearPowerfulEnemy, piglinsNearPlayers)
    const stragglers = OPER_Difference(spawnedPiglins, piglinsNear)
    OUTPUT_DespawnEntities(stragglers)

    const intruders = QUERY_GetIntruders(FILTER_ByClosest(QUERY_GetEntitiesWithTags("tv"), powerfulEnemy, 1))
    if (!QUERY_GetEntitiesCount(spawnedPiglins) && HasEntities(intruders)) {
        Logi("Spawning enemies because no enemies are found")
        _PowerfulEnemySpawnEnemies(false)
    }

    const nextTarget = QUERY_GetGlobalVariable(GV_LG4_NEXT_TARGET)
    OUTPUT_MovePosition(powerfulEnemy, nextTarget, 2, "mc_powerful_enemy_arrived")
    OUTPUT_MoveAttackEntity(spawnedPiglins, nextTarget, CALLBACK_NONE)

    // Logi("ATTACKING NEAREST TARGET: " + QUERY_GetFactionSizeFromVillageID(QUERY_GetVillageIDFromEntity(nextTarget)))

    LISTENFOR_LocalTimer({
        snippet: "lt_powerful_enemy_behaviour_loop",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: Legend4Config.powerfulEnemyFocusedAttackDelay
    })
}

SNIPPET_MoveCallback("mc_powerful_enemy_arrived", () => {
    if (QUERY_GetGlobalVariable(GV_LG4_GAME_OVER)) {
        return
    }
    const powerfulEnemy = QUERY_GetEntitiesWithTags("powerfulEnemy")
    const nextTarget = QUERY_GetGlobalVariable(GV_LG4_NEXT_TARGET)
    OUTPUT_MoveAttackEntity(powerfulEnemy, nextTarget, CALLBACK_NONE)
    OUTPUT_SetAttackMode(powerfulEnemy, "melee_smash_structure", true)
})

SNIPPET_HealthChanged("hc_powerful_enemy_destroyed", (_entity, currentHealth, _previousHealth, _payload) => {
    if (currentHealth <= 0) {
        _LL4Victory()
    }
})

SNIPPET_VillageGenerated("vg_lg4_villages_placed", (villageId, _payload) => {
    LISTENFOR_VillageFinishedBuilding({
        snippet: "vfb_lg4_village_built",
        ownerVillageId: villageId,
        villageId: villageId
    })

    OUTPUT_CreatePersistentWorldRequest(GetVillageEntityFromID(villageId), 100, "pvp_high_priority_village", FACTION_NAME_ATTACK)
    OUTPUT_SetFastTravelEnabled(villageId, true)
})

SNIPPET_VillageFinishedBuilding("vfb_lg4_village_built", (villageId, _payload) => {
    const fountain = GetVillageCentralStructures(villageId)
    const midWayHouses = FILTER_ByTagFilter(QUERY_GetEntitiesOwnedByVillage(villageId), "midWayHouse", [])
    const villageTV = SpawnTriggerVolume(fountain, fountain, "badger:spatial_trigger_village_generic", TEAM_BLUE, villageId, true, ["powerfulEnemy"], [], ALLIANCE_ENEMY)
    OUTPUT_AddTag(villageTV, "tv")
    OUTPUT_SetObjectiveHealthBarVisible(fountain, false)

    LISTENFOR_SpatialPartitionEntered({
        snippet: "spe_lg4_enemy_approaching_village",
        ownerVillageId: villageId,
        triggerEntity: villageTV
    })

    LISTENFOR_EntityDisabled({
        snippet: "ed_lg4_fountain_disabled",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        villageId: villageId,
        disabledEntity: fountain
    })

    ForEachEntities(midWayHouses, (midWayHouse) => {
        LISTENFOR_EntityDisabled({
            snippet: "ed_lg4_midWay_house_disabled",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            villageId: villageId,
            disabledEntity: midWayHouse
        })
    })

    _LL4SetupVillageChest(villageId)
    Once()
})

SNIPPET_HealthChanged("hc_lg4_villageFountainLowHealth", (fountain, _currentHealth, _previousHealth, _payload) => {
    _PlayLegend4FountainLowHealth(fountain)
})

SNIPPET_SpatialPartitionEntered("spe_lg4_enemy_approaching_village", (_triggerEntity, powerfulEnemy, _payload) => {
    _PowerfulEnemySpawnEnemies(true)
    Logi("Spawned enemies while approaching village")
    _PlayLegend4BossEngaged(powerfulEnemy)
    Once()
})

const _LL4SetupVillageChest = (villageId) => {
    const chest = GetEntitiesWithTagsAndVillage(["village_treasure_chest_interact"], villageId)
    OUTPUT_AddVisualState(chest, "closed_chest")
    OUTPUT_SetInteractionState(chest, true)
    LISTENFOR_PlayerInteracted({
        snippet: "pi_lg4_village_chest_interacted",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["village_treasure_chest_interact"]
    })
}

SNIPPET_PlayerInteracted("pi_lg4_village_chest_interacted", (_playerEntity, interactedEntity, _payload) => {
    OUTPUT_AddVisualState(interactedEntity, "open_chest")
    OUTPUT_SetInteractionState(interactedEntity, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "emerald", Legend4Config.lapisGivenPerChest, false)
    OUTPUT_Announce("lost_legend_04_chest_open", String(Legend4Config.lapisGivenPerChest))
    Once()
})

SNIPPET_EntityDisabled("ed_lg4_fountain_disabled", (fountain, _payload) => {
    IncrementGlobal(GV_LG4_DESTROYED_VILLAGES_COUNT)
    const villageId = QUERY_GetVillageIDFromEntity(fountain)
    const villageEntity = GetVillageEntityFromID(villageId)
    const numberOfDestroyedVillages = QUERY_GetGlobalVariable(GV_LG4_DESTROYED_VILLAGES_COUNT)
    const remainingVillages = Legend4Config.totalNumberOfVillages - numberOfDestroyedVillages
    Logi("NUMBER OF VILLAGES DESTROYED: " + numberOfDestroyedVillages)
    Logv(`ee_lg4_fountain_disabled ${villageId}`)

    OUTPUT_AddTag(fountain, TAG_DISABLED)
    OUTPUT_AddTag(fountain, TAG_DO_NOT_ATTACK)

    OUTPUT_MapSetKeyValue(villageEntity, MAP_KEY.ACT1_VILLAGE_STATE, MAP_ICON_STATE.DEFAULT)
    OUTPUT_MapSetKeyValue(villageEntity, MAP_KEY.STATE, MAP_ICON_STATE.DISABLED)
    OUTPUT_MapRemoveKey(villageEntity, MAP_KEY.ATTACKING_FACTION)

    if (numberOfDestroyedVillages === Legend4Config.totalNumberOfVillages) {
        _LL4Failure()
        return
    }

    OUTPUT_Announce("lost_legend_04_village_destroyed", [String(remainingVillages)])
    _SetupNextTarget()

    LISTENFOR_LocalTimer({
        snippet: "lt_objective_nudge_timer",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10,
        payloadInt: remainingVillages
    })

    const powerfulEnemy = QUERY_GetEntitiesWithTags("powerfulEnemy")
    if (HasEntities(powerfulEnemy)) {
        _SendPiglinsToNextTarget()
        _PlayLegend4FountainDestroyed(powerfulEnemy)
        OUTPUT_SetEmitterState(powerfulEnemy, "music_boss_attack0")
        Logi("Fountain destroyed ------> SWITCHING BACK TO AUDIO PHASE 0")
    }

    //clear previous fountain objectives 
    OUTPUT_SetObjectiveHealthBarVisible(fountain, false)

    const remainingFountains = QUERY_GetEntitiesWithTagFilter("fountain", "donotattack")
    const nextFountain = FILTER_ByClosest(remainingFountains, powerfulEnemy, 1)
    const nextFountainVillageId = QUERY_GetVillageIDFromEntity(nextFountain)

    OUTPUT_SetObjectiveHealthBarVisible(nextFountain, true)
    OUTPUT_SetOwnerVillageById(powerfulEnemy, nextFountainVillageId)
    OUTPUT_SetVillageOccupied(nextFountainVillageId, true, FACTION_NAME_ATTACK)
})

SNIPPET_LocalTimer("lt_objective_nudge_timer", (payload) => {
    OUTPUT_Announce("lost_legend_04_remaining_villages_nudge_" + payload.int, [])
})

SNIPPET_EntityDisabled("ed_lg4_midWay_house_disabled", (midWayHouse, _payload) => {
    Logi("HOUSE IS DISABLED")
    // not guaranteed that this will be added from village_mono before this fires
    OUTPUT_AddTag(midWayHouse, TAG_DISABLED)
    OUTPUT_AddTag(midWayHouse, TAG_DO_NOT_ATTACK)
    _SetupNextTarget()
})

const _LL4Failure = () => {
    if (QUERY_GetGlobalVariable(GV_LG4_GAME_OVER)) {
        return
    }
    OUTPUT_SetGlobalVariable(GV_LG4_GAME_OVER, 1)
    OUTPUT_Announce("lost_legend_04_failure", [])
    _PlayLegend4FailureStinger()

    const powerfulEnemy = QUERY_GetEntitiesWithTags("powerfulEnemy")
    if (HasEntities(powerfulEnemy)) {
        OUTPUT_SetInvulnerable(powerfulEnemy, true)
        const portalBase = RandomEntity(FILTER_ByTeam(QUERY_GetAllVillages(), TEAM_ORANGE))
        OUTPUT_MovePosition(powerfulEnemy, portalBase, 2, CALLBACK_NONE)
    }

    OUTPUT_SetInvulnerable(GetAllPlayers(), true)

    LISTENFOR_LocalTimer({
        snippet: "lt_lg4_failure",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
}

SNIPPET_LocalTimer("lt_lg4_failure", (_payload) => {
    OUTPUT_EndMatch(TEAM_ORANGE)
})

const _LL4Victory = () => {
    if (QUERY_GetGlobalVariable(GV_LG4_GAME_OVER)) {
        return
    }

    OUTPUT_SetGlobalVariable(GV_LG4_GAME_OVER, 1)
    OUTPUT_SetInvulnerable(GetAllPlayers(), true)

    LISTENFOR_CinematicFinished({
        snippet: "cf_lg4_powerful_enemy_death",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: "hrd02_c05_attack_boss_death"
    })
}

SNIPPET_CinematicFinished("cf_lg4_powerful_enemy_death", (_payload) => {
    OUTPUT_Announce("lost_legend_04_victory", [])
    _PlayLegend4VictoryStinger()
    OUTPUT_DestroyEntities(QUERY_GetEntitiesWithTags(TAGS_PIGLIN_MOB))

    LISTENFOR_LocalTimer({
        snippet: "lt_lg4_victory",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
})

SNIPPET_LocalTimer("lt_lg4_victory", (_payload) => {
    OUTPUT_EndMatch(TEAM_BLUE)
})

const _SetupHCListeners = () => {
    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_95p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.95,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_90p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.90,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_85p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.85,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_80p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.80,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_75p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.75,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_70p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.70,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_65p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.65,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_60p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.60,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_55p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.55,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_50p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.50,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_45p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.45,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_40p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.40,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_35p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.35,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_30p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.30,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_25p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.25,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_20p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.20,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_15p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.15,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_10p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.10,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_lg4_powerfulEnemy_5p_hp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["powerfulEnemy"],
        normalizedThreshold: 0.05,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })
}

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_95p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 95% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_90p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 90% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_85p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 85% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_80p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 80% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_75p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 75% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_70p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 70% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_65p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 65% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_60p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 60% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_55p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 55% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_50p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 50% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_45p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 45% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_40p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 40% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_35p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 35% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_30p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 30% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_25p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 25% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_20p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 20% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_15p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 15% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_10p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 10% HEALTH")
    Once()
})

SNIPPET_HealthChanged("hc_lg4_powerfulEnemy_5p_hp", (_entity, _currentHealth, _previousHealth, _payload) => {
    _PowerfulEnemySpawnEnemies(false)
    Logi("SPAWNING ENEMIES AT 5% HEALTH")
    Once()
})


//audio stinger functions
//boss engages a fountain
const _PlayLegend4BossEngaged = (entityToPlayFrom) => {
    OUTPUT_SendPositionalAudio("BAE_mus_stinger_ll4_village_attacked", entityToPlayFrom)
}

//village fountain destrouyed
const _PlayLegend4FountainDestroyed = (entityToPlayFrom) => {
    OUTPUT_SendPositionalAudio("BAE_mus_stinger_ll4_fountain_destroyed", entityToPlayFrom)
}

//village fountain low health
const _PlayLegend4FountainLowHealth = (entityToPlayFrom) => {
    OUTPUT_SendPositionalAudio("BAE_mus_stinger_ll4_fountain_low_health", entityToPlayFrom)
}

//win state
const _PlayLegend4VictoryStinger = () => {
    PlayMusicStingerToAll("BAE_mus_stinger_ll4_win")
}

//lose state
const _PlayLegend4FailureStinger = () => {
    PlayMusicStingerToAll("BAE_mus_stinger_ll4_lose")
}
