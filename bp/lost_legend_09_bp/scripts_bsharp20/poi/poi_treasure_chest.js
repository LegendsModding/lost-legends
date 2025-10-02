// const hasOpenedChest = "gv_has_opened_chest_VO"
// const hasOpenedPiglinCrate = "gv_has_opened_piglin_crate_VO"
/////////////////////////////////////////////////CAMPAIGN//////////////////////////////////////////////////////////////////////
// SNIPPET_InheritsFromGameMode("lost_legend_09", () => {
//     LISTENFOR_BuildingComplete({
//         snippet: "bc_poi_chests_ll9",
//         ownerVillageId: OWNER_VILLAGE_OPT_OUT,
//         includeTags: ["treasure_chest_interact"]
//     })

    // LISTENFOR_PlayerInteracted({
    //     snippet: "pi_treasure_chest_interacted_campaign",
    //     ownerVillageId: OWNER_VILLAGE_OPT_OUT,
    //     includeTags: ["treasure_chest_interact"]
    // })
    // OUTPUT_SetGlobalVariable(TREASURE_CHEST_CAMPAIGN_DATA.globalIndex, RandomIntFromInterval(0, TREASURE_CHEST_CAMPAIGN_DATA.rewardTable.length))
// })

// SNIPPET_BuildingComplete("bc_poi_chests_ll9", (treasureChest, _payload) => {
//     OUTPUT_DespawnEntities(treasureChest)
//     Logi("ONE CHEST DESPAWNED!")
// })

// SNIPPET_PlayerInteracted("pi_treasure_chest_interacted_campaign", (playerEntity, interactedEntity, _payload) => {
//     GrantRewardFromLootTable(playerEntity, interactedEntity, LOOT_TYPE.treasureChest)
//     DespawnNearbyRoamingSpawners(interactedEntity)
//     if (QUERY_GetGlobalVariable("gv_treasure_chest_journal_unlocked") === 0) {
//         IncrementGlobal("gv_treasure_chest_journal_unlocked")
//         UnlockJournalEntry(JOURNAL_UNLOCKS.TREASURE_CHEST)
//     }
//     OUTPUT_SetOverrideForCompassMaxRange(interactedEntity, 0)
// })

// // TODO: (sallen) Move this to pvp data pack
// /////////////////////////////////////////////////PVP//////////////////////////////////////////////////////////////////////PVP
// SNIPPET_InheritsFromGameMode("pvp", () => {
//     LISTENFOR_PlayerInteracted({
//         snippet: "pi_treasure_chest_interacted_pvp",
//         ownerVillageId: OWNER_VILLAGE_OPT_OUT,
//         includeTags: ["treasure_chest_interact"]
//     })
//     OUTPUT_SetGlobalVariable(TREASURE_CHEST_PVP_DATA.globalIndex, RandomIntFromInterval(0, TREASURE_CHEST_PVP_DATA.rewardTable.length))
// })

// SNIPPET_PlayerInteracted("pi_treasure_chest_interacted_pvp", (playerEntity, interactedEntity, _payload) => {
//     GrantRewardFromLootTable(playerEntity, interactedEntity, LOOT_TYPE.treasureChestPvP)
//     OUTPUT_SetOverrideForCompassMaxRange(interactedEntity, 0)
// })
