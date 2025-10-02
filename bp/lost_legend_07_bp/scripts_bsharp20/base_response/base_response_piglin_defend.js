SNIPPET_RuleInitialized(GAME_RULE_NAMES.campaignBasesEnabled, (rule) => {
    if (rule.value) {
        OUTPUT_SetGlobalVariable(defendVal.global.engineerBuildTimerDelay, 5)

        LISTENFOR_VillageGenerated({
            snippet: "vg_defend",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            factionName: FACTION_NAME_DEFEND
        })
    }
})

SNIPPET_VillageGenerated("vg_defend", (villageId, _payload) => {
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)
    if (IsSmallOrGreater(baseSize)) {
        InitializeBaseAIs(villageId, defendVal.aiConfig, GetDefendRallyPoints(villageId))
    }

    if (baseSize === BASE_SIZE_BOSS) {
        _DefendBuildBossBase(villageId)
    } else if (baseSize === BASE_SIZE_OUTPOST) {
        const difficulty = GetOutpostDifficultyFromPhase()
        SetEscalationValueAndUpdateAllBarracksForVillageVariation(villageId, defendVal.barracks, difficulty - 1)

        if (IsPiglinRaidingParty(villageId)) {
            SetupMobCages(villageId, defendVal.raidingPartyVars.cageTag)
            SetupRaidingPartyHorn(villageId)
        }

        _DefendBuildFrontlineA(villageId)
    } else if (baseSize === BASE_SIZE_VANGUARD) {
        const difficulty = GetOutpostDifficultyFromPhase()
        SetEscalationValueAndUpdateAllBarracksForVillageVariation(villageId, defendVal.barracks, difficulty - 1)

        if (IsPiglinRaidingParty(villageId)) {
            SetupMobCages(villageId, defendVal.raidingPartyVars.cageTag)
            SetupRaidingPartyHorn(villageId)
        }

        _DefendBuildVanguardA(villageId)
    } else if (IsSmallOrGreater(baseSize)) {
        _DefendBuildSmallMediumLargeBases(villageId, baseSize)
    }

    let cardValueBf = ""
    if (baseSize === BASE_SIZE_SMALL) {
        cardValueBf = "defendPortalSmall"
    } else if (baseSize === BASE_SIZE_MEDIUM) {
        cardValueBf = "defendPortalMedium"
    } else if (baseSize === BASE_SIZE_LARGE) {
        cardValueBf = "defendPortalLarge"
    }
    if (cardValueBf !== "") {
        LISTENFOR_BuildingFailedToPlace({
            snippet: "bf_portal_failed_to_place",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            cardValue: cardValueBf
        })
    }

    //portal built
    LISTENFOR_BuildingComplete({
        snippet: "bc_defend_portal",
        ownerVillageId: villageId,
        includeTags: ["portal_piglin"],
        villageId: villageId
    })
    if (IsStructureDestructionBase(villageId)) {
        //Experimental Prototype Setup
        _DefendCreatePigCrystalListeners(villageId)
    }

    //Base setup
    LISTENFOR_VillageFinishedBuilding({
        snippet: "vfb_defend_base_setup",
        ownerVillageId: villageId,
        villageId: villageId
    })

    const discreteEncounters = GetDefendDiscreteEncountersData(villageId)
    if (discreteEncounters !== undefined) {
        CreateDiscreteEncountersListeners(villageId, discreteEncounters)
    }

    _DefendCreateBarracksConfigListeners(villageId)

    if (BASE_SIZE_ALL_PORTALS_AND_BOSS.includes(baseSize)) {
        _DefendCreateBarracksAIListeners(villageId)
        
    }
    //S/M/L
    if (BASE_SIZE_ALL_PORTALS_AND_BOSS.includes(baseSize)) {
        //tower counting for mass rebuild
        _DefendTowerCountingListeners(villageId)
    }
    //LARGE ONLY
    if (baseSize === BASE_SIZE_LARGE) {
        _DefendMassRebuildTacticsListeners(villageId)
    }
    
    //set the appearance of the piglins spawned by the obstacle faction
    LISTENFOR_EntitySpawned({
        snippet: "es_set_appearance_to_defend_faction_piglins",
        ownerVillageId: villageId,
        villageId: villageId,
        includeTags: ["piglin", "mob"]
    })

    //Audio
    SetupAudioEntityForBase(villageId, defendVal.music)

    if (baseSize === BASE_SIZE_OUTPOST) {
        SetAudioPhaseForBase(villageId, defendVal.audioPerPhaseArray[0])
    }
})


