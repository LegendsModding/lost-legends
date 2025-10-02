const defendUnitCompositions = {
    pyroMD: {
        units: [
            { amount: 6, unit: PIGLIN_ARCHETYPE.GRUNTER },
            { amount: 2, unit: PIGLIN_ARCHETYPE.MEDIC }
        ],
        delayUntilSentOut: 15
    },
    maceMD: {
        units: [
            { amount: 6, unit: PIGLIN_ARCHETYPE.RUNT },
            { amount: 1, unit: PIGLIN_ARCHETYPE.MEDIC }
        ],
        delayUntilSentOut: 15
    }
}

const defendRallyPointVariations = {
    [BASE_SIZE_SMALL]: {
        [VILLAGE_VARIATION_A]: {
            [DEFEND_SIEGE_AI.CG_0]: {
                controlGroupTag: DEFEND_SIEGE_AI.CG_0,
                composition: defendUnitCompositions.pyroMD,
                ais: [[DEFEND_SIEGE_AI.TAG, 100]],
                positionTags: [DEFEND_SIEGE_AI.RALLY_POINT],
                positionTagExcludes: []
            }
        },
        [VILLAGE_VARIATION_B]: {
            [DEFEND_SIEGE_AI.CG_0]: {
                controlGroupTag: DEFEND_SIEGE_AI.CG_0,
                composition: defendUnitCompositions.maceMD,
                ais: [[DEFEND_SIEGE_AI.TAG, 100]],
                positionTags: [DEFEND_SIEGE_AI.RALLY_POINT],
                positionTagExcludes: []
            }
        }
    }
}

