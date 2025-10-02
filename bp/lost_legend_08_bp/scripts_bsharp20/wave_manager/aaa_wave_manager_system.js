const _WaveCounterVariable = "lwms_current_wave"
const _CurrentWaveCostVariable = "lwms_wave_cost"
const _ManagedUnitTag = "lwms_managed"
const GV_GROUPS_SPAWNED_IN_WAVE = "GV_GROUPS_SPAWNED_IN_WAVE"
const GV_TIER3_UNITS_IN_WAVE = "GV_TIER3_UNITS_IN_WAVE"
const GV_STRUCTURES_BUILT_IN_WAVE = "GV_STRUCTURES_BUILT_IN_WAVE"
const GV_BUFF_WAVE_ = "GV_BUFF_WAVE_"
const GV_BUFF_COUNT_ = "GV_BUFF_COUNT_"
const GV_BUFF_TOTAL_COUNT = "GV_BUFF_TOTAL_COUNT"
const GV_LEFTOVER_PIGLINS_TO_SPAWN = "GV_LEFTOVER_PIGLINS_TO_SPAWN"
const GV_LEFTOVER_MID_WAVE_SPAWNS = "GV_LEFTOVER_PIGLIN_SPAWNS"
const GV_CURRENT_WAVE_THEME = "GV_CURRENT_WAVE_THEME"
const GV_HORDE_THEME_ = "GV_HORDE_THEME_"
const GV_COMPOSITION_MULTIPLIER = "GV_COMPOSITION_MULTIPLIER"
const GV_CURRENT_WAVE_COMP_INDEX = "GV_CURRENT_WAVE_COMP_INDEX"
const TotalSpawners = 3
const MaxPiglinCount = 180
const tier1PiglinUnits = [PIGLIN_ARCHETYPE.RUNT, PIGLIN_ARCHETYPE.GRUNTER]
const tier3PiglinUnits = [PIGLIN_ARCHETYPE.PIGMADILO, PIGLIN_ARCHETYPE.PORTAL_GUARD, PIGLIN_ARCHETYPE.LAVA_LAUNCHER]
const possibleHordeThemes = [HORDE_THEMES.ATTACK, HORDE_THEMES.DEFEND, HORDE_THEMES.OBSTACLE]

const IntializeWaveManager = () => {
    if (LegendWaveManagerSettings === undefined) {
        throw new Error("LegendWaveManagerSettings is undefined, define it to use wave manager functionality")
    }
    OUTPUT_SetGlobalVariable(_WaveCounterVariable, LegendWaveManagerSettings.startingWave)
    OUTPUT_SetGlobalVariable(_CurrentWaveCostVariable, LegendWaveManagerSettings.startingCost)
}

const CurrentCost = () => {
    return QUERY_GetGlobalVariable(_CurrentWaveCostVariable)
}

const CurrentWave = () => {
    return QUERY_GetGlobalVariable(_WaveCounterVariable)
}

const GetWavePacing = (wave) => {
    let wavePacing = null
    for (let i = LegendWaveManagerSettings.wavePacing.length - 1; i >= 0; i--) {
        if (wave >= LegendWaveManagerSettings.wavePacing[i].startWave) {
            wavePacing = LegendWaveManagerSettings.wavePacing[i]
            break
        }
    }
    return wavePacing
}

const CurrentWaveDifficulty = () => {
    const wave = CurrentWave()
    const wavePacing = GetWavePacing(wave)
    // Get current difficulty in pacing config
    const difficultyIdx = (wave - wavePacing.startWave) % wavePacing.difficulty.length
    return wavePacing.difficulty[difficultyIdx]
}

const IsWaveThemeChange = () => {
    const wave = CurrentWave()
    const wavePacing = GetWavePacing(wave)
    // Get current difficulty in pacing config
    const difficultyIdx = (wave - wavePacing.startWave) % wavePacing.difficulty.length
    // Cycle the theme if it's the final wave in the pacing chart or a specified cycle wave
    return difficultyIdx === wavePacing.difficulty.length - 1 || wavePacing.hordeCycleIndices.includes(difficultyIdx)
}