SNIPPET_VillageDestroyed("vd_magma_boss_base_destroyed", (villageId) => {
    _onDefendBossBaseDefeated(villageId)
})


SNIPPET_BuildingComplete("bc_defend_portal", (portalEntity) => {
    const villageId = QUERY_GetVillageIDFromEntity(portalEntity)
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)

    //portal destruction cineamtics for mob alliances also play from here
    LISTENFOR_DeferredDeath({
        snippet: "dd_defend_portal_destruction",
        ownerVillageId: villageId,
        villageId: villageId,
        entities: portalEntity
    })

    if (baseSize !== BASE_SIZE_SMALL && baseSize !== BASE_SIZE_MEDIUM && baseSize !== BASE_SIZE_LARGE && baseSize !== BASE_SIZE_BOSS) {
        return
    }

    OUTPUT_SetObjectiveHealthBarVisible(portalEntity, false)

    if (baseSize !== BASE_SIZE_BOSS) {
        SetupRespawningEngineers(villageId, 1, 30)
    }

    if (baseSize !== BASE_SIZE_BOSS) {
        SetAudioPhaseForBase(villageId, defendVal.audioPerPhaseArray[0])
    } else if (baseSize === BASE_SIZE_BOSS) {
        SetAudioPhaseForBase(villageId, defendVal.audioPerBossPhaseArray[0])
    }

    //INNER KEEP TRIGGER VOLUME
    const defenseInnerKeepTV = _DefendPortalApproachedListeners(portalEntity, villageId)

    //LISTEN FOR DEFEND Faction DESTRUCTION
    LISTENFOR_VillageDestroyed({
        snippet: "vd_defend_faction_portal",
        ownerVillageId: villageId,
        villageId: villageId,
        payloadEntities: defenseInnerKeepTV, // clean this on portal desruction
        despawned: false
    })

    _DefendCreateStructureDamagedResponseListeners(villageId)
    _DefendCreateStructureDestroyedResponseListeners(villageId)
    _DefendCreatePlayerBuiltStructureResponseListeners(villageId)
    })

SNIPPET_DeferredDeath("dd_defend_portal_destruction", (entity, _payload) => {
    //PlayPortalDestructionCine(entity, FACTION_NAME_DEFEND)
})

SNIPPET_VillageDestroyed("vd_defend_faction_portal", (villageId, payload) => {
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)

    const triggerVolumesToClean = payload.entities
    OUTPUT_DespawnEntities(triggerVolumesToClean)

    //Music: Stop combat music
    const portalAudioEntity = FILTER_ByVillageID(QUERY_GetEntitiesWithTags(["portalAudioTag"]), villageId)
    OUTPUT_SetGlobalVariable(defendVal.global.baseAudioPhase, 0)
    OUTPUT_TriggerPresentationEvent(portalAudioEntity, "on_piglin_combat_stop")

    IncrementGlobal(defendVal.global.basesDestroyed)
    if (baseSize === BASE_SIZE_LARGE) {
        IncrementGlobal(defendVal.global.largeBasesDestroyed)
    }

    OUTPUT_SetGlobalVariable(defendVal.global.anyBasesKilled, 1)

    // Cinematics
    SetEscalationValueAndUpdateAllBarracksForVillageVariation(villageId, defendVal.barracks, 0)
})



SNIPPET_VillageFinishedBuilding("vfb_defend_base_setup", (villageId, _payload) => {
    SetupPiglinBase(villageId, defendVal.baseSetup)
})


SNIPPET_PresenceEntered("spe_defend_gameplay", (triggerEntity, _count, _payload) => {
    const villageId = QUERY_GetVillageIDFromEntity(triggerEntity)

    // Check for whether the village needs to reset due to previous disengagement by the player.
    // At this point, all the popcapped entities in the base have already been culled.
    // The village will never be flagged for a reset while a player is in this spatial partition, so we only need to check when we enter.
    if (ShouldBaseReset(villageId)) {
        ResetEscalationAndBarracksForVillageVariation(villageId, defendVal.barracks, defendVal.escalation)
        ResetDiscreteEncounters(villageId)
        SetVillageVariable(villageId, defBattleRepairsVal.responseCountVariable, 0)

        MarkBaseAsReset(villageId)
    }
})