const defendVal = {
    aiConfig: {
        [DEFEND_SIEGE_AI.TAG]: {
            controllerArchetype: "badger:ai_entity_waves",
            controllerTag: "wavesSiegeAi",
            waveReinforcementsEnabled: false,
            reinforcementPositionTagsToSearchFor: ["wavesSiegeAiRally"],
            reinforcementControlGroupTag: "wavesSiegeAi",
            reinforcementInterval: 10,
            reinforcementPercentage: 100
        }
    },
    audioPerPhaseArray: ["initial_defense", "phase1_defense", "phase2_defense", "phase3_defense", "phase4_defense"],
    audioPerBossPhaseArray: ["initial", "phase1", "phase2", "phase3", "phase4"],
    cinematic: {
        firstTimeNonShieldBaseIntro: "hrd01_c51_portal",
        shieldIntro: "hrd01_c50a_shield_intro",
        bossDead: "hrd01_c05_defend_boss_death",
        bossIntro: "hrd01_c05_defend_boss_arrives"
    },
    music: {
        [BASE_SIZE_OUTPOST]: {
            [VILLAGE_VARIATION_A]: "badger:music_combat_defend_outpost_1",
            [VILLAGE_VARIATION_B]: "badger:music_combat_defend_outpost_2",
            [VILLAGE_VARIATION_C]: "badger:music_combat_defend_outpost_3"
        },
        [BASE_SIZE_SMALL]: {
            [VILLAGE_VARIATION_A]: "badger:music_combat_defend_base_small_1",
            [VILLAGE_VARIATION_B]: "badger:music_combat_defend_base_small_2"
        },
        [BASE_SIZE_MEDIUM]: {
            [VILLAGE_VARIATION_A]: "badger:music_combat_defend_base_medium_1",
            [VILLAGE_VARIATION_B]: "badger:music_combat_defend_base_medium_2"
        },
        [BASE_SIZE_LARGE]: {
            [VILLAGE_VARIATION_A]: "badger:music_combat_defend_base_large_1"
        },
        [BASE_SIZE_BOSS]: {
            [VILLAGE_VARIATION_DEFAULT]: "badger:music_combat_defend_base_boss_1"
        }
    },
    baseSetup: {
        reescalationSnippet: "spe_defend_gameplay",
        [BASE_SIZE_SMALL]: {
            boundsTV: "badger:spatial_trigger_zone_piglin_defend_base_small",
            reescalation: true,
            snippets: [
                { snippet: "spe_defend_general", type: TV_TYPE.BOUNDS, event: TV_EVENT.ENTER, tagset: TAGSET_PLAYER_OR_MOB },
                { snippet: "spe_piglin_base_onboarding", type: TV_TYPE.BOUNDS, event: TV_EVENT.ENTER, tagset: TAGSET_PLAYER, gv: ONBOARDING_GLOBALS.ONBOARDING_ENABLED }
            ]
        }
    },
    amountOfDefendFactionLargeBases: 1,
    villageAngerRadius: 160,
    insideInnerWallsRadius: 60,
    /*
    --------------------------------
    ----- VILLAGE COMPOSITIONS -----  
    --------------------------------
    */
    villageComposition: {
        /*
        ===================
        ===== OUTPOST =====  
        ===================
        */
        frontlineA: {
            [VILLAGE_VARIATION_A]: {},
            [VILLAGE_VARIATION_B]: {},
            [VILLAGE_VARIATION_C]: {}
        },
        /*
        =================
        ===== SMALL =====  
        =================
        */
        small: {
            portalHpHigh: {
                gatherPercentage: 100,
                aiDistribution: [
                    ["attackAi", 0],
                    ["defendAi", 60],
                    ["siegeAi", 40]
                ],
                spawnedUnits: {
                    villageVariationA: { amount: 0, unit: "badger:piglin_grunter" },
                    villageVariationB: { amount: 0, unit: "badger:piglin_runt" }
                }
            },
            portalHpMed: {
                gatherPercentage: 100,
                aiDistribution: [
                    ["attackAi", 10],
                    ["defendAi", 60],
                    ["siegeAi", 30]
                ],
                spawnedUnits: {
                    villageVariationA: { amount: 0, unit: "badger:piglin_grunter" },
                    villageVariationB: { amount: 0, unit: "badger:piglin_runt" }
                }
            },
            portalHpLow: {
                gatherPercentage: 100,
                aiDistribution: [
                    ["attackAi", 20],
                    ["defendAi", 60],
                    ["siegeAi", 20]
                ],
                spawnedUnits: {
                    villageVariationA: { amount: 0, unit: "badger:piglin_grunter" },
                    villageVariationB: { amount: 0, unit: "badger:piglin_runt" }
                }
            },
            phase2: {
                gatherPercentage: 50,
                aiDistribution: [
                    ["attackAi", 10],
                    ["defendAi", 40],
                    ["siegeAi", 30]
                ],
                spawnedUnits: {
                    villageVariationA: { amount: 0, unit: "badger:piglin_grunter" },
                    villageVariationB: { amount: 0, unit: "badger:piglin_bruiser" }
                }
            },
            phase3: {
                gatherPercentage: 75,
                aiDistribution: [
                    ["attackAi", 10],
                    ["defendAi", 40],
                    ["siegeAi", 30]
                ],
                spawnedUnits: {
                    villageVariationA: { amount: 0, unit: "badger:piglin_grunter" },
                    villageVariationB: { amount: 0, unit: "badger:piglin_bruiser" }
                }
            },
            phase4: {
                gatherPercentage: 90,
                aiDistribution: [
                    ["attackAi", 10],
                    ["defendAi", 60],
                    ["siegeAi", 30]
                ],
                spawnedUnits: {
                    villageVariationA: { amount: 0, unit: "badger:piglin_grunter" },
                    villageVariationB: { amount: 0, unit: "badger:piglin_runt" }
                }
            },
            tier2StructureDamaged: {
                gatherPercentage: 30,
                aiDistribution: [
                    ["attackAi", 20],
                    ["defendAi", 0],
                    ["siegeAi", 30]
                ],
                spawnedUnits: {
                    villageVariationA: { amount: 0, unit: "badger:piglin_grunter" },
                    villageVariationB: { amount: 0, unit: "badger:piglin_runt" }
                }
            },
            tier3StructureDamaged: {
                gatherPercentage: 60,
                aiDistribution: [
                    ["attackAi", 15],
                    ["defendAi", 0],
                    ["siegeAi", 45]
                ],
                spawnedUnits: {
                    villageVariationA: { amount: 0, unit: "badger:piglin_grunter" },
                    villageVariationB: { amount: 0, unit: "badger:piglin_runt" }
                }
            },
            wallDamaged: {
                gatherPercentage: 0,
                aiDistribution: [
                    ["attackAi", 0],
                    ["defendAi", 0],
                    ["siegeAi", 0]
                ],
                spawnedUnits: {
                    villageVariationA: { amount: 0, unit: "badger:piglin_grunter" },
                    villageVariationB: { amount: 0, unit: "badger:piglin_runt" }
                }
            },
            tier2StructureDestroyed: {
                gatherPercentage: 30,
                aiDistribution: [
                    ["attackAi", 40],
                    ["defendAi", 0],
                    ["siegeAi", 25]
                ],
                spawnedUnits: {
                    villageVariationA: { amount: 0, unit: "badger:piglin_grunter" },
                    villageVariationB: { amount: 0, unit: "badger:piglin_runt" }
                }
            },
            tier3StructureDestroyed: {
                gatherPercentage: 60,
                aiDistribution: [
                    ["attackAi", 45],
                    ["defendAi", 5],
                    ["siegeAi", 30]
                ],
                spawnedUnits: {
                    villageVariationA: { amount: 0, unit: "badger:piglin_grunter" },
                    villageVariationB: { amount: 0, unit: "badger:piglin_runt" }
                }
            },
            playerStructureBuilt: {
                gatherPercentage: 20,
                aiDistribution: [
                    ["attackAi", 0],
                    ["defendAi", 0],
                    ["siegeAi", 60]
                ],
                spawnedUnits: {
                    villageVariationA: { amount: 0, unit: "badger:piglin_grunter" },
                    villageVariationB: { amount: 0, unit: "badger:piglin_runt" }
                }
            }
        },
        medium: {
            [VILLAGE_VARIATION_A]: {},
            [VILLAGE_VARIATION_B]: {},
            [VILLAGE_VARIATION_C]: {}
        },
        large: {
            [VILLAGE_VARIATION_A]: {},
            [VILLAGE_VARIATION_B]: {},
            [VILLAGE_VARIATION_C]: {}
        },
        boss: {
            [VILLAGE_VARIATION_DEFAULT]: {}
        }
    }
}

