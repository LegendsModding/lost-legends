SNIPPET_InheritsFromGameMode("campaign", () => {
    if (LostLegendStatRewards === undefined) {
        Loge("Missing Reward Chest defintions: Make sure LostLegendStatRewards is defined")
        return
    }
    Logi("Initializing Legends Stats RCS")

    LISTENFOR_PlayerInteracted({
        snippet: "pi_piglin_defensive_chest_interacted",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["defensive_chest_interact"]
    })

    LISTENFOR_PlayerInteracted({
        snippet: "pi_piglin_combat_chest_interacted",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["combat_chest_interact"]
    })

    LISTENFOR_PlayerInteracted({
        snippet: "pi_piglin_utility_chest_interacted",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["utility_chest_interact"]
    })
    Logi("Done")
    RollLegendStatRewards()
})

_legendsChestInteracted = (chestCategory, playerEntity, interactedEntity) => {
    const rewardKey = GetLegendStatReward(chestCategory)
    const reward = LostLegendStats[rewardKey]
    OUTPUT_AnnounceInterrupt(6)
    OUTPUT_AnnounceInterrupt(2)
    OUTPUT_SetGlobalVariable(GV_LL8_BUFF_PICKED, 1)
    Logi(`${chestCategory} chest opened with reward: ${reward.displayName}. \n Description: ${reward.description}`)
    AddOrRemoveStatLevel(playerEntity, rewardKey, 1)
    OUTPUT_AddVisualState(interactedEntity, "open_crate")
    OUTPUT_Announce("l8_chestOpened", [reward.displayName, String(QUERY_GetTeamResource(TEAM_BLUE, reward.resource)), reward.description])
    LockAllChests()
    StartNextWave()

    const lightPillar = QUERY_GetEntitiesWithTags("attractorOnboarding")
    OUTPUT_DespawnEntities(lightPillar)

    const chests = QUERY_GetEntitiesWithTags("stats_chest")
    ForEachEntities(chests, (chestEntity) => {
        OUTPUT_SetOverrideForCompassMaxRange(chestEntity, 0)
    })
}

SNIPPET_PlayerInteracted("pi_piglin_combat_chest_interacted", (playerEntity, interactedEntity, _payload) => {
    _legendsChestInteracted("Combat", playerEntity, interactedEntity)
})

SNIPPET_PlayerInteracted("pi_piglin_defensive_chest_interacted", (playerEntity, interactedEntity, _payload) => {
    _legendsChestInteracted("Defense", playerEntity, interactedEntity)
})

SNIPPET_PlayerInteracted("pi_piglin_utility_chest_interacted", (playerEntity, interactedEntity, _payload) => {
    _legendsChestInteracted("Utility", playerEntity, interactedEntity)
})

const LockAllChests = () => {
    const chestEntities = QUERY_GetEntitiesWithTags("stats_chest")
    OUTPUT_AddVisualState(chestEntities, "open_crate")
    OUTPUT_SetGlobalVariable(GV_LL8_CHEST_STATUS, 0)

    ForEachEntities(chestEntities, (entity) => {
        OUTPUT_SetInteractionState(entity, false)
    })
}

const UnlockAllChests = () => {
    const chestEntities = QUERY_GetEntitiesWithTags("stats_chest")
    OUTPUT_RemoveVisualState(chestEntities, "open_crate")
    OUTPUT_SetGlobalVariable(GV_LL8_CHEST_STATUS, 1)
    OUTPUT_SetGlobalVariable(GV_LL8_BUFF_PICKED, 0)

    ForEachEntities(chestEntities, (entity) => {
        OUTPUT_SetInteractionState(entity, true)
    })

    const combatReward = LostLegendStats[GetLegendStatReward("Combat")]
    const defenseReward = LostLegendStats[GetLegendStatReward("Defense")]
    const utilityReward = LostLegendStats[GetLegendStatReward("Utility")]

    const combatChest = QUERY_GetEntitiesWithTags("ll8_chest_combat")
    const defenseChest = QUERY_GetEntitiesWithTags("ll8_chest_defense")
    const utilityChest = QUERY_GetEntitiesWithTags("ll8_chest_utility")
    const villageId = QUERY_GetVillageIDFromEntity(combatChest)

    SpawnEntitiesAt(combatChest, "badger:fx_attractor_red", 1, TEAM_ORANGE, villageId)
    SpawnEntitiesAt(defenseChest, "badger:fx_attractor_blue", 1, TEAM_ORANGE, villageId)
    SpawnEntitiesAt(utilityChest, "badger:fx_attractor_yellow", 1, TEAM_ORANGE, villageId)

    Logi(`Your chest options are: 
\n ======== \n Combat Chest (West): ${combatReward.displayName} \n Description: ${combatReward.description}
\n ======== \n Defense Chest (Center): ${defenseReward.displayName} \n Description: ${defenseReward.description}
\n ======== \n Utility Chest (East): ${utilityReward.displayName} \n Description: ${utilityReward.description}`)
}