// LL07: Don't play lava coil cinematics for the defend faction
SNIPPET_InheritsFromGameMode("lost_legend_07", () => {
    DoOnce(piglinGeneralVal.globals.firstCoilCinePlayed)
})

///////////ESCALATION PHASES///////////////
//escalation "player close to base" - entering the trigger volume. escalate to phase 1
SNIPPET_SpatialPartitionEntered("spe_defend_general", (triggerEntity, intruderEntity, _payload) => {
    if (IsBaseEscalated(triggerEntity, defendVal.escalation.playerCloseToBase)) {
        return
    }

    MarkBaseAsEscalated(triggerEntity, defendVal.escalation.playerCloseToBase)
    const villageId = QUERY_GetVillageIDFromEntity(triggerEntity)
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)
    const portalEntity = GetVillagePortal(villageId)

    if (IsStructureDestructionBase(villageId) && QUERY_GetGlobalVariable(piglinGeneralVal.globals.firstCoilCinePlayed) !== 0) {
        if (DoOnce(defendVal.global.hasVisitedCoilBase + villageId)) {
            SetPortalInvulnerable(villageId, true)
        }
    }

    if (GetVillageVariable(villageId, "composition_listeners") === 0) {
        SetVillageVariable(villageId, "composition_listeners", 1)
        CreateCompositionRallyPoints(villageId, GetDefendRallyPoints(villageId))
    }

    if (IsBossVillage(villageId)) {
        if (DoOnce(defendVal.global.bossIntroPresented)) {
            // Initializaing this here because the cinematic can get bugged out on Switch (bug 913983)
            LISTENFOR_VillageDestroyed({
                snippet: "vd_magma_boss_base_destroyed",
                ownerVillageId: villageId,
                villageId: villageId
            })
            OUTPUT_TriggerCinematic(defendVal.cinematic.bossIntro, [portalEntity, intruderEntity])
        }
    } else if (IsStructureDestructionBase(villageId)) {
        if (DoOnce(piglinGeneralVal.globals.firstCoilCinePlayed)) {
            DoOnce(defendVal.global.hasVisitedCoilBase + villageId) // needed to make sure the lavacoils at the first base don't become re-invulnerable
            LISTENFOR_CinematicEvent({
                snippet: "ce_defend_portal_shield_on",
                ownerVillageId: villageId,
                eventName: "portal_shield_on"
            })
            OUTPUT_TriggerCinematic(defendVal.cinematic.shieldIntro, [portalEntity, intruderEntity])
        }
    }

    //Play audio if base is invasion action source
    CheckAndPlayInvasionActionOriginPointVO(villageId)

    OUTPUT_SetObjectiveHealthBarVisible(portalEntity, true)

    //SPAWN UNITS FOR VARIATION IF APPLICABLE
    const phase1PGVariation = defendVal.villageComposition[baseSize].phase1PG

    SetEscalationValueAndUpdateAllBarracksForVillageVariation(villageId, defendVal.barracks, 1)

    //SPAWN UNITS FOR VARIATION IF APPLICABLE
    if (IsLarge(baseSize)) {
        const newUnits = SpawnVillageVariationUnits(villageId, phase1PGVariation.spawnedUnits, GetVillagePortalSpawnLocation(villageId))
        if (HasEntities(newUnits)) {
            AssignEntitiesToAI(villageId, newUnits, defendVal.aiConfig[DEFEND_DEFEND_AI.TAG])
        }
    }
})

SNIPPET_CinematicEvent("ce_defend_portal_shield_on", (payload) => {
    SetPortalInvulnerable(payload.ownerVillageId, true)
    Once()
})

SNIPPET_EntitySpawned("es_set_appearance_to_defend_faction_piglins", (piglinEntity) => {
    OUTPUT_OverrideFactionAppearanceByName(piglinEntity, FACTION_NAME_DEFEND)
})


SNIPPET_SpatialPartitionEntered("spe_defend_outpost", () => {
    if (QUERY_GetGlobalVariable("outpostVisited") === 0) {
        OUTPUT_SetGlobalVariable("outpostVisited", 1)
    }
})

// TELEMETRY
SetupDefaultTelemetryForPiglinBase(FACTION_NAME_DEFEND)