/**
 * Get the item from a list that has an object of minWaves.
 * @param {number} waveNum the current wave number
 * @param {*} list the list to get the wave data from
 */
const getWaveObjectFromList = (waveNum, list) => {
    if (list[0].minWave !== 0) {
        throw new Error("wave object list must start with a minWave of 0!")
    }
    if (list.length === 1) {
        return list[0]
    }
    for (let i = 1; i < list.length; i++) {
        if (list[i].minWave === undefined) {
            throw new Error(`No minWave in wave object list index ${i}!`)
        }
        if (waveNum < list[i].minWave) {
            return list[i - 1]
        }
    }
    return list[list.length - 1]
}

const GetSpawnInformation = (curWave) => {
    // Math for idealPiglinCount is a logarithmic curve, which rapidly increases at the start, and then eases out at the end.
    // Formula looks like: 50*(log(x*3)^2)
    // This ensures that in later waves we don't have crazy long waves with tons of piglins.
    const idealPiglinCount = Math.round(50 * Math.pow(Math.log10(curWave * 3), 2))
    const additionalSpawns = Math.ceil(Math.max(idealPiglinCount / (MaxPiglinCount / TotalSpawners) - TotalSpawners, 0))
    const totalSpawns = TotalSpawners + additionalSpawns

    const piglinsInGroup = Math.floor(idealPiglinCount / totalSpawns)
    return {
        idealPiglinCount: Math.floor(idealPiglinCount / totalSpawns) * totalSpawns,
        additionalSpawns: additionalSpawns,
        totalSpawns: totalSpawns,
        piglinsInGroup: piglinsInGroup
    }
}

const SetupNewWaveTheme = () => {
    let cycledHordeThemes = []
    for (let i = 0; i < possibleHordeThemes.length; i++) {
        const theme = possibleHordeThemes[i]
        if (QUERY_GetGlobalVariable(GV_HORDE_THEME_ + theme) === 0) {
            cycledHordeThemes.push(i)
        }
    }
    // If we've cycled all the hordes, then reset the GVs
    if (cycledHordeThemes.length <= 0) {
        cycledHordeThemes = [0, 1, 2]
        for (let i = 0; i < possibleHordeThemes.length; i++) {
            const theme = possibleHordeThemes[i]
            OUTPUT_SetGlobalVariable(GV_HORDE_THEME_ + theme, 0)
        }
    }
    const waveThemeIndex = cycledHordeThemes[QUERY_RandomNumberGroup(0, cycledHordeThemes.length - 1, "WaveThemeGroup")]
    OUTPUT_SetGlobalVariable(GV_CURRENT_WAVE_THEME, waveThemeIndex)
    OUTPUT_SetGlobalVariable(GV_HORDE_THEME_ + possibleHordeThemes[waveThemeIndex], 1)
    Logv(`Setting new wave theme to ${possibleHordeThemes[waveThemeIndex]}`)
    return waveThemeIndex
}

// Debug only, used in slash commands
const DebugSetHordeTheme = (newHordeThemeIndex) => {
    OUTPUT_SetGlobalVariable(GV_CURRENT_WAVE_THEME, newHordeThemeIndex)
    SetRandomCompositionForWave()
}

const SetRandomCompositionForWave = () => {
    const curWave = CurrentWave()
    const curWaveDifficulty = CurrentWaveDifficulty()
    const waveTheme = possibleHordeThemes[QUERY_GetGlobalVariable(GV_CURRENT_WAVE_THEME)]

    const possibleComps = []
    for (let i = 0; i < LegendWaveManagerSettings.unitComps.length; i++) {
        const comp = LegendWaveManagerSettings.unitComps[i]
        if (comp.minWave >= curWave) {
            continue
        }
        if (comp.difficulty !== curWaveDifficulty) {
            continue
        }
        if (curWave % 10 === 0) {
            if (comp.theme !== HORDE_THEMES.ALL) {
                continue
            }
        } else if (comp.theme !== waveTheme) {
            continue
        }

        possibleComps.push(i)
    }
    if (possibleComps.length === 0) {
        throw new Error("No possible piglin unit compositions found!")
    }

    OUTPUT_SetGlobalVariable(GV_CURRENT_WAVE_COMP_INDEX, possibleComps[QUERY_RandomNumberGroup(0, possibleComps.length - 1, "Wave")])
}

