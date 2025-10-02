SNIPPET_InheritsFromGameMode("campaign", () => {
    LISTENFOR_PlayerInteracted({
        snippet: "pi_treasure_chest_interacted_campaign",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["treasure_chest_interact"]
    })
    OUTPUT_SetGlobalVariable(TREASURE_CHEST_CAMPAIGN_DATA.globalIndex, RandomIntFromInterval(0, TREASURE_CHEST_CAMPAIGN_DATA.rewardTable.length))
})

const GV_LL6_TREASURE_IN_FLIGHT = "GV_LL6_TREASURE_IN_FLIGHT"

const possibleTreasureRewards = [
    {
        id: "iron",
        idealCap: 200,
        grantAmount: 75,
        trickleAmount: 10
    },
    {
        id: "coal",
        idealCap: 30,
        grantAmount: 5,
        trickleAmount: 5
    },
    {
        id: "redstone",
        idealCap: 150,
        grantAmount: 25,
        trickleAmount: 5
    },
    {
        id: "diamond",
        idealCap: 50,
        grantAmount: 25,
        trickleAmount: 5
    }
]

const getWeightedRandom = (items, weights) => {
    if (items.length !== weights.length) {
        throw new Error("mismatched item and weight lengths in getWeightedRandom")
    }

    const poolSize = 20
    let randomPool = []
    for (let index = 0; index < items.length; index++) {
        randomPool = randomPool.concat(new Array(Math.ceil(weights[index] * poolSize)).fill(index))
    }

    const rewardIndex = QUERY_RandomNumber(0, randomPool.length - 1)
    return randomPool[rewardIndex]
}

/*
The intention here is to drip feed the players the rewards they need:
- Give players the intended amount of special resources as they collect resources from the treasure chest
- If the players have reached their lapis cap, drip feed them lapis.
- Always give players wood and stone, we never want players to run out
- If players have a smaller amount of a rare resource (relative to the ideal cap), then give that resources a higher probability of dropping to the player
*/
const getTreasureRewards = (entity) => {
    const pickedRewards = []
    let totalAmount = 0
    possibleTreasureRewards.forEach((possibleReward) => {
        const currentAmount = QUERY_GetResource(entity, possibleReward.id)
        possibleReward.weightedAmount = possibleReward.idealCap / (currentAmount + 1)
        if (currentAmount <= possibleReward.idealCap) {
            pickedRewards.push(possibleReward)
            totalAmount += possibleReward.weightedAmount
        }
    })

    const weights = new Array(pickedRewards.length)
    for (let i = 0; i < pickedRewards.length; i++) {
        weights[i] = pickedRewards[i].weightedAmount / totalAmount
    }

    const result = []
    if (pickedRewards.length > 0) {
        const rewardIndex = getWeightedRandom(pickedRewards, weights)
        result.push({ id: pickedRewards[rewardIndex].id, amount: pickedRewards[rewardIndex].grantAmount })
    } else {
        // Ideal resource cap hit, let's just trickle rare resources sometimes
        if (RandomFloat() <= 0.35) {
            const rewardIndex = QUERY_RandomNumber(0, possibleTreasureRewards.length - 1)
            result.push({ id: possibleTreasureRewards[rewardIndex].id, amount: possibleTreasureRewards[rewardIndex].trickleAmount })
        }
    }

    const emeraldIdealCap = 400
    const emeraldGrantAmount = { min: 10, max: 50 }
    const isOverMax = QUERY_GetResource(entity, "emerald") > emeraldIdealCap
    result.push({ id: "emerald", amount: isOverMax ? emeraldGrantAmount.min : emeraldGrantAmount.max }, { id: "stone", amount: 100 }, { id: "wood", amount: 100 })

    return result
}

SNIPPET_PlayerInteracted("pi_treasure_chest_interacted_campaign", (playerEntity, lootEntity, _payload) => {
    OUTPUT_SetInteractionState(lootEntity, false)
    OUTPUT_AddVisualState(lootEntity, "open_crate")

    DespawnNearbyRoamingSpawners(lootEntity)
    if (QUERY_GetGlobalVariable("gv_treasure_chest_journal_unlocked") === 0) {
        IncrementGlobal("gv_treasure_chest_journal_unlocked")
        UnlockJournalEntry(JOURNAL_UNLOCKS.TREASURE_CHEST)
    }

    const treasureInFlight = IncrementGlobal(GV_LL6_TREASURE_IN_FLIGHT)
    if (treasureInFlight <= 1) {
        grantTreasureRewards(playerEntity)
    }
})

SNIPPET_LocalTimer("lt_ll06_grant_resources_loop", (_payload) => {
    const treasureInFlight = DecrementGlobal(GV_LL6_TREASURE_IN_FLIGHT)

    if (treasureInFlight > 0) {
        grantTreasureRewards(RandomEntity(GetPlayers()))
    }
})

const grantTreasureRewards = (playerEntity) => {
    const teamName = QUERY_GetTeamName(playerEntity)

    const rewards = getTreasureRewards(playerEntity)
    if (rewards.length > 0) {
        const stringPrefix = "reward_treasure_chest_regular_"
        const stringParams = []
        rewards.forEach((reward) => {
            OUTPUT_AddOrRemoveTeamResource(teamName, reward.id, reward.amount, true)
            stringParams.push(reward.amount.toString(), `resources.${reward.id}.name`, `key.item.${reward.id}`)
        })

        OUTPUT_AnnounceTeam(stringPrefix + stringParams.length.toString(), stringParams, teamName)
    }

    LISTENFOR_LocalTimer({
        snippet: "lt_ll06_grant_resources_loop",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 5 // One second more than the the hud_text_message time (4), since they won't play back to back if it's the exact same time
    })
}
