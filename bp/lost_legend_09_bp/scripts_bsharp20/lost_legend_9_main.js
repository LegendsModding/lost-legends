/* eslint-disable no-undef */
const GV_LL9_GAME_STATE_TRACKER = "gv_lg9_game_state_tracker"
const VICTORY_GAME_STATE_VALUE = 1
const DEFEAT_GAME_STATE_VALUE = 2
const GV_LL9_FOUNTAIN = "gv_ll9_fountain"
const GV_LL9_CINE_STAGE_01 = "gv_ll9_cine_stage_01"
const GV_LL9_CINE_STAGE_02 = "gv_ll9_cine_stage_02"
const GV_LL9_CINE_COUNTDOWN = "gv_ll9_cine_countdown"
const GV_LL9_REDSTONE_COUNTER = "gv_ll9_redstone_counter"
const GV_LL9_RSL_RANGE_BUFF = "gv_ll9_rsl_range_buff"
const GV_LL9_SHIELD_TOWERS_DESTROYED = "gv_ll9_shield_towers_destroyed"
const GV_LL9_SPAWNERS_WARNING_COOLDOWN = "gv_ll9_spawners_warning_cooldown"
const GV_LL9_NUMBER_OF_LAVA_COILS_DESTROYED = "gv_ll9_number_of_lava_coils_destroyed"
const GV_LL9_RSL_HAS_BEEN_PLACED = "gv_ll9_rsl_has_been_placed"
const GV_LL9_DENETHER_HAS_BEEN_USED = "gv_ll9_denether_has_been_used"
const GV_LL9_VILLAGE_CHEST_INTERACTED = "gv_ll9_village_chest_interacted"
const GV_LL9_RSL_FIRST_TIME_USE_NOTIFICATION = "gv_ll9_rsl_first_time_use_notification"
const introNisLL9 = "ll09_c01"
const audioPhasesPiglin = ["", "phase1_attack", "phase2_attack", "phase3_attack", "phase4_attack"]
const audioEntityTagPiglin = "piglin_ll9_music_entity"
const audioPhasesFountain = ["incoming", "ending", "phase0", "phase1", "phase2", "phase3"]
const audioEntityTagFountain = "ll9_music_entity"

const _BeginLL9 = () => {
    _SetupTutorialNudges()
    LISTENFOR_LocalTimer({
        snippet: "lt_ll9_intro_timer_message_buffer",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 2
    })
}

const _PlaceStagesforNIS = () => {
    const fountain = QUERY_GetEntitiesWithTags("fountain")
    OUTPUT_SpawnBuildableAtWithOffset("badger:cine_ll09_stage02", fountain, TEAM_BLUE, SOUTH, true, true, 0, 0, -190, CALLBACK_NONE)
    OUTPUT_SpawnBuildableAtWithOffset("badger:tower_piglin_arrow", fountain, TEAM_ORANGE, SOUTH, true, true, 20, 0, -190, "sbc_ll9_nis_towers_callback")
    OUTPUT_SpawnBuildableAtWithOffset("badger:tower_piglin_arrow", fountain, TEAM_ORANGE, SOUTH, true, true, -20, 0, -190, "sbc_ll9_nis_towers_callback")
}

