const GV_LL8_GAME_STATE_TRACKER = "GV_LL8_GAME_STATE_TRACKER"
const GV_LL8_CURRENT_LIVES = "GV_LL8_CURRENT_LIVES"
const GV_LL8_PLAYER_INDIVIDUAL_RESPAWNS = "GV_LL8_PLAYER_INDIVIDUAL_RESPAWNS"
const GV_LL8_BUILT_FINISH_BUTTON = "GV_LL8_BUILT_FINISH_BUTTON"
const GV_LL8_WAVE_ACTIVE = "GV_LL8_WAVE_ACTIVE"
const GV_LL8_CHEST_STATUS = "GV_LL8_CHEST_STATUS"
const GV_LL8_BUFF_PICKED = "GV_LL8_BUFF_PICKED"
const GV_LL8_PIGLINS_LEFT = "GV_LL8_PIGLINS_LEFT"
const GV_LL8_PIGLIN_COUNTER_FINISHED = "GV_LL8_PIGLIN_COUNTER_FINISHED"
const victoryGameStateValue = 1
const defeatGameStateValue = 2
const StartingLives = 3
const WavesToCompleteToWin = 10
const RespawnInvincibilityTime = 12

const ll8Opening = "ll08_c01"
const ll8Val = {
    audioEntityTag: "ll8_music_entity",
    audioPhaseArray: ["default"]
}

