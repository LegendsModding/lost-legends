const LL3_ONE_MINUTE_IN_SECONDS = 60.0

const GV_LL3_GAME_STATE_TRACKER = "gv_game_state_tracker"
const VICTORY_GAME_STATE_VALUE = 1
const DEFEAT_GAME_STATE_VALUE = 2
const LLAMAS_PER_CAGE = 4
const GV_LL3_PLAYER_HAS_LURED_LLAMAS = "gv_ll3_player_has_lured_llamas"
const GV_LL3_PLAYER_HAS_DAMAGED_LAVA_COIL = "gv_player_has_damaged_lava_coil"
const TIME_TO_LURE_NUDGE = 120
const NUM_OF_CAGES_IN_BASE = "gv_num_of_cages_base"
const WORLD_SPAWNERS_DISABLED_FOR_BASE = "gv_world_spawners_disabled_for_base"

const announcements = {
    victory: "lost_legend_03_victory",
    defeat: "lost_legend_03_fail",
    remainingBases: "lost_legend_03_remaining_bases_plural",
    remainingBasesSingle: "lost_legend_03_remaining_bases_single",
    lureTutorial: "lost_legend_03_lure",
    lavaCoilTutorial: "lost_legend_03_lava_coil"
}
SNIPPET_InheritsFromGameMode("lost_legend_03", () => {
    LISTENFOR_VillageGenerated({
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        snippet: "new_defend_village_spawn_piglins",
        factionName: FACTION_NAME_DEFEND
    })

    LISTENFOR_PlayerConnected({
        snippet: "ll3_player_connected",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    LISTENFOR_PlayersReady({
        snippet: "pr_lost_legend_3_players_ready",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    LISTENFOR_InfluenceLureChanged({
        snippet: "ilc_ll3_player_lured_llamas",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["mob", "luredirect", "llama"],
        excludeTags: []
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_player_damaged_lava_coil",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        normalizedThreshold: 0.99,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE,
        includeTags: ["pigCrystal"]
    })

    LISTENFOR_ExternalEvent({
        snippet: "ll3_debug_extra_time",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        eventName: "ll3_extra_time"
    })

    LISTENFOR_PlayerConnected({
        snippet: "pc_load_lost_legend_3_stinger_setup",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })
})

SNIPPET_PlayerConnected("pc_load_lost_legend_3_stinger_setup", (_playerEntity, _isReconnecting, _payload) => {
    LISTENFOR_PlayerConnected({
        snippet: "pc_load_lost_legend_3_stinger",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    Once()
})

SNIPPET_PlayerConnected("pc_load_lost_legend_3_stinger", (_playerEntity, _isReconnecting, _payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ll03_saved_game_load", "Music")
})

SNIPPET_InfluenceLureChanged("ilc_ll3_player_lured_llamas", (_entity, wasStarted, _payload) => {
    Logi("ilc_ll3_player_lured_llamas = " + wasStarted)
    IncrementGlobal(GV_LL3_PLAYER_HAS_LURED_LLAMAS)
    Once()
})

SNIPPET_HealthChanged("hc_player_damaged_lava_coil", (_entity) => {
    Logi("### hc_player_damaged_lava_coil ###")
    IncrementGlobal(GV_LL3_PLAYER_HAS_DAMAGED_LAVA_COIL)
    Once()
})

SNIPPET_ExternalEvent("ll3_debug_extra_time", (_variant, _payload) => {
    OUTPUT_SetNamedTimer("lost_legend_03_global_timer", 11 * LL3_ONE_MINUTE_IN_SECONDS)
})

SNIPPET_PlayerConnected("ll3_player_connected", (_playerEntity, _isReconnecting, _payload) => {
    const gameState = QUERY_GetGlobalVariable(GV_LL3_GAME_STATE_TRACKER)
    if (gameState === VICTORY_GAME_STATE_VALUE) {
        LISTENFOR_PlayersReady({
            snippet: "pr_players_ready_for_victory",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT
        })
        return
    } else if (gameState === DEFEAT_GAME_STATE_VALUE) {
        LISTENFOR_PlayersReady({
            snippet: "pr_players_ready_for_defeat",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT
        })
        return
    }
})

SNIPPET_PlayersReady("pr_players_ready_for_victory", (_entity) => {
    CheckForVictory()
    Once()
})

SNIPPET_PlayersReady("pr_players_ready_for_defeat", (_entity) => {
    _Defeat()
    Once()
})
// When the first player connects, set the global timer for the legend
SNIPPET_PlayersReady("pr_lost_legend_3_players_ready", (_entity) => {
    OUTPUT_SetNamedTimer("lost_legend_03_global_timer", 45 * LL3_ONE_MINUTE_IN_SECONDS)
    OUTPUT_DisplayNamedTimer("lost_legend_03_global_timer", true, true)

    LISTENFOR_Timer({
        snippet: "ll3_timer_finished",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 0
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_5min_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 5 * LL3_ONE_MINUTE_IN_SECONDS // Five minutes left
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_1min_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 1 * LL3_ONE_MINUTE_IN_SECONDS // One minute left
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_15sec_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 15 // Fifteen seconds left!
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_14sec_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 14
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_13sec_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 13
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_12sec_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 12
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_11sec_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 11
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_10sec_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 10
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_9sec_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 9
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_8sec_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 8
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_7sec_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 7
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_6sec_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 6
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_5sec_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 5
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_4sec_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 4
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_3sec_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 3
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_2sec_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 2
    })

    LISTENFOR_Timer({
        snippet: "ll3_timer_almost_exhaused_1sec_marker",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "lost_legend_03_global_timer",
        threshold: 1
    })

    LISTENFOR_LocalTimer({
        snippet: "lt_ll3_lure_nudge",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: TIME_TO_LURE_NUDGE
    })

    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "wood", 1200, false)

    //World Spawners
    SetRoamingInvisibleSpawnersState(false)
    SetMountWorldSpawnerMapKeyValue(false)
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
    Once()
})

SNIPPET_LocalTimer("lt_ll3_lure_nudge", (_payload) => {
    if (DoOnce(GV_LL3_PLAYER_HAS_LURED_LLAMAS)) {
        OUTPUT_Announce(announcements.lureTutorial, [])
    }
})

SNIPPET_Timer("ll3_timer_almost_exhaused_5min_marker", (_timeLeft, _payload) => {
    OUTPUT_FlashNamedTimer("lost_legend_03_global_timer", 5)
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll3_time_5", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_1min_marker", (_timeLeft, _payload) => {
    OUTPUT_FlashNamedTimer("lost_legend_03_global_timer", 10)
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll3_time_1", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_15sec_marker", (_timeLeft, _payload) => {
    OUTPUT_FlashNamedTimer("lost_legend_03_global_timer", 15)
    OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll3_final_countdown_14", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_14sec_marker", (_timeLeft, _payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll3_final_countdown_13", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_13sec_marker", (_timeLeft, _payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll3_final_countdown_12", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_12sec_marker", (_timeLeft, _payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll3_final_countdown_11", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_11sec_marker", (_timeLeft, _payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll3_final_countdown_10", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_10sec_marker", (_timeLeft, _payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll3_final_countdown_09", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_9sec_marker", (_timeLeft, _payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll3_final_countdown_08", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_8sec_marker", (_timeLeft, _payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll3_final_countdown_07", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_7sec_marker", (_timeLeft, _payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll3_final_countdown_06", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_6sec_marker", (_timeLeft, _payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll3_final_countdown_05", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_5sec_marker", (_timeLeft, _payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll3_final_countdown_04", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_4sec_marker", (_timeLeft, _payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll3_final_countdown_03", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_3sec_marker", (_timeLeft, _payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll3_final_countdown_02", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_2sec_marker", (_timeLeft, _payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll3_final_countdown_01", "Music")
    Once()
})

SNIPPET_Timer("ll3_timer_almost_exhaused_1sec_marker", (_timeLeft, _payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll3_final_countdown_final", "Music")
    Once()
})

// If this timer is exhausted, the match is over and the Piglins have won
SNIPPET_Timer("ll3_timer_finished", (_timeLeft, _payload) => {
    _Defeat()
})

SNIPPET_BuildingComplete("ll3_caged_mobs", (buildingCompleteEG, payload) => {
    const villageId = payload.ownerVillageId

    // Avoid changing the team for the cage, as we want to avoid going into negative structure limits
    //OUTPUT_SetTeam(cage, TEAM_BLUE)

    OUTPUT_SetBarracksSpawnTypes(buildingCompleteEG, [payload.string])
    OUTPUT_SetBarracksSpawnCap(buildingCompleteEG, LLAMAS_PER_CAGE)
    OUTPUT_SetBarracksSpawnRate(buildingCompleteEG, 3)
    OUTPUT_SetBarracksBatchSize(buildingCompleteEG, LLAMAS_PER_CAGE)

    DeltaVillageVariable(villageId, NUM_OF_CAGES_IN_BASE, 1)

    //listen for units spawning
    LISTENFOR_BuildableSpawnerSpawned({
        snippet: "bss_llama_in_cages",
        ownerVillageId: villageId,
        buildableSpawner: buildingCompleteEG
    })
})

//when a unit spawns, do this
SNIPPET_BuildableSpawnerSpawned("bss_llama_in_cages", (spawner, spawnedUnit) => {
    Logi("@@@ bss_llama_in_cages @@@")
    OUTPUT_SetTeam(spawnedUnit, TEAM_BLUE)

    OUTPUT_AddTag(spawnedUnit, "donotattack")
    OUTPUT_AddTag(spawnedUnit, "caged_mob")
    OUTPUT_SetBehavior(spawnedUnit, "badger:behavior_llama_caged")
})

SNIPPET_VillageGenerated("new_defend_village_spawn_piglins", (villageId, _payload) => {
    const newPiglins = OUTPUT_SpawnEntitiesInVillage("badger:piglin_runt", 10, villageId, 30, 55)
    OUTPUT_SetTeam(newPiglins, TEAM_ORANGE)
})

// When a caged mob is freed, have it become fierce
SNIPPET_PlayerInteracted("ll3_caged_mob_freed", (playerEntity, interactedEntity, _payload) => {
    Logi("### ll3_caged_mob_freed ### ")
    const villageId = QUERY_GetVillageIDFromEntity(interactedEntity)
    const cagedMob = QUERY_GetEntitiesWithTags(["caged_mob"])
    const closestCagedMobs = FILTER_ByClosest(cagedMob, interactedEntity, LLAMAS_PER_CAGE)
    const closeCagedMobs = FILTER_ByDistance(closestCagedMobs, interactedEntity, 8)
    OUTPUT_RemoveTag(closeCagedMobs, "donotattack")
    OUTPUT_RemoveTag(closeCagedMobs, "caged_mob")
    OUTPUT_ResetBehavior(closeCagedMobs)

    OUTPUT_AddTag(interactedEntity, "cage_opened")
    OUTPUT_TriggerPresentationEvent(interactedEntity, "open_gate")
    OUTPUT_SetInteractionState(interactedEntity, false)
    DelayedDestroy(interactedEntity, 1.3, villageId)

    if (DeltaVillageVariable(villageId, NUM_OF_CAGES_IN_BASE, -1) <= 0) {
        if (GetVillageVariable(villageId, WORLD_SPAWNERS_DISABLED_FOR_BASE) === 1) {
            _activateWorldSpawnersForBase(villageId)
        }
    }


    if (GetVillageVariable(villageId, "gv_cage_repsonse_on_cooldown") === 0) {
        const villageEntities = QUERY_GetEntitiesOwnedByVillage(villageId)
        if (HasEntities(villageEntities)) {
            const piglins = FILTER_ByTagFilter(villageEntities, ["piglin", "mob"], ["portalguard"])
            if (HasEntities(piglins)) {
                const portion = Math.ceil(QUERY_GetEntitiesCount(piglins) * defendVal.const.cageResponsePercentage)
                Logi("### HasEntities(piglins) ### " + portion)
                const piglinsToSend = FILTER_RandomCount(piglins, portion)
                OUTPUT_MoveAttackEntity(piglinsToSend, playerEntity, CALLBACK_NONE)
            }
        }
        SetVillageVariable(villageId, "gv_cage_repsonse_on_cooldown", 1)
        LISTENFOR_LocalTimer({
            snippet: "lt_cage_reponse_cooldown",
            ownerVillageId: villageId,
            waitTime: 30
        })
    }
})

SNIPPET_LocalTimer("lt_cage_reponse_cooldown", (payload) => {
    Logi("~~~ lt_cage_reponse_cooldown ~~~")
    const villageId = payload.ownerVillageId
    SetVillageVariable(villageId, "gv_cage_repsonse_on_cooldown", 0)
})

SNIPPET_BuildingComplete("bc_llama_barracks_built", (spawner) => {
    OUTPUT_SetTeam(spawner, TEAM_BLUE)
    const villageId = QUERY_GetVillageIDFromEntity(spawner)
    if (GetVillageVariable(villageId, WORLD_SPAWNERS_DISABLED_FOR_BASE) === 1) {
        Logi("### bc_llama_barracks_built ARE DISABLED ###")
        OUTPUT_SetBarracksSpawnCap(spawner, 0)
        OUTPUT_SetBarracksSpawnRate(spawner, 0)
        OUTPUT_SetBarracksBatchSize(spawner, 0)
    }
    //listen for units spawning
    LISTENFOR_BuildableSpawnerSpawned({
        snippet: "bss_llama_unit_spawned",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        buildableSpawner: spawner
    })
})

//when a unit spawns, do this
SNIPPET_BuildableSpawnerSpawned("bss_llama_unit_spawned", (spawner, spawnedUnit) => {
    OUTPUT_SetTeam(spawnedUnit, TEAM_BLUE)
})


const AddLlamaSpawnersToBase = (villageId, numOfLayers = 1, numOfSpawners = 8, placementPreference = []) => {
    const llamaDeck = DECK_Empty()
    const layer = LayerOfZonesCard("addLayerOfZones", numOfLayers)
    DECK_MultiplyByMultipleRules(layer, [PlacementPreferenceCard(PLACEMENT_FAR_FROM_VILLAGE_START), ZoneTagCard("llamaSpawnerLayer")])
    const spawner = BuildableCard("spawnerAllyLlama", numOfSpawners)
    DECK_MultiplyByMultipleRules(spawner, [PlacementPreferenceCard("placeFarFromPiglin"), PlacementPreferenceCard(PLACEMENT_FAR_FROM_VILLAGE_START)])
    if (placementPreference.length > 0) {
        DECK_MultiplyByMultipleRules(layer, placementPreference)
        DECK_MultiplyByMultipleRules(spawner, placementPreference)
    }
    DECK_PutOnBottomOf(layer, llamaDeck)
    DECK_PutOnBottomOf(spawner, llamaDeck)
    OUTPUT_AppendNamedDeck(INSTANT_BUILD_DECK_NAME + villageId, llamaDeck)
}

const _activateWorldSpawnersForBase = (villageId) => {
    Logi("### _activateWorldSpawnersForBase ###")
    const villageEntities = QUERY_GetEntitiesOwnedByVillage(villageId)
    const worldSpawners = FILTER_ByTagFilter(villageEntities, ["llama_ally_spawner"], [])
    OUTPUT_SetBarracksSpawnCap(worldSpawners, 10)
    OUTPUT_SetBarracksSpawnRate(worldSpawners, 5)
    OUTPUT_SetBarracksBatchSize(worldSpawners, 2)
}

const CheckForVictory = () => {
    const piglinBases = GetAliveVillages([FACTION_NAME_OBSTACLE, FACTION_NAME_ATTACK, FACTION_NAME_DEFEND], BASE_SIZE_ALL_PORTALS_AND_BOSS)
    if (QUERY_GetEntitiesCount(piglinBases) > 0) {
        return
    }
    OUTPUT_SetGlobalVariable(GV_LL3_GAME_STATE_TRACKER, VICTORY_GAME_STATE_VALUE)
    //mandatory telemery events
    OUTPUT_PauseNamedTimer("lost_legend_03_global_timer")
    OUTPUT_TelemetryCreateServerEvent("cm_success_event", false)
    OUTPUT_TelemetryRecordEvent()
    OUTPUT_SetInvulnerable(GetPlayers(), true)
    OUTPUT_Announce(announcements.victory, [])

    //delay before final screen appears, adjust delay as needed
    LISTENFOR_LocalTimer({
        snippet: "lt_ll3_reward_announce",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
}

const _Defeat = () => {
    OUTPUT_SetInvulnerable(GetPlayers(), true)
    OUTPUT_Announce(announcements.defeat, [])

    OUTPUT_SetGlobalVariable(GV_LL3_GAME_STATE_TRACKER, DEFEAT_GAME_STATE_VALUE)

    LISTENFOR_LocalTimer({
        snippet: "lt_ll3_fail_announce",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
}

const RemainingBasesAnnouncement = () => {
    const piglinBases = GetAliveVillages([FACTION_NAME_OBSTACLE, FACTION_NAME_ATTACK, FACTION_NAME_DEFEND], BASE_SIZE_ALL_PORTALS_AND_BOSS)
    const numOfBasesRemaining = QUERY_GetEntitiesCount(piglinBases)
    if (numOfBasesRemaining === 0) {
        return
    }
    OUTPUT_AnnounceInterrupt(ONBOARDING_MESSAGE_PRIORITY)

    if (numOfBasesRemaining > 1) {
        OUTPUT_Announce(announcements.remainingBases, [String(numOfBasesRemaining)])
    } else {
        OUTPUT_Announce(announcements.remainingBasesSingle, [])
    }
}
SNIPPET_LocalTimer("lt_ll3_reward_announce", (_payload) => {
    OUTPUT_EndMatch("team_two")
})
SNIPPET_LocalTimer("lt_ll3_fail_announce", (_payload) => {
    OUTPUT_EndMatch("piglin_team")
})

const LavaCoilsNudge = () => {
    if (DoOnce(GV_LL3_PLAYER_HAS_DAMAGED_LAVA_COIL)) {
        OUTPUT_Announce(announcements.lavaCoilTutorial, [])
    }
}
