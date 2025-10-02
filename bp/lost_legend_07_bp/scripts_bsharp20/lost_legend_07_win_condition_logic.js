SNIPPET_InheritsFromGameMode("lost_legend_07", () => {
    LISTENFOR_VillageDestroyed({
        snippet: "lost_legend_07_base_destroyed_win_check",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })
})

SNIPPET_VillageDestroyed("lost_legend_07_base_destroyed_win_check", (villageId, _payload) => {
    // If the player has already lost the game, don't perform this logic anymore
    if (QUERY_GetGlobalVariable("gv_ll7_player_has_run_out_of_time") !== 0) {
        return
    }

    const remainingPiglinBasesWithPortals = GetAliveVillages([FACTION_NAME_OBSTACLE, FACTION_NAME_ATTACK, FACTION_NAME_DEFEND], BASE_SIZE_ALL_PORTALS)
    if (QUERY_GetEntitiesCount(remainingPiglinBasesWithPortals) > 0) {
        return
    }

    //mandatory telemery events
    OUTPUT_TelemetryCreateServerEvent("cm_success_event", false)
    OUTPUT_TelemetryRecordEvent()
    OUTPUT_SetInvulnerable(GetPlayers(), true)

    LISTENFOR_LocalTimer({
        snippet: "lost_legend_07_player_wins",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })

    // eslint-disable-next-line no-undef
    OUTPUT_PauseNamedTimer(LL7_GLOBAL_TIMER_NAME)

    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll7_win", "Music")

    OUTPUT_Announce("lost_legend_07_victory", [])

    Once()
})

SNIPPET_LocalTimer("lost_legend_07_player_wins", (_payload) => {
    OUTPUT_EndMatch("team_two")
})