/**
 * Returns one unmutated composition in `unitComps` that is valid for this current wave and difficulty.
 */
const GetRandomCompositionForCurrentWave = () => {
    return LegendWaveManagerSettings.unitComps[QUERY_GetGlobalVariable(GV_CURRENT_WAVE_COMP_INDEX)]
}

/**
 * Builds a wave group for a specific group of units to spawn in
 * @param {number} groupNum the spawn group that this is a part of
 * @returns Returns a list of arrays, index 0 is a string with the unit archetype, index 1 is the number of units
 */
const BuildWave = (groupNum, villageId) => {
    const maxCost = CurrentCost()
    const units = []
    const curWave = CurrentWave()
    const spawnInfo = GetSpawnInformation(curWave)
    const maxTier3Units = getWaveObjectFromList(curWave, LegendWaveManagerSettings.maxTier3Units).unitCount

    const totalComposition = GetRandomCompositionForCurrentWave().spawns[groupNum]

    let totalUnits = 0
    let currentCost = 0
    for (let i = 0; i < totalComposition.units.length; i++) {
        const unitData = totalComposition.units[i]
        if (unitData.cost + currentCost > maxCost) {
            continue
        }
        currentCost += unitData.cost
        totalUnits += totalComposition.units[i].count
    }

    const compositionMultiplier = QUERY_GetGlobalVariable(GV_COMPOSITION_MULTIPLIER) - 1

    let totalUnitCount = 0
    for (let i = 0; i < totalComposition.units.length; i++) {
        const unitData = totalComposition.units[i]
        let newUnitCount = Math.min(unitData.count + unitData.count * (compositionMultiplier * unitData.waveScaling), Math.max(unitData.count, unitData.maxCount))
        if (newUnitCount < 1) {
            continue
        }
        newUnitCount = Math.round(newUnitCount)
        totalUnitCount += newUnitCount
        units.push([unitData.id, newUnitCount])
    }

    // Setup structure placement
    const maxStructuresInWave = getWaveObjectFromList(curWave, LegendWaveManagerSettings.maxStructuresBuilt).structureCount
    const currentStructuresBuilt = QUERY_GetGlobalVariable(GV_STRUCTURES_BUILT_IN_WAVE)
    if (currentStructuresBuilt < maxStructuresInWave && totalComposition.buildOptions !== undefined) {
        const engineerDeck = DECK_Empty()
        for (let i = 0; i < Math.min(maxStructuresInWave - currentStructuresBuilt, totalComposition.buildOptions.length); i++) {
            const structure = BuildableCard(totalComposition.buildOptions[i].id, totalComposition.buildOptions[i].count)
            DECK_MultiplyByMultipleRules(structure, [ZoneFilterCard("Ring2"), PlacementPreferenceCard(PLACEMENT_RANDOM), PlacementPreferenceCard("placeWithoutSpacing"), PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), ForceBuildingPlacementCard("forceBuildingPlacement")])
            DECK_PutOnBottomOf(structure, engineerDeck)
            Logv(`trying to place BuildableCard(${totalComposition.buildOptions[i].id}, ${totalComposition.buildOptions[i].count})`)
            IncrementGlobal(GV_STRUCTURES_BUILT_IN_WAVE)
        }
        if (DECK_Count(engineerDeck) > 0) {
            DECK_Shuffle(engineerDeck)
            OUTPUT_AppendNamedDeck(TICKET_BUILD_DECK_NAME + villageId, engineerDeck)
        }
    }

    return units
}

const IncrementWave = (villageId) => {
    const newWave = CurrentWave() + 1
    OUTPUT_SetGlobalVariable(_WaveCounterVariable, newWave)
    let cost = CurrentCost()
    cost += LegendWaveManagerSettings.costIncrease
    OUTPUT_SetGlobalVariable(_CurrentWaveCostVariable, cost)
    Logi(`NEW COST '${cost}' FOR WAVE ${newWave}!`)
    SetupWave()
    // Clear out the wave's build deck
    OUTPUT_SetNamedDeck(TICKET_BUILD_DECK_NAME + villageId, DECK_Empty())
    return newWave
}

const SetupWave = () => {
    // Setup compositions
    if (IsWaveThemeChange()) {
        IncrementGlobal(GV_COMPOSITION_MULTIPLIER)
        SetupNewWaveTheme()
    }
    SetRandomCompositionForWave()
    // Setup buffs
    const possibleBuffs = GetPossiblePiglinBuffs()
    const currentWave = CurrentWave()
    const buffCount = getWaveObjectFromList(currentWave, LegendWaveManagerSettings.buffCounts).buffsToGive
    Logv("buff count: " + buffCount)
    if (buffCount > QUERY_GetGlobalVariable(GV_BUFF_TOTAL_COUNT)) {
        const possibleBuffIndex = QUERY_RandomNumberGroup(0, possibleBuffs.length - 1, `WavePiglinBuff`)
        const newBuffIndex = possibleBuffs[possibleBuffIndex]
        const newBuff = LegendWaveManagerSettings.buffs[newBuffIndex]
        IncrementGlobal(GV_BUFF_COUNT_ + newBuff.name)
        IncrementGlobal(GV_BUFF_TOTAL_COUNT)
        OUTPUT_SetGlobalVariable(GV_BUFF_WAVE_ + currentWave, newBuffIndex)
    }
}

const GetPossiblePiglinBuffs = () => {
    const possibleBuffs = []
    for (let i = 0; i < LegendWaveManagerSettings.buffs.length; i++) {
        const buff = LegendWaveManagerSettings.buffs[i]
        if (buff.maxLevel > 0 && QUERY_GetGlobalVariable(GV_BUFF_COUNT_ + buff.name) >= buff.maxLevel) {
            continue
        }
        // Just push the array index
        possibleBuffs.push(i)
    }
    return possibleBuffs
}

const GetCurrentPiglinBuffs = () => {
    const totalBuffs = QUERY_GetGlobalVariable(GV_BUFF_TOTAL_COUNT)
    const currentBuffs = []
    for (let i = 1; i <= totalBuffs; i++) {
        const buffIndex = QUERY_GetGlobalVariable(GV_BUFF_WAVE_ + i)
        currentBuffs.push(LegendWaveManagerSettings.buffs[buffIndex])
    }

    return currentBuffs
}

const ApplyPiglinBuffs = (entities) => {
    const buffsToApply = GetCurrentPiglinBuffs()
    const allBuffs = {}
    const stackableBuffs = {}
    for (let i = 0; i < buffsToApply.length; i++) {
        const buff = buffsToApply[i]

        if (allBuffs[buff.name] === undefined) {
            allBuffs[buff.name] = 1
        } else {
            allBuffs[buff.name] += 1
        }

        if (buff.stackable) {
            OUTPUT_ApplyBuff(entities, buff.id)
        } else {
            if (stackableBuffs[buff.id] === undefined) {
                stackableBuffs[buff.id] = 1
            } else {
                stackableBuffs[buff.id] += 1
            }
        }
    }

    for (const [buffName, buffCount] of Object.entries(stackableBuffs)) {
        OUTPUT_ApplyBuff(entities, buffName + "_" + String(buffCount).padStart(2, "0"))
    }

    let buffPrintString = "Piglin buffs applied to new piglins:\n"
    for (const [buffName, buffCount] of Object.entries(allBuffs)) {
        buffPrintString += `${buffName} - ${buffCount}\n`
    }

    Logi(buffPrintString)
}