const GetDefendAIConfig = () => defendVal.aiConfig

const GetDefendRallyPoints = (villageId) => {
    const size = QUERY_GetFactionSizeFromVillageID(villageId)
    const flavour = GetVillageFlavour(villageId)
    const data = GetChild(defendRallyPointVariations, size, flavour)
    if (data === undefined) {
    }
    return data
}

SNIPPET_RuleInitialized(GAME_RULE_NAMES.campaignBasesEnabled, (rule) => {
    if (rule.value) {
        LISTENFOR_VillageGenerated({
            snippet: "vg_defend",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            factionName: FACTION_NAME_DEFEND
        })

        LISTENFOR_VillageGenerated({
            snippet: "vg_defend_responses",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            factionName: FACTION_NAME_DEFEND
        })

        LISTENFOR_ExternalEvent({
            snippet: "ee_defend_portal_on",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            eventName: "defend_portal_on"
        })

        LISTENFOR_ExternalEvent({
            snippet: "ee_defend_portal_off",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            eventName: "defend_portal_off"
        })
    }
})

SNIPPET_ExternalEvent("ee_defend_portal_on", () => {
    const introVar = defendVal.cinematic.shieldIntro
    const player = RandomEntity(GetPlayers())
    const portal = FILTER_ByDistance(QUERY_GetEntitiesWithTags("portal_piglin"), player, 500)
    const villageId = QUERY_GetVillageIDFromEntity(portal)

    LISTENFOR_CinematicEvent({
        snippet: "ce_defend_portal_shield_on",
        ownerVillageId: villageId,
        eventName: "portal_shield_on"
    })

    OUTPUT_TriggerCinematic(introVar, [player])
})

