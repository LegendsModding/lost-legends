const TREASURE_CHEST_CAMPAIGN_DATA = {
    globalIndex: "gv_campaign_treasure_chest_index",
    // BBI-TODO: (bmceachern 1) this is unlocalized -- requires additional localization tech to pass through arguments
    messagePrefix: "village_chest_rewards_",
    telemetryType: "poi_treasure_chest",
    telemetrySubcategory: TELEMETRY_SUBCATEGORIES.TREASURE_CHEST,
    chooseRandom: true,
    isWeighted: true,
    useAvailabilityRestrictions: true,
    phaseMultiplier: [1, 1.05, 1.1, 1.2, 1.3, 1.4, 1.5],
    rewardTable: [
        //Do not delete comment, necessary for linter to not autoformat array
        {
            weight: 10,
            rewards: [{ resource: "emerald", value: 5 }]
        },
        {
            weight: 10,
            rewards: [{ resource: "emerald", value: 10 }]
        },
        {
            weight: 10,
            rewards: [{ resource: "emerald", value: 10 }]
        }
    ],
    rewardTableUncapped: [
        //Do not delete comment, necessary for linter to not autoformat array
        {
            weight: 10,
            rewards: [{ resource: "xp_common", value: campaignSizeAmountsTreasureChest.xpCommonHigh }]
        }
    ]
}

RegisterDifficultyConfig("treasure_chest_campaign_data_config", TREASURE_CHEST_CAMPAIGN_DATA, GAME_DIFFICULTY.easy)