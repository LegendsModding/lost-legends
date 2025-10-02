/* -------------------------------------------------------------------------- */
/*                               Base Bootstrap                               */
/* -------------------------------------------------------------------------- */

SNIPPET_RuleInitialized(GAME_RULE_NAMES.campaignBasesEnabled, (rule) => {
    if (rule.value) {
        LISTENFOR_VillageGenerated({
            snippet: "vg_obstacle",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            factionName: FACTION_NAME_OBSTACLE
        })
    }
})

SNIPPET_SpatialPartitionEntered("spe_obstacle_general", (triggerEntity, intruderEntity, _payload) => {
    const villageId = QUERY_GetVillageIDFromEntity(triggerEntity)
    const villageSize = QUERY_GetFactionSizeFromVillageID(villageId)
    const villageFlavour = GetVillageFlavour(villageId)
    const portalEntity = GetVillagePortal(villageId)
    if (GetVillageVariable(villageId, "composition_listeners") === 0) {
        SetVillageVariable(villageId, "composition_listeners", 1)
        if (obstacleVal.rallypoints.hasOwnProperty(villageSize)) {
            CreateCompositionRallyPoints(villageId, obstacleVal.rallypoints[villageSize][villageFlavour])
        }
    }

    if (DoOnce(obstacleVal.global.hasVisitedCoilBase + villageId)) {
        SetPortalInvulnerable(villageId, true)
    }
    if (IsBossVillage(villageId)) {
        if (DoOnce(obstacleVal.global.bossIntroPresented)) {
            _ObstacleCreateBossListeners(villageId)
        }
    }

    OUTPUT_SetObjectiveHealthBarVisible(portalEntity, true)

    // Escalation
    if (!IsBaseEscalated(triggerEntity, obstacleVal.escalation.phase1.name)) {
        MarkBaseAsEscalated(triggerEntity, obstacleVal.escalation.phase1.name)
        SetEscalationValueAndUpdateAllBarracksForVillageVariation(villageId, obstacleVal.barracks, 1)
    }
})

/* -------------------------------------------------------------------------- */
/*                                Utility/Logic                               */
/* -------------------------------------------------------------------------- */

SNIPPET_PresenceEntered("spe_obstacle_gameplay", (triggerEntity, _count, _payload) => {
    const villageId = QUERY_GetVillageIDFromEntity(triggerEntity)

    // Check for whether the village needs to reset due to previous disengagement by the player.
    // At this point, all the popcapped entities in the base have already been culled.
    // The village will never be flagged for a reset while a player is in this spatial partition, so we only need to check when we enter.
    if (ShouldBaseReset(villageId)) {
        const escalationkeys = {}
        for (const phase in obstacleVal.escalation) {
            escalationkeys[phase.name] = phase.name
        }
        ResetBoss(villageId)
        ResetEscalationAndBarracksForVillageVariation(villageId, obstacleVal.barracks, escalationkeys)
        ResetDiscreteEncounters(villageId)
        MarkBaseAsReset(villageId)
    }
})

SNIPPET_VillageDestroyed("vd_obstacle_faction_portal", (villageId, payload) => {
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)

    const triggerVolumesToClean = payload.entities
    OUTPUT_DespawnEntities(triggerVolumesToClean)

    if (QUERY_GetGlobalVariable(obstacleVal.global.basesDestroyed) === 0) {
    } else {
    }

    if (QUERY_GetGlobalVariable(obstacleVal.global.basesDestroyed) >= 5) {
    }

    IncrementGlobal(obstacleVal.global.basesDestroyed)
    if (baseSize === BASE_SIZE_LARGE) {
        IncrementGlobal(obstacleVal.global.largeBasesDestroyed)
    }

    OUTPUT_SetGlobalVariable(obstacleVal.global.anyBasesKilled, 1)
    SetEscalationValueAndUpdateAllBarracksForVillageVariation(villageId, obstacleVal.barracks, 0)

    CheckForVictory()
    RemainingBasesAnnouncement()
})

//initialize ais:
SetupBaseAIs(obstacleVal.aiConfig)

/* ----------------------- Village Generation Snippets ---------------------- */