const SpawnWaveGroup = (spawnPointEntities, villageId) => {
    const waveGroup = IncrementGlobal(GV_GROUPS_SPAWNED_IN_WAVE)
    const currentWave = CurrentWave()
    const spawnInfo = GetSpawnInformation(currentWave)
    const currentComposition = GetRandomCompositionForCurrentWave()

    const WaveUnits = BuildWave(waveGroup - 1, villageId)
    let spawnedEntities = EMPTY_ENTITY_GROUP
    WaveUnits.forEach((unitData) => {
        const unitsToSpawn = unitData[1]
        if (unitsToSpawn > 0) {
            spawnedEntities = OPER_Union(spawnedEntities, SpawnEntitiesAt(spawnPointEntities, unitData[0], unitsToSpawn, TEAM_ORANGE, villageId))
        }
    })

    if (!HasEntities(spawnedEntities)) {
        Loge("LWMS Wave has no units! This may be of concern.")
    } else {
        OUTPUT_AddTag(spawnedEntities, _ManagedUnitTag)
        ApplyPiglinBuffs(spawnedEntities, currentWave)
    }

    if (waveGroup === TotalSpawners) {
        let allSpawnedEntities = QUERY_GetEntitiesWithTagFilter([_ManagedUnitTag], ["donotattack"])
        // Ensure we aren't tracking any dead piglins
        allSpawnedEntities = FILTER_ByHealthPercentage(allSpawnedEntities, 0, true)
        Logi(`Setting up objective for ${QUERY_GetEntitiesCount(allSpawnedEntities)} piglins.`)

        OUTPUT_SetObjectiveHealthBarVisible(QUERY_GetEntitiesWithTagFilter("ll8_chest_combat", []), true)
        OUTPUT_SetupDestroyEntitiesObjectiveWithHealthbarStomp(villageId, allSpawnedEntities, QUERY_GetEntitiesCount(allSpawnedEntities), LegendWaveManagerSettings.faction)

        LISTENFOR_InvasionDestroyEntitiesObjective({
            snippet: "lwms_wave_piglin_counter",
            ownerVillageId: villageId,
            villageId: villageId
        })

        OUTPUT_SetGlobalVariable(GV_LEFTOVER_MID_WAVE_SPAWNS, currentComposition.spawns.length - TotalSpawners)

        for (let i = 0; i < currentComposition.spawns.length - TotalSpawners; i++) {
            const compositionIndex = i + TotalSpawners
            if (currentComposition.spawns[compositionIndex].delay === undefined) {
                throw new Error(`ERROR: composition spawn has no delay ${currentComposition.name} on index ${compositionIndex}!`)
            }
            LISTENFOR_LocalTimer({
                snippet: "lt_wave_mgr_spawn_new_wave",
                ownerVillageId: villageId,
                waitTime: currentComposition.spawns[compositionIndex].delay
            })
        }
    } else if (waveGroup > TotalSpawners) {
        let allSpawnedEntities = QUERY_GetEntitiesWithTagFilter([_ManagedUnitTag], ["donotattack"])
        // Ensure we aren't tracking any dead piglins
        allSpawnedEntities = FILTER_ByHealthPercentage(allSpawnedEntities, 0, true)
        ResetPiglinCountTracker(villageId, allSpawnedEntities, QUERY_GetEntitiesCount(allSpawnedEntities))
    }
    OUTPUT_SetGlobalVariable(GV_LL8_WAVE_ACTIVE, 1)

    return spawnedEntities
}

const ResetPiglinCountTracker = (villageId, newPiglins, newPiglinsCount) => {
    OUTPUT_RemoveDestroyEntitiesObjective(villageId)
    OUTPUT_SetupDestroyEntitiesObjectiveWithHealthbarStomp(villageId, newPiglins, newPiglinsCount, LegendWaveManagerSettings.faction)
}

SNIPPET_LocalTimer("lt_wave_mgr_spawn_new_wave", (payload) => {
    Logv("Triggering delayed wave spawn!")
    DecrementGlobal(GV_LEFTOVER_MID_WAVE_SPAWNS)
    // TODO: This shouldn't be in this file.
    PickSingleNewSpawnTarget(payload.ownerVillageId)
})