SNIPPET_ExternalEvent("ee_defend_portal_off", () => {
    const introVar = defendVal.cinematic.shieldDown
    const player = RandomEntity(GetPlayers())
    const portal = FILTER_ByDistance(QUERY_GetEntitiesWithTags("portal_piglin"), player, 500)
    const piglinStructure = RandomEntity(QUERY_GetEntitiesWithTags("piglin"))
    const villageId = QUERY_GetVillageIDFromEntity(portal)

    LISTENFOR_CinematicEvent({
        snippet: "ce_defend_portal_shield_off",
        ownerVillageId: villageId,
        eventName: "portal_shield_off"
    })

    OUTPUT_TriggerCinematic(introVar, [piglinStructure, portal])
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
        SetAudioPhaseForBase(villageId, defendVal.audioPerPhaseArray[0])
    }

    //INNER KEEP TRIGGER VOLUME
    const defenseInnerKeepTV = SpawnTriggerVolumeWithMultipleTagsets(portalEntity, portalEntity, "badger:spatial_trigger_defense_inner", TEAM_ORANGE, villageId, true, TAGSET_PLAYER_OR_MOB)

    //LISTEN FOR DEFEND Faction DESTRUCTION
    LISTENFOR_VillageDestroyed({
        snippet: "vd_defend_faction_portal",
        ownerVillageId: villageId,
        villageId: villageId,
        payloadEntities: defenseInnerKeepTV, // clean this on portal desruction
        despawned: false
    })
})

SNIPPET_DeferredDeath("dd_defend_portal_destruction", (entity, _payload) => {
    PlayPortalDestructionCine(entity, FACTION_NAME_DEFEND)
})

SNIPPET_VillageDestroyed("vd_defend_faction_portal", (villageId, payload) => {
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)

    _CheckIfDefendFactionIsDefeated()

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

//generate base
SNIPPET_VillageGenerated("vg_defend_responses", (villageId, _payload) => {
    //portal built
    LISTENFOR_BuildingComplete({
        snippet: "bc_defend_portal",
        ownerVillageId: villageId,
        includeTags: ["portal_piglin"],
        villageId: villageId
    })

    //Audio
    SetupAudioEntityForBase(villageId, defendVal.music)

    //set the appearance of the piglins spawned by the obstacle faction
    LISTENFOR_EntitySpawned({
        snippet: "es_set_appearance_to_defend_faction_piglins",
        ownerVillageId: villageId,
        villageId: villageId,
        includeTags: ["piglin", "mob"]
    })
})

SNIPPET_VillageGenerated("vg_defend", (villageId, _payload) => {
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)
    if (IsSmallOrGreater(baseSize)) {
        InitializeBaseAIs(villageId, defendVal.aiConfig, GetDefendRallyPoints(villageId))
    } else if (!IsSmallOrGreater(baseSize)) {
        return
    }

    // BUILDS =======================================================================================================================================================
    const baseDeck = DECK_Empty()
    SetupBasicVillageClearingCards(baseDeck)
    let firstZone = DECK_Empty()
    let portal = null

    //-----------------------------setup all the zones preferences-------------------------//
    //center zone w/ height modifiers
    if (IsSmall(baseSize)) {
        portal = BuildableCard("defendPortalSmall")

        DECK_MultiplyBySingle(portal, PlacementPreferenceCard("facingNorth"))

        firstZone = ZonesCard("defCenterZone", 1) //center zone small
        DECK_MultiplyBySingle(firstZone, ZoneTagCard("defPathStart"))
        //portal modifiers and placement
        DECK_MultiplyBySingle(portal, PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START))
        DECK_MultiplyBySingle(portal, ZoneFilterCard("placeInsideVillageAlways"))
        DECK_MultiplyBySingle(portal, ForceBuildingPlacementCard("forceBuildingPlacement"))
        DECK_MultiplyBySingle(portal, ZoneTagCard("enable_debug_logging"))
    }

    const keepShapeZones = LayerOfZonesCard("defAddLayerOfZones", 2)

    //-------------------ACTUAL ORDER OF BASE PLACMENT IS HERE--------------------------//
    //play zones
    DECK_PutOnBottomOf(firstZone, baseDeck)
    DECK_PutOnBottomOf(keepShapeZones, baseDeck)

    //play weathering
    DECK_PutOnBottomOf(TerrainWeatheringCard("terrainWeathering"), baseDeck)

    //play structures
    DECK_PutOnBottomOf(portal, baseDeck)

    OUTPUT_SetNamedDeck(INSTANT_BUILD_DECK_NAME + villageId, baseDeck)
})

