SNIPPET_InheritsFromGameMode("lost_legend_07", () => {
    LISTENFOR_PlayersReady({
        snippet: "lost_legend_07_starting_resources",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })
})

SNIPPET_PlayersReady("lost_legend_07_starting_resources", (_entity) => {
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "emerald", 5, false)

    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "unlock_spawner_creeper", 1, false)

    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "battle_view_unlock", 1, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "advanced_direct_unlock", 1, false)

    Once()
})
