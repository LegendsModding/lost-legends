SNIPPET_InheritsFromGameMode("lost_legend_07", () => {
    LISTENFOR_VillageDestroyed({
        snippet: "lost_legend_07_respawn_point_logic",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })
})

SNIPPET_VillageDestroyed("lost_legend_07_respawn_point_logic", (villageId, _payload) => {
    // If the player has already lost the game, don't perform this logic anymore
    if (QUERY_GetGlobalVariable("gv_ll7_player_has_run_out_of_time") !== 0) {
        return
    }

    const villageEntity = GetVillageEntityFromID(villageId)

    const newEntity = OUTPUT_SpawnEntityAtGroundHeight(villageEntity, "badger:ll07_new_respawn_point")
    OUTPUT_SetTeam(newEntity, TEAM_BLUE)
})