SNIPPET_PresenceEntered("spe_defend_gameplay", (triggerEntity, _count, _payload) => {
    const villageId = QUERY_GetVillageIDFromEntity(triggerEntity)

    // Check for whether the village needs to reset due to previous disengagement by the player.
    // At this point, all the popcapped entities in the base have already been culled.
    // The village will never be flagged for a reset while a player is in this spatial partition, so we only need to check when we enter.
    if (ShouldBaseReset(villageId)) {
        ResetEscalationAndBarracksForVillageVariation(villageId, defendVal.barracks, defendVal.escalation)

        SetVillageVariable(villageId, defBattleRepairsVal.responseCountVariable, 0)

        MarkBaseAsReset(villageId)
    }
})

const _DefendChooseEnemyStructureTarget = (villageId, checkOnlyBuildings = false) => {
    const portalEntity = GetVillagePortal(villageId)
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)
    let maxDistance = 0

    if (IsSmall(baseSize)) {
        maxDistance = 150
    } else if (IsMedium(baseSize)) {
        maxDistance = 200
    } else if (IsLarge(baseSize)) {
        maxDistance = 250
    } else {
        maxDistance = 100
    }

    // target priorities
    const spawnerTargets = FILTER_ByDistance(GetPlayerOwned(["spawner"]), portalEntity, maxDistance)
    if (QUERY_GetEntitiesCount(spawnerTargets) > 0) {
        return RandomEntity(spawnerTargets)
    }
    const buffPlatformTargets = FILTER_ByDistance(GetPlayerOwned(["buff_platform"]), portalEntity, maxDistance)
    if (QUERY_GetEntitiesCount(buffPlatformTargets) > 0) {
        return RandomEntity(buffPlatformTargets)
    }
    const playerAndMobTargets = FILTER_ByDistance(GetPlayerAndMobs(), portalEntity, maxDistance)
    if (QUERY_GetEntitiesCount(playerAndMobTargets) > 0 && checkOnlyBuildings === false) {
        return RandomEntity(playerAndMobTargets)
    }
    const towerTargets = FILTER_ByDistance(GetPlayerOwned(["tower"]), portalEntity, maxDistance)
    if (QUERY_GetEntitiesCount(towerTargets) > 0) {
        return RandomEntity(towerTargets)
    }
    const wallTargets = FILTER_ByDistance(GetPlayerOwned(["wall"]), portalEntity, maxDistance)
    if (QUERY_GetEntitiesCount(wallTargets) > 0) {
        return RandomEntity(wallTargets)
    }
    const otherBuildableTargets = FILTER_ByDistance(GetPlayerStructures(), portalEntity, maxDistance)
    if (QUERY_GetEntitiesCount(otherBuildableTargets) > 0) {
        return RandomEntity(otherBuildableTargets)
    }

    return EMPTY_ENTITY_GROUP
}

SNIPPET_EntitySpawned("es_set_appearance_to_defend_faction_piglins", (piglinEntity) => {
    OUTPUT_OverrideFactionAppearanceByName(piglinEntity, FACTION_NAME_DEFEND)
})

// TELEMETRY
SetupDefaultTelemetryForPiglinBase(FACTION_NAME_DEFEND)