SNIPPET_VillageFinishedBuilding("vfb_obstacle_base_setup", (villageId, _payload) => {
    SetupPiglinBase(villageId, obstacleVal.baseSetup)
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)
    switch (baseSize) {
        case BASE_SIZE_BOSS:
            SetEscalationValueAndUpdateAllBarracksForVillageVariation(villageId, obstacleVal.barracks, obstacleVal.escalation.phase1.escalationLevel)
            break
    }

    if (IsSmallOrGreater(baseSize)) {
        _InitObstacleResponses(villageId, true)
    }
})

SNIPPET_VillageGenerated("vg_obstacle", (villageId, _payload) => {
    DebugOutput("Obstacle Base " + villageId + " has generated", obstacleVal.debug.outputOn)
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)
    if (IsSmallOrGreater(baseSize)) {
        InitializeBaseAIs(villageId, obstacleVal.aiConfig, obstacleVal.piglinRallyPoints)
    }
    LISTENFOR_VillageFinishedBuilding({
        snippet: "vfb_obstacle_base_setup",
        ownerVillageId: villageId,
        villageId: villageId
    })
    LISTENFOR_EntitySpawned({
        snippet: "es_set_appearance_to_obstacle_faction_piglins",
        ownerVillageId: villageId,
        villageId: villageId,
        includeTags: ["piglin", "mob"]
    })
    LISTENFOR_BuildingComplete({
        snippet: "ll3_caged_mobs",
        ownerVillageId: villageId,
        includeTags: ["mob_alliance_mob_cage"],
        villageId: villageId,
        payloadString: "badger:animal_llama"
    })

    LISTENFOR_PlayerInteracted({
        snippet: "ll3_caged_mob_freed",
        ownerVillageId: villageId,
        includeTags: ["mob_alliance_mob_cage"],
        villageId: villageId
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_llama_barracks_built",
        ownerVillageId: villageId,
        includeTags: ["llama_ally_spawner"],
        villageId: villageId
    })
    const districts = {
        northDistrict: {
            name: "obstacleDistrict1",
            card: DistrictCard("obstacleDistrict1"),
            id: 0,
            miniDecks: ["northSpires", "northPlatform"],
            deck: DECK_Empty()
        },
        eastDistrict: {
            name: "obstacleDistrict2",
            card: DistrictCard("obstacleDistrict2"),
            id: 1,
            miniDecks: ["eastSpires", "eastPlatform"],
            deck: DECK_Empty()
        },
        southDistrict: {
            name: "obstacleDistrict3",
            card: DistrictCard("obstacleDistrict3"),
            id: 2,
            miniDecks: ["southSpires", "southPlatform"],
            deck: DECK_Empty()
        },
        westDistrict: {
            name: "obstacleDistrict4",
            card: DistrictCard("obstacleDistrict4"),
            id: 3,
            miniDecks: ["westSpires", "westPlatform"],
            deck: DECK_Empty()
        }
    }

    let baseDeck

    switch (baseSize) {
        case BASE_SIZE_OUTPOST:
            baseDeck = _ObstacleFactionMakeOutpost(villageId)
            SetupMobCages(villageId, obstacleVal.raidingPartyVars.cageTag)
            SetupRaidingPartyHorn(villageId)
            break
        case BASE_SIZE_BOSS:
            baseDeck = _ObstacleFactionMakeBossBase(villageId, BASE_SIZE_BOSS, districts)
            break
        default:
            baseDeck = _ObstacleFactionMakeBase(villageId, baseSize, districts)
            break
    }

    if (baseDeck === null) {
        return
    }

    SetupBasicVillageClearingCards(baseDeck)
    OUTPUT_SetNamedDeck(INSTANT_BUILD_DECK_NAME + villageId, baseDeck)
    AddLlamaSpawnersToBase(villageId)
    if (baseSize === VILLAGE_SIZE_DEBUG) return

    //portal built
    LISTENFOR_BuildingComplete({
        snippet: "bc_obstacle_portal",
        ownerVillageId: villageId,
        includeTags: ["portal_piglin"],
        excludeTags: ["roaming"],
        villageId: villageId
    })
    //Audio
    SetupAudioEntityForBase(villageId, obstacleVal.music)

    if (baseSize === BASE_SIZE_OUTPOST) {
        SetAudioPhaseForBase(villageId, obstacleVal.audioPerPhaseArray[0])
    }

    //common barracks complete listener

    let flavour = GetVillageFlavour(villageId)
    if (baseSize === BASE_SIZE_OUTPOST) flavour += GetOutpostDifficultyFromPhase()
    const discreteEncounters = obstacleVal.discreteEncounters[baseSize][flavour]

    CreateDiscreteEncountersListeners(villageId, discreteEncounters)

    _ObstacleCreateBarracksConfigListeners(villageId)

    if (IsSmallOrGreater(baseSize)) {
        _ObstacleCreateBarracksAITagsListeners(villageId)
    }

    if (baseSize === BASE_SIZE_MEDIUM && GetVillageFlavour(villageId) === VILLAGE_VARIATION_B) {
        _CreateObstacleWallEscalation(villageId)
    }

    _CreateObstacleStructureEscalation(villageId)

    //LARGE ONLY
    if (baseSize === BASE_SIZE_LARGE) {
        _CreateObstacleSpreadTacticEscalation(villageId)
    }
    _ObstacleCreatePigCrystalListeners(villageId)

    let cardValueBf = ""
    if (baseSize === BASE_SIZE_SMALL) {
        cardValueBf = "obstaclePortalSmall"
    } else if (baseSize === BASE_SIZE_MEDIUM) {
        cardValueBf = "obstaclePortalMedium"
    } else if (baseSize === BASE_SIZE_LARGE) {
        cardValueBf = "obstaclePortalLarge"
    }
    if (cardValueBf !== "") {
        LISTENFOR_BuildingFailedToPlace({
            snippet: "bf_portal_failed_to_place",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            cardValue: cardValueBf
        })
    }
})

