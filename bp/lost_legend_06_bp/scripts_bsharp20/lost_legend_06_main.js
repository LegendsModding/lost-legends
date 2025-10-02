const GV_LL6_OUTPOST_BUILT = "GV_LL6_OUTPOST_BUILT"
const GV_LL6_PLAYER_HAS_DAMAGED_LAVA_COIL = "GV_LL6_PLAYER_HAS_DAMAGED_LAVA_COIL"
const GV_LL6_PLAYER_HAS_BUILT_SPAWNER_IN_BASE = "GV_LL6_PLAYER_HAS_BUILT_SPAWNER_IN_BASE"
const GV_LL6_PLAYER_HAS_BUILT_BRIDGE_IN_BASE = "GV_LL6_PLAYER_HAS_BUILT_BRIDGE_IN_BASE"
const GV_LL6_PLAYER_HAS_SEEN_DEATH_WITH_WELLHOUSE_ANNOUNCE = "GV_LL6_PLAYER_HAS_SEEN_DEATH_WITH_WELLHOUSE_ANNOUNCE"

SNIPPET_InheritsFromGameMode("lost_legend_06", () => {
    //Before doing anything, make sure this snippet inherits from your game mode :)
    // This is where you would create your starting listeners (VillageGenerated, PlayersReady...etc)

    LISTENFOR_PlayerConnected({
        snippet: "pc_load_current_onboarding_announcements",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    LISTENFOR_PlayersReady({
        snippet: "pr_legend_players_ready",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })
})

SNIPPET_PlayerConnected("pc_load_current_onboarding_announcements", (playerEntity, _isReconnecting, _payload) => {
    OUTPUT_UpdateHUDVisibility("hud_compass", true)
})

// eslint-disable-next-line prettier/prettier
const resourcesToGrant = [
    ["wood", 1000],
    ["stone", 100],
    ["xp_common", 50],
    ["iron", 1],
    ["coal", 1],
    ["diamond", 1],
    ["redstone", 1],
    ["iron", -1],
    ["coal", -1],
    ["diamond", -1],
    ["redstone", -1],
    ["emerald", 20],
    ["unlock_spawner_golemcavalry"],
    ["unlock_battle_view_golemcavalry"],
    ["unlock_spawner_support"],
    ["unlock_battle_view_support"],
    ["unlock_spawner_creeper"],
    ["unlock_creeper_rally"],
    ["unlock_battle_view_creeper"],
    ["unlock_spawner_zombie"],
    ["unlock_zombie_rally"],
    ["unlock_battle_view_zombie"],
    ["unlock_spawner_skeleton"],
    ["unlock_skeleton_rally"],
    ["unlock_battle_view_skeleton"],
]

SNIPPET_PlayersReady("pr_legend_players_ready", (_payload) => {
    //Resources
    resourcesToGrant.forEach((resource) => {
        if (resource.length === 1) {
            OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, ...resource, 1, false)
        } else if (resource.length === 2) {
            OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, ...resource, false)
        } else {
            OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, ...resource)
        }
    })

    //Set the current Act to Act 2
    OUTPUT_SetGlobalVariable(GV_STARTED_ACT_2, 1)
    OUTPUT_SetGlobalVariable(ACTS.ACT_1A, 0)
    OUTPUT_SetGlobalVariable(GV_STARTED_ACT_1_B, 1)
    OUTPUT_SetGlobalVariable(GV_STARTED_ACT_3_A, 0)
    OUTPUT_SetGlobalVariable(GV_STARTED_ACT_3_B, 0)
    OUTPUT_SetGlobalVariable(GV_STARTED_EPILOGUE, 0)

    //World Spawners
    SetRoamingInvisibleSpawnersState(false)
    SetMountWorldSpawnerMapKeyValue(false)
    SetMountWorldSpawnerState(false)
    SetMobWorldSpawnersState(false)
    SetMobWorldHomesteadSpawnersState(false)
    SetMobWorldConflictSpawnersState(false)

    OUTPUT_SetGlobalVariable(LL6Data.BaseDefeatedCounter, 0)

    LISTENFOR_NonPopCappedEntityDestroyed({
        snippet: "ed_player_death",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["player"],
        despawned: false
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_outpost_built",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["outpost"]
    })

    LISTENFOR_CinematicFinished({
        snippet: "cf_ll6_intro_cinematic_finished",
        cinematicName: "ll06_c01",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    Once()
})

SNIPPET_CinematicFinished("cf_ll6_intro_cinematic_finished", (_payload) => {
    // Let the player know the details of the LL

    setupTimer()

    OUTPUT_Announce("intro_text", [])

    SetupTutorialReminders()
})

const SetupTutorialReminders = () => {
    OUTPUT_SetNamedTimer("glideReminderTimer", LL6Settings.GlideReminderTimerSeconds)
    LISTENFOR_Timer({
        snippet: "t_glide_reminder_timer",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: 0,
        timerName: "glideReminderTimer"
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_reminder_spawner_built",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["spawner"]
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_reminder_bridge_built",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["playerBridge"]
    })

    LISTENFOR_HealthChanged({
        snippet: "hc_player_health_low",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["player"],
        excludeTags: [],
        normalizedThreshold: 0.4,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })
}

SNIPPET_HealthChanged("hc_player_health_low", (player, _currentHealth, _previousHealth, _payload) => {
    Logv("hc_player_health_low")
    if (QUERY_GetGlobalVariable(GV_LL6_OUTPOST_BUILT) <= 0) {
        TriggerTutorialForSpecificPlayers(player, "outposts", "", false, false, false)
    }
    Once()
})

SNIPPET_BuildingComplete("bc_outpost_built", (_building, _payload) => {
    IncrementGlobal(GV_LL6_OUTPOST_BUILT)
})

SNIPPET_NonPopCappedEntityDestroyed("ed_player_death", (player, _payload) => {
    if (QUERY_GetGlobalVariable(GV_LL6_PLAYER_HAS_SEEN_DEATH_WITH_WELLHOUSE_ANNOUNCE) === 0) {
        LISTENFOR_LocalTimer({
            snippet: "lt_player_died_announce_wellhouse",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            waitTime: 17
        })
    }
})

SNIPPET_LocalTimer("lt_player_died_announce_wellhouse", (_payload) => {
    const outpostsBuilt = QUERY_GetGlobalVariable(GV_LL6_OUTPOST_BUILT)
    if (outpostsBuilt <= 0) {
        OUTPUT_Announce("wellhouse_reminder_on_death", [])
    } else if (DoOnce(GV_LL6_PLAYER_HAS_SEEN_DEATH_WITH_WELLHOUSE_ANNOUNCE)) {
        OUTPUT_Announce("suggestion_plan_your_attack", [])
    }
    Once()
})

SNIPPET_SpatialPartitionEntered("spe_obstacle_base_player_entered", (_triggerEntity, _count, _payload) => {
    Logv("spe_obstacle_base_player_entered")
    if (QUERY_GetGlobalVariable(GV_LL6_PLAYER_HAS_BUILT_SPAWNER_IN_BASE) <= 0) {
        if (!QUERY_IsNamedTimerActive(LL6Data.Timers.RemindPlayerBuildSpawner)) {
            Logv("starting remind player build spawner timer")
            OUTPUT_SetNamedTimer(LL6Data.Timers.RemindPlayerBuildSpawner, LL6Settings.RemindPlayerBuildSpawnerSeconds)
            LISTENFOR_Timer({
                snippet: "t_remind_player_build_spawner",
                ownerVillageId: OWNER_VILLAGE_OPT_OUT,
                threshold: 0,
                timerName: LL6Data.Timers.RemindPlayerBuildSpawner
            })
        }
    }
    if (QUERY_GetGlobalVariable(GV_LL6_PLAYER_HAS_BUILT_BRIDGE_IN_BASE) <= 0) {
        if (!QUERY_IsNamedTimerActive(LL6Data.Timers.RemindPlayerBuildBridge)) {
            Logv("starting remind player build bridge timer")
            OUTPUT_SetNamedTimer(LL6Data.Timers.RemindPlayerBuildBridge, LL6Settings.RemindPlayerBuildBridgeSeconds)
            LISTENFOR_Timer({
                snippet: "t_remind_player_build_bridge",
                ownerVillageId: OWNER_VILLAGE_OPT_OUT,
                threshold: 0,
                timerName: LL6Data.Timers.RemindPlayerBuildBridge
            })
        }
    }
})

SNIPPET_Timer("t_remind_player_build_spawner", (_timeLeft, _payload) => {
    // Only want to play this message once
    IncrementGlobal(GV_LL6_PLAYER_HAS_BUILT_SPAWNER_IN_BASE)
    OUTPUT_Announce("suggestion_make_spawner", [])
    Once()
})

SNIPPET_Timer("t_remind_player_build_bridge", (_timeLeft, _payload) => {
    // Only want to play this message once
    IncrementGlobal(GV_LL6_PLAYER_HAS_BUILT_BRIDGE_IN_BASE)
    OUTPUT_Announce("suggestion_make_bridge", [])
    Once()
})

SNIPPET_BuildingComplete("bc_reminder_spawner_built", (_entity, _payload) => {
    // If the player built the spawner and has entered the area around the base, we don't need to remind them!
    if (QUERY_IsNamedTimerActive(LL6Data.Timers.RemindPlayerBuildSpawner)) {
        IncrementGlobal(GV_LL6_PLAYER_HAS_BUILT_SPAWNER_IN_BASE)
        OUTPUT_DeleteNamedTimer(LL6Data.Timers.RemindPlayerBuildSpawner)
        Once()
    }
})

SNIPPET_BuildingComplete("bc_reminder_bridge_built", (_entity, _payload) => {
    // If the player built the spawner and has entered the area around the base, we don't need to remind them!
    if (QUERY_IsNamedTimerActive(LL6Data.Timers.RemindPlayerBuildBridge)) {
        IncrementGlobal(GV_LL6_PLAYER_HAS_BUILT_BRIDGE_IN_BASE)
        OUTPUT_DeleteNamedTimer(LL6Data.Timers.RemindPlayerBuildBridge)
        Once()
    }
})

SNIPPET_HealthChanged("hc_player_damaged_lava_coil", (_entity) => {
    Logi("### hc_player_damaged_lava_coil ###")
    IncrementGlobal(GV_LL6_PLAYER_HAS_DAMAGED_LAVA_COIL)
    Once()
})

const setupTimer = () => {
    OUTPUT_SetNamedTimer("LL6countdownTimer", LL6Settings.TimeLimitMinutes * 60)
    OUTPUT_DisplayNamedTimer("LL6countdownTimer", true, true)

    LISTENFOR_Timer({
        snippet: "t_lg6_timer_30_mins",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: 30 * 60,
        timerName: "LL6countdownTimer"
    })

    LISTENFOR_Timer({
        snippet: "t_lg6_timer_15_mins",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: 15 * 60,
        timerName: "LL6countdownTimer"
    })

    LISTENFOR_Timer({
        snippet: "t_lg6_timer_5_mins",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: 5 * 60,
        timerName: "LL6countdownTimer"
    })

    LISTENFOR_Timer({
        snippet: "t_lg6_timer_end",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: 0,
        timerName: "LL6countdownTimer"
    })
}

SNIPPET_Timer("t_lg6_timer_30_mins", (_timeLeft) => {
    OUTPUT_Announce("timer_30_mins", ["30"])
    Once()
})

SNIPPET_Timer("t_lg6_timer_15_mins", (_timeLeft) => {
    OUTPUT_Announce("timer_15_mins", ["15"])
    Once()
})

SNIPPET_Timer("t_lg6_timer_5_mins", (_timeLeft) => {
    OUTPUT_Announce("timer_5_mins", ["5"])
    Once()
})

SNIPPET_Timer("t_lg6_timer_end", (_timeLeft) => {
    _Defeat()
    Once()
})

const _Defeat = () => {
    // timer has reached the total time, which means defeat
    OUTPUT_SetInvulnerable(GetPlayers(), true)
    OUTPUT_Announce("lost_legend_06_fail", [])

    OUTPUT_SetGlobalVariable(GV_LL6_GAME_STATE_TRACKER, DEFEAT_GAME_STATE_VALUE)
    // insert defeat logic here
    LISTENFOR_LocalTimer({
        snippet: "lt_lg6_fail",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
}

SNIPPET_LocalTimer("lt_lg6_fail", (_payload) => {
    OUTPUT_EndMatch("piglin_team")
})

SNIPPET_LocalTimer("lt_lg6_win", (_payload) => {
    OUTPUT_EndMatch("team_two")
})

SNIPPET_PlayerConnected("pc_ll6_player_connected", (_playerEntity, _isReconnecting, _payload) => {
    const gameState = QUERY_GetGlobalVariable(GV_LL6_GAME_STATE_TRACKER)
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
    CheckLL6WinCondition()
    Once()
})

SNIPPET_PlayersReady("pr_players_ready_for_defeat", (_entity) => {
    _Defeat()
    Once()
})

SNIPPET_Timer("t_glide_reminder_timer", (_timeLeft) => {
    OUTPUT_Announce("suggestion_glide", [])
})

const LavaCoilsNudge = () => {
    if (DoOnce(GV_LL6_PLAYER_HAS_DAMAGED_LAVA_COIL)) {
        OUTPUT_Announce("suggestion_portal_invulnerable", [])
    }
}

const LL6BaseDestroyed = () => {
    const destroyedBaseCount = IncrementGlobal(LL6Data.BaseDefeatedCounter)
    if (destroyedBaseCount === 1) {
        OUTPUT_Announce("portals_left_message", [(LL6Settings.BaseCount - destroyedBaseCount).toString()])
        if (QUERY_GetGlobalVariable(GV_LL6_OUTPOST_BUILT) <= 0) {
            LISTENFOR_LocalTimer({
                snippet: "lt_delayed_build_wellhouse_timer",
                ownerVillageId: OWNER_VILLAGE_OPT_OUT,
                waitTime: 10
            })
        }
    } else if (destroyedBaseCount === 2) {
        OUTPUT_Announce("last_portal_message", [])
    }
    CheckLL6WinCondition()
}

SNIPPET_LocalTimer("lt_delayed_build_wellhouse_timer", (_payload) => {
    OUTPUT_Announce("suggestion_build_wellhouse", [])
    Once()
})

const CheckLL6WinCondition = () => {
    const destroyedBaseCount = QUERY_GetGlobalVariable(LL6Data.BaseDefeatedCounter)
    if (destroyedBaseCount >= LL6Settings.BaseCount) {
        //end the legend
        OUTPUT_SendGlobalEventToAll("BAE_piglin_portal_destroyed_last_ll6", "Music")
        OUTPUT_SetGlobalVariable(GV_LL6_GAME_STATE_TRACKER, VICTORY_GAME_STATE_VALUE)
        OUTPUT_Announce("lost_legend_06_victory", [])
        OUTPUT_PauseNamedTimer("LL6countdownTimer")
        LISTENFOR_LocalTimer({
            snippet: "lt_lg6_win",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            waitTime: 20
        })
    }
}
