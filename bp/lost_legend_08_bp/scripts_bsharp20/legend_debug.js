////////////////////////////////////////////////////
////////////   DEBUG SLASH COMMANDS   //////////////
////////////////////////////////////////////////////

DEBUG_Event("chest_invuln", (variant) => {
    Logv(`chest_invuln ${variant.value}`)
    const exitChest = QUERY_GetEntitiesWithTagFilter(["exit_chest"], [])
    OUTPUT_SetInvulnerable(exitChest, variant.value)
})

DEBUG_Event("chest_visual_state", (variant) => {
    Logv(`chest_visual_state ${variant.value}`)
    const exitChest = QUERY_GetEntitiesWithTagFilter(["exit_chest"], [])
    if (variant.value) {
        OUTPUT_AddVisualState(exitChest, "portal_invulnerable")
    } else {
        OUTPUT_RemoveVisualState(exitChest, "portal_invulnerable")
    }
})

DEBUG_Event("chest_buff", (variant) => {
    Logv(`chest_buff ${variant.value}`)
    const exitChest = QUERY_GetEntitiesWithTagFilter(["exit_chest"], [])
    if (variant.value) {
        OUTPUT_ApplyBuff(exitChest, "badger:buff_portal_invulnerable")
    } else {
        OUTPUT_RemoveBuff(exitChest, "badger:buff_portal_invulnerable")
    }
})

DEBUG_Event("set_lives", (variant) => {
    OUTPUT_SetGlobalVariable(GV_LL8_CURRENT_LIVES, variant.value)
    OUTPUT_SetLivesCounter(variant.value, true)
})

// Use "debug_waveset" for no player rewards
DEBUG_Event("skip_to_wave", (variant) => {
    if (QUERY_GetGlobalVariable(GV_LL8_WAVE_ACTIVE)) {
        throw new Error("Unable to set current wave, there is a wave already active! Finish the wave first")
    }
    const startingWave = CurrentWave()
    const villageId = MainVillageId()
    for (let i = startingWave; i < variant.value; i++) {
        IncrementWave(villageId)
        // Roll a random assortment of stat rewards for their level
        RollLegendStatRewards()
        const statOptions = ["Combat", "Defense", "Utility"]
        const randomStatOption = statOptions[QUERY_RandomNumber(0, statOptions.length - 1)]
        const randomRewardKey = GetLegendStatReward(randomStatOption)
        const playerEntity = RandomEntity(GetAllPlayers())
        AddOrRemoveStatLevel(playerEntity, randomRewardKey, 1)
    }
})

DEBUG_Event("debug_wavecomp", () => {
    GetRandomCompositionForCurrentWave()
})

DEBUG_Event("debug_waveup", () => {
    IncrementWave(MainVillageId())
})

// Use "skip_to_wave" for player rewards
DEBUG_Event("debug_waveset", (value) => {
    const targetWave = value.value
    const currentWave = CurrentWave()
    const villageId = MainVillageId()
    for (let i = currentWave; i < targetWave; i++) {
        IncrementWave(villageId)
    }
})

DEBUG_Event("set_horde_theme", (variant) => {
    DebugSetHordeTheme(variant.value)
})
