const GV_LG1_GAME_STATE_TRACKER = "gv_lg1_game_state_tracker"
const VICTORY_GAME_STATE_VALUE_LG1 = 1
const DEFEAT_GAME_STATE_VALUE_LG1 = 2
const GV_LG1_CENTRAL_VILLAGE_ID = "gv_lg1_central_village_id"
const GV_LG1_CURRENT_WAVE = "gv_lg1_current_wave"

const legend1Val = {
    global: {
        resourcesIncreasedPastLow: "resources_increased_past_low",
        resourceWarningCanActivate: "resource_warning_can_activate"
    }
}

SNIPPET_InheritsFromGameMode("lost_legend_01", () => {
    LISTENFOR_VillageGenerated({
        snippet: "vg_lg1_central_village_placed",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        factionName: CULTURE_NAME_VILLAGERS
    })

    for (const faction of FACTION_PIGLINS_ALL) {
        LISTENFOR_VillageGenerated({
            snippet: "vg_lg1_piglin_bases",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            factionName: faction
        })
    }

    LISTENFOR_PlayersReady({
        snippet: "pr_lg1_game_starts",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    LISTENFOR_PlayerConnected({
        snippet: "pc_load_lost_legend_1",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })
})

SNIPPET_PlayerConnected("pc_load_lost_legend_1", (_playerEntity, _isReconnecting, _payload) => {
    OUTPUT_UpdateHUDVisibility("hud_compass", true)
    const gameState = QUERY_GetGlobalVariable(GV_LG1_GAME_STATE_TRACKER)
    if (gameState === VICTORY_GAME_STATE_VALUE_LG1) {
        LISTENFOR_PlayersReady({
            snippet: "pr_legend_players_ready_victory",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT
        })
    } else if (gameState === DEFEAT_GAME_STATE_VALUE_LG1) {
        LISTENFOR_PlayersReady({
            snippet: "pr_legend_players_ready_defeat",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT
        })
    }
})

SNIPPET_PlayersReady("pr_legend_players_ready_victory", (_entity) => {
    _Victory()
    Once()
})

SNIPPET_PlayersReady("pr_legend_players_ready_defeat", (_entity) => {
    OUTPUT_Announce("lost_legend_01_failure", [])
    LISTENFOR_LocalTimer({
        snippet: "lt_l1_fail_timer",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
    Once()
})

SNIPPET_PlayersReady("pr_lg1_game_starts", (_payload) => {
    SetRoamingInvisibleSpawnersState(false)
    SetMobWorldSpawnersState(false)
    SetMountWorldSpawnerState(false)
    OUTPUT_SetGlobalVariable(GV_LG1_CURRENT_WAVE, Legend1GeneralConfig.startingWave)

    LISTENFOR_ResourcesChanged({
        snippet: "rc_resources_ran_out",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        resourceName: "wood"
    })

    LISTENFOR_ResourcesChanged({
        snippet: "rc_resources_ran_out",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        resourceName: "stone"
    })

    LISTENFOR_ResourcesChanged({
        snippet: "rc_resources_ran_out",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        resourceName: "iron"
    })

    LISTENFOR_ResourcesChanged({
        snippet: "rc_resources_ran_out",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        resourceName: "coal"
    })

    LISTENFOR_ResourcesChanged({
        snippet: "rc_resources_ran_out",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        resourceName: "diamond"
    })

    LISTENFOR_ResourcesChanged({
        snippet: "rc_resources_ran_out",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        resourceName: "redstone"
    })

    LISTENFOR_ResourcesChanged({
        snippet: "rc_resources_ran_out",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        resourceName: "gold"
    })

    LISTENFOR_PlayerConnected({
        snippet: "pc_lg1_game_reconnects",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })
    Once()
})

SNIPPET_PlayerConnected("pc_lg1_game_reconnects", (_payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_ll01_saved_game_load", "Music")
})

SNIPPET_ResourcesChanged("rc_resources_ran_out", (_resourceName, _teamID, previousAmount, currentAmount) => {
    if (currentAmount <= Legend1GeneralConfig.resourceLowWarningThreshold && currentAmount < previousAmount) {
        OUTPUT_Announce("lost_legend_01_resources_low", [])
        const fountain = FILTER_ByFactionName(QUERY_GetAllVillages(), CULTURE_NAME_VILLAGERS)
        _playLegend1LowResourcesStinger(fountain)
    }
})

SNIPPET_CinematicFinished("cf_lg1_intro_cinematic", (_payload) => {
    LISTENFOR_LocalTimer({
        snippet: "lt_lg1_intro_timer_message_buffer",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 2
    })
})

SNIPPET_LocalTimer("lt_lg1_intro_timer_message_buffer", (_payload) => {
    OUTPUT_Announce("lost_legend_01_welcome_message", String(Legend1GeneralConfig.numberOfWavesBeforeReward))
    LISTENFOR_LocalTimer({
        snippet: "lt_lg1_intro_timer",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: Legend1GeneralConfig.introTimer
    })
})

SNIPPET_LocalTimer("lt_lg1_intro_timer", (_payload) => {
    const currentWave = QUERY_GetGlobalVariable(GV_LG1_CURRENT_WAVE)
    const allPortals = FILTER_ByTeam(QUERY_GetAllVillages(), TEAM_ORANGE)
    _StartingResources()
    _SetWaveTimer(currentWave, HandcraftedWavesConfig[currentWave].timeBeforeWaveBegins + 1)

    ForEachEntities(allPortals, (portal) => {
        OUTPUT_SetOverrideForCompassMaxRange(portal, 0)
    })

    // warning timer doesnt need to pass any data through so the listeners can continue existing for each timer and dont
    // need to be reset up every wave
    _setWarningTimer(Legend1GeneralConfig.timeToFlashFor)

    if (currentWave === 1) {
        LISTENFOR_Timer({
            snippet: "lt_notify_wave_prep",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            timerName: "waveCountdownTimer",
            threshold: HandcraftedWavesConfig[currentWave].timeBeforeWaveBegins
        })
    } else {
        return
    }
})

const _SetWaveTimer = (currentWave, timerLength) => {
    OUTPUT_SetNamedTimer("waveCountdownTimer", timerLength)
    OUTPUT_DisplayNamedTimer("waveCountdownTimer", true, true)
    LISTENFOR_Timer({
        snippet: "lt_begin_wave",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "waveCountdownTimer",
        threshold: 0,
        payloadInt: currentWave
    })
}

SNIPPET_Timer("lt_notify_wave_prep", (timeLeft) => {
    OUTPUT_Announce("lost_legend_01_wave_preparation", String(Math.floor(timeLeft)))
    Once()
})

SNIPPET_Timer("lt_begin_wave", (_timeLeft, payload) => {
    _WaveBuilder()
    OUTPUT_Announce("lost_legend_01_current_wave", String(payload.int))
    Once()
})

const _setWarningTimer = (threshold) => {
    LISTENFOR_Timer({
        snippet: "t_flash_timer",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: "waveCountdownTimer",
        threshold: threshold
    })
    for (let i = 1; i <= threshold; i++) {
        LISTENFOR_Timer({
            snippet: "t_play_warning_sound",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            timerName: "waveCountdownTimer",
            threshold: i
        })
    }
}

SNIPPET_Timer("t_flash_timer", (timeLeft) => {
    OUTPUT_FlashNamedTimer("waveCountdownTimer", timeLeft)
})

SNIPPET_Timer("t_play_warning_sound", (_timeLeft) => {
    const fountain = FILTER_ByFactionName(QUERY_GetAllVillages(), CULTURE_NAME_VILLAGERS)
    _playLegend1CountdownStinger(fountain)
})

//=========== WAVES SETUP ==========
const _WaveBuilder = () => {
    const waveLevel = QUERY_GetCurrentWaveLevel()
    Logi("Current Wave Level " + waveLevel)
    OUTPUT_SetWaveLevel(waveLevel + 1)

    let allPiglins = EMPTY_ENTITY_GROUP
    const currentWave = QUERY_GetGlobalVariable(GV_LG1_CURRENT_WAVE)
    const allPortals = FILTER_ByTeam(QUERY_GetAllVillages(), TEAM_ORANGE)
    const usedPortals = FILTER_RandomCount(allPortals, HandcraftedWavesConfig[currentWave].portalsUsed)
    const villageId = QUERY_GetGlobalVariable(GV_LG1_CENTRAL_VILLAGE_ID)

    OUTPUT_Announce("lost_legend_01_current_wave", String(currentWave))

    const villageEntities = QUERY_GetEntitiesOwnedByVillage(villageId)
    const audioEntity = FILTER_ByTagFilter(villageEntities, ["ll1_music_entity"], [])
    Logi("THIS IS THE AUDIO ENTITY ------------->>>>> " + audioEntity)

    //threat level 0 for normal waves
    //level 1 for key waves
    //final wave level 2
    if (currentWave === 5 || currentWave === 10 || currentWave === 15) {
        if (HasEntities(audioEntity)) {
            Logi("ABOUT TO CHANGE THE MUSIC PHASE to PHASE 1")
            OUTPUT_SetEmitterState(audioEntity, "phase1")
            _playLegend1BuildStinger(usedPortals)
        }
    } else if (currentWave === 20) {
        Logi("ABOUT TO CHANGE THE MUSIC PHASE to PHASE 2")
        OUTPUT_SetEmitterState(audioEntity, "phase2")
        _playLegend1BuildStinger(usedPortals)
    } else {
        if (HasEntities(audioEntity)) {
            Logi("ABOUT TO CHANGE THE MUSIC PHASE to PHASE 0")
            OUTPUT_SetEmitterState(audioEntity, "phase0")
            _playLegend1AttackStinger(usedPortals)
        }
    }

    ForEachEntities(usedPortals, (portal) => {
        const portalId = QUERY_GetVillageIDFromEntity(portal)

        for (const composition of HandcraftedWavesConfig[currentWave].composition) {
            const piglins = SpawnEntitiesInVillage(composition.archetype, composition.quantity, TEAM_ORANGE, portalId, 20, 20, undefined, villageId)
            allPiglins = OPER_Union(allPiglins, piglins)
        }

        AssignEntitiesToAI(portalId, allPiglins, defendVal.aiConfig[DEFEND_SIEGE_AI.TAG])

        //set waypoint visibility range on active portals, make waypoints visible
        OUTPUT_SetOverrideForCompassMaxRange(portal, 500)
    })

    const piglinCount = QUERY_GetEntitiesCount(allPiglins)
    Logi("TOTAL PIGLIN COUNT: " + piglinCount)

    if (HasEntities(allPiglins)) {
        OUTPUT_SetupDestroyEntitiesObjective(villageId, allPiglins, piglinCount, FACTION_NAME_DEFEND)
        LISTENFOR_InvasionDestroyEntitiesObjective({
            snippet: "deo_lg1_piglin_counter",
            ownerVillageId: villageId,
            villageId: villageId,
            threshold: Legend1GeneralConfig.thresholdOfLivingPiglinsBeforeNextWaveBegins
        })
    }
}

const _PrepareNextWave = () => {
    const villageId = QUERY_GetGlobalVariable(GV_LG1_CENTRAL_VILLAGE_ID)
    const currentWave = QUERY_GetGlobalVariable(GV_LG1_CURRENT_WAVE)
    const allPortals = FILTER_ByTeam(QUERY_GetAllVillages(), TEAM_ORANGE)

    ForEachEntities(allPortals, (portal) => {
        //make waypoints invisible
        OUTPUT_SetOverrideForCompassMaxRange(portal, 0)
    })

    Logi("Preparing next wave...")
    OUTPUT_Announce("lost_legend_01_wave_beaten", String(currentWave))
    if (currentWave === 20) {
        _playLegend1SuccessStinger(GetVillageFountain(villageId))
    }
    //clear previous wave number so new wave can appear
    OUTPUT_AnnounceInterrupt(ONBOARDING_MESSAGE_PRIORITY)
    //clear objective so new objective can be initialized
    OUTPUT_RemoveDestroyEntitiesObjective(villageId)
    //increment wave
    IncrementGlobal(GV_LG1_CURRENT_WAVE)
    //unlock tech
    _UnlockTechForLastWave()
    //enable chests
    _EnableChest()
    _ChangeArmySizeBasedOnWave(currentWave)
    _SetWaveTimer(currentWave, HandcraftedWavesConfig[currentWave].timeBeforeWaveBegins + 10)
}

const _UnlockTechForLastWave = () => {
    const previousWave = QUERY_GetGlobalVariable(GV_LG1_CURRENT_WAVE) - 1
    for (const tech of HandcraftedWavesConfig[previousWave].techUnlocked) {
        OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, tech, 1, true)
    }

    const player = RandomEntity(GetAllPlayers())
    if (HasEntities(player)) {
        if (previousWave === 1) {
            //unlock iron
            OUTPUT_Announce("l1_iron1", [])
        } else if (previousWave === 2) {
            //unlock coal
            OUTPUT_Announce("l1_coal1", [])
        } else if (previousWave === 3) {
            //increase iron
            OUTPUT_SetResourceCap(player, "iron", 300)
            OUTPUT_Announce("l1_iron2", [])
        } else if (previousWave === 4) {
            //increase coal
            OUTPUT_SetResourceCap(player, "coal", 300)
            OUTPUT_Announce("l1_coal2", [])
        } else if (previousWave === 5) {
            //unlock diamond
            OUTPUT_Announce("l1_diamond1", [])
        } else if (previousWave === 6) {
            //unlock redstone
            OUTPUT_Announce("l1_redstone1", [])
        } else if (previousWave === 7) {
            //increase diamond
            OUTPUT_SetResourceCap(player, "diamond", 300)
            OUTPUT_Announce("l1_diamond2", [])
        } else if (previousWave === 8) {
            //increase redstone
            OUTPUT_SetResourceCap(player, "redstone", 300)
            OUTPUT_Announce("l1_redstone2", [])
        } else if (previousWave === 9) {
            //increase common bank 1
            OUTPUT_SetResourceCap(player, "wood", 750)
            OUTPUT_SetResourceCap(player, "stone", 750)
            OUTPUT_SetResourceCap(player, "emerald", 200)
            OUTPUT_SetResourceCap(player, "xp_common", 200)
            OUTPUT_Announce("l1_common1", [])
        } else if (previousWave === 10) {
            //increase common bank 2
            OUTPUT_SetResourceCap(player, "wood", 1500)
            OUTPUT_SetResourceCap(player, "stone", 1500)
            OUTPUT_SetResourceCap(player, "emerald", 400)
            OUTPUT_SetResourceCap(player, "xp_common", 400)
            OUTPUT_Announce("l1_common1", [])
        } else if (previousWave === 11) {
            //unlock blast tower
            OUTPUT_Announce("l1_blastTower1", [])
        } else if (previousWave === 12) {
            //unlock stun tower
            OUTPUT_Announce("l1_stunTower1", [])
        } else if (previousWave === 13) {
            //unlock frost tower
            OUTPUT_Announce("l1_frostTower1", [])
        } else if (previousWave === 14) {
            //unlock warriors
            OUTPUT_Announce("l1_warriors1", [])
        } else if (previousWave === 15) {
            //unlock first of diorite
            OUTPUT_Announce("l1_firstOfDiorite1", [])
        } else if (previousWave === 16) {
            //unlock first of stone
            OUTPUT_Announce("l1_firstOfStone1", [])
        } else if (previousWave === 17) {
            //unlock first of brick
            OUTPUT_Announce("l1_firstOfBrick1", [])
        } else if (previousWave === 18) {
            //unlock first of oak
            OUTPUT_Announce("l1_firstOfOak1", [])
        } else if (previousWave === 19) {
            //increase common bank 3
            OUTPUT_SetResourceCap(player, "wood", 2000)
            OUTPUT_SetResourceCap(player, "stone", 2000)
            OUTPUT_SetResourceCap(player, "emerald", 550)
            OUTPUT_SetResourceCap(player, "xp_common", 550)
            OUTPUT_Announce("l1_common1", [])
        } else {
            return
        }
    }
}

//=========== RESOURCES ==========
const _StartingResources = () => {
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, StartingResources.wood.name, StartingResources.wood.quantity, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, StartingResources.stone.name, StartingResources.stone.quantity, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, StartingResources.lapis.name, StartingResources.lapis.quantity, false)
    // OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "gather_wood", 1, false)
    // OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "gather_stone", 1, false)
}

SNIPPET_PlayerInteracted("pi_lg1_village_chest_interacted", (_playerEntity, interactedEntity, _payload) => {
    const attractorFX = QUERY_GetEntitiesWithTags("attractorOnboarding")
    if (HasEntities(attractorFX)) OUTPUT_DespawnEntities(attractorFX)
    OUTPUT_AddVisualState(interactedEntity, "open_chest")
    OUTPUT_SetInteractionState(interactedEntity, false)
    _GrantWaveResources()
})

const _SetupCentralVillageChest = () => {
    const chest = RandomEntity(QUERY_GetEntitiesWithTags(["village_treasure_chest_interact"]))
    OUTPUT_AddVisualState(chest, "open_chest")
    OUTPUT_SetInteractionState(chest, false)
    LISTENFOR_PlayerInteracted({
        snippet: "pi_lg1_village_chest_interacted",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["village_treasure_chest_interact"]
    })
}

const _GrantWaveResources = () => {
    const previousWave = QUERY_GetGlobalVariable(GV_LG1_CURRENT_WAVE) - 1
    let rewardsContentString = ""
    for (const resourceType of HandcraftedWavesConfig[previousWave].waveResources) {
        const currentResources = QUERY_GetTeamResource(TEAM_BLUE, resourceType.name)
        const currentResourceMax = QUERY_GetTeamResourceMax(TEAM_BLUE, resourceType.name)
        const resourceDiff = currentResourceMax - currentResources
        const resourcestoGive = Math.min(resourceDiff, resourceType.quantity)

        OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, resourceType.name, resourcestoGive, false)
        rewardsContentString += `|*[style.bold]|${resourcestoGive} |+[key.item.${resourceType.name}]||*[style]|`
    }
    OUTPUT_Announce("lost_legend_01_resources_granted", [rewardsContentString])
}

const _EnableChest = () => {
    const chest = RandomEntity(QUERY_GetEntitiesWithTags(["village_treasure_chest_interact"]))
    OUTPUT_RemoveVisualState(chest, "open_chest")
    OUTPUT_SetInteractionState(chest, true)
    SpawnEntitiesAt(chest, "badger:fx_attractor_onbording", 1, TEAM_BLUE)
}

const _ChangeArmySizeBasedOnWave = (currentWave) => {
    if (currentWave < 10) {
        OUTPUT_SetTicketCap(TICKET_SPAWN, currentWave * 10)
    } else {
        OUTPUT_SetTicketCap(TICKET_SPAWN, 100)
    }
}

//=========== PIGLIN INITIAL SETUP ==========
SNIPPET_VillageGenerated("vg_lg1_piglin_bases", (villageId, _payload) => {
    LISTENFOR_BuildingComplete({
        snippet: "bc_lg1_portal_built",
        ownerVillageId: villageId,
        includeTags: TAG_PORTAL_PIGLIN,
        payloadInt: villageId
    })
})

SNIPPET_BuildingComplete("bc_lg1_portal_built", (_portal, payload) => {
    SetPortalInvulnerable(payload.int, true)
    Logi("Setting Portal Invulnerable")
})

//======== TIMER AND WAVE PROGRESSION LOGIC ========

SNIPPET_InvasionDestroyEntitiesObjective("deo_lg1_piglin_counter", (_villageId, _destroyedEntity, _remainingPiglins, _payload) => {
    //start a timer to kill all the piglins
    LISTENFOR_LocalTimer({
        snippet: "lt_l1_remainingPiglinsCountdown",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 5
    })
    Once()
})

SNIPPET_LocalTimer("lt_l1_remainingPiglinsCountdown", (_payload) => {
    const villageId = QUERY_GetGlobalVariable(GV_LG1_CENTRAL_VILLAGE_ID)
    const allPiglinEntities = QUERY_GetEntitiesWithTags(["piglin", "mob"])
    const allPiglinCount = QUERY_GetEntitiesCount(allPiglinEntities)
    const villageEntities = QUERY_GetEntitiesOwnedByVillage(villageId)
    const audioEntity = FILTER_ByTagFilter(villageEntities, ["ll1_music_entity"], [])
    const currentWave = QUERY_GetGlobalVariable(GV_LG1_CURRENT_WAVE)

    //If the timer reaches 0, damage remaining piglins by 100 damage every 1 second
    OUTPUT_DamageEntities(allPiglinEntities, 100)

    //if piglin count reaches 0, do the rest
    if (allPiglinCount === 0) {
        Logi("Piglin wave defeated")
        if (QUERY_GetGlobalVariable(GV_LG1_CURRENT_WAVE) === Legend1GeneralConfig.numberOfWavesBeforeReward ) {
            OUTPUT_SetGlobalVariable(GV_LG1_GAME_STATE_TRACKER, VICTORY_GAME_STATE_VALUE_LG1)
            _Victory()
        } else {
            _PrepareNextWave()
        }
        const fountain = FILTER_ByFactionName(QUERY_GetAllVillages(), CULTURE_NAME_VILLAGERS)

        if (currentWave === 5 || currentWave === 10 || currentWave === 15) {
            if (HasEntities(audioEntity)) {
                _playLegend1SuccessStinger(fountain)
            }
        } else if (currentWave === 20) {
            if (HasEntities(audioEntity)) {
                _playLegend1VictoryStinger(fountain)
            }
        } else {
            if (HasEntities(audioEntity)) {
                _playLegend1OnboardingStinger(fountain)
            }
        }

        OUTPUT_SetEmitterState(audioEntity, "ending")
    } else {
        LISTENFOR_LocalTimer({
            snippet: "lt_l1_remainingPiglinsCountdown",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            waitTime: 1
        })
    }
})

//========= FAIL STATE LOGIC =========
SNIPPET_VillageGenerated("vg_lg1_central_village_placed", (villageId, _payload) => {
    LISTENFOR_VillageFinishedBuilding({
        snippet: "vfb_lg1_village_built",
        ownerVillageId: villageId,
        villageId: villageId
    })
    Once()
})

SNIPPET_VillageFinishedBuilding("vfb_lg1_village_built", (villageId, _payload) => {
    _SetupCentralVillageChest()
    OUTPUT_SetGlobalVariable(GV_LG1_CENTRAL_VILLAGE_ID, villageId)
    const fountain = GetVillageCentralStructures(villageId)
    const villageEntity = GetVillageEntityFromID(villageId)

    SpawnEntitiesAt(villageEntity, "badger:music_combat_ll1_village", 1, TEAM_ORANGE, villageId)

    LISTENFOR_EntityDisabled({
        snippet: "ee_lg1_fountain_disabled",
        ownerVillageId: villageId,
        villageId: villageId,
        disabledEntity: fountain
    })

    LISTENFOR_PlayerEnteredVillage({
        snippet: "pev_play_l1_opening_nis",
        ownerVillageId: villageId,
        villageId: villageId,
        threshold: 1
    })

    LISTENFOR_CinematicFinished({
        snippet: "cf_lg1_intro_cinematic",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: Legend1GeneralConfig.introCinematic
    })

    LISTENFOR_CinematicFinished({
        snippet: "cf_lg1_fountain_destroyed_cinematic",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: "ll01_c02"
    })
    Once()
})

SNIPPET_CinematicFinished("cf_lg1_fountain_destroyed_cinematic", (_payload) => {
    OUTPUT_Announce("lost_legend_01_failure", [])
    LISTENFOR_LocalTimer({
        snippet: "lt_l1_fail_timer",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
})

SNIPPET_PlayerEnteredVillage("pev_play_l1_opening_nis", (villageId) => {
    OUTPUT_TriggerCinematic(Legend1GeneralConfig.loadingCine, [])
    LISTENFOR_CinematicFinished({
        snippet: "cf_lg1_loading_cinematic",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: Legend1GeneralConfig.loadingCine,
        payloadInt: villageId
    })
    Once()
})

SNIPPET_CinematicFinished("cf_lg1_loading_cinematic", (payload) => {
    const fountain = GetVillageCentralStructures(payload.int)
    OUTPUT_TriggerCinematic(Legend1GeneralConfig.introCinematic, [fountain])
})

SNIPPET_EntityDisabled("ee_lg1_fountain_disabled", (fountain, _payload) => {
    Logi("=-=-=-=-=-= FOUNTAIN DISABLED -=-=-=-=-=")
    const allBuildings = QUERY_GetEntitiesWithTagFilter(["buildable_structure"], ["hq", "piglin"])
    OUTPUT_DestroyEntities(allBuildings)
    OUTPUT_SetInvulnerable(QUERY_GetEntitiesWithTags("mob"), true)
    _playLegend1GiveUpStinger(fountain)
    OUTPUT_SetGlobalVariable(GV_LG1_GAME_STATE_TRACKER, DEFEAT_GAME_STATE_VALUE_LG1)
})

SNIPPET_LocalTimer("lt_l1_fail_timer", (_payload) => {
    _GameOver()
})

const _GameOver = () => {
    OUTPUT_EndMatch("piglin_team")
}

const _Victory = () => {
    OUTPUT_TelemetryCreateServerEvent("cm_success_event", false)
    OUTPUT_TelemetryRecordEvent()
    OUTPUT_Announce("lost_legend_01_victory", [])
    LISTENFOR_LocalTimer({
        snippet: "lt_lg1_reward_announce",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
}

SNIPPET_LocalTimer("lt_lg1_reward_announce", (_payload) => {
    OUTPUT_EndMatch("team_two")
    //OUTPUT_Announce("lost_legend_01_marketplace_reward", [])
})

//audio stinger functions
//regular wave intro
const _playLegend1AttackStinger = (entityToPlayFrom) => {
    OUTPUT_SendPositionalAudio("BAE_mus_stinger_ll1_normal_wave_start", entityToPlayFrom)
}

//special wave intro
const _playLegend1BuildStinger = (entityToPlayFrom) => {
    OUTPUT_SendPositionalAudio("BAE_mus_stinger_ll1_special_wave_start", entityToPlayFrom)
}

//player death
const _playLegend1GiveUpStinger = (entityToPlayFrom) => {
    OUTPUT_SendPositionalAudio("BAE_mus_stinger_ll1_hero_death", entityToPlayFrom)
}

//for every successful wave completed
const _playLegend1OnboardingStinger = (entityToPlayFrom) => {
    OUTPUT_SendPositionalAudio("BAE_mus_stinger_ll1_normal_wave_complete", entityToPlayFrom)
}

//low resources
const _playLegend1LowResourcesStinger = (entityToPlayFrom) => {
    OUTPUT_SendPositionalAudio("BAE_ui_spawn_cost_required", entityToPlayFrom)
}

//tick tick tick countdown before each wave
const _playLegend1CountdownStinger = (entityToPlayFrom) => {
    OUTPUT_SendPositionalAudio("BAE_ui_ig_ll1_wave_start_countdown", entityToPlayFrom)
}

//bonus success stinger
const _playLegend1SuccessStinger = (entityToPlayFrom) => {
    OUTPUT_SendPositionalAudio("BAE_mus_stinger_ll1_special_wave_complete", entityToPlayFrom)
}

//final wave complete success stiner
const _playLegend1VictoryStinger = (entityToPlayFrom) => {
    OUTPUT_SendPositionalAudio("BAE_mus_stinger_ll1_final_wave_complete", entityToPlayFrom)
}