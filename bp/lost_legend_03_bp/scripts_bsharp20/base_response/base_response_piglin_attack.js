SNIPPET_RuleInitialized(GAME_RULE_NAMES.campaignBasesEnabled, (rule) => {
    if (rule.value) {
        LISTENFOR_VillageGenerated({
            snippet: "vg_attack_base_generated",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            factionName: FACTION_NAME_ATTACK
        })
    }
})
/* 
-------------------------
>>>>> VILLAGE SETUP <<<<<
-------------------------
*/

SNIPPET_VillageGenerated("vg_attack_base_generated", (villageId) => {
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)

    // If this base is a "debug size", we're likely in flatland and don't need to generate anything.
    if (baseSize === VILLAGE_SIZE_DEBUG) {
        return
    }

    SetVillageVariable(villageId, WORLD_SPAWNERS_DISABLED_FOR_BASE, 1)
    //Portal spawned
    LISTENFOR_BuildingComplete({
        snippet: "bc_attack_portal_complete",
        ownerVillageId: villageId,
        includeTags: ["portal_piglin"],
        villageId: villageId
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
    //Set the appearance of the piglins spawned by the attack faction
    LISTENFOR_EntitySpawned({
        snippet: "es_set_appearance_to_attack_faction_piglins",
        ownerVillageId: villageId,
        villageId: villageId,
        includeTags: ["piglin", "mob"]
    })

    LISTENFOR_VillageFinishedBuilding({
        snippet: "vfb_attack_base_setup",
        ownerVillageId: villageId,
        villageId: villageId
    })

    const variationData = _GetAttackVariationData(villageId)
    const discreteEncounters = variationData.discreteEncounters

    if (IsSmallOrGreater(baseSize)) {
        InitializeBaseAIs(villageId, attackVal.aiConfig, variationData.piglinRallyPoints)
    }

    CreateDiscreteEncountersListeners(villageId, discreteEncounters)

    let baseDeck = DECK_Empty()
    let cardValueBf = ""
    if (IsSmall(baseSize)) {
        baseDeck = _AttackFactionMakeSmallBase(villageId)
        cardValueBf = "attackPortalSmall"
    } else if (IsMedium(baseSize)) {
        baseDeck = _AttackFactionMakeMediumBase(villageId)
        cardValueBf = "attackPortalMedium"
    } else if (IsLarge(baseSize)) {
        baseDeck = _AttackFactionMakeLargeBase(villageId)
        cardValueBf = "attackPortalLarge"
    } else if (baseSize === BASE_SIZE_OUTPOST) {
        baseDeck = _AttackFactionMakeFrontlineA(villageId)
    }

    if (cardValueBf !== "") {
        LISTENFOR_BuildingFailedToPlace({
            snippet: "bf_portal_failed_to_place",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            cardValue: cardValueBf
        })
    }

    SetupBasicVillageClearingCards(baseDeck)
    OUTPUT_SetNamedDeck(INSTANT_BUILD_DECK_NAME + villageId, baseDeck)

    AddLlamaSpawnersToBase(villageId)

    //Audio
    SetupAudioEntityForBase(villageId, attackVal.music)

    //BARRACKS CONFIG ----------------------
    _AttackCreateBarracksConfigListeners(villageId)

    //BARRACKS AI TAGS
    _AttackCreateBarracksAITagsListeners(villageId)

    //Player Structure Built Response Listening
    if (IsSmallOrGreater(baseSize)) {
        _AttackCreatePlayerBuiltResponsesListeners(villageId)
    }
    //Piglin Structure Damaged Response Listening
    if (IsSmallOrGreater(baseSize)) {
        _AttackCreateStructureDamagedResponseListeners(villageId)
    }
    //Lava Coils
    _AttackCreatePigCrystalListeners(villageId)
    //Outpost cages
    if (IsOutpost(baseSize)) {
        SetAudioPhaseForBase(villageId, attackVal.audioPerPhaseArray[0])
        const difficulty = GetOutpostDifficultyFromPhase()
        SetEscalationValueAndUpdateAllBarracksForVillageVariation(villageId, attackVal.barracks, difficulty)

        SetupMobCages(villageId, attackVal.raidingPartyVars.cageTag)
        SetupRaidingPartyHorn(villageId)
    }
})

SetupBaseAIs(attackVal.aiConfig)

SNIPPET_VillageFinishedBuilding("vfb_attack_base_setup", (villageId) => {
    SetupPiglinBase(villageId, attackVal.baseSetup)
})

SNIPPET_EntitySpawned("es_set_appearance_to_attack_faction_piglins", (piglinEntity) => {
    OUTPUT_OverrideFactionAppearanceByName(piglinEntity, FACTION_NAME_ATTACK)
})

SNIPPET_BuildingComplete("bc_attack_portal_complete", (portalEntity) => {
    const villageId = QUERY_GetVillageIDFromEntity(portalEntity)
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)

    if (IsSmallOrGreater(baseSize)) {
        SetAudioPhaseForBase(villageId, attackVal.audioPerPhaseArray[0])
        // Ensure base has engineers to ticketed builds can build
        //SetupRespawningEngineers(villageId, 1, 30)

        const approachPortalTrigger = SpawnTriggerVolumeWithMultipleTagsets(portalEntity, portalEntity, "badger:spatial_trigger_attack_inner", TEAM_ORANGE, villageId, true, TAGSET_PLAYER_OR_MOB)
        LISTENFOR_SpatialPartitionEntered({
            snippet: "spe_attack_approach_portal",
            ownerVillageId: villageId,
            triggerEntity: approachPortalTrigger,
            payloadEntities: portalEntity
        })

        LISTENFOR_VillageDestroyed({
            snippet: "vd_attack_portal",
            ownerVillageId: villageId,
            villageId: villageId,
            payloadEntities: approachPortalTrigger, // clean this on portal desruction
            despawned: false
        })

        OUTPUT_SetObjectiveHealthBarVisible(portalEntity, false)
    }
})