SNIPPET_EntitySpawned("es_set_appearance_to_obstacle_faction_piglins", (piglinEntity) => {
    OUTPUT_OverrideFactionAppearanceByName(piglinEntity, FACTION_NAME_OBSTACLE)
})

SNIPPET_BuildingComplete("bc_obstacle_portal", (portalEntity) => {
    const villageId = QUERY_GetVillageIDFromEntity(portalEntity)
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)

    if (IsSmallOrGreater(baseSize)) {
        SetVillageVariable(villageId, obstacleVal.village.preventBossBridgeResponse, 0)

        // DEBUG: Ensure base has engineers to ticketed builds can build
        if (baseSize !== BASE_SIZE_BOSS) {
            //SetupRespawningEngineers(villageId, 1, 30)
            SetAudioPhaseForBase(villageId, obstacleVal.audioPerPhaseArray[0])
        } else {
            SetAudioPhaseForBase(villageId, obstacleVal.audioPerBossPhaseArray[0])
        }

        //INNER KEEP TRIGGER VOLUME
        const obstacleInnerKeepTV = SpawnTriggerVolumeWithMultipleTagsets(portalEntity, portalEntity, "badger:spatial_trigger_obstacle_inner", TEAM_ORANGE, villageId, true, TAGSET_PLAYER_OR_MOB)

        LISTENFOR_SpatialPartitionEntered({
            snippet: "spe_obstacle_player_enter_inner_keep",
            ownerVillageId: villageId,
            triggerEntity: obstacleInnerKeepTV
        })
        //LISTEN FOR OBSTACLE Faction DESTRUCTION
        LISTENFOR_VillageDestroyed({
            snippet: "vd_obstacle_faction_portal",
            ownerVillageId: villageId,
            villageId: villageId,
            payloadEntities: obstacleInnerKeepTV, // clean this on portal desruction
            despawned: false
        })

        OUTPUT_SetObjectiveHealthBarVisible(portalEntity, false)
    }
})

//phase 4 triggered // inner keep touched
SNIPPET_SpatialPartitionEntered("spe_obstacle_player_enter_inner_keep", (triggerEntity, _intruderEntity, _payload) => {
    LavaCoilsNudge()
    if (!IsBaseEscalated(triggerEntity, obstacleVal.escalation.phase4.name)) {
        const villageId = QUERY_GetVillageIDFromEntity(triggerEntity)
        const portal = GetVillagePortal(villageId)
        _obstacleEscalate(villageId, obstacleVal.escalation.phase4, GetPlayerOrMobCloseToPortal(portal))
    }
})

SNIPPET_SpatialPartitionEntered("spe_obstacle_outpost", () => {
    if (QUERY_GetGlobalVariable("outpostVisited") === 0) {
        OUTPUT_SetGlobalVariable("outpostVisited", 1)
    }
})

// Telemetry
SetupDefaultTelemetryForPiglinBase(FACTION_NAME_OBSTACLE)