const _CheckIfHasBothVillagesAndSpawnAI = () => {
    if (!QUERY_IsGlobalVariableSet("GV_LL9_PIGLIN_VILLAGE_ID") || !QUERY_IsGlobalVariableSet("GV_LL9_SPAWN_VILLAGE_ID")) {
        return
    }

    const piglinVillage = RandomEntity(GetAliveVillages(FACTION_NAME_ATTACK))
    const piglinVillageId = QUERY_GetVillageIDFromEntity(piglinVillage)
    const spawnVillage = RandomEntity(GetAliveVillages(CULTURE_NAME_VILLAGERS))
    const spawnVillageId = QUERY_GetVillageIDFromEntity(spawnVillage)
    OUTPUT_SetVillageSuspensionPair(piglinVillage, spawnVillage)

    const piglinVillagePos = QUERY_EXT_GetEntityPosition(piglinVillage)
    const spawnVillagePos = QUERY_EXT_GetEntityPosition(spawnVillage)

    const baseAiLocX = spawnVillagePos[0] + (piglinVillagePos[0] - spawnVillagePos[0]) / 2
    const baseAiLocZ = spawnVillagePos[2] + (piglinVillagePos[2] - spawnVillagePos[2]) / 2
    const aboveGroundLocY = 30

    // Spawn the player units A.I. between the two villages so its perception radius covers the smallest possible area
    const baseAi = OUTPUT_EXT_SpawnEntity("badger:ai_entity_mobs_ll9", baseAiLocX, aboveGroundLocY, baseAiLocZ)
    OUTPUT_SetTeam(baseAi, TEAM_BLUE)
    OUTPUT_SetOwnerVillageById(baseAi, spawnVillageId)
    OUTPUT_ControlGroupFollowAI(baseAi, baseAi)

    const piglinAiLocX = spawnVillagePos[0] + (piglinVillagePos[0] - spawnVillagePos[0]) / 1.5
    const piglinAiLocZ = spawnVillagePos[2] + (piglinVillagePos[2] - spawnVillagePos[2]) / 1.5

    //Spawn the piglin AI a little closer to the portal so it encompasses all barracks and the fountain having the smallest possible perception radius
    const piglinAi = OUTPUT_EXT_SpawnEntity("badger:ai_entity_horderunners_defend_large", piglinAiLocX, aboveGroundLocY, piglinAiLocZ)
    OUTPUT_SetTeam(piglinAi, TEAM_ORANGE)
    OUTPUT_SetOwnerVillageById(piglinAi, piglinVillageId)
    OUTPUT_ControlGroupFollowAI(piglinAi, piglinAi)
}

const _UpdateRedstoneCap = () => {
    const allPlayers = GetAllPlayers()
    const playerCount = QUERY_GetEntitiesCount(allPlayers)
    OUTPUT_SetResourceCap(RandomEntity(allPlayers), "redstone", playerCount)
}

const _DefeatLL9 = () => {
    OUTPUT_SetInvulnerable(GetAllPlayers(), true)
    LISTENFOR_CinematicFinished({
        snippet: "cf_ll9_failure_cine",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: "vil01_c09_fountain_disable"
    })
}

const _VictoryLL9 = () => {
    OUTPUT_SetInvulnerable(GetAllPlayers(), true)
    LISTENFOR_CinematicFinished({
        snippet: "cf_ll9_victory_cine",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: "hrd02_c06_attack_portaldestruction_v1"
    })
}

const _CreateLateGameRepeatedPortalSpawns = (villageId) => {
    const variationData = _GetAttackVariationData(villageId)
    for (const key in variationData.repeatedPortalSpawnsLateGame) {
        const repeatedSpawnData = variationData.repeatedPortalSpawnsLateGame[key]
        LISTENFOR_LocalTimer({
            snippet: "lt_repeated_portal_spawn_late_game",
            ownerVillageId: villageId,
            waitTime: repeatedSpawnData.rate,
            payloadString: key
        })
    }
}

const _InvulnerablePortalNotification = (portalEntity, villageId) => {
    const approachPortalTrigger = SpawnTriggerVolumeWithMultipleTagsets(portalEntity, portalEntity, "badger:spatial_trigger_generic_small", TEAM_ORANGE, villageId, true, TAGSET_PLAYER)
    LISTENFOR_SpatialPartitionEntered({
        snippet: "spe_ll9_trigger_portal_notification",
        ownerVillageId: villageId,
        triggerEntity: approachPortalTrigger,
        payloadEntities: portalEntity
    })
}

const _SetupTutorialNudges = () => {
    LISTENFOR_LocalTimer({
        snippet: "lt_ll9_tutorial_nudge",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 300
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_ll9_denether_complete",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["denether"]
    })
}

const _SetupTutorialNudgeForVillageChestPending = () => {
    LISTENFOR_LocalTimer({
        snippet: "lt_ll9_pending_village_chest",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 180
    })
}

//audio stinger functions
const _PlayLegend4FountainLowHealth = (entityToPlayFrom) => {
    OUTPUT_SendPositionalAudio("BAE_mus_stinger_ll4_fountain_low_health", entityToPlayFrom)
}

const _PlayLL9VictoryStinger = () => {
    PlayMusicStingerToAll("BAE_mus_stinger_ll9_win")
}

const _PlayLL9FailureStinger = () => {
    PlayMusicStingerToAll("BAE_mus_stinger_ll9_lose")
}

