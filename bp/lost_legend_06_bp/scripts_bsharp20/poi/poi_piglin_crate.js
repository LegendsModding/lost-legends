/////////////////////////////////////////////////CAMPAIGN//////////////////////////////////////////////////////////////////////
// This previously used the chestRewardMode game rule
SNIPPET_InheritsFromGameMode("campaign", () => {
    LISTENFOR_PlayerInteracted({
        snippet: "pi_piglin_crate_interacted_campaign",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["piglin_crate_interact"]
    })
    OUTPUT_SetGlobalVariable(PIGLIN_CRATE_CAMPAIGN_DATA.globalIndex, RandomIntFromInterval(0, PIGLIN_CRATE_CAMPAIGN_DATA.rewardTable.length))
})

const GV_CURRENT_PIGLIN_CRATE_REWARD_INDEX = "GV_CURRENT_PIGLIN_CRATE_REWARD_INDEX"

const allPiglinCrateRewards = [
    { id: TICKET_SPAWN, amount: 10 },
    { id: "lure_cap", amount: 10 },
    { id: TICKET_GATHER, amount: 1 },
    { id: TICKET_SPAWN, amount: 10 },
    { id: TICKET_GATHER, amount: 1 }
]

const getPiglinCrateRewards = (_entity) => {
    const currentRewardIndex = IncrementGlobal(GV_CURRENT_PIGLIN_CRATE_REWARD_INDEX) - 1

    const rewards = []
    if (allPiglinCrateRewards.length <= currentRewardIndex) {
        rewards.push(allPiglinCrateRewards[allPiglinCrateRewards.length - 1])
    } else {
        rewards.push(allPiglinCrateRewards[currentRewardIndex])
    }
    return rewards
}

const getTicketLocName = (ticketType) => {
    switch (ticketType) {
        case TICKET_BUILD:
            return "build_allay"
        case TICKET_GATHER:
            return "gather_allay"
        case TICKET_SPAWN:
            return "flames_of_creation"
        default:
            throw new Error(`Unsupported loc name for ticket type ${ticketType}`)
    }
}

SNIPPET_PlayerInteracted("pi_piglin_crate_interacted_campaign", (playerEntity, lootEntity, _payload) => {
    const teamName = QUERY_GetTeamName(playerEntity)
    OUTPUT_SetInteractionState(lootEntity, false)
    OUTPUT_AddVisualState(lootEntity, "open_crate")

    const rewards = getPiglinCrateRewards(playerEntity)
    const stringParams = []
    const stringPrefix = "piglin_crate_reward_"
    rewards.forEach((reward) => {
        let locName = reward.id
        switch (reward.id) {
            case TICKET_BUILD:
            case TICKET_GATHER:
            case TICKET_SPAWN:
                OUTPUT_ApplyTicketModifierToTeam(teamName, reward.id, reward.amount)
                locName = getTicketLocName(reward.id)
                break
            default:
                OUTPUT_AddOrRemoveTeamResource(teamName, reward.id, reward.amount, true)
                break
        }
        stringParams.push(reward.amount.toString(), "resources." + locName + ".name")
    })

    OUTPUT_AnnounceTeam(stringPrefix + stringParams.length.toString(), stringParams, teamName)

    DespawnNearbyRoamingSpawners(lootEntity)
    if (QUERY_GetGlobalVariable("gv_treasure_chest_journal_unlocked") === 0) {
        IncrementGlobal("gv_treasure_chest_journal_unlocked")
        UnlockJournalEntry(JOURNAL_UNLOCKS.PIGLIN_CRATE)
    }
    OUTPUT_SetOverrideForCompassMaxRange(lootEntity, 0)
})
