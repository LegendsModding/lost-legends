/* Ths file is responsible for LL07's opening NIS.
 *
 * It checks for the following:
 * 1. That the initial starting piglin base has been planned
 * 2. That the appropraite buildable has finished building
 * 3. That the player has arrived in the village with the stage
 *
 * If the above three criteria are met, we can confidently assume that the
 * player is ready to experience the opening NIS.
 */

SNIPPET_InheritsFromGameMode("lost_legend_07", () => {
    LISTENFOR_PlayerEnteredVillage({
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        snippet: "lost_legend_07_player_is_in_village"
    })
})

SNIPPET_PlayerEnteredVillage("lost_legend_07_player_is_in_village", (villageId, _playerCount, _payload) => {
    const villageEntities = QUERY_GetEntitiesOwnedByVillage(villageId)

    // Start the opening NIS with the gold mine passed in
    const goldMinesInVillage = FILTER_ByTagFilter(villageEntities, ["cine", "stage01"], [])
    if (QUERY_GetEntitiesCount(goldMinesInVillage) < 1) {
        throw new Error("LL07 Opening NIS: Unable to find the proper gold mine!")
    }
    LISTENFOR_CinematicFinished({
        snippet: "lost_legend_07_intro_nis_finished",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: "ll07_c01"
    })
    OUTPUT_TriggerCinematic("ll07_c01", goldMinesInVillage)

    const villageWalls = FILTER_ByTagFilter(villageEntities, ["wall"], [])
    OUTPUT_SetInvulnerable(villageWalls, true)
    OUTPUT_AddVisualState(villageWalls, "portal_invulnerable")
    OUTPUT_ApplyBuff(villageWalls, "badger:buff_portal_invulnerable")
    OUTPUT_AddTag(villageWalls, TAG_DO_NOT_ATTACK)

    OUTPUT_SetEmphasizedHUDItem("badger:spawner_creeper", true)
    LISTENFOR_BuildingComplete({
        snippet: "lost_legend_07_first_creeper_spawner_placed",
        includeTags: ["spawner"],
        ownerVillageId: villageId
    })

    Once()
})

SNIPPET_BuildingComplete("lost_legend_07_first_creeper_spawner_placed", (_buildable, payload) => {
    OUTPUT_SetEmphasizedHUDItem("badger:spawner_creeper", false)

    // Place a point light to help indicate what the player needs to destroy
    const villageEntities = QUERY_GetEntitiesOwnedByVillage(payload.ownerVillageId)
    const buildableIntendedForThePlayerToDestroy = FILTER_ByTagFilter(villageEntities, ["netherSpreader"], [])
    const pointLight = OUTPUT_SpawnEntityAt(buildableIntendedForThePlayerToDestroy, "badger:ll07_context_light")
    OUTPUT_SetOwnerVillageById(pointLight, payload.ownerVillageId)

    // Set up the netherspreader to be damaged in one hit
    const netherSpreaderHP = QUERY_MaxHealth(buildableIntendedForThePlayerToDestroy) 
    OUTPUT_DamageEntities(buildableIntendedForThePlayerToDestroy, netherSpreaderHP - 1)

    LISTENFOR_VillageDestroyed({
        villageId: payload.ownerVillageId,
        ownerVillageId: payload.ownerVillageId,
        snippet: "lost_legend_07_despawn_point_light",
        payloadEntities: pointLight
    })

    Once()
})

SNIPPET_VillageDestroyed("lost_legend_07_despawn_point_light", (_villageId, payload) => {
    OUTPUT_DespawnEntities(payload.entities)

    Once()
})

SNIPPET_CinematicFinished("lost_legend_07_intro_nis_finished", (_payload) => {
    LISTENFOR_LocalTimer({
        snippet: "lost_legend_07_delay_after_local_timer",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 0.217818
    })
})

SNIPPET_LocalTimer("lost_legend_07_delay_after_local_timer", (_payload) => {
    OUTPUT_Announce("lost_legend_07_tutorial_message", [])
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll7_intro", "Music")
})