SNIPPET_InheritsFromGameMode("lost_legend_09", () => {
    LISTENFOR_PlayerConnected({
        snippet: "pc_load_lost_legend",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    LISTENFOR_PlayerDisconnected({
        snippet: "pd_ll9_player_disconnected",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    LISTENFOR_PlayersReady({
        snippet: "pr_legend_players_ready",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    LISTENFOR_VillageGenerated({
        snippet: "vg_ll9_piglin_base",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        factionName: FACTION_NAME_ATTACK
    })

    LISTENFOR_VillageGenerated({
        snippet: "vg_ll9_fountain",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        factionName: CULTURE_NAME_VILLAGERS
    })

    LISTENFOR_CinematicFinished({
        snippet: "cf_ll9_intro_nis_played",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: introNisLL9
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_ll9_stage01_complete",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["stage01"]
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_ll9_stage02_complete",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["stage02"]
    })

    LISTENFOR_GlobalVariableChanged({
        snippet: "gvc_ll9_cine_countdown",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        variableName: GV_LL9_CINE_COUNTDOWN
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_ll9_rsl_built",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["redStoneLauncher"]
    })

    LISTENFOR_NonPopCappedEntityDestroyed({
        snippet: "npced_ll9_rsl_destroyed",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["redStoneLauncher"],
        despawned: false
    })
})

SNIPPET_PlayerConnected("pc_load_lost_legend", (_playerEntity, _isReconnecting, _payload) => {
    Logi("A Player has connected. Granting 1 Redstone.")
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "redstone", 1, false)
    _UpdateRedstoneCap()
})

SNIPPET_PlayerDisconnected("pd_ll9_player_disconnected", (_payload) => {
    const players = GetAllPlayers()
    if (!HasEntities(players)) {
        return
    }
    if (QUERY_GetResource(RandomEntity(players), "redstone") > 0) {
        Logi("A Player has disconnected. Removing 1 Redstone.")
        OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "redstone", -1, false)
    }
    _UpdateRedstoneCap()
})

SNIPPET_PlayersReady("pr_legend_players_ready", (_entity) => {
    //Resources
    const allPlayers = GetAllPlayers()
    const playerCount = QUERY_GetEntitiesCount(allPlayers)
    OUTPUT_SetResourceCap(RandomEntity(allPlayers), "redstone", playerCount)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "redstone", playerCount, false)

    //World Spawners
    SetRoamingInvisibleSpawnersState(false)
    SetMountWorldSpawnerMapKeyValue(false)
    SetMountWorldSpawnerState(false)
    SetMobWorldSpawnersState(false)
    SetMobWorldHomesteadSpawnersState(false)
    SetMobWorldConflictSpawnersState(false)

    //Time of Day
    OUTPUT_SetTimeOfDay(TIME_NOON)
    OUTPUT_SetSkyState(SKY_STATE_SUN_MOON)
    OUTPUT_LockDayNightCycle(true)

    //Set the current Act to Act 2
    OUTPUT_SetGlobalVariable(GV_STARTED_ACT_2, 1)
    OUTPUT_SetGlobalVariable(ACTS.ACT_1A, 0)
    OUTPUT_SetGlobalVariable(GV_STARTED_ACT_1_B, 1)
    OUTPUT_SetGlobalVariable(GV_STARTED_ACT_3_A, 0)
    OUTPUT_SetGlobalVariable(GV_STARTED_ACT_3_B, 0)
    OUTPUT_SetGlobalVariable(GV_STARTED_EPILOGUE, 0)

    //Remove POI chests forcefully
    OUTPUT_DespawnEntities(QUERY_GetEntitiesWithTags("treasure_chest_interact"))

    _PlaceStagesforNIS()
    Once()
})

SNIPPET_CinematicFinished("cf_ll9_intro_nis_played", (_payload) => {
    _BeginLL9()
    Once()
})

SNIPPET_LocalTimer("lt_ll9_intro_timer_message_buffer", (_payload) => {
    OUTPUT_Announce("ll9_welcome_message", [])
    Once()
})

SNIPPET_SpawnedBuildableCallback("sbc_ll9_nis_towers_callback", (tower, _payload) => {
    OUTPUT_SetInvulnerable(tower, true)
    OUTPUT_RemoveVisualState(tower, "portal_invulnerable")
    OUTPUT_AddTag(tower, "donotattack")
})

SNIPPET_VillageGenerated("vg_ll9_piglin_base", (villageId, _payload) => {
    LISTENFOR_VillageDestroyed({
        snippet: "vg_ll9_piglin_base_destroyed",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        villageId: villageId
    })

    OUTPUT_SetGlobalVariable("GV_LL9_PIGLIN_VILLAGE_ID", villageId)
    _CheckIfHasBothVillagesAndSpawnAI()

    LISTENFOR_BuildingComplete({
        snippet: "bc_ll9_shield_towers_complete",
        ownerVillageId: villageId,
        villageId: villageId,
        includeTags: ["pigShieldTower"]
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_ll9_lava_coil_complete",
        ownerVillageId: villageId,
        villageId: villageId,
        includeTags: ["pigCrystal"]
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_ll9_piglin_portal_complete",
        ownerVillageId: villageId,
        villageId: villageId,
        includeTags: ["portal_piglin"]
    })

    LISTENFOR_BuildableSpawnerBatchSpawned({
        snippet: "bsbs_ll9_add_to_ai_group_piglin",
        ownerVillageId: villageId,
        villageId: villageId
    })

    Once()
})

SNIPPET_VillageGenerated("vg_ll9_fountain", (villageId, _payload) => {
    OUTPUT_SetFastTravelEnabled(villageId, true)

    LISTENFOR_BuildableSpawnerBatchSpawned({
        snippet: "bsbs_ll9_add_to_ai_group_player",
        ownerVillageId: villageId,
        villageId: villageId
    })

    OUTPUT_SetGlobalVariable("GV_LL9_SPAWN_VILLAGE_ID", villageId)
    _CheckIfHasBothVillagesAndSpawnAI()

    LISTENFOR_BuildingComplete({
        snippet: "bc_ll9_spawners_complete",
        ownerVillageId: villageId,
        villageId: villageId,
        includeTags: ["spawner", "barracks"]
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_ll9_fountain_complete",
        ownerVillageId: villageId,
        villageId: villageId,
        includeTags: ["fountain"]
    })
    Once()
})

SNIPPET_BuildingComplete("bc_ll9_rsl_built", (rsl, _payload) => {
    if (!QUERY_GetGlobalVariable(GV_LL9_RSL_HAS_BEEN_PLACED)) {
        IncrementGlobal(GV_LL9_RSL_HAS_BEEN_PLACED)
    }
    const isBuffGranted = QUERY_GetGlobalVariable(GV_LL9_RSL_RANGE_BUFF)
    if (isBuffGranted) {
        OUTPUT_ApplyBuff(rsl, "badger:buff_crows_nest_rsl")
    }
})

SNIPPET_BuildingComplete("bc_ll9_lava_coil_complete", (lavaCoil, payload) => {
    LISTENFOR_NonPopCappedEntityDestroyed({
        snippet: "npced_ll9_lava_coil_destroyed",
        ownerVillageId: payload.ownerVillageId,
        entities: lavaCoil
    })
})

SNIPPET_NonPopCappedEntityDestroyed("npced_ll9_lava_coil_destroyed", (_lavaCoil, payload) => {
    const portal = QUERY_GetEntitiesWithTags("portal_piglin_large")
    const numberOfLavaCoilsDestroyed = IncrementGlobal(GV_LL9_NUMBER_OF_LAVA_COILS_DESTROYED)
    SetAudioPhaseForBase(payload.ownerVillageId, audioPhasesPiglin[numberOfLavaCoilsDestroyed], audioEntityTagPiglin)
    Logi("CHANGING PIGLIN BASE EMITTER TO AUDIO PHASE " + numberOfLavaCoilsDestroyed)
    switch (numberOfLavaCoilsDestroyed) {
        case 1:
            OUTPUT_Announce("ll9_lava_coil_destroyed_1", [])
            //engineers add 5 barracks
            const engineerDeckPhase1 = DECK_Empty()
            DECK_PutOnBottomOf(BuildableCard(BUILDABLE_CARD.BARRACKS_DISRUPTOR, 2), engineerDeckPhase1)
            DECK_PutOnBottomOf(BuildableCard(BUILDABLE_CARD.BARRACKS_SIEGER, 2), engineerDeckPhase1)
            DECK_PutOnBottomOf(BuildableCard(BUILDABLE_CARD.BARRACKS_FIGHTER, 1), engineerDeckPhase1)
            DECK_MultiplyBySingle(engineerDeckPhase1, PlacementPreferenceCard(PLACEMENT_RANDOM))
            OUTPUT_AppendNamedDeck(TICKET_BUILD_DECK_NAME + payload.ownerVillageId, engineerDeckPhase1)
            break
        case 2:
            OUTPUT_Announce("ll9_lava_coil_destroyed_2", [])
            //engineers add 3 barracks + 3 pig throwers + range extender
            const engineerDeckPhase2 = DECK_Empty()
            DECK_PutOnBottomOf(BuildableCard(BUILDABLE_CARD.BARRACKS_DISRUPTOR, 1), engineerDeckPhase2)
            DECK_PutOnBottomOf(BuildableCard(BUILDABLE_CARD.BARRACKS_SIEGER, 1), engineerDeckPhase2)
            DECK_PutOnBottomOf(BuildableCard(BUILDABLE_CARD.BARRACKS_FIGHTER, 1), engineerDeckPhase2)
            DECK_PutOnBottomOf(BuildableCard(BUILDABLE_CARD.RANGE_EXTENDER, 1), engineerDeckPhase2)
            DECK_PutOnBottomOf(BuildableCard(BUILDABLE_CARD.TOWER_PIGLIN_THROWER_PIGMADILO, 1), engineerDeckPhase2)
            DECK_PutOnBottomOf(BuildableCard(BUILDABLE_CARD.TOWER_PIGLIN_THROWER_RUNT, 1), engineerDeckPhase2)
            DECK_PutOnBottomOf(BuildableCard(BUILDABLE_CARD.TOWER_PIGLIN_THROWER_WARBOAR, 1), engineerDeckPhase2)
            DECK_MultiplyBySingle(engineerDeckPhase2, PlacementPreferenceCard(PLACEMENT_RANDOM))
            OUTPUT_AppendNamedDeck(TICKET_BUILD_DECK_NAME + payload.ownerVillageId, engineerDeckPhase2)
            break
        case 3:
            OUTPUT_Announce("ll9_lava_coil_destroyed_3", [])
            //spawn hammer boss + AI
            const hammerBoss = SpawnEntitiesAt(portal, "badger:piglin_hammer_boss", 1, TEAM_ORANGE, payload.ownerVillageId, undefined)
            const controlGroupEntity = GetEntitiesWithTagsAndVillage(["attackDefendAi"], payload.ownerVillageId)
            OUTPUT_AssignToControlGroup(hammerBoss, controlGroupEntity)
            OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll9_boss_arrives", "Music")
            break
        case 4:
            OUTPUT_Announce("ll9_lava_coil_destroyed_4", [])
            //Upgrade all spawners and start pouring from portal
            _CreateLateGameRepeatedPortalSpawns(payload.ownerVillageId)
            const allSpawners = QUERY_GetEntitiesWithTagFilter("spawner", "piglin")
            OUTPUT_SetBarracksBatchSize(allSpawners, 3)
            OUTPUT_SetBarracksSpawnRate(allSpawners, 10)
            break
        default:
            throw new Error("Unexpected number of lava coils destroyed: " + numberOfLavaCoilsDestroyed)
    }
})

SNIPPET_BuildingComplete("bc_ll9_shield_towers_complete", (shieldTower, payload) => {
    LISTENFOR_NonPopCappedEntityDestroyed({
        snippet: "npced_ll9_shieldTower_destroyed",
        ownerVillageId: payload.ownerVillageId,
        entities: shieldTower
    })
})

SNIPPET_NonPopCappedEntityDestroyed("npced_ll9_shieldTower_destroyed", (_shieldTower, _payload) => {
    const allSpawners = QUERY_GetEntitiesWithTagFilter("spawner", "piglin")
    const numberOfShieldTowersDestroyed = IncrementGlobal(GV_LL9_SHIELD_TOWERS_DESTROYED)
    switch (numberOfShieldTowersDestroyed) {
        case 1:
            OUTPUT_Announce("ll9_buff_batch_size_2", [])
            Logi("BATCH SIZE INCREASED TO 2")
            OUTPUT_SetBarracksBatchSize(allSpawners, 2)
            break
        case 2:
            OUTPUT_Announce("ll9_buff_rsl_range", [])
            Logi("REDSTONE LAUNCHER RANGE BUFF GIVEN")
            IncrementGlobal(GV_LL9_RSL_RANGE_BUFF)
            const redstoneLauncher = QUERY_GetEntitiesWithTags("redstoneLauncher")
            if (HasEntities(redstoneLauncher)) {
                OUTPUT_ApplyBuff(redstoneLauncher, "badger:buff_crows_nest_rsl")
            }
            break
        case 3:
            OUTPUT_Announce("ll9_buff_spawn_rate_upgraded", [])
            Logi("SPAWNER RATE DOUBLED")
            OUTPUT_SetBarracksSpawnRate(allSpawners, 10)
            break
        case 4:
            OUTPUT_Announce("ll9_buff_batch_size_3", [])
            Logi("BATCH SIZE INCREASED TO 3")
            OUTPUT_SetBarracksBatchSize(allSpawners, 3)
            break
        default:
            throw new Error("Unexpected number of shield towers destroyed: " + numberOfShieldTowersDestroyed)
    }
})

SNIPPET_BuildingComplete("bc_ll9_spawners_complete", (spawner, payload) => {
    LISTENFOR_HealthChanged({
        snippet: "hc_spawners_under_attack",
        ownerVillageId: payload.ownerVillageId,
        entities: spawner,
        normalizedThreshold: 1,
        triggerMode: HEALTH_TRIGGER_MODE.BELOW,
        direction: HEALTH_DIRECTION.DAMAGE
    })
})

SNIPPET_HealthChanged("hc_spawners_under_attack", (_spawner, _currentHealth, _previousHealth, payload) => {
    if (QUERY_GetGlobalVariable(GV_LL9_SPAWNERS_WARNING_COOLDOWN) === 1 || QUERY_GetGlobalVariable(GV_LL9_GAME_STATE_TRACKER) !== 0) {
        return
    }
    OUTPUT_SetGlobalVariable(GV_LL9_SPAWNERS_WARNING_COOLDOWN, 1)
    OUTPUT_Announce("ll9_spawners_under_attack", [])
    PlayMusicStingerToAll("BAE_mus_stinger_village_attack_occupied")

    LISTENFOR_LocalTimer({
        snippet: "lt_ll9_spawners_under_attack_recursive",
        ownerVillageId: payload.ownerVillageId,
        waitTime: 60
    })
})

SNIPPET_LocalTimer("lt_ll9_spawners_under_attack_recursive", (_payload) => {
    OUTPUT_SetGlobalVariable(GV_LL9_SPAWNERS_WARNING_COOLDOWN, 0)
})

SNIPPET_BuildingComplete("bc_ll9_fountain_complete", (fountain, payload) => {
    LISTENFOR_EntityDisabled({
        snippet: "ed_ll9_fountain_disabled",
        ownerVillageId: payload.ownerVillageId,
        villageId: payload.ownerVillageId,
        disabledEntity: fountain
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_ll9_fountain_65p_hp",
        ownerVillageId: payload.ownerVillageId,
        entities: fountain,
        normalizedThreshold: 0.65,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_ll9_fountain_35p_hp",
        ownerVillageId: payload.ownerVillageId,
        entities: fountain,
        normalizedThreshold: 0.35,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })

    LISTENFOR_PlayerInteracted({
        snippet: "pi_ll9_village_chest_interacted",
        ownerVillageId: payload.ownerVillageId,
        includeTags: ["village_treasure_chest_interact"]
    })

    const villageChest = QUERY_GetEntitiesWithTags(["village_treasure_chest_interact"])
    OUTPUT_SetInteractionState(villageChest, false)
    OUTPUT_AddVisualState(villageChest, "open_chest")

    OUTPUT_SetGlobalVariable(GV_LL9_FOUNTAIN, fountain)
    IncrementGlobal(GV_LL9_CINE_COUNTDOWN)

    SpawnEntitiesAt(fountain, "badger:music_combat_ll9_village", 1, TEAM_BLUE, payload.ownerVillageId)
    SetAudioPhaseForBase(payload.ownerVillageId, audioPhasesFountain[2], audioEntityTagFountain)
    Logi("Fountain Music Emitter Spawned")
    Logi("CHANGING FOUNTAIN EMITTER TO AUDIO PHASE 0")

    Once()
})

SNIPPET_BuildingComplete("bc_ll9_piglin_portal_complete", (portalEntity, payload) => {
    _InvulnerablePortalNotification(portalEntity, payload.ownerVillageId)
})

SNIPPET_BuildingComplete("bc_ll9_stage01_complete", (stage, _payload) => {
    Logi("STAGE 01 PLACED")
    OUTPUT_SetGlobalVariable(GV_LL9_CINE_STAGE_01, stage)
    IncrementGlobal(GV_LL9_CINE_COUNTDOWN)
    Once()
})

SNIPPET_BuildingComplete("bc_ll9_stage02_complete", (stage, _payload) => {
    Logi("STAGE 02 PLACED")
    OUTPUT_SetGlobalVariable(GV_LL9_CINE_STAGE_02, stage)
    IncrementGlobal(GV_LL9_CINE_COUNTDOWN)
    Once()
})

SNIPPET_GlobalVariableChanged("gvc_ll9_cine_countdown", (_oldValue, newValue, _payload) => {
    if (newValue === 3) {
        OUTPUT_TriggerCinematic(introNisLL9, [QUERY_GetGlobalVariable(GV_LL9_CINE_STAGE_01), QUERY_GetGlobalVariable(GV_LL9_CINE_STAGE_02), QUERY_GetGlobalVariable(GV_LL9_FOUNTAIN)])
        Once()
    }
})

SNIPPET_NonPopCappedEntityDestroyed("npced_ll9_rsl_destroyed", (_entity, _payload) => {
    const villageChest = QUERY_GetEntitiesWithTags(["village_treasure_chest_interact"])
    if (!HasEntities(villageChest)) {
        return
    }
    OUTPUT_SetInteractionState(villageChest, true)
    OUTPUT_RemoveVisualState(villageChest, "open_chest")
    SpawnEntitiesAt(villageChest, "badger:fx_attractor_onbording", 1, TEAM_BLUE)
    IncrementGlobal(GV_LL9_REDSTONE_COUNTER)
    OUTPUT_Announce("ll9_rsl_destroyed", [])
    _SetupTutorialNudgeForVillageChestPending()
})

SNIPPET_PlayerInteracted("pi_ll9_village_chest_interacted", (_player, chest, _payload) => {
    const destroyedRedstoneLaunchersCounter = QUERY_GetGlobalVariable(GV_LL9_REDSTONE_COUNTER)
    _UpdateRedstoneCap()
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "redstone", destroyedRedstoneLaunchersCounter, false)
    OUTPUT_DespawnEntities(QUERY_GetEntitiesWithTags("attractorOnboarding"))
    OUTPUT_AddVisualState(chest, "open_chest")
    OUTPUT_SetInteractionState(chest, false)
    OUTPUT_Announce("ll9_redstone_replenished", [])
    OUTPUT_SetGlobalVariable(GV_LL9_REDSTONE_COUNTER, 0)
    OUTPUT_SetGlobalVariable(GV_LL9_VILLAGE_CHEST_INTERACTED, 1)
})

SNIPPET_HealthChanged("hc_ll9_fountain_65p_hp", (fountain, _currentHealth, _previousHealth, payload) => {
    _PlayLegend4FountainLowHealth(fountain)
    SetAudioPhaseForBase(payload.ownerVillageId, audioPhasesFountain[3], audioEntityTagFountain)
    Logi("CHANGING FOUNTAIN EMITTER TO AUDIO PHASE 1")
    Once()
})

SNIPPET_HealthChanged("hc_ll9_fountain_35p_hp", (fountain, _currentHealth, _previousHealth, payload) => {
    _PlayLegend4FountainLowHealth(fountain)
    SetAudioPhaseForBase(payload.ownerVillageId, audioPhasesFountain[4], audioEntityTagFountain)
    Logi("CHANGING FOUNTAIN EMITTER TO AUDIO PHASE 2")
    Once()
})

SNIPPET_EntityDisabled("ed_ll9_fountain_disabled", (fountain, _payload) => {
    OUTPUT_SetGlobalVariable(GV_LL9_GAME_STATE_TRACKER, DEFEAT_GAME_STATE_VALUE)
    _DefeatLL9()
    OUTPUT_DestroyEntities(QUERY_GetEntitiesWithTagFilter("spawner", "piglin"))
    OUTPUT_AddTag(fountain, "gather")
})

SNIPPET_BuildableSpawnerBatchSpawned("bsbs_ll9_add_to_ai_group_player", (_buildableSpawner, spawnedEntities, payload) => {
    const controlGroupEntity = GetEntitiesWithTagsAndVillage(["pvpPracticeAiCtrl"], payload.ownerVillageId)
    OUTPUT_AssignToControlGroup(spawnedEntities, controlGroupEntity)
    OUTPUT_AddTag(spawnedEntities, "aiAssigned")
})

SNIPPET_BuildableSpawnerBatchSpawned("bsbs_ll9_add_to_ai_group_piglin", (_buildableSpawner, spawnedEntities, payload) => {
    const controlGroupEntity = GetEntitiesWithTagsAndVillage(["attackDefendAi"], payload.ownerVillageId)
    OUTPUT_AssignToControlGroup(spawnedEntities, controlGroupEntity)
    OUTPUT_AddTag(spawnedEntities, "aiAssigned")
})

SNIPPET_VillageDestroyed("vg_ll9_piglin_base_destroyed", (_villageId, _payload) => {
    OUTPUT_SetGlobalVariable(GV_LL9_GAME_STATE_TRACKER, VICTORY_GAME_STATE_VALUE)
    _VictoryLL9()
    Once()
})

SNIPPET_SpatialPartitionEntered("spe_ll9_trigger_portal_notification", (_tv, _player, _payload) => {
    const lavaCoils = QUERY_GetEntitiesWithTags("pigCrystal")
    if (!QUERY_GetEntitiesCount(lavaCoils)) {
        Once()
        return
    }

    OUTPUT_Announce("ll9_invulnerable_portal_nudge", [])
    Once()
})

SNIPPET_CinematicFinished("cf_ll9_victory_cine", (_payload) => {
    LISTENFOR_LocalTimer({
        snippet: "lt_ll9_victory",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
    _PlayLL9VictoryStinger()
    OUTPUT_AnnounceInterrupt(2)
    OUTPUT_Announce("ll9_victory", [])
    Once()
})

SNIPPET_LocalTimer("lt_ll9_victory", (_payload) => {
    OUTPUT_EndMatch(TEAM_BLUE)
    Once()
})

SNIPPET_CinematicFinished("cf_ll9_failure_cine", (_payload) => {
    _PlayLL9FailureStinger()
    OUTPUT_AnnounceInterrupt(2)
    OUTPUT_Announce("ll9_failure", [])
    LISTENFOR_LocalTimer({
        snippet: "lt_ll9_failure",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
    Once()
})

SNIPPET_LocalTimer("lt_ll9_failure", (_payload) => {
    OUTPUT_EndMatch(TEAM_ORANGE)
    Once()
})

SNIPPET_LocalTimer("lt_repeated_portal_spawn_late_game", (payload) => {
    const villageId = payload.ownerVillageId
    const key = payload.string
    const villageEntities = QUERY_GetEntitiesOwnedByVillage(villageId)
    const variationData = _GetAttackVariationData(villageId)
    const repeatedSpawnData = variationData.repeatedPortalSpawnsLateGame[key]
    const portal = GetVillagePortal(payload.ownerVillageId)
    const units = FILTER_ByTagFilter(villageEntities, [GetTagForPiglinUnitType(repeatedSpawnData.unit)], [])
    if (HasEntities(portal)) {
        if (QUERY_GetEntitiesCount(units) < repeatedSpawnData.cap) {
            const newUnits = SpawnAtPortalInTheDirectionOfThePlayer(villageId, repeatedSpawnData.unit, repeatedSpawnData.batch)
            if (HasEntities(newUnits)) {
                DistributeUnitsToAI(newUnits, repeatedSpawnData.ais, attackVal.aiConfig)
            }
        }
    }

    LISTENFOR_LocalTimer({
        snippet: "lt_repeated_portal_spawn_late_game",
        ownerVillageId: villageId,
        waitTime: repeatedSpawnData.rate,
        payloadString: key
    })
})

SNIPPET_LocalTimer("lt_ll9_tutorial_nudge", (_payload) => {
    if (!QUERY_GetGlobalVariable(GV_LL9_RSL_HAS_BEEN_PLACED)) {
        OUTPUT_Announce("ll9_rsl_nudge", [])
    } else {
        Logi("Skipping RSL tutorial nudge")
    }
    if (!QUERY_GetGlobalVariable(GV_LL9_DENETHER_HAS_BEEN_USED)) {
        LISTENFOR_LocalTimer({
            snippet: "lt_ll9_tutorial_nudge_denether_delay",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            waitTime: 10
        })
    } else {
        Logi("Skipping Denether tutorial nudge")
    }
    Once()
})

SNIPPET_LocalTimer("lt_ll9_tutorial_nudge_denether_delay", () => {
    TriggerTutorialForSpecificPlayers(GetAllPlayers(), "player_cleared_nether", "", false, false, false)
    Once()
})

SNIPPET_LocalTimer("lt_ll9_pending_village_chest", (_payload) => {
    if (!QUERY_GetGlobalVariable(GV_LL9_VILLAGE_CHEST_INTERACTED)) {
        OUTPUT_Announce("ll9_village_chest_pending", [])
    }
    Once()
})

SNIPPET_BuildingComplete("bc_ll9_denether_complete", (_buildingEntity, _payload) => {
    if (!QUERY_GetGlobalVariable(GV_LL9_DENETHER_HAS_BEEN_USED)) {
        IncrementGlobal(GV_LL9_DENETHER_HAS_BEEN_USED)
    }
    Once()
})