SNIPPET_VillageDestroyed("vd_attack_portal", (villageId, payload) => {
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)

    const entitiesToClean = payload.entities
    OUTPUT_DespawnEntities(entitiesToClean)

    if (IsSmallOrGreater(baseSize)) {
        IncrementGlobal(attackVal.global.basesDestroyed)
    }

    if (IsLarge(baseSize)) {
        IncrementGlobal("attackFactionLargeBasesDestroyed")
    }

    const approachPortalTrigger = QUERY_GetEntitiesWithTags(["attackBasePortalTV" + villageId])
    if (QUERY_GetEntitiesCount(approachPortalTrigger) > 0) {
        OUTPUT_DespawnEntities(approachPortalTrigger)
    }

    // note: we don't play portal destruction cinematic here as that's handled with the badger:cinematic_death component

    OUTPUT_SetNamedDeck(INSTANT_BUILD_DECK_NAME + villageId, DECK_Empty())
    OUTPUT_SetNamedDeck(TICKET_BUILD_DECK_NAME + villageId, DECK_Empty())

    SetEscalationValueAndUpdateAllBarracksForVillageVariation(villageId, attackVal.barracks, 0)

    CheckForVictory()
    RemainingBasesAnnouncement()
})

/*
-----------------------------
>>>>> INITIAL RESPONSES <<<<<
-----------------------------
*/
SNIPPET_SpatialPartitionEntered("spe_attack_general", (triggerEntity, intruderEntity, _payload) => {
    const villageId = QUERY_GetVillageIDFromEntity(triggerEntity)
    if (IsBaseEscalated(triggerEntity, attackVal.escalation.approached)) {
        return
    }
    const portalEntity = GetVillagePortal(villageId)
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)
    const variationData = _GetAttackVariationData(villageId)
    if (GetVillageVariable(villageId, villageId + "composition_listeners") === 0) {
        SetVillageVariable(villageId, villageId + "composition_listeners", 1)
        CreateCompositionRallyPoints(villageId, variationData.piglinRallyPoints)
        //CreatePatrolTriggerVolumes(villageId)
        _CreateRepeatedPortalSpawns(villageId)
        _CreateStartBattlePortalSpawns(villageId)
    }

    if (DoOnce(attackVal.global.hasVisitedCoilBase + villageId)) {
        SetPortalInvulnerable(villageId, true)
    }

    if (IsSmallOrGreater(baseSize)) {
        _AttackInitialEscalation(triggerEntity)
    }

    OUTPUT_SetObjectiveHealthBarVisible(portalEntity, true)
})


SNIPPET_PresenceEntered("spe_attack_gameplay", (triggerEntity, _count, _payload) => {
    const villageId = QUERY_GetVillageIDFromEntity(triggerEntity)

    // Check for whether the village needs to reset due to previous disengagement by the player.
    // At this point, all the popcapped entities in the base have already been culled.
    // The village will never be flagged for a reset while a player is in this spatial partition, so we only need to check when we enter.
    if (ShouldBaseReset(villageId)) {
        ResetEscalationAndBarracksForVillageVariation(villageId, attackVal.barracks, attackVal.escalation)
        ResetDiscreteEncounters(villageId)
        SetVillageVariable(villageId, "pigamdilo_bastion_spawn", 0)
        MarkBaseAsReset(villageId)
    }
})


SNIPPET_SpatialPartitionEntered("spe_attack_outpost", () => {
    if (QUERY_GetGlobalVariable("outpostVisited") === 0) {
        OUTPUT_SetGlobalVariable("outpostVisited", 1)
    }
})

const _playAttackAttackStinger = (portal) => {
    if (HasEntities(portal)) {
        OUTPUT_SendPositionalAudio("BAE_mus_stinger_rallyman_piglin_tactic_attack", portal)
    }
}

const _playAttackTargetStinger = (portal) => {
    if (HasEntities(portal)) {
        OUTPUT_SendPositionalAudio("BAE_mus_stinger_rallyman_piglin_tactic_target", portal)
    }
}

// TELEMETRY

SetupDefaultTelemetryForPiglinBase(FACTION_NAME_ATTACK)
