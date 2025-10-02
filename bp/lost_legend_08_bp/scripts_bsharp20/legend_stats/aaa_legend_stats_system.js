const _rewardCheckPrefix = "legend_stats_rcs_selected_reward_"

const getWeightedRandom = (itemsAndWeightsArray, weights) => {
    const poolSize = 20
    let randomPool = []
    for (let index = 0; index < itemsAndWeightsArray.length; index++) {
        if (weights[index] <= 0) {
            Logi(`empty weight ${weights[index]}, skipping`)
            continue
        }
        randomPool = randomPool.concat(new Array(Math.ceil(weights[index] * poolSize)).fill(index))
    }

    const rewardIndex = QUERY_RandomNumberGroup(0, randomPool.length - 1, "StatSystemGroup")
    return itemsAndWeightsArray[randomPool[rewardIndex]][0]
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const AddOrRemoveStatLevel = (entity, upgradeKey, amount) => {
    const upgrade = LostLegendStats[upgradeKey]
    if (upgrade.resource === undefined) {
        Loge("resource could not be found for:" + upgrade.displayName)
        return
    }
    OUTPUT_AddOrRemoveResource(entity, upgrade.resource, amount, false)
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const RegrantAllBuffs = (respawnEntity, isMount) => {
    for (const [category, statData] of Object.entries(LostLegendStats)) {
        if (statData.statType !== STAT_TYPES.BUFF) {
            continue
        }
        if (isMount && statData.buff.applicationType !== BUFF_APPLICATION_TYPE.JUST_PLAYER_AND_MOUNT) {
            continue
        }
        if (!isMount && statData.buff.applicationType !== BUFF_APPLICATION_TYPE.JUST_PLAYER && statData.buff.applicationType !== BUFF_APPLICATION_TYPE.JUST_PLAYER_AND_MOUNT) {
            continue
        }
        const statCount = QUERY_GetTeamResource(TEAM_BLUE, statData.resource)
        if (statCount <= 0) {
            continue
        }
        if (statData.buff.stacking) {
            for (let i = 1; i < statCount; i++) {
                OUTPUT_ApplyBuff(respawnEntity, statData.buff.name)
            }
        } else {
            OUTPUT_ApplyBuff(respawnEntity, statData.buff.name + "_" + String(statCount).padStart(2, "0"))
        }
    }
}

const GetAndSetupEntitiesForBuff = (statData) => {
    switch (statData.buff.applicationType) {
        case BUFF_APPLICATION_TYPE.JUST_PLAYER:
            return QUERY_GetAllPlayers()
        case BUFF_APPLICATION_TYPE.JUST_PLAYER_AND_MOUNT:
            return OPER_Union(QUERY_GetAllPlayers(), QUERY_GetEntitiesWithTagFilter(["cavalry"], ["mob"]))
        case BUFF_APPLICATION_TYPE.ALL_CURRENT_UNITS:
            return QUERY_GetEntitiesWithTags(["mob", "luredirect"])
        case BUFF_APPLICATION_TYPE.ALL_NEW_AND_OLD_UNITS:
            LISTENFOR_EntitySpawned({
                snippet: "es_apply_buff_to_new_mob",
                ownerVillageId: OWNER_VILLAGE_OPT_OUT,
                includeTags: ["mob", "luredirect"],
                excludeTags: [],
                payloadString: statData.resource
            })
            return QUERY_GetEntitiesWithTags(["mob", "luredirect"])
        case BUFF_APPLICATION_TYPE.PLAYER_AND_ALL_CURRENT_UNITS:
            return OPER_Append(QUERY_GetEntitiesWithTags(["mob", "luredirect"]), QUERY_GetAllPlayers())
        case BUFF_APPLICATION_TYPE.APPLY_TO_ALL_ENEMIES:
        default:
            throw new Error(`Unsupported buff application type '${statData.buff.applicationType}' in GetAndSetupEntitiesForBuff.`)
    }
}

SNIPPET_EntitySpawned("es_apply_buff_to_new_mob", (entity, payload) => {
    Logv("es_apply_buff_to_new_mob " + payload.string)
    const statData = LostLegendStats[payload.string]
    if (statData === undefined) {
        throw new Error(`No statData found for resource ${payload.string}`)
    }

    if (!statData.buff.stacking) {
        throw new Error(`Non-stacking buffs unsupported for BUFF_APPLICATION_TYPE.ALL_NEW_AND_OLD_UNITS!`)
    }
    OUTPUT_ApplyBuff(entity, statData.buff.name)
})

SNIPPET_ResourcesChanged("rc_legend_stats_update", (resource, teamID, previousAmount, currentAmount) => {
    Logv(`rc_legend_stats_update ${resource}`)
    if (currentAmount - previousAmount <= 1) {
        _giveStatResource(resource, teamID, previousAmount, currentAmount)
    } else {
        Logv(`Debug granted multiple stats, giving them individually`)
        for (let i = previousAmount + 1; i <= currentAmount; i++) {
            _giveStatResource(resource, teamID, i - 1, i)
        }
    }
})

const _giveStatResource = (resource, teamID, previousAmount, currentAmount) => {
    const statData = LostLegendStats[resource]
    const delta = currentAmount - previousAmount
    if (statData === undefined || (statData.maxLevel !== -1 && currentAmount > statData.maxLevel)) {
        throw new Error(`Stat resource changed ${resource}, but no statData found!`)
    }
    switch (statData.statType) {
        case STAT_TYPES.BUFF:
            const entities = GetAndSetupEntitiesForBuff(statData)
            if (statData.buff.stacking) {
                if (delta > 0) {
                    for (let index = 0; index < delta; index++) {
                        OUTPUT_ApplyBuff(entities, statData.buff.name)
                    }
                } else {
                    for (let index = 0; index > delta; index--) {
                        OUTPUT_RemoveBuff(entities, statData.buff.name)
                    }
                }
            } else {
                OUTPUT_RemoveBuff(entities, statData.buff.name + "_" + String(previousAmount).padStart(2, "0"))
                if (currentAmount > 0) {
                    OUTPUT_ApplyBuff(entities, statData.buff.name + "_" + String(currentAmount).padStart(2, "0"))
                }
            }
            break
        case STAT_TYPES.RESOURCE:
            OUTPUT_AddOrRemoveTeamResource(teamID, statData.resourceToGrant, statData.resourceAmount, true)
            break
        case STAT_TYPES.TICKET:
            OUTPUT_ApplyTicketModifierToTeam(teamID, statData.ticketToGrant, statData.ticketAmount)
            break
        case STAT_TYPES.RESOURCE_AND_TICKET:
            OUTPUT_AddOrRemoveTeamResource(teamID, statData.resourceToGrant, statData.resourceAmount, true)
            OUTPUT_ApplyTicketModifierToTeam(teamID, statData.ticketToGrant, statData.ticketAmount)
            break
        case STAT_TYPES.CUSTOM:
            statData.customLogic(teamID, previousAmount, currentAmount)
            break
        case STAT_TYPES.DO_NOTHING:
            // Do nothing :D
            break
        default:
            throw new Error(`Unsupported stat type ${statData.statType} in '_giveStatResource'!`)
    }
}

const InitializeLegendStatSystem = () => {
    if (LostLegendStats === undefined) {
        throw new Error("Missing Reward Chest defintions: Make sure to create LostLegendStats")
    }

    Logi("Initializing Legends Stats System")
    for (const [key, statData] of Object.entries(LostLegendStats)) {
        LISTENFOR_ResourcesChanged({
            snippet: "rc_legend_stats_update",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            resourceName: key
        })
    }
    Logi("Legend Stats System Initialized!")
}

const InitializeLegendStatRewards = () => {
    if (LostLegendStatRewards === undefined) {
        throw new Error("Missing Reward Chest defintions: Make sure to create LostLegendStatRewards")
    }
    RollLegendStatRewards()
}

const _getStatPoolSize = (statName) => {
    const statData = LostLegendStats[statName]
    let poolSizeMultiplier = statData.poolSizeMultiplier
    if (poolSizeMultiplier === undefined) {
        poolSizeMultiplier = 1
    }
    if (statData.maxLevel !== -1) {
        const resourceAmount = QUERY_GetTeamResource(TEAM_BLUE, statData.resource)
        if (statData.maxLevel <= resourceAmount) {
            return 0
        }
    }
    // TODO: Hook up buff combo priority system here
    return poolSizeMultiplier
}

const RollLegendStatRewards = () => {
    for (const [category, statData] of Object.entries(LostLegendStatRewards)) {
        let weightSum = 0
        for (let i = 0; i < statData.rewardTable.length; i++) {
            const statName = statData.rewardTable[i][0]
            const poolSizeMultiplier = _getStatPoolSize(statName)
            weightSum += statData.rewardTable[i][1] * poolSizeMultiplier
        }
        const weights = new Array(statData.rewardTable.length)
        for (let i = 0; i < statData.rewardTable.length; i++) {
            const statName = statData.rewardTable[i][0]
            const poolSizeMultiplier = _getStatPoolSize(statName)
            weights[i] = (statData.rewardTable[i][1] * poolSizeMultiplier) / weightSum
        }

        const randomKey = getWeightedRandom(statData.rewardTable, weights)
        let index = undefined
        for (let i = 0; i < statData.rewardTable.length; i++) {
            if (statData.rewardTable[i][0] === randomKey) {
                index = i
            }
        }
        if (index === undefined) {
            throw new Error("Unable to find result of weighted random roll!")
        }
        OUTPUT_SetGlobalVariable(_rewardCheckPrefix + category, index)
    }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const GetLegendAllCollectedStats = () => {
    const result = []
    for (const [category, statData] of Object.entries(LostLegendStats)) {
        const statCount = QUERY_GetTeamResource(TEAM_BLUE, statData.resource)
        if (statCount > 0) {
            result.push({ statData: statData, statCount: statCount })
        }
    }
    return result
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const GetLegendStatReward = (category) => {
    const rewardIndex = QUERY_GetGlobalVariable(_rewardCheckPrefix + category)
    const rewardId = LostLegendStatRewards[category].rewardTable[rewardIndex][0]
    if (rewardId === undefined) {
        throw new Error(`GetLegendStatReward tried to get reward for category ${category}, and got reward index ${rewardIndex}, but nothing found in rewardTable!`)
    }
    return rewardId
}

////////////////////////////////////////////////////
////////////   DEBUG SLASH COMMANDS   //////////////
////////////////////////////////////////////////////

DEBUG_Event("grant_maxed_stats", (_variant) => {
    for (const [_category, dropData] of Object.entries(LostLegendStatRewards)) {
        for (let i = 0; i < dropData.rewardTable.length; i++) {
            const rewardId = dropData.rewardTable[i][0]

            const statData = LostLegendStats[rewardId]
            const currentResourceAmount = QUERY_GetTeamResource(TEAM_BLUE, statData.resource)
            if (statData.maxLevel === -1) {
                // If there is no max level, just grant up to level 20.
                if (currentResourceAmount === 20) {
                    continue
                }
                OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, statData.resource, 20 - currentResourceAmount, true)
                continue
            }
            if (currentResourceAmount >= statData.maxLevel) {
                // Resource already maxed
                continue
            }
            OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, statData.resource, statData.maxLevel - currentResourceAmount, true)
        }
    }
})