SNIPPET_InheritsFromGameMode("lost_legend_08", () => {
    //Before doing anything, make sure this snippet inherits from your game mode :)
    // This is where you would create your starting listeners (VillageGenerated, PlayersReady...etc)

    LISTENFOR_PlayerConnected({
        snippet: "pc_load_lost_legend",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    LISTENFOR_PlayersReady({
        snippet: "pr_legend_players_ready",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    LISTENFOR_EntitySpawned({
        snippet: "es_player_spawn",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["player"]
    })

    LISTENFOR_EntitySpawned({
        snippet: "es_mount_spawn",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["cavalry"],
        excludeTags: ["mob"]
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_exit_chest_audio_emitter",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["ll8_chest_exit"],
        excludeTags: []
    })
})

SNIPPET_BuildingComplete("bc_exit_chest_audio_emitter", (buildingEntity, _payload) => {
    //audio emitter hookup
    const villageId = QUERY_GetVillageIDFromEntity(buildingEntity)
    const villageEntity = GetVillageEntityFromID(villageId)
    SpawnEntitiesAt(villageEntity, "badger:music_combat_ll8", 1, TEAM_ORANGE, villageId)
    SetAudioPhaseForBase(villageId, ll8Val.audioPhaseArray[0], ll8Val.audioEntityTag)
    Logi("==================AUDIO PHASE ARRAY " + ll8Val.audioPhaseArray[0] + " " + ll8Val.audioEntityTag + "==================")
})

SNIPPET_EntitySpawned("es_mount_spawn", (entity) => {
    Logv("mount respawned")
    // Need to regrant all buffs now that the mount has died, with a delay so that we have a position component
    LISTENFOR_LocalTimer({
        snippet: "lt_grant_buffs_on_respawn_mount",
        waitTime: 6,
        payloadEntities: entity,
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })
})

SNIPPET_EntitySpawned("es_player_spawn", (entity) => {
    const playerId = QUERY_GetUserId(entity)
    const currentNumOfRespawns = GetPlayerVariable(playerId, GV_LL8_PLAYER_INDIVIDUAL_RESPAWNS) + 1
    SetPlayerVariable(playerId, GV_LL8_PLAYER_INDIVIDUAL_RESPAWNS, currentNumOfRespawns)
    if (currentNumOfRespawns <= 1) {
        // First spawn of that player, make sure to give them any buffs already granted to other players
        RegrantAllBuffs(entity, false)
        return
    }

    Logv("Player died!")
    if (QUERY_GetGlobalVariable(GV_LL8_CURRENT_LIVES) > 0) {
        const currentLives = DecrementGlobal(GV_LL8_CURRENT_LIVES)
        OUTPUT_FlashLivesCounter(TEAM_BLUE, 10)
        OUTPUT_SendGlobalEventToAll(currentLives === 1 ? "BAE_ll8_livecounter_lastlive" : "BAE_ll8_livecounter_decrease", "Music")

        if (currentLives <= 0) {
            _PlayerKilledAtNoLives()
        } else {
            // We want to give the player some "invincibility frames" after they respawn, in case they respawn in a pile of piglins
            OUTPUT_SetInvulnerable(entity, true)
            LISTENFOR_LocalTimer({
                snippet: "lt_player_invincibility_respawn",
                waitTime: RespawnInvincibilityTime,
                payloadEntities: entity,
                ownerVillageId: OWNER_VILLAGE_OPT_OUT
            })
            // Need to regrant all buffs now that the player has died, with a delay so that we have a position component
            LISTENFOR_LocalTimer({
                snippet: "lt_grant_buffs_on_respawn_player",
                waitTime: 6,
                payloadEntities: entity,
                ownerVillageId: OWNER_VILLAGE_OPT_OUT
            })
        }
    }
})

SNIPPET_LocalTimer("lt_grant_buffs_on_respawn_mount", (payload) => {
    RegrantAllBuffs(payload.entities, true)
})

SNIPPET_LocalTimer("lt_grant_buffs_on_respawn_player", (payload) => {
    RegrantAllBuffs(payload.entities, false)
    const playerId = QUERY_GetUserId(payload.entities)
    const currentNumOfRespawns = GetPlayerVariable(playerId, GV_LL8_PLAYER_INDIVIDUAL_RESPAWNS)
    if (currentNumOfRespawns === 2) {
        OUTPUT_AnnounceInterruptPlayer(6, payload.entities)
        OUTPUT_AnnouncePlayer("after_first_death", [], payload.entities)
        LISTENFOR_LocalTimer({
            snippet: "lt_retrigger_wave_message",
            waitTime: 11,
            payloadEntities: payload.entities,
            ownerVillageId: OWNER_VILLAGE_OPT_OUT
        })
    }
})

SNIPPET_LocalTimer("lt_retrigger_wave_message", (payload) => {
    OUTPUT_AnnouncePlayer("l8_waveCounter", [String(CurrentWave())], payload.entities)
})

SNIPPET_LocalTimer("lt_player_invincibility_respawn", (payload) => {
    OUTPUT_SetInvulnerable(payload.entities, false)
})

const MainVillageId = () => {
    return QUERY_GetGlobalVariable("gv_lg8_central_village_id")
}

SNIPPET_PlayerConnected("pc_load_lost_legend", (playerEntity, _isReconnecting, _payload) => {
    OUTPUT_UpdateHUDVisibility("hud_compass", true)
    if (CurrentWave() > WavesToCompleteToWin) {
        OUTPUT_SendGlobalEventToPlayers("BAE_ll8_saved_game_load_endless", "Music", playerEntity)
    }
})

SNIPPET_PlayersReady("pr_legend_players_ready_victory", (_entity) => {
    _Victory()
    Once()
})

SNIPPET_PlayersReady("pr_legend_players_ready_defeat", (_entity) => {
    _Defeat()
    Once()
})

const StartNextWave = () => {
    const villageId = MainVillageId()
    const newWave = IncrementWave(villageId)
    if (newWave === 11) {
        OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll8_endless_mode_start", "Music")
    }
    LISTENFOR_LocalTimer({
        snippet: "lt_lg8_wave_start",
        ownerVillageId: villageId,
        waitTime: 10
    })
}

const FirstWave = () => {
    OUTPUT_SetLivesCounter(StartingLives, TEAM_BLUE, true)
    OUTPUT_SetGlobalVariable(GV_LL8_CURRENT_LIVES, StartingLives)

    SetupWave()
    LISTENFOR_LocalTimer({
        snippet: "lt_lg8_wave_start",
        ownerVillageId: MainVillageId(),
        waitTime: 10
    })
}

SNIPPET_GlobalVariableChanged("gvc_wave_active", (_oldValue, newValue, _payload) => {
    const chests = QUERY_GetEntitiesWithTags("stats_chest")
    ForEachEntities(chests, (chestEntity) => {
        if (newValue) {
            OUTPUT_SetOverrideForCompassMaxRange(chestEntity, 0)
        } else {
            OUTPUT_SetOverrideForCompassMaxRange(chestEntity, 1000)
        }
    })
})

SNIPPET_LocalTimer("lt_lg8_wave_start", (payload) => {
    Logi("=================WAVE STARTING================")
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll8_wave_start", "Music")
    OUTPUT_AnnounceInterrupt(6)
    OUTPUT_Announce("l8_waveCounter", [String(CurrentWave())])

    let targetEntities = GetEntitiesWithTagsAndVillage(["NextWaveTarget"], payload.ownerVillageId)
    const northTarget = RandomEntity(targetEntities)
    OUTPUT_AddTag(northTarget, "NorthPiglins")
    targetEntities = OPER_Difference(targetEntities, northTarget)
    const southTarget = RandomEntity(targetEntities)
    OUTPUT_AddTag(southTarget, "SouthPiglins")
    targetEntities = OPER_Difference(targetEntities, southTarget)
    const westTarget = RandomEntity(targetEntities)
    OUTPUT_AddTag(westTarget, "WestPiglins")
    targetEntities = OPER_Difference(targetEntities, westTarget)

    const targets = OPER_Union(northTarget, OPER_Union(southTarget, westTarget))

    const feID = FOREACH_RippleOut(targets, RandomEntity(targets), 500, 10)
    LISTENFOR_ForEachEntity({
        snippet: "fee_activate_next_wave_spawns",
        ownerVillageId: payload.ownerVillageId,
        id: feID
    })
})

const PickSingleNewSpawnTarget = (villageId) => {
    Logi("New mid-wave spawn target picked!")
    const targetEntities = GetEntitiesWithTagsAndVillage(["NextWaveTarget"], villageId)
    const targetEntity = RandomEntity(targetEntities)
    const possibleSources = ["NorthPiglins", "SouthPiglins", "WestPiglins"]
    OUTPUT_RemoveTag(targetEntity, "NextWaveTarget")
    OUTPUT_AddTag(targetEntity, "WaveTarget")
    OUTPUT_AddTag(targetEntity, possibleSources[QUERY_RandomNumber(0, possibleSources.length - 1)])
}

SNIPPET_ForEachEntity("fee_activate_next_wave_spawns", (entity, _payload) => {
    OUTPUT_RemoveTag(entity, "NextWaveTarget")
    OUTPUT_AddTag(entity, "WaveTarget")
})

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const PiglinWaveSpawned = (piglins) => {
    if (HasEntities(piglins)) {
        AssignEntitiesToAI(MainVillageId(), piglins, { controllerTag: "arenaAi" })
    }
}

SNIPPET_PlayersReady("pr_legend_players_ready", (_entity) => {
    //NIS
    const cinestage1 = QUERY_GetEntitiesWithTags(["cine", "stage01"])
    OUTPUT_TriggerCinematic(ll8Opening, [cinestage1])

    LISTENFOR_CinematicFinished({
        snippet: "cf_start_waves",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: ll8Opening
    })

    LISTENFOR_GlobalVariableChanged({
        snippet: "gvc_wave_active",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        variableName: GV_LL8_WAVE_ACTIVE
    })

    //Resources
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "wood", 200, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "stone", 200, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "iron", 200, false)
    // OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "gold", 200, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "coal", 200, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "diamond", 200, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "redstone", 200, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "emerald", 200, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "piglin_key", 200, false)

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

    // The first wave starts immediately
    OUTPUT_SetGlobalVariable(GV_LL8_WAVE_ACTIVE, 1)

    InitializeLegendStatSystem()
    InitializeLegendStatRewards()
    IntializeWaveManager()

    LockAllChests()

    Once()
})

SNIPPET_CinematicFinished("cf_start_waves", (_payload) => {
    OUTPUT_Announce("l8_instructions", [])
    FirstWave()
})

const _Victory = () => {
    OUTPUT_SetInvulnerable(GetPlayers(), true)
    OUTPUT_Announce("lost_legend_08_victory", [])

    OUTPUT_SetGlobalVariable(GV_LL8_GAME_STATE_TRACKER, victoryGameStateValue)
    // insert defeat logic here
    LISTENFOR_LocalTimer({
        snippet: "lt_ll08_win",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
}

const _PlayerKilledAtNoLives = () => {
    OUTPUT_SetInvulnerable(GetPlayers(), true)
    // Once a player dies it takes a while for them to respawn
    _Defeat()
}

const _Defeat = () => {
    OUTPUT_SetInvulnerable(GetPlayers(), true)

    const gameState = QUERY_GetGlobalVariable(GV_LL8_GAME_STATE_TRACKER)
    // If the player died in this wave, but completed the minimum wave count for completion, show the win screen
    if (gameState === victoryGameStateValue) {
        OUTPUT_Announce("lost_legend_08_soft_failure", [String(CurrentWave())])
        LISTENFOR_LocalTimer({
            snippet: "lt_ll08_win",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            waitTime: 10
        })
        return
    }
    OUTPUT_Announce("lost_legend_08_fail", [])

    OUTPUT_SetGlobalVariable(GV_LL8_GAME_STATE_TRACKER, defeatGameStateValue)
    // insert defeat logic here
    LISTENFOR_LocalTimer({
        snippet: "lt_ll08_fail",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
}

SNIPPET_LocalTimer("lt_ll08_fail", (_payload) => {
    OUTPUT_EndMatch("piglin_team")
})

SNIPPET_LocalTimer("lt_ll08_win", (_payload) => {
    OUTPUT_EndMatch("team_two")
})

SNIPPET_InvasionDestroyEntitiesObjective("lwms_wave_piglin_counter", (villageId, _destroyedEntity, remainingPiglins) => {
    const groupsSpawnedInWave = QUERY_GetGlobalVariable(GV_GROUPS_SPAWNED_IN_WAVE)
    const currentComposition = GetRandomCompositionForCurrentWave()

    // Ensure we've both removed all the piglins and have finished all the spawns
    if (currentComposition.spawns.length <= groupsSpawnedInWave && remainingPiglins <= 0) {
        if (DoOnce(GV_LL8_PIGLIN_COUNTER_FINISHED)) {
            LISTENFOR_LocalTimer({
                snippet: "lwms_remaining_piglins_countdown",
                ownerVillageId: villageId,
                waitTime: 3
            })
        }
    }
})

SNIPPET_LocalTimer("lwms_remaining_piglins_countdown", (payload) => {
    OUTPUT_SetGlobalVariable(GV_LL8_WAVE_ACTIVE, 0)
    OUTPUT_SetGlobalVariable(GV_LL8_PIGLIN_COUNTER_FINISHED, 0)

    // Reset various GVs to 0 for the next wave
    OUTPUT_SetGlobalVariable(GV_GROUPS_SPAWNED_IN_WAVE, 0)
    OUTPUT_SetGlobalVariable(GV_TIER3_UNITS_IN_WAVE, 0)
    OUTPUT_SetGlobalVariable(GV_STRUCTURES_BUILT_IN_WAVE, 0)
    OUTPUT_SetGlobalVariable(GV_LEFTOVER_MID_WAVE_SPAWNS, 0)

    const currentWave = CurrentWave()
    const remaining = QUERY_GetEntitiesWithTagFilter([_ManagedUnitTag], ["donotattack"])
    if (HasEntities(remaining)) {
        OUTPUT_DamageEntities(remaining, 9999)
    }
    const remainingStructures = QUERY_GetEntitiesWithTagFilter(["buildable", "piglin"], ["donotattack"])
    if (HasEntities(remainingStructures)) {
        OUTPUT_DestroyEntities(remainingStructures)
    }
    OUTPUT_RemoveDestroyEntitiesObjective(payload.ownerVillageId)

    OUTPUT_SetObjectiveHealthBarVisible(QUERY_GetEntitiesWithTagFilter("ll8_chest_combat", []), false)
    _onWaveFinished(currentWave)

    OUTPUT_AnnounceInterrupt(6)
    RollLegendStatRewards()
    UnlockAllChests()
})

const _onWaveFinished = (currentWave) => {
    if (currentWave === 1) {
        OUTPUT_Announce("first_wave_defeated", [])
        OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll8_wave_end", "Music")
        LISTENFOR_LocalTimer({
            snippet: "lt_first_wave_defeated_pick_buffs",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            waitTime: 2
        })
    } else if (currentWave >= WavesToCompleteToWin && QUERY_GetGlobalVariable(GV_LL8_BUILT_FINISH_BUTTON) === 0) {
        OUTPUT_SetGlobalVariable(GV_LL8_BUILT_FINISH_BUTTON, 1)
        AddFinishButton()
        OUTPUT_SetGlobalVariable(GV_LL8_GAME_STATE_TRACKER, victoryGameStateValue)
        OUTPUT_Announce("lost_legend_08_reached_completion_wave", [])
        OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll8_wave_10_complete", "Music")
    } else {
        OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll8_wave_end", "Music")
        OUTPUT_Announce("pick_first_buff", [])
    }
}

SNIPPET_LocalTimer("lt_first_wave_defeated_pick_buffs", (_payload) => {
    OUTPUT_Announce("pick_first_buff", [])
})
