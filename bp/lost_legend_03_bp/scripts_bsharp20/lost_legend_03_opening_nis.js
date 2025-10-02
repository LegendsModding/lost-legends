/* Ths file is responsible for LL3's opening NIS.
 *
 * It checks for the following:
 * 1. That the nearby starting piglin base has been planned
 * 2. That the stage has finished building
 * 3. That the player has arrived in the village with the stage
 *
 * If the above three criteria are met, we can confidently assume that the
 * player is ready to experience the opening NIS.
 */

SNIPPET_InheritsFromGameMode("lost_legend_03", () => {
    LISTENFOR_VillagePlanned({
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        snippet: "ll3_nearby_piglin_base_planned",
        villageSize: BASE_SIZE_SMALL
    })
})

SNIPPET_VillagePlanned("ll3_nearby_piglin_base_planned", (_villageId, _payload) => {
    LISTENFOR_BuildingComplete({
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        snippet: "ll3_stage_finished_building",
        includeTags: ["cine", "stage"]
    })

    Once()
})

SNIPPET_BuildingComplete("ll3_stage_finished_building", (stageEntity, _payload) => {
    const stageVillageID = QUERY_GetVillageIDFromEntity(stageEntity)

    LISTENFOR_PlayerEnteredVillage({
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        snippet: "ll3_player_is_in_village",
        villageId: stageVillageID
    })

    Once()
})

SNIPPET_PlayerEnteredVillage("ll3_player_is_in_village", (_villageId, _playerCount, _payload) => {
    const stageEntity = QUERY_GetEntitiesWithTags(["cine", "stage"])
    if (QUERY_GetEntitiesCount(stageEntity) < 1) {
        throw new Error("LL3 Opening NIS: Unable to find the stage! Please double-check usage of `SNIPPET_BuildingComplete`.")
    }

    // Only the stage buildable needs to be provided. Player entities are acquired via audition.
    OUTPUT_TriggerCinematic("ll03_c01", stageEntity)

    Once()
})
