const legend5ChamberData = {
    //ANTECHAMBER
    [0]: {
        gate1Tag: ["chamber0Gate", "pigGateInner"],
        gate2Tag: ["chamber1Gate", "pigGateInner"],
        units: ["badger:piglin_runt"],
        batch: 0,
        rate: 0,
        cap: 0,
        numSpawnBatches: 0
    },
    //CHAMBER 1 - SWARM
    [1]: {
        barracksTag: ["barracks", "chamber1Buildable"],
        netherSpreaderTag: ["pigSpreader", "chamber1Buildable"],
        unitTag: ["chamber1Unit"],
        gate1Tag: ["chamber1Gate", "pigGateInner"],
        gate2Tag: ["chamber2Gate", "pigGateInner"],
        buildableTag: "chamber1Barracks",
        units: ["badger:piglin_runt", "badger:piglin_runt", "badger:piglin_runt", "badger:piglin_runt", "badger:piglin_runt", "badger:piglin_runt", "badger:piglin_piggo_warboar"],
        batch: 7,
        rate: 7,
        cap: 28,
        numSpawnBatches: 4
    },
    //CHAMBER 2 - BURNING
    [2]: {
        barracksTag: ["barracks", "chamber2Buildable"],
        netherSpreaderTag: ["pigSpreader", "chamber2Buildable"],
        unitTag: ["chamber2Unit"],
        gate1Tag: ["chamber2Gate", "pigGateInner"],
        gate2Tag: ["chamber3Gate", "pigGateInner"],
        buildableTag: "chamber2Barracks",
        units: [
            "badger:piglin_grunter", "badger:piglin_grunter", "badger:piglin_grunter", 
            "badger:piglin_grunter", "badger:piglin_grunter", "badger:piglin_grunter", 
            "badger:piglin_grunter", "badger:piglin_grunter", "badger:piglin_grunter", 
            "badger:piglin_grunter", "badger:piglin_grunter", "badger:piglin_grunter", 
            "badger:piglin_medic", "badger:piglin_medic", "badger:piglin_seeker"],
        batch: 15,
        rate: 10,
        cap: 35,
        numSpawnBatches: 3
    },
    //CHAMBER 3 - SMASH N SLICE
    [3]: {
        barracksTag: ["barracks", "chamber3Buildable"],
        netherSpreaderTag: ["pigSpreader", "chamber3Buildable"],
        unitTag: ["chamber3Unit"],
        gate1Tag: ["chamber3Gate", "pigGateInner"],
        gate2Tag: ["chamber4Gate", "pigGateInner"],
        buildableTag: "chamber3Barracks",
        units: [
            "badger:piglin_runt", "badger:piglin_runt", "badger:piglin_runt", 
            "badger:piglin_runt", "badger:piglin_runt", "badger:piglin_runt", 
            "badger:piglin_bruiser", "badger:piglin_bruiser", "badger:piglin_bruiser", 
            "badger:piglin_portal_guard", "badger:piglin_runt", "badger:piglin_runt", 
            "badger:piglin_runt", "badger:piglin_runt", "badger:piglin_runt", 
            "badger:piglin_runt", "badger:piglin_bruiser", "badger:piglin_bruiser", 
            "badger:piglin_bruiser", "badger:piglin_runt"],
        batch: 10,
        rate: 10,
        cap: 30,
        numSpawnBatches: 3
    },
    //CHAMBER 4 - ELITES
    [4]: {
        barracksTag: ["barracks", "chamber4Buildable"],
        netherSpreaderTag: ["pigSpreader", "chamber4Buildable"],
        unitTag: ["chamber4Unit"],
        gate1Tag: ["chamber4Gate", "pigGateInner"],
        gate2Tag: ["chamber5Gate", "pigGateInner"],
        buildableTag: "chamber4Barracks",
        units: ["badger:piglin_portal_guard", "badger:piglin_pigmadilo", "badger:piglin_piggo_lava_launcher", "badger:piglin_medic", "badger:piglin_engineer", "badger:piglin_engineer"],
        batch: 4,
        rate: 5,
        cap: 6,
        numSpawnBatches: 2
    },
    //CHAMBER 5 - RANGE V RANGE
    [5]: {
        barracksTag: ["barracks", "chamber5Buildable"],
        netherSpreaderTag: ["pigSpreader", "chamber5Buildable"],
        unitTag: ["chamber5Unit"],
        gate1Tag: ["chamber5Gate", "pigGateInner"],
        gate2Tag: ["chamber6Gate", "pigGateInner"],
        buildableTag: "chamber5Barracks",
        units: [
            "badger:piglin_medic", "badger:piglin_grunter", 
            "badger:piglin_grunter", "badger:piglin_grunter", 
            "badger:piglin_grunter", "badger:piglin_grunter", 
            "badger:piglin_grunter", "badger:piglin_grenadier", 
            "badger:piglin_grenadier", "badger:piglin_piggo_lava_launcher", 
            "badger:piglin_engineer"
            ],
        batch: 11,
        rate: 20,
        cap: 33,
        numSpawnBatches: 3
    },
    //CHAMBER 6 - BREAK BONES
    [6]: {
        barracksTag: ["barracks", "chamber6Buildable"],
        netherSpreaderTag: ["pigSpreader", "chamber6Buildable"],
        unitTag: ["chamber6Unit"],
        gate1Tag: ["chamber6Gate", "pigGateInner"],
        gate2Tag: ["chamber7Gate", "pigGateInner"],
        buildableTag: "chamber6Barracks",
        units: ["badger:piglin_runt", "badger:piglin_runt", "badger:piglin_runt", "badger:piglin_seeker", "badger:piglin_piggo_warboar", "badger:piglin_piggo_warboar", "badger:piglin_pigmadilo", "badger:piglin_pigmadilo"],
        batch: 8,
        rate: 20,
        cap: 24,
        numSpawnBatches: 3
    },
    //CHAMBER 7 - SO MUCH BASE
    [7]: {
        barracksTag: ["barracks", "chamber7Buildable"],
        netherSpreaderTag: ["pigSpreader", "chamber7Buildable"],
        unitTag: ["chamber7Unit"],
        gate1Tag: ["chamber7Gate", "pigGateInner"],
        gate2Tag: ["chamber8Gate", "pigGateInner"],
        buildableTag: "chamber7Barracks",
        units: [
            "badger:piglin_runt", "badger:piglin_runt", 
            "badger:piglin_runt", "badger:piglin_runt", 
            "badger:piglin_runt", "badger:piglin_runt", 
            "badger:piglin_runt", "badger:piglin_grunter", 
            "badger:piglin_grunter", "badger:piglin_grunter", 
            "badger:piglin_grunter", "badger:piglin_grunter", 
            "badger:piglin_bruiser", "badger:piglin_bruiser", 
            "badger:piglin_engineer"
            ],
        batch: 15,
        rate: 5,
        cap: 180,
        numSpawnBatches: 12
    },
    //CHAMBER 8 - INFINITE
    [8]: {
        barracksTag: ["barracks", "chamber8Buildable"],
        netherSpreaderTag: ["pigSpreader", "chamber8Buildable"],
        unitTag: ["chamber8Unit"],
        gate1Tag: ["chamber8Gate", "pigGateInner"],
        gate2Tag: ["chamber9Gate", "pigGateInner"],
        buildableTag: "chamber8Barracks",
        units: [
            "badger:piglin_medic", "badger:piglin_seeker", 
            "badger:piglin_bruiser", "badger:piglin_bruiser", 
            "badger:piglin_bruiser", "badger:piglin_bruiser", 
            "badger:piglin_bruiser", "badger:piglin_engineer",
            "badger:piglin_medic", "badger:piglin_seeker", 
            "badger:piglin_piggo_warboar", "badger:piglin_piggo_warboar", 
            "badger:piglin_piggo_warboar", "badger:piglin_piggo_warboar", 
            "badger:piglin_piggo_warboar", "badger:piglin_engineer",
            "badger:piglin_medic", "badger:piglin_seeker", 
            "badger:piglin_grenadier", "badger:piglin_grenadier", 
            "badger:piglin_grenadier", "badger:piglin_grenadier", 
            "badger:piglin_grenadier", "badger:piglin_engineer"
            ],
        batch: 8,
        rate: 5,
        cap: 48,
        numSpawnBatches: 6
    }
}

const timerConfig = {
    totalTime: 30 * 60,
    flashTime: 10,
    timeAnnouncement20: 20 * 60,
    timeAnnouncement10: 10 * 60,
    timeAnnouncement5: 5 * 60,
    timeAnnouncementsSeconds: 60
}

const ll5Val = {
    cinematic: {
        llOpening: "ll05_c01"
    },
    audioEntityTag: "ll5_music_entity",
    audioChamberArray: ["initial", "chamber01", "chamber02", "chamber03", "chamber04", "chamber05", "chamber06", "chamber07", "chamber08", "chamber09"],
    respawn: {
        id: "respawn",
        global: {
            hasPlayerRespawned: "gv_ll5_player_respawned"
        }
    },
    chambers: {
        cleared: "gv_ll5_chambers_cleared_count",
        unitsSpawned: "gv_ll5_chambers_unitsSpawned"
    },
    resources: {
        lapis: 150,
        emerald: 1
    }
}

const defendVal = {
    audioPerPhaseArray: ["initial_defense", "phase1_defense", "phase2_defense", "phase3_defense", "phase4_defense"],
    audioPerBossPhaseArray: ["initial", "phase1", "phase2", "phase3", "phase4"],
    cinematic: {
        firstTimeNonShieldBaseIntro: "hrd01_c51_portal",
        shieldIntro: "hrd01_c50a_shield_intro",
        bossDead: "hrd01_c05_defend_boss_death",
        bossIntro: "hrd01_c05_defend_boss_arrives"
    },
    VO: {
        postIntroVO: "defense_intro",
        postShieldIntroVO: "base_attack_lava_post_nis",
        postBossSpawnVO: "defense_boss_overworld",
        postBossDeath: "defense_boss_death_initial",
        postBossDeathDelayedReaction: "defense_boss_death_subsequent"
    },
    barracks: {
        [BARRACKS_NAME_SIEGER]: SiegerBarracksConfig_DefendFaction_Variations,
        [BARRACKS_NAME_FIGHTER]: FighterBarracksConfig_DefendFaction_Variations
    },
    bossSpawnGroup1: [
        [
            { amount: 25, unit: "badger:piglin_runt" },
            { amount: 3, unit: "badger:piglin_medic" },
            { amount: 1, unit: "badger:piglin_engineer" }
        ],
        [
            { amount: 25, unit: "badger:piglin_grunter" },
            { amount: 3, unit: "badger:piglin_medic" },
            { amount: 1, unit: "badger:piglin_engineer" }
        ]
    ],
    bossSpawnGroup2: [
        [
            { amount: 10, unit: "badger:piglin_piggo_warboar" },
            { amount: 1, unit: "badger:piglin_medic" },
            { amount: 1, unit: "badger:piglin_engineer" }
        ],
        [
            { amount: 10, unit: "badger:piglin_bruiser" },
            { amount: 1, unit: "badger:piglin_medic" },
            { amount: 1, unit: "badger:piglin_engineer" }
        ],
        [
            { amount: 5, unit: "badger:piglin_grenadier" },
            { amount: 1, unit: "badger:piglin_medic" },
            { amount: 1, unit: "badger:piglin_engineer" }
        ]
    ],
    bossSpawnGroup3: [
        [
            { amount: 1, unit: "badger:piglin_pigmadilo" },
            { amount: 10, unit: "badger:piglin_piggo_warboar" },
            { amount: 1, unit: "badger:piglin_medic" },
            { amount: 1, unit: "badger:piglin_engineer" }
        ],
        [
            { amount: 1, unit: "badger:piglin_portal_guard" },
            { amount: 10, unit: "badger:piglin_bruiser" },
            { amount: 1, unit: "badger:piglin_medic" },
            { amount: 1, unit: "badger:piglin_engineer" }
        ],
        [
            { amount: 1, unit: "badger:piglin_piggo_lava_launcher" },
            { amount: 5, unit: "badger:piglin_grenadier" },
            { amount: 1, unit: "badger:piglin_medic" },
            { amount: 1, unit: "badger:piglin_engineer" }
        ]
    ]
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

        LISTENFOR_ExternalEvent({
            snippet: "ee_defend_phase_engineer",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            eventName: "forcephaseengineer"
        })

        LISTENFOR_EntitySpawned({
            snippet: "es_player_spawn",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            includeTags: ["player"]
        })
    }

    LISTENFOR_PlayersReady({
        snippet: "pr_l5_move_to_chamber_0_temp",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    LISTENFOR_NonPopCappedEntityDestroyed({
        snippet: "ed_l5_boss_death",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["finalBoss", "piglin"],
        despawned: false
    })
    LISTENFOR_BuildingComplete({
        snippet: "bc_player_spawner_ll5",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["creeperspawner"],
        payloadString: "BAE_mob_spawn_ll05_creeper"
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_player_spawner_ll5",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["cavgolemspawner"],
        payloadString: "BAE_mob_spawn_ll05_golem_cavalry"
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_player_spawner_ll5",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["stonegolemspawner"],
        payloadString: "BAE_mob_spawn_ll05_golem_stone"
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_player_spawner_ll5",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["supportGolemSpawner"],
        payloadString: "BAE_mob_spawn_ll05_golem_support"
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_player_spawner_ll5",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["woodgolemspawner"],
        payloadString: "BAE_mob_spawn_ll05_golem_wood"
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_player_spawner_ll5",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["vindicatorspawner"],
        payloadString: "BAE_mob_spawn_ll05_illager_axe"
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_player_spawner_ll5",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["skeletonspawner"],
        payloadString: "BAE_mob_spawn_ll05_skeleton"
    })

    LISTENFOR_BuildingComplete({
        snippet: "bc_player_spawner_ll5",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["zombiespawner"],
        payloadString: "BAE_mob_spawn_ll05_zombie"
    })

    LISTENFOR_EntitySpawned({
        snippet: "es_engineer",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["piglin", "mob", "engineer"]
    })

    LISTENFOR_EntitySpawned({
        snippet: "es_respawn_trouble_message",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["mob", "luredirect"],
        excludeTags: ["animal", "piglin"],
    })

    LISTENFOR_CinematicStarted({
        snippet: "cs_l5_boss_dead",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: "ll00_c01"
    })
})
//respawn counter and resources
SNIPPET_EntitySpawned("es_player_spawn", (entity) => {
    const playerId = QUERY_GetUserId(entity)
    const currentNumOfRespawns = GetPlayerVariable(playerId, ll5Val.respawn.global.hasPlayerRespawned) + 1
    SetPlayerVariable(playerId, ll5Val.respawn.global.hasPlayerRespawned, currentNumOfRespawns)
    Logi("PLAYER HAS DIED RESPAWN COUNT: " + currentNumOfRespawns)

    if ((currentNumOfRespawns >= 2) && (QUERY_GetGlobalVariable(ll5Val.chambers.cleared) >= 1)){
        LISTENFOR_LocalTimer({
            snippet: "lt_respawn_resources",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            waitTime: 5
        })
    }
})

SNIPPET_LocalTimer("lt_respawn_resources", (_payload) => {
    const allPlayers = GetAllPlayers()
    const numOfPlayers = QUERY_GetEntitiesCount(allPlayers)

    const lapisAmt = ll5Val.resources.lapis

    const chamberMultiplier = QUERY_GetGlobalVariable(ll5Val.chambers.cleared)
    Logi("CHAMBER MULTIPLIER: " + chamberMultiplier)

    const respawnLapisAmt = (lapisAmt / numOfPlayers) * chamberMultiplier
    Logi("GIVING RESOURCES TO PLAYER")
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "emerald", respawnLapisAmt, false)
    OUTPUT_Announce("l5_hud_respawn_resources_received", [String(respawnLapisAmt)])
    OUTPUT_Announce("l5_respawnResourcesReminder", [])
})

//TODO: this flow will need updating once we have the nis
SNIPPET_PlayersReady("pr_l5_move_to_chamber_0_temp", () => {
    Logi("===================================TRIGGERING CINEMATIC===================================")
    const cinestage2 = QUERY_GetEntitiesWithTags(["cine", "stage02"])
    OUTPUT_TriggerCinematic(ll5Val.cinematic.llOpening, [cinestage2])

    LISTENFOR_CinematicFinished({
        snippet: "cf_lg5_intro_nis_played",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: ll5Val.cinematic.llOpening
    })
    Once()
})
SNIPPET_CinematicFinished("cf_lg5_intro_nis_played", () => {

    OUTPUT_SetTicketCap(TICKET_SPAWN, 0)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "unlock_spawner_vindicator", 1, true)

    LISTENFOR_LocalTimer({
        snippet: "lt_l5_chamber0_intro_delay_1",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 5,
        payloadInt: 0
    })
    Once()
})
SNIPPET_LocalTimer("lt_l5_chamber0_intro_delay_1", (_payload) => {
    OUTPUT_AnnounceInterrupt(ONBOARDING_MESSAGE_PRIORITY)
    OUTPUT_Announce("l5_hud_objective", [])

    LISTENFOR_LocalTimer({
        snippet: "lt_l5_chamber0_timer2",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 12,
        payloadInt: 0
    })
})

SNIPPET_LocalTimer("lt_l5_chamber0_timer2", (payload) => {
    _DestroyNextGates(payload.int, QUERY_GetVillageIDFromEntity(QUERY_GetEntitiesWithTags("chamber0Buildable")))

    LISTENFOR_LocalTimer({
        snippet: "lt_l5_timer_display",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 1
    })
})

//generate base
SNIPPET_VillageGenerated("vg_defend_responses", (villageId, _payload) => {
    //BARRACKS COMPLETE
    LISTENFOR_BuildingComplete({
        snippet: "l5_barracks_chamber1",
        ownerVillageId: villageId,
        includeTags: ["barracks", "chamber1Buildable"],
        excludeTags: [],
        payloadInt: villageId,
        villageId: villageId
    })
    LISTENFOR_BuildingComplete({
        snippet: "l5_barracks_chamber",
        ownerVillageId: villageId,
        includeTags: ["barracks"],
        excludeTags: [],
        payloadInt: villageId,
        villageId: villageId
    })
    LISTENFOR_BuildingComplete({
        snippet: "l5_goldmine_chamber9",
        ownerVillageId: villageId,
        includeTags: ["stage01"],
        excludeTags: [],
        payloadInt: villageId,
        villageId: villageId
    })

    //GATES BUILT
    LISTENFOR_BuildingComplete({
        snippet: "l5_gates_chamber",
        ownerVillageId: villageId,
        includeTags: ["pigGateInner"],
        excludeTags: [],
        payloadInt: villageId,
        villageId: villageId
    })

    //NETHER SPREADERS COMPLETE
    LISTENFOR_BuildingComplete({
        snippet: "l5_netherspreader_chamber",
        ownerVillageId: villageId,
        includeTags: ["pigSpreader"],
        excludeTags: [],
        payloadInt: villageId,
        villageId: villageId
    })

    //PLAYER DEATH LOSS STATE
    LISTENFOR_NonPopCappedEntityDestroyed({
        snippet: "ed_l5_player_death",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["player"],
        despawned: false
    })

    //Audio
    // SetupAudioEntityForBase(villageId, ll5Val.audioEntityTag)
})

SNIPPET_VillageGenerated("vg_defend", (villageId, _payload) => {
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)
    const villageEntity = GetVillageEntityFromID(villageId)
    if (IsSmallOrGreater(baseSize)) {
        SpawnEntitiesAt(villageEntity, "badger:music_combat_ll5", 1, TEAM_ORANGE, villageId)
        SetAudioPhaseForBase(villageId, ll5Val.audioChamberArray[0], ll5Val.audioEntityTag)
        Logi("@@@@@@@@@@@@@@@@@@@ Music Emitter Spawned @@@@@@@@@@@@@@@@@@@")
    } else if (baseSize === BASE_SIZE_OUTPOST) {
        _DefendBuildFrontlineA(villageId)
        return
    }

    // BUILDS =======================================================================================================================================================
    const baseDeck = DECK_Empty()
    SetupBasicVillageClearingCards(baseDeck)

    if (IsSmall(baseSize)) {
        ///// -TERRAIN- /////
        ///// -MAIN VILLAGE- /////
        //CHAMBER 9 --- CENTER
        const chamber9CenterZone = ZonesCard("defCenterZone", 3)
        DECK_MultiplyByMultipleRules(chamber9CenterZone, [ZoneTagCard("defChamber9Center"), ZoneTagCard("defChamber9Walls"), ZoneHeightChangeCard("ll5_17HeightChamberCenter")])
        const chamber9LOZ1 = LayerOfZonesCard("addLayerOfZones", 1)
        DECK_MultiplyByMultipleRules(chamber9LOZ1, [ZoneTagCard("defChamber9Walls"), ZoneHeightChangeCard("ll5_16HeightChamberCenter")])
        const chamber9LOZ2 = LayerOfZonesCard("addLayerOfZones", 1)
        DECK_MultiplyByMultipleRules(chamber9LOZ2, [ZoneTagCard("defChamber9Walls"), ZoneHeightChangeCard("ll5_15HeightChamberCenter")])
        const chamber9LOZ3 = LayerOfZonesCard("addLayerOfZones", 1)
        DECK_MultiplyByMultipleRules(chamber9LOZ3, [ZoneTagCard("defChamber9Walls"), ZoneHeightChangeCard("ll5_14HeightChamberCenter")])
        const chamber9DeadZone = LayerOfZonesCard("addLayerOfZones", 1)
        DECK_MultiplyByMultipleRules(chamber9DeadZone, [ZoneHeightChangeCard("ll5_0Height")])

        ///// -DISTRICTS- /////
        //CHAMBER 8 --- NORTH
        const districtChamber8 = DistrictCard("chamber8District")
        DECK_MultiplyByMultipleRules(districtChamber8, [PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush"), PlacementPreferenceCard("l5_dfds_chamber_range")])
        const chamber8Center = ZonesCard("defCenterZone", 3)
        DECK_MultiplyByMultipleRules(chamber8Center, [DistrictCard("chamber8District"), PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush"), ZoneTagCard("defChamber8Walls"), ZoneTagCard("defChamber8Center"), ZoneHeightChangeCard("ll5_12HeightChamberN"), PlacementPreferenceCard("closeToDistrictStart"), PlacementPreferenceCard("clearResourcesInZone")])
        const chamber8LOZ = LayerOfZonesCard("defAddLayerOfZones", 2)
        DECK_MultiplyByMultipleRules(chamber8LOZ, [DistrictCard("chamber8District"), PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush"), ZoneTagCard("defChamber8Walls"), ZoneTagCard("defChamber8Center"), ZoneHeightChangeCard("ll5_12HeightChamberN"), PlacementPreferenceCard("closeToDistrictStart")])
        const chamber8DeadZone = LayerOfZonesCard("defAddLayerOfZones", 1)
        DECK_MultiplyByMultipleRules(chamber8DeadZone, [DistrictCard("chamber8District"), PlacementPreferenceCard("closeToDistrictStart"), ZoneHeightChangeCard("ll5_0Height")])

        //CHAMBER 7 --- NORTH-EAST
        const districtChamber7 = DistrictCard("chamber7District")
        DECK_MultiplyByMultipleRules(districtChamber7, [PlacementPreferenceCard("placeInDirectionNorthEastWithRectangleBrush"), PlacementPreferenceCard("l5_dfds_chamber_range")])
        const chamber7Center = ZonesCard("defCenterZone", 3)
        DECK_MultiplyByMultipleRules(chamber7Center, [DistrictCard("chamber7District"), PlacementPreferenceCard("placeInDirectionNorthEastWithRectangleBrush"), ZoneTagCard("defChamber7Walls"), ZoneTagCard("defChamber7Center"), ZoneHeightChangeCard("ll5_12HeightChamberNE"), PlacementPreferenceCard("closeToDistrictStart"), PlacementPreferenceCard("clearResourcesInZone")])
        const chamber7LOZ = LayerOfZonesCard("defAddLayerOfZones", 2)
        DECK_MultiplyByMultipleRules(chamber7LOZ, [DistrictCard("chamber7District"), PlacementPreferenceCard("placeInDirectionNorthEastWithRectangleBrush"), ZoneTagCard("defChamber7Walls"), ZoneTagCard("defChamber7Center"), ZoneHeightChangeCard("ll5_12HeightChamberNE"), PlacementPreferenceCard("closeToDistrictStart")])
        const chamber7DeadZone = LayerOfZonesCard("defAddLayerOfZones", 1)
        DECK_MultiplyByMultipleRules(chamber7DeadZone, [DistrictCard("chamber7District"), ZoneHeightChangeCard("ll5_0Height"), PlacementPreferenceCard("closeToDistrictStart")])

        //CHAMBER 6 --- EAST
        const districtChamber6 = DistrictCard("chamber6District")
        DECK_MultiplyByMultipleRules(districtChamber6, [PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush"), PlacementPreferenceCard("l5_dfds_chamber_range")])
        const chamber6Center = ZonesCard("defCenterZone", 3)
        DECK_MultiplyByMultipleRules(chamber6Center, [DistrictCard("chamber6District"), PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush"), ZoneTagCard("defChamber6Walls"), ZoneTagCard("defChamber6Center"), ZoneHeightChangeCard("ll5_12HeightChamberE"), PlacementPreferenceCard("closeToDistrictStart"), PlacementPreferenceCard("clearResourcesInZone")])
        const chamber6LOZ = LayerOfZonesCard("defAddLayerOfZones", 2)
        DECK_MultiplyByMultipleRules(chamber6LOZ, [DistrictCard("chamber6District"), PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush"), ZoneTagCard("defChamber6Walls"), ZoneTagCard("defChamber6Center"), ZoneHeightChangeCard("ll5_12HeightChamberE"), PlacementPreferenceCard("closeToDistrictStart")])
        const chamber6DeadZone = LayerOfZonesCard("defAddLayerOfZones", 1)
        DECK_MultiplyByMultipleRules(chamber6DeadZone, [DistrictCard("chamber6District"), ZoneHeightChangeCard("ll5_0Height"), PlacementPreferenceCard("closeToDistrictStart")])

        //CHAMBER 5 --- SOUTH-EAST
        const districtChamber5 = DistrictCard("chamber5District")
        DECK_MultiplyByMultipleRules(districtChamber5, [PlacementPreferenceCard("placeInDirectionSouthEastWithRectangleBrush"), PlacementPreferenceCard("l5_dfds_chamber_range")])
        const chamber5Center = ZonesCard("defCenterZone", 3)
        DECK_MultiplyByMultipleRules(chamber5Center, [DistrictCard("chamber5District"), PlacementPreferenceCard("placeInDirectionSouthEastWithRectangleBrush"), ZoneTagCard("defChamber5Walls"), ZoneTagCard("defChamber5Center"), ZoneHeightChangeCard("ll5_12HeightChamberSE"), PlacementPreferenceCard("closeToDistrictStart"), PlacementPreferenceCard("clearResourcesInZone")])
        const chamber5LOZ = LayerOfZonesCard("defAddLayerOfZones", 2)
        DECK_MultiplyByMultipleRules(chamber5LOZ, [DistrictCard("chamber5District"), PlacementPreferenceCard("placeInDirectionSouthEastWithRectangleBrush"), ZoneTagCard("defChamber5Walls"), ZoneTagCard("defChamber5Center"), ZoneHeightChangeCard("ll5_12HeightChamberSE"), PlacementPreferenceCard("closeToDistrictStart")])
        const chamber5DeadZone = LayerOfZonesCard("defAddLayerOfZones", 1)
        DECK_MultiplyByMultipleRules(chamber5DeadZone, [DistrictCard("chamber5District"), ZoneHeightChangeCard("ll5_0Height"), PlacementPreferenceCard("closeToDistrictStart")])

        //CHAMBER 4 --- SOUTH
        const districtChamber4 = DistrictCard("chamber4District")
        DECK_MultiplyByMultipleRules(districtChamber4, [PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush"), PlacementPreferenceCard("l5_dfds_chamber_range")])
        const chamber4Center = ZonesCard("defCenterZone", 3)
        DECK_MultiplyByMultipleRules(chamber4Center, [DistrictCard("chamber4District"), PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush"), ZoneTagCard("defChamber4Walls"), ZoneTagCard("defChamber4Center"), ZoneHeightChangeCard("ll5_12HeightChamberS"), PlacementPreferenceCard("closeToDistrictStart"), PlacementPreferenceCard("clearResourcesInZone")])
        const chamber4LOZ = LayerOfZonesCard("defAddLayerOfZones", 2)
        DECK_MultiplyByMultipleRules(chamber4LOZ, [DistrictCard("chamber4District"), PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush"), ZoneTagCard("defChamber4Walls"), ZoneTagCard("defChamber4Center"), ZoneHeightChangeCard("ll5_12HeightChamberS"), PlacementPreferenceCard("closeToDistrictStart")])
        const chamber4DeadZone = LayerOfZonesCard("defAddLayerOfZones", 1)
        DECK_MultiplyByMultipleRules(chamber4DeadZone, [DistrictCard("chamber4District"), ZoneHeightChangeCard("ll5_0Height"), PlacementPreferenceCard("closeToDistrictStart")])

        //CHAMBER 3 --- SOUTH-WEST
        const districtChamber3 = DistrictCard("chamber3District")
        DECK_MultiplyByMultipleRules(districtChamber3, [PlacementPreferenceCard("placeInDirectionSouthWestWithRectangleBrush"), PlacementPreferenceCard("l5_dfds_chamber_range")])
        const chamber3Center = ZonesCard("defCenterZone", 3)
        DECK_MultiplyByMultipleRules(chamber3Center, [DistrictCard("chamber3District"), PlacementPreferenceCard("placeInDirectionSouthWestWithRectangleBrush"), ZoneTagCard("defChamber3Walls"), ZoneTagCard("defChamber3Center"), ZoneHeightChangeCard("ll5_12HeightChamberSW"), PlacementPreferenceCard("closeToDistrictStart"), PlacementPreferenceCard("clearResourcesInZone")])
        const chamber3LOZ = LayerOfZonesCard("defAddLayerOfZones", 2)
        DECK_MultiplyByMultipleRules(chamber3LOZ, [DistrictCard("chamber3District"), PlacementPreferenceCard("placeInDirectionSouthWestWithRectangleBrush"), ZoneTagCard("defChamber3Walls"), ZoneTagCard("defChamber3Center"), ZoneHeightChangeCard("ll5_12HeightChamberSW"), PlacementPreferenceCard("closeToDistrictStart")])
        const chamber3DeadZone = LayerOfZonesCard("defAddLayerOfZones", 1)
        DECK_MultiplyByMultipleRules(chamber3DeadZone, [DistrictCard("chamber3District"), ZoneHeightChangeCard("ll5_0Height"), PlacementPreferenceCard("closeToDistrictStart")])

        //CHAMBER 2 --- WEST
        const districtChamber2 = DistrictCard("chamber2District")
        DECK_MultiplyByMultipleRules(districtChamber2, [PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush"), PlacementPreferenceCard("l5_dfds_chamber_range")])
        const chamber2Center = ZonesCard("defCenterZone", 3)
        DECK_MultiplyByMultipleRules(chamber2Center, [DistrictCard("chamber2District"), PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush"), ZoneTagCard("defChamber2Walls"), ZoneTagCard("defChamber2Center"), ZoneHeightChangeCard("ll5_12HeightChamberW"), PlacementPreferenceCard("closeToDistrictStart"), PlacementPreferenceCard("clearResourcesInZone")])
        const chamber2LOZ = LayerOfZonesCard("defAddLayerOfZones", 2)
        DECK_MultiplyByMultipleRules(chamber2LOZ, [DistrictCard("chamber2District"), PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush"), ZoneTagCard("defChamber2Walls"), ZoneTagCard("defChamber2Center"), ZoneHeightChangeCard("ll5_12HeightChamberW"), PlacementPreferenceCard("closeToDistrictStart")])
        const chamber2DeadZone = LayerOfZonesCard("defAddLayerOfZones", 1)
        DECK_MultiplyByMultipleRules(chamber2DeadZone, [DistrictCard("chamber2District"), ZoneHeightChangeCard("ll5_0Height"), PlacementPreferenceCard("closeToDistrictStart")])

        //CHAMBER 1 --- NORTH-WEST
        const districtChamber1 = DistrictCard("chamber1District")
        DECK_MultiplyByMultipleRules(districtChamber1, [PlacementPreferenceCard("placeInDirectionNorthWestWithRectangleBrush"), PlacementPreferenceCard("l5_dfds_chamber_range")])
        const chamber1Center = ZonesCard("defCenterZone", 3)
        DECK_MultiplyByMultipleRules(chamber1Center, [DistrictCard("chamber1District"), PlacementPreferenceCard("placeInDirectionNorthWestWithRectangleBrush"), ZoneTagCard("defChamber1Walls"), ZoneTagCard("defChamber1Center"), ZoneHeightChangeCard("ll5_12HeightChamberNW"), PlacementPreferenceCard("closeToDistrictStart"), PlacementPreferenceCard("clearResourcesInZone")])
        const chamber1LOZ = LayerOfZonesCard("defAddLayerOfZones", 2)
        DECK_MultiplyByMultipleRules(chamber1LOZ, [DistrictCard("chamber1District"), PlacementPreferenceCard("placeInDirectionNorthWestWithRectangleBrush"), ZoneTagCard("defChamber1Walls"), ZoneTagCard("defChamber1Center"), ZoneHeightChangeCard("ll5_12HeightChamberNW"), PlacementPreferenceCard("closeToDistrictStart")])
        const chamber1DeadZone = LayerOfZonesCard("defAddLayerOfZones", 1)
        DECK_MultiplyByMultipleRules(chamber1DeadZone, [DistrictCard("chamber1District"), ZoneHeightChangeCard("ll5_0Height"), PlacementPreferenceCard("closeToDistrictStart")])

        //ANTECHAMBER --- NORTH-WEST
        const districtChamber0 = DistrictCard("chamber0District")
        DECK_MultiplyByMultipleRules(districtChamber0, [PlacementPreferenceCard("placeInDirectionNorthWestWithRectangleBrush"), PlacementPreferenceCard("l5_dfds_antechamber_range")])
        const chamber0Center = ZonesCard("defCenterZone", 1)
        DECK_MultiplyByMultipleRules(chamber0Center, [DistrictCard("chamber0District"), PlacementPreferenceCard("placeInDirectionNorthWestWithRectangleBrush"), ZoneTagCard("defChamber0Walls"), ZoneTagCard("defChamber0Center"), ZoneHeightChangeCard("ll5_12HeightAntechamber"), PlacementPreferenceCard("closeToDistrictStart"), PlacementPreferenceCard("clearResourcesInZone")])
        const chamber0LOZ = LayerOfZonesCard("defAddLayerOfZones", 2)
        DECK_MultiplyByMultipleRules(chamber0LOZ, [DistrictCard("chamber0District"), PlacementPreferenceCard("placeInDirectionNorthWestWithRectangleBrush"), ZoneTagCard("defChamber0Walls"), ZoneTagCard("defChamber0Center"), ZoneHeightChangeCard("ll5_12HeightAntechamber"), PlacementPreferenceCard("closeToDistrictStart")])
        const chamber0DeadZone = LayerOfZonesCard("defAddLayerOfZones", 1)
        DECK_MultiplyByMultipleRules(chamber0DeadZone, [DistrictCard("chamber0District"), ZoneHeightChangeCard("ll5_0Height")])

        ///// -TERRAIN PLACEMENT ORDER- /////
        //CHAMBER 9
        DECK_PutOnBottomOf(chamber9CenterZone, baseDeck)
        DECK_PutOnBottomOf(chamber9LOZ1, baseDeck)
        DECK_PutOnBottomOf(chamber9LOZ2, baseDeck)
        DECK_PutOnBottomOf(chamber9LOZ3, baseDeck)
        DECK_PutOnBottomOf(chamber9DeadZone, baseDeck)

        //CHAMBER 8
        DECK_PutOnBottomOf(districtChamber8, baseDeck)
        DECK_PutOnBottomOf(chamber8Center, baseDeck)
        DECK_PutOnBottomOf(chamber8LOZ, baseDeck)
        DECK_PutOnBottomOf(chamber8DeadZone, baseDeck)

        //CHAMBER 7
        DECK_PutOnBottomOf(districtChamber7, baseDeck)
        DECK_PutOnBottomOf(chamber7Center, baseDeck)
        DECK_PutOnBottomOf(chamber7LOZ, baseDeck)
        DECK_PutOnBottomOf(chamber7DeadZone, baseDeck)

        //CHAMBER 6
        DECK_PutOnBottomOf(districtChamber6, baseDeck)
        DECK_PutOnBottomOf(chamber6Center, baseDeck)
        DECK_PutOnBottomOf(chamber6LOZ, baseDeck)
        DECK_PutOnBottomOf(chamber6DeadZone, baseDeck)

        //CHAMBER 5
        DECK_PutOnBottomOf(districtChamber5, baseDeck)
        DECK_PutOnBottomOf(chamber5Center, baseDeck)
        DECK_PutOnBottomOf(chamber5LOZ, baseDeck)
        DECK_PutOnBottomOf(chamber5DeadZone, baseDeck)

        //CHAMBER 4
        DECK_PutOnBottomOf(districtChamber4, baseDeck)
        DECK_PutOnBottomOf(chamber4Center, baseDeck)
        DECK_PutOnBottomOf(chamber4LOZ, baseDeck)
        DECK_PutOnBottomOf(chamber4DeadZone, baseDeck)

        //CHAMBER 3
        DECK_PutOnBottomOf(districtChamber3, baseDeck)
        DECK_PutOnBottomOf(chamber3Center, baseDeck)
        DECK_PutOnBottomOf(chamber3LOZ, baseDeck)
        DECK_PutOnBottomOf(chamber3DeadZone, baseDeck)

        //CHAMBER 2
        DECK_PutOnBottomOf(districtChamber2, baseDeck)
        DECK_PutOnBottomOf(chamber2Center, baseDeck)
        DECK_PutOnBottomOf(chamber2LOZ, baseDeck)
        DECK_PutOnBottomOf(chamber2DeadZone, baseDeck)

        //CHAMBER 1
        DECK_PutOnBottomOf(districtChamber1, baseDeck)
        DECK_PutOnBottomOf(chamber1Center, baseDeck)
        DECK_PutOnBottomOf(chamber1LOZ, baseDeck)
        DECK_PutOnBottomOf(chamber1DeadZone, baseDeck)

        //CHAMBER 0
        DECK_PutOnBottomOf(districtChamber0, baseDeck)
        DECK_PutOnBottomOf(chamber0Center, baseDeck)
        DECK_PutOnBottomOf(chamber0LOZ, baseDeck)
        DECK_PutOnBottomOf(chamber0DeadZone, baseDeck)

        ///// -WEATHERING- /////
        // DECK_PutOnBottomOf(TerrainWeatheringCard("terrainWeathering"), baseDeck)

        ///// -PATHS- /////
        const chamber9to8PathStart = [ZoneFilterCard("defChamber9Center"), PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START)]
        const chamber9to8PathEnd = [DistrictCard("chamber8District"), ZoneFilterCard("defChamber8Center"), PlacementPreferenceCard("closeToDistrictStart"), PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush"), ForceBuildingPlacementCard("forceBuildingPlacement")]

        const chamber8to7PathStart = [DistrictCard("chamber8District"), ZoneFilterCard("defChamber8Center"), PlacementPreferenceCard("closeToDistrictStart")]
        const chamber8to7PathEnd = [DistrictCard("chamber7District"), ZoneFilterCard("defChamber7Center"), PlacementPreferenceCard("closeToDistrictStart"), ForceBuildingPlacementCard("forceBuildingPlacement")]

        const chamber7to6PathStart = [DistrictCard("chamber7District"), ZoneFilterCard("defChamber7Center"), PlacementPreferenceCard("closeToDistrictStart")]
        const chamber7to6PathEnd = [DistrictCard("chamber6District"), ZoneFilterCard("defChamber6Center"), PlacementPreferenceCard("closeToDistrictStart"), ForceBuildingPlacementCard("forceBuildingPlacement")]

        const chamber6to5PathStart = [DistrictCard("chamber6District"), ZoneFilterCard("defChamber6Center"), PlacementPreferenceCard("closeToDistrictStart")]
        const chamber6to5PathEnd = [DistrictCard("chamber5District"), ZoneFilterCard("defChamber5Center"), PlacementPreferenceCard("closeToDistrictStart"), ForceBuildingPlacementCard("forceBuildingPlacement")]

        const chamber5to4PathStart = [DistrictCard("chamber5District"), ZoneFilterCard("defChamber5Center"), PlacementPreferenceCard("closeToDistrictStart")]
        const chamber5to4PathEnd = [DistrictCard("chamber4District"), ZoneFilterCard("defChamber4Center"), PlacementPreferenceCard("closeToDistrictStart"), ForceBuildingPlacementCard("forceBuildingPlacement")]

        const chamber4to3PathStart = [DistrictCard("chamber4District"), ZoneFilterCard("defChamber4Center"), PlacementPreferenceCard("closeToDistrictStart")]
        const chamber4to3PathEnd = [DistrictCard("chamber3District"), ZoneFilterCard("defChamber3Center"), PlacementPreferenceCard("closeToDistrictStart"), ForceBuildingPlacementCard("forceBuildingPlacement")]

        const chamber3to2PathStart = [DistrictCard("chamber3District"), ZoneFilterCard("defChamber3Center"), PlacementPreferenceCard("closeToDistrictStart")]
        const chamber3to2PathEnd = [DistrictCard("chamber2District"), ZoneFilterCard("defChamber2Center"), PlacementPreferenceCard("closeToDistrictStart"), ForceBuildingPlacementCard("forceBuildingPlacement")]

        const chamber2to1PathStart = [DistrictCard("chamber2District"), ZoneFilterCard("defChamber2Center"), PlacementPreferenceCard("closeToDistrictStart")]
        const chamber2to1PathEnd = [DistrictCard("chamber1District"), ZoneFilterCard("defChamber1Center"), PlacementPreferenceCard("closeToDistrictStart"), ForceBuildingPlacementCard("forceBuildingPlacement")]

        const chamber1to0PathStart = [DistrictCard("chamber1District"), ZoneFilterCard("defChamber1Center"), PlacementPreferenceCard("closeToDistrictStart")]
        const chamber1to0PathEnd = [DistrictCard("chamber0District"), ZoneFilterCard("defChamber0Center"), PlacementPreferenceCard("closeToDistrictStart"), ForceBuildingPlacementCard("forceBuildingPlacement")]

        ///// -PATHS PLACEMENT ORDER- /////
        CreatePathRequestOnBottomOf("defend_district_path", chamber9to8PathStart, chamber9to8PathEnd, baseDeck)
        CreatePathRequestOnBottomOf("defend_district_path", chamber8to7PathStart, chamber8to7PathEnd, baseDeck)
        CreatePathRequestOnBottomOf("defend_district_path", chamber7to6PathStart, chamber7to6PathEnd, baseDeck)
        CreatePathRequestOnBottomOf("defend_district_path", chamber6to5PathStart, chamber6to5PathEnd, baseDeck)
        CreatePathRequestOnBottomOf("defend_district_path", chamber5to4PathStart, chamber5to4PathEnd, baseDeck)
        CreatePathRequestOnBottomOf("defend_district_path", chamber4to3PathStart, chamber4to3PathEnd, baseDeck)
        CreatePathRequestOnBottomOf("defend_district_path", chamber3to2PathStart, chamber3to2PathEnd, baseDeck)
        CreatePathRequestOnBottomOf("defend_district_path", chamber2to1PathStart, chamber2to1PathEnd, baseDeck)
        CreatePathRequestOnBottomOf("defend_district_path", chamber1to0PathStart, chamber1to0PathEnd, baseDeck)

        ///// -WALLS- /////
        const chamber9Walls = WallsCard("defInnerWalls")
        DECK_MultiplyByMultipleRules(chamber9Walls, [ZoneFilterCard("defChamber9Walls"), TagCard("chamber9Gate")])
        const chamber8Walls = WallsCard("defInnerWalls")
        DECK_MultiplyByMultipleRules(chamber8Walls, [DistrictCard("chamber8District"), ZoneFilterCard("defChamber8Walls"), TagCard("chamber8Gate")])
        const chamber7Walls = WallsCard("defInnerWalls")
        DECK_MultiplyByMultipleRules(chamber7Walls, [DistrictCard("chamber7District"), ZoneFilterCard("defChamber7Walls"), TagCard("chamber7Gate")])
        const chamber6Walls = WallsCard("defInnerWalls")
        DECK_MultiplyByMultipleRules(chamber6Walls, [DistrictCard("chamber6District"), ZoneFilterCard("defChamber6Walls"), TagCard("chamber6Gate")])
        const chamber5Walls = WallsCard("defInnerWalls")
        DECK_MultiplyByMultipleRules(chamber5Walls, [DistrictCard("chamber5District"), ZoneFilterCard("defChamber5Walls"), TagCard("chamber5Gate")])
        const chamber4Walls = WallsCard("defInnerWalls")
        DECK_MultiplyByMultipleRules(chamber4Walls, [DistrictCard("chamber4District"), ZoneFilterCard("defChamber4Walls"), TagCard("chamber4Gate")])
        const chamber3Walls = WallsCard("defInnerWalls")
        DECK_MultiplyByMultipleRules(chamber3Walls, [DistrictCard("chamber3District"), ZoneFilterCard("defChamber3Walls"), TagCard("chamber3Gate")])
        const chamber2Walls = WallsCard("defInnerWalls")
        DECK_MultiplyByMultipleRules(chamber2Walls, [DistrictCard("chamber2District"), ZoneFilterCard("defChamber2Walls"), TagCard("chamber2Gate")])
        const chamber1Walls = WallsCard("defInnerWalls")
        DECK_MultiplyByMultipleRules(chamber1Walls, [DistrictCard("chamber1District"), ZoneFilterCard("defChamber1Walls"), TagCard("chamber1Gate")])
        const chamber0Walls = WallsCard("defInnerWalls")
        DECK_MultiplyByMultipleRules(chamber0Walls, [DistrictCard("chamber0District"), ZoneFilterCard("defChamber0Walls"), TagCard("chamber0Gate")])

        ///// -WALL PLACEMENT ORDER- /////
        DECK_PutOnBottomOf(chamber9Walls, baseDeck)
        DECK_PutOnBottomOf(chamber8Walls, baseDeck)
        DECK_PutOnBottomOf(chamber7Walls, baseDeck)
        DECK_PutOnBottomOf(chamber6Walls, baseDeck)
        DECK_PutOnBottomOf(chamber5Walls, baseDeck)
        DECK_PutOnBottomOf(chamber4Walls, baseDeck)
        DECK_PutOnBottomOf(chamber3Walls, baseDeck)
        DECK_PutOnBottomOf(chamber2Walls, baseDeck)
        DECK_PutOnBottomOf(chamber1Walls, baseDeck)
        DECK_PutOnBottomOf(chamber0Walls, baseDeck)

        //BARRACKS WITH CHAMBER TAGS
        const chamber1Barracks = BuildableCard("addFighterBarracks", 1)
        DECK_MultiplyByMultipleRules(chamber1Barracks, [DistrictCard("chamber1District"), ZoneFilterCard("defChamber1Center"), HeartCard(), ForceBuildingPlacementCard("forceBuildingPlacement"), PlacementPreferenceCard("closeToDistrictCenter"), PlacementPreferenceCard("facingNorth"), TagCard("chamber1Buildable")])
        const chamber2Barracks = BuildableCard("addFighterBarracks", 1)
        DECK_MultiplyByMultipleRules(chamber2Barracks, [DistrictCard("chamber2District"), ZoneFilterCard("defChamber2Center"), HeartCard(), ForceBuildingPlacementCard("forceBuildingPlacement"), PlacementPreferenceCard("closeToDistrictCenter"), PlacementPreferenceCard("facingNorth"), TagCard("chamber2Buildable")])
        const chamber3Barracks = BuildableCard("addFighterBarracks", 1)
        DECK_MultiplyByMultipleRules(chamber3Barracks, [DistrictCard("chamber3District"), ZoneFilterCard("defChamber3Center"), HeartCard(), ForceBuildingPlacementCard("forceBuildingPlacement"), PlacementPreferenceCard("closeToDistrictCenter"), PlacementPreferenceCard("facingNorth"), TagCard("chamber3Buildable")])
        const chamber4Barracks = BuildableCard("addFighterBarracks", 1)
        DECK_MultiplyByMultipleRules(chamber4Barracks, [DistrictCard("chamber4District"), ZoneFilterCard("defChamber4Center"), HeartCard(), ForceBuildingPlacementCard("forceBuildingPlacement"), PlacementPreferenceCard("closeToDistrictCenter"), PlacementPreferenceCard("facingNorth"), TagCard("chamber4Buildable")])
        const chamber5Barracks = BuildableCard("addFighterBarracks", 1)
        DECK_MultiplyByMultipleRules(chamber5Barracks, [DistrictCard("chamber5District"), ZoneFilterCard("defChamber5Center"), HeartCard(), ForceBuildingPlacementCard("forceBuildingPlacement"), PlacementPreferenceCard("closeToDistrictCenter"), PlacementPreferenceCard("facingNorth"), TagCard("chamber5Buildable")])
        const chamber6Barracks = BuildableCard("addFighterBarracks", 1)
        DECK_MultiplyByMultipleRules(chamber6Barracks, [DistrictCard("chamber6District"), ZoneFilterCard("defChamber6Center"), HeartCard(), ForceBuildingPlacementCard("forceBuildingPlacement"), PlacementPreferenceCard("closeToDistrictCenter"), PlacementPreferenceCard("facingNorth"), TagCard("chamber6Buildable")])
        const chamber7Barracks = BuildableCard("addFighterBarracks", 1)
        DECK_MultiplyByMultipleRules(chamber7Barracks, [DistrictCard("chamber7District"), ZoneFilterCard("defChamber7Center"), HeartCard(), ForceBuildingPlacementCard("forceBuildingPlacement"), PlacementPreferenceCard("closeToDistrictCenter"), PlacementPreferenceCard("facingNorth"), TagCard("chamber7Buildable")])
        const chamber8Barracks = BuildableCard("addFighterBarracks", 1)
        DECK_MultiplyByMultipleRules(chamber8Barracks, [DistrictCard("chamber8District"), ZoneFilterCard("defChamber8Center"), HeartCard(), ForceBuildingPlacementCard("forceBuildingPlacement"), PlacementPreferenceCard("closeToDistrictCenter"), PlacementPreferenceCard("facingNorth"), TagCard("chamber8Buildable")])

        //BOSS GOLDMINE
        const chamber9BossStage = BuildableCard("cine_ll05_stage01", 1)
        DECK_MultiplyByMultipleRules(chamber9BossStage, [ZoneFilterCard("defChamber9Center"), HeartCard(), ForceBuildingPlacementCard("forceBuildingPlacement"), PlacementPreferenceCard("closeToDistrictCenter"), PlacementPreferenceCard("facingNorth"), TagCard("chamber9Buildable")])

        //CHAMBER 0 STRUCTURES
        const chamber0Structures = BuildableCard("cine_ll05_stage02", 1)
        DECK_MultiplyByMultipleRules(chamber0Structures, [DistrictCard("chamber0District"), PlacementPreferenceCard("closeToDistrictCenter"), ZoneFilterCard("defChamber0Center"), PlacementPreferenceCard("facingNorth"), TagCard("chamber0Buildable")])

        //NETHER SPREADERS
        const chamber1Spreader = BuildableCard("netherSpreader", 1)
        DECK_MultiplyByMultipleRules(chamber1Spreader, [DistrictCard("chamber1District"), PlacementPreferenceCard("closeToDistrictCenter"), ZoneFilterCard("defChamber1Center"), TagCard("chamber1Buildable")])
        const chamber2Spreader = BuildableCard("netherSpreader", 1)
        DECK_MultiplyByMultipleRules(chamber2Spreader, [DistrictCard("chamber2District"), PlacementPreferenceCard("closeToDistrictCenter"), ZoneFilterCard("defChamber2Center"), TagCard("chamber2Buildable")])
        const chamber3Spreader = BuildableCard("netherSpreader", 1)
        DECK_MultiplyByMultipleRules(chamber3Spreader, [DistrictCard("chamber3District"), PlacementPreferenceCard("closeToDistrictCenter"), ZoneFilterCard("defChamber3Center"), TagCard("chamber3Buildable")])
        const chamber4Spreader = BuildableCard("netherSpreader", 1)
        DECK_MultiplyByMultipleRules(chamber4Spreader, [DistrictCard("chamber4District"), PlacementPreferenceCard("closeToDistrictCenter"), ZoneFilterCard("defChamber4Center"), TagCard("chamber4Buildable")])
        const chamber5Spreader = BuildableCard("netherSpreader", 1)
        DECK_MultiplyByMultipleRules(chamber5Spreader, [DistrictCard("chamber5District"), PlacementPreferenceCard("closeToDistrictCenter"), ZoneFilterCard("defChamber5Center"), TagCard("chamber5Buildable")])
        const chamber6Spreader = BuildableCard("netherSpreader", 1)
        DECK_MultiplyByMultipleRules(chamber6Spreader, [DistrictCard("chamber6District"), PlacementPreferenceCard("closeToDistrictCenter"), ZoneFilterCard("defChamber6Center"), TagCard("chamber6Buildable")])
        const chamber7Spreader = BuildableCard("netherSpreader", 1)
        DECK_MultiplyByMultipleRules(chamber7Spreader, [DistrictCard("chamber7District"), PlacementPreferenceCard("closeToDistrictCenter"), ZoneFilterCard("defChamber7Center"), TagCard("chamber7Buildable")])
        const chamber8Spreader = BuildableCard("netherSpreader", 1)
        DECK_MultiplyByMultipleRules(chamber8Spreader, [DistrictCard("chamber8District"), PlacementPreferenceCard("closeToDistrictCenter"), ZoneFilterCard("defChamber8Center"), TagCard("chamber8Buildable")])

        ///// -STRUCTURE PLACEMENT ORDER- /////
        DECK_PutOnBottomOf(chamber0Structures, baseDeck)
        DECK_PutOnBottomOf(chamber1Barracks, baseDeck)
        DECK_PutOnBottomOf(chamber1Spreader, baseDeck)
        DECK_PutOnBottomOf(chamber2Barracks, baseDeck)
        DECK_PutOnBottomOf(chamber2Spreader, baseDeck)
        DECK_PutOnBottomOf(chamber3Barracks, baseDeck)
        DECK_PutOnBottomOf(chamber3Spreader, baseDeck)
        DECK_PutOnBottomOf(chamber4Barracks, baseDeck)
        DECK_PutOnBottomOf(chamber4Spreader, baseDeck)
        DECK_PutOnBottomOf(chamber5Barracks, baseDeck)
        DECK_PutOnBottomOf(chamber5Spreader, baseDeck)
        DECK_PutOnBottomOf(chamber6Barracks, baseDeck)
        DECK_PutOnBottomOf(chamber6Spreader, baseDeck)
        DECK_PutOnBottomOf(chamber7Barracks, baseDeck)
        DECK_PutOnBottomOf(chamber7Spreader, baseDeck)
        DECK_PutOnBottomOf(chamber8Barracks, baseDeck)
        DECK_PutOnBottomOf(chamber8Spreader, baseDeck)
        DECK_PutOnBottomOf(chamber9BossStage, baseDeck)

        //OUTPUT DECK
        OUTPUT_SetNamedDeck(INSTANT_BUILD_DECK_NAME + villageId, baseDeck)
    }
})

//Frontline A
const _DefendBuildFrontlineA = (villageId) => {
    const baseDeck = DECK_Empty()
    SetupBasicVillageClearingCards(baseDeck)

    //center zone
    const centerZone1 = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(centerZone1, [ZoneTagCard("defInnerKeep"), ZoneTagCard("defPathStart"), ZoneHeightChangeCard("ll5_6Height")])

    const centerZone2 = ZonesCard("addZone", 2)
    DECK_MultiplyByMultipleRules(centerZone2, [ZoneTagCard("defInnerKeep"), ZoneTagCard("defPathStart"), ZoneHeightChangeCard("ll5_6Height")])

    //ring for crates / spreaders / towers
    const innerZones = ZonesCard("addZone", 5)
    DECK_MultiplyByMultipleRules(innerZones, [ZoneTagCard("defMidKeep"), ZoneTagCard("defOuterLayerOfZones"), ZoneHeightChangeCard("ll5_2Height")])
    const outerZones = ZonesCard("addZone", 5)
    DECK_MultiplyByMultipleRules(outerZones, [ZoneTagCard("defOuterWalls"), ZoneHeightChangeCard("ll5_3Height")])

    //zones
    DECK_PutOnBottomOf(centerZone1, baseDeck)
    DECK_PutOnBottomOf(centerZone2, baseDeck)
    DECK_PutOnBottomOf(innerZones, baseDeck)
    DECK_PutOnBottomOf(outerZones, baseDeck)

    const outerLayerDeck = DECK_Empty()
    //DECK_PutOnBottomOf(BuildableCard("netherSpreader", 1), outerLayerDeck)
    DECK_PutOnBottomOf(BuildableCard("mobCage", 1), outerLayerDeck)
    DECK_MultiplyByMultipleRules(outerLayerDeck, [ZoneFilterCard("defOuterWalls"), HeartCard(), PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeRandomly")])

    DECK_PutOnBottomOf(outerLayerDeck, baseDeck)

    DECK_PutOnBottomOf(TerrainWeatheringCard("terrainWeathering"), baseDeck)

    OUTPUT_SetNamedDeck(INSTANT_BUILD_DECK_NAME + villageId, baseDeck)
}

SNIPPET_BuildingComplete("l5_goldmine_chamber9", (buildingEntity, _payload) => {
    const bossEntity = SpawnEntitiesAt(buildingEntity, "badger:piglin_final_boss", 1, TEAM_ORANGE)
    OUTPUT_SetFactionByName(bossEntity, "faction.pig.wof") // boss entity needs to be the wof faction to show hp bar
    OUTPUT_SetObjectiveHealthBarVisible(bossEntity, false)
})

SNIPPET_BuildingComplete("l5_barracks_chamber", (buildingEntity, _payload) => {
    OUTPUT_SetBarracksBatchSize(buildingEntity, 0)
    OUTPUT_SetBarracksSpawnCap(buildingEntity, 0)

    SetBuildingInvulnerable(buildingEntity, true)
})

SNIPPET_BuildingComplete("l5_barracks_chamber1", (buildingEntity, _payload) => {
    // start with the first chambers trigger volume active
    const villageId = QUERY_GetVillageIDFromEntity(buildingEntity)
    _createChamberTriggerVolume(villageId, 1, buildingEntity)
})

//Creating a helper function to replace individual trigger volume placements
const _createChamberTriggerVolume = (villageId, chamberIndex, buildingEntity) => {
    const villageEntity = GetVillageEntityFromID(villageId)
    const barracksVolume = SpawnTriggerVolumeWithMultipleTagsets(buildingEntity, buildingEntity, "badger:spatial_trigger_zone_ll5_chamber", TEAM_ORANGE, villageId, true, TAGSET_PLAYER_OR_MOB)
    const chamberVolume = SpawnTriggerVolumeWithMultipleTagsets(buildingEntity, villageEntity, "badger:spatial_trigger_zone_ll5_chamber", TEAM_ORANGE, villageId, true, TAGSET_PLAYER)

    LISTENFOR_SpatialPartitionEntered({
        snippet: "spe_l5_barracks_tv_entered",
        ownerVillageId: villageId,
        triggerEntity: barracksVolume,
        payloadInt: chamberIndex
    })

    LISTENFOR_SpatialPartitionEntered({
        snippet: "spe_l5_chamber_tv_entered",
        ownerVillageId: villageId,
        triggerEntity: chamberVolume,
        payloadInt: chamberIndex
    })

    LISTENFOR_SpatialPartitionExited({
        snippet: "spx_l5_chamber_tv_exited",
        ownerVillageId: villageId,
        triggerEntity: chamberVolume,
        payloadInt: chamberIndex
    })

    const chamberData = legend5ChamberData[chamberIndex]
    const villageEntities = QUERY_GetEntitiesOwnedByVillage(villageId)
    const gate1Tag = chamberData.gate1Tag
    const gate2Tag = chamberData.gate2Tag
    const allChamber1Gate = FILTER_ByTagFilter(villageEntities, gate1Tag, [])
    const allChamber2Gates = FILTER_ByTagFilter(villageEntities, gate2Tag, [])
    const closestGate = FILTER_ByClosest(allChamber1Gate, RandomEntity(allChamber2Gates), 1)
    const nextClosestGate = FILTER_ByClosest(allChamber2Gates, RandomEntity(allChamber1Gate), 1)

    if (HasEntities(closestGate)) {
        const gateVolume = SpawnTriggerVolumeWithMultipleTagsets(closestGate, villageEntity, "badger:spatial_trigger_zone", TEAM_ORANGE, villageId, true, TAGSET_PLAYER)

        LISTENFOR_SpatialPartitionEntered({
            snippet: "spe_l5_chamber_gate_tv_entered",
            ownerVillageId: villageId,
            triggerEntity: gateVolume,
            payloadInt: chamberIndex
        })
    }
    if (HasEntities(nextClosestGate)) {
        const gateVolume2 = SpawnTriggerVolumeWithMultipleTagsets(nextClosestGate, villageEntity, "badger:spatial_trigger_zone", TEAM_ORANGE, villageId, true, TAGSET_PLAYER)

        LISTENFOR_SpatialPartitionEntered({
            snippet: "spe_l5_next_chamber_gate_tv_entered",
            ownerVillageId: villageId,
            triggerEntity: gateVolume2,
            payloadInt: chamberIndex,
            payloadEntities: nextClosestGate
        })
    }
}

const _getClosestGate2Chamber = (villageId, chamberIndex) => {
    const chamberData = legend5ChamberData[chamberIndex]
    const villageEntities = QUERY_GetEntitiesOwnedByVillage(villageId)
    const gate1Tag = chamberData.gate1Tag
    const gate2Tag = chamberData.gate2Tag
    const chamber1Gate = FILTER_ByTagFilter(villageEntities, gate1Tag, [])
    const allChamber2Gates = FILTER_ByTagFilter(villageEntities, gate2Tag, [])

    if (HasEntities(chamber1Gate)) {
        return FILTER_ByClosest(allChamber2Gates, chamber1Gate, 1)
    }
    return EMPTY_ENTITY_GROUP
}

SNIPPET_SpatialPartitionEntered("spe_l5_chamber_tv_entered", (triggerEntity, _intruderEntity, payload) => {
    const chamberIndex = payload.int
    const villageId = payload.ownerVillageId
    SetAudioPhaseForBase(villageId, ll5Val.audioChamberArray[chamberIndex], ll5Val.audioEntityTag)
    Logi("Audio Phase:"+ll5Val.audioChamberArray[chamberIndex])
})

SNIPPET_SpatialPartitionExited("spx_l5_chamber_tv_exited", (triggerEntity, _intruderEntity, payload) => {
    const villageId = payload.ownerVillageId
    const intrudersInsideTriggerVolume = QUERY_GetIntruders(triggerEntity)
    if (QUERY_GetEntitiesCount(intrudersInsideTriggerVolume) <= 1) {
        SetAudioPhaseForBase(villageId, ll5Val.audioChamberArray[0], ll5Val.audioEntityTag)
        Logi("Audio Phase:"+ll5Val.audioChamberArray[0])
    }
})

//UNIFIED CHAMBER 1-8 FUNCTION
SNIPPET_SpatialPartitionEntered("spe_l5_barracks_tv_entered", (triggerEntity, _intruderEntity, payload) => {
    OUTPUT_AnnounceInterrupt(ONBOARDING_MESSAGE_PRIORITY)
    const chamberIndex = payload.int
    const chamberData = legend5ChamberData[chamberIndex]
    const villageId = payload.ownerVillageId
    const villageEntities = QUERY_GetEntitiesOwnedByVillage(villageId)
    const chamberRax = FILTER_RandomCount(QUERY_GetEntitiesWithTags(chamberData.barracksTag), 1)
    const allChamberGates = FILTER_ByTagFilter(villageEntities, chamberData.gate1Tag, [])
    OUTPUT_AddTag(chamberRax, chamberData.buildableTag)

    SetBuildingInvulnerable(allChamberGates, true)

    OUTPUT_ResetBarracksSpawnTypes(chamberRax)
    OUTPUT_SetBarracksSpawnTypes(chamberRax, chamberData.units)
    OUTPUT_SetBarracksBatchSize(chamberRax, chamberData.batch)
    OUTPUT_SetBarracksSpawnRate(chamberRax, chamberData.rate)
    OUTPUT_SetBarracksSpawnCap(chamberRax, chamberData.cap)

    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll5_chamber_engaged", "Music")

    if (chamberIndex === 1) {
        OUTPUT_Announce("l5_swordReminder", [])
    } else if (chamberIndex === 4) {
        const chamber4EngineerDeck = DECK_Empty()
        DECK_PutOnBottomOf(BuildableCard("piglinKnockbackTower", 2), chamber4EngineerDeck)
        DECK_MultiplyByMultipleRules(chamber4EngineerDeck, [DistrictCard("chamber4District"), ZoneFilterCard("defChamber4Center"), PlacementPreferenceCard(PLACEMENT_RANDOM)])
        DECK_Shuffle(chamber4EngineerDeck)
        OUTPUT_AppendNamedDeck(TICKET_BUILD_DECK_NAME + villageId, chamber4EngineerDeck)

    } else if (chamberIndex === 5) {
        const bossEntity = QUERY_GetEntitiesWithTags(["boss"])
        OUTPUT_SetAttackMode(bossEntity, "ranged_attack_1", true)
        const chamber5EngineerDeck = DECK_Empty()
        DECK_PutOnBottomOf(BuildableCard("piglinTower", 3), chamber5EngineerDeck)
        DECK_MultiplyByMultipleRules(chamber5EngineerDeck, [DistrictCard("chamber5District"), ZoneFilterCard("defChamber5Center"), PlacementPreferenceCard(PLACEMENT_RANDOM)])
        DECK_Shuffle(chamber5EngineerDeck)
        OUTPUT_AppendNamedDeck(TICKET_BUILD_DECK_NAME + villageId, chamber5EngineerDeck)

    } else if (chamberIndex === 7) {
        const chamber7EngineerDeck = DECK_Empty()
        DECK_PutOnBottomOf(BuildableCard("piglinTower", 3), chamber7EngineerDeck)
        DECK_PutOnBottomOf(BuildableCard("piglinShieldTower", 1), chamber7EngineerDeck)
        DECK_PutOnBottomOf(BuildableCard("piglinKnockbackTower", 1), chamber7EngineerDeck)
        DECK_PutOnBottomOf(BuildableCard("lavaSprayerTower", 1), chamber7EngineerDeck)
        DECK_MultiplyByMultipleRules(chamber7EngineerDeck, [DistrictCard("chamber7District"), ZoneFilterCard("defChamber7Center"), PlacementPreferenceCard(PLACEMENT_RANDOM)])
        DECK_Shuffle(chamber7EngineerDeck)
        OUTPUT_AppendNamedDeck(TICKET_BUILD_DECK_NAME + villageId, chamber7EngineerDeck)

    } else if (chamberIndex === 8) {
        const chamber8EngineerDeck = DECK_Empty()
        DECK_PutOnBottomOf(BuildableCard("lavaSprayerTower", 4), chamber8EngineerDeck)
        DECK_MultiplyByMultipleRules(chamber8EngineerDeck, [DistrictCard("chamber8District"), ZoneFilterCard("defChamber8Center"), PlacementPreferenceCard(PLACEMENT_RANDOM)])
        DECK_Shuffle(chamber8EngineerDeck)
        OUTPUT_AppendNamedDeck(TICKET_BUILD_DECK_NAME + villageId, chamber8EngineerDeck)

    }
    Logi("barracks has been TAGGED and SET")

    //listen for units spawning
    LISTENFOR_BuildableSpawnerBatchSpawned({
        snippet: "bsbs_chamber_piglin_spawned",
        ownerVillageId: villageId,
        buildableSpawner: chamberRax,
        payloadInt: chamberIndex
    })

    // trigger volume only needed once then the volume can be despawned
    OUTPUT_DespawnEntities(triggerEntity)
    Once()
})

SNIPPET_SpatialPartitionEntered("spe_l5_chamber_gate_tv_entered", (triggerEntity, _intruderEntity, payload) => {
    //Only proceed if the player has defeated the chamber
    Logi("%%%%%%%%%%%%%%%%%%%%%%%%%%%% spe_l5_chamber_gate_tv_entered %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%")
    if (QUERY_GetGlobalVariable("gv_chamber_cleared_" + payload.int) === 0) {
        return
    }

    if (QUERY_GetGlobalVariable(ll5Val.chambers.unitsSpawned) !== 1 && QUERY_GetGlobalVariable(ll5Val.chambers.cleared) >= 1) {
        OUTPUT_Announce("l5_spawn_warning", [])
    }
    OUTPUT_DespawnEntities(triggerEntity)
    Once()
})

//Currently only used for Chamber 9 audio triggering, but set up generically just in case we need to use gate entry triggers for the other chambers
SNIPPET_SpatialPartitionEntered("spe_l5_next_chamber_gate_tv_entered", (triggerEntity, _intruderEntity, payload) => {
    if (QUERY_GetGlobalVariable("gv_num_chamber_spawns") !== 1 && HasEntities(payload.entities)){
        Logi("=============================DESTROYING ENTRANCE GATE=============================")
        OUTPUT_DestroyEntities(payload.entities)
    }
    if (QUERY_GetGlobalVariable(ll5Val.chambers.cleared) >= 8) {
        const villageId = payload.ownerVillageId
        SetAudioPhaseForBase(villageId, ll5Val.audioChamberArray[9], ll5Val.audioEntityTag)
        Logi("Audio Phase:"+ll5Val.audioChamberArray[9])
    }
    OUTPUT_DespawnEntities(triggerEntity)
    Once()
})

SNIPPET_EntitySpawned("es_engineer", (_payload) => {
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll5_engineer_spawn", "Music")
})

SNIPPET_BuildingComplete("l5_netherspreader_chamber", (buildingEntity, _payload) => {
    SetBuildingInvulnerable(buildingEntity, true)
    OUTPUT_SetObjectiveHealthBarVisible(buildingEntity, false)
})

SNIPPET_BuildingComplete("l5_gates_chamber", (buildingEntity, _payload) => {
    SetBuildingInvulnerable(buildingEntity, true)
})

const _DefeatChamber = (villageId, dataKey) => {
    const chamberData = legend5ChamberData[dataKey]
    const netherSpreaderTag = chamberData.netherSpreaderTag
    const villageEntities = QUERY_GetEntitiesOwnedByVillage(villageId)
    const chamberNetherSpreader = FILTER_ByTagFilter(villageEntities, netherSpreaderTag, [])

    IncrementGlobal(ll5Val.chambers.cleared)
    IncrementGlobal("gv_chamber_cleared_" + dataKey)
    OUTPUT_SetGlobalVariable(ll5Val.chambers.unitsSpawned, 0)

    const defeatedChanmber = QUERY_GetGlobalVariable(ll5Val.chambers.cleared)

    SpawnEntitiesAt(chamberNetherSpreader, "badger:fx_attractor_onbording", 1, TEAM_ORANGE, villageId)

    _GrantChamberResources()

    LISTENFOR_LocalTimer({
        snippet: "lt_chamber_cleared_stinger_delay",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 2
    })

    if (defeatedChanmber === 1) {
        OUTPUT_SetTicketCap(TICKET_SPAWN, 25)
        LISTENFOR_LocalTimer({
            snippet: "lt_spawner_instructions_delay",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            waitTime: 6,
        })
        LISTENFOR_LocalTimer({
            snippet: "lt_destroy_gates",
            ownerVillageId: villageId,
            waitTime: 11,
            payloadInt: dataKey
        })
    } else if (defeatedChanmber === 2) {
        OUTPUT_SetTicketCap(TICKET_SPAWN, 50)
    } else if (defeatedChanmber === 3) {
        OUTPUT_SetTicketCap(TICKET_SPAWN, 75)
    } else if (defeatedChanmber === 4) {
        OUTPUT_SetTicketCap(TICKET_SPAWN, 100)
    }

    LISTENFOR_BuildingComplete({
        snippet: "bc_spawner_built",
        ownerVillageId: villageId,
        includeTags: ["spawner"]
    })

    if (defeatedChanmber != 1) {
        LISTENFOR_LocalTimer({
            snippet: "lt_destroy_gates",
            ownerVillageId: villageId,
            waitTime: 5,
            payloadInt: dataKey
        })
    }
    LISTENFOR_EntitySpawned({
        snippet: "es_player_spawned_mobs",
        ownerVillageId: villageId,
        includeTags: ["mob", "luredirect"],
        excludeTags: ["animal"],
        payloadInt: dataKey
    })

    const nextchamber = dataKey + 1

    // generate trigger volumes for the next chamber
    if (nextchamber === 9) {
        const buildingEntity = QUERY_GetEntitiesWithTags("stage01")
        AddTriggerVolumeToBuildable(buildingEntity, "badger:spatial_trigger_zone_ll5_chamber", "spe_l5_chamber9_tv_entered", undefined, [TAG_PLAYER], [], ALLIANCE_FRIENDLY)
    } else {
        const barracks = FILTER_ByTagFilter(villageEntities, ["chamber" + nextchamber + "Buildable", "barracks"], [])
        _createChamberTriggerVolume(villageId, nextchamber, barracks)
    }

    OUTPUT_DestroyEntities(chamberNetherSpreader)

    const chamberAudioTriggerVolume = FILTER_ByTagFilter(villageEntities, ["ll5_audio_tv"], [])
    OUTPUT_DespawnEntities(chamberAudioTriggerVolume)
    OUTPUT_RemoveDestroyEntitiesObjective(villageId)
    OUTPUT_SetObjectiveHealthBarVisible(chamberNetherSpreader, false)
}

SNIPPET_LocalTimer("lt_spawner_instructions_delay", () => {
        OUTPUT_Announce("l5_instructions", [])
})

SNIPPET_LocalTimer("lt_chamber_cleared_stinger_delay", () => {
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll5_chamber_cleared", "Music")
})

SNIPPET_BuildingComplete("bc_spawner_built", (villageId, _payload) => {
    const lightPillar = QUERY_GetEntitiesWithTags("attractorOnboarding")
    OUTPUT_DespawnEntities(lightPillar)
})

SNIPPET_EntitySpawned("es_player_spawned_mobs", (_playerMob, payload) => {
    Logi("%%%%%%%%%%%%%%%%%%%%%%%%%%%% es_player_spawned_mobs %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%")
    OUTPUT_SetGlobalVariable(ll5Val.chambers.unitsSpawned, 1)
    Once()
})

SNIPPET_EntitySpawned("es_respawn_trouble_message", (_playerMob, _payload) => {
    OUTPUT_Announce("l5_respawnTrouble", [])
    Once()
})

SNIPPET_LocalTimer("lt_destroy_gates", (payload) => {
    Logi("%%%%%%%%%%%%%%%%%%%%%%%%%%%% lt_destroy_gates %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%")
    _DestroyNextGates(payload.int, payload.ownerVillageId)
    Once()
})

const _DestroyNextGates = (currentChamberIndex, villageId) => {
    const closestChamber2Gate = _getClosestGate2Chamber(villageId, currentChamberIndex)
    const chamberData = legend5ChamberData[currentChamberIndex]
    const villageEntities = QUERY_GetEntitiesOwnedByVillage(villageId)
    const gate1Tag = chamberData.gate1Tag
    const allChamber1Gates = FILTER_ByTagFilter(villageEntities, gate1Tag, [])

    if (HasEntities(allChamber1Gates)) {
        if (QUERY_GetEntitiesCount(allChamber1Gates) > 1) {
            throw new Error("Previous area has more than 1 gate alive, might destroy wrong gate of the next area")
        }
        OUTPUT_DestroyEntities(allChamber1Gates)
    }
    if (HasEntities(closestChamber2Gate)) {
        OUTPUT_DestroyEntities(closestChamber2Gate)
    }
}

SNIPPET_BuildableSpawnerBatchSpawned("bsbs_chamber_piglin_spawned", (chamberRax, spawnedUnits, payload) => {
    const chamberData = legend5ChamberData[payload.int]
    OUTPUT_AddTag(spawnedUnits, chamberData.unitTag)

    // determine if spawning the last batch and set up entity destroyed listeners
    const numBatchesSpawned = IncrementGlobal("gv_num_chamber_spawns")

    const isFirstBatch = numBatchesSpawned === 1

    if (!isFirstBatch) {
        OUTPUT_RemoveDestroyEntitiesObjective(payload.ownerVillageId)
    }

    const allPiglins = QUERY_GetEntitiesWithTags([chamberData.unitTag])
    const allPiglinsCount = QUERY_GetEntitiesCount(allPiglins)
    OUTPUT_SetupDestroyEntitiesObjectiveWithHealthbarStomp(payload.ownerVillageId, allPiglins, allPiglinsCount, FACTION_NAME_DEFEND)

    if (isFirstBatch) {
        // delay to hide the brief village hp bar that appears
        LISTENFOR_LocalTimer({
            snippet: "lt_counter_delay",
            ownerVillageId: payload.ownerVillageId,
            waitTime: 0.5,
            payloadInt: payload.int
        })
    }
    if (numBatchesSpawned >= chamberData.numSpawnBatches) {
        Logi("objective up")
        const villageId = QUERY_GetVillageIDFromEntity(chamberRax)
        OUTPUT_DestroyEntities(chamberRax)

        LISTENFOR_PopCappedEntityDestroyed({
            snippet: "pced_chamber_piglins_destroyed",
            ownerVillageId: villageId,
            includeTags: [chamberData.unitTag],
            payloadInt: payload.int
        })
        OUTPUT_SetGlobalVariable("gv_num_chamber_spawns", 0)
    }
})

SNIPPET_LocalTimer("lt_counter_delay", (payload) => {
    const chamberData = legend5ChamberData[payload.int]
    const netherSpreaderTag = chamberData.netherSpreaderTag
    const villageEntities = QUERY_GetEntitiesOwnedByVillage(payload.ownerVillageId)
    const chamberNetherSpreader = FILTER_ByTagFilter(villageEntities, netherSpreaderTag, [])
    OUTPUT_SetObjectiveHealthBarVisible(chamberNetherSpreader, true)
})

SNIPPET_PopCappedEntityDestroyed("pced_chamber_piglins_destroyed", (piglinEntity, payload) => {
    Logi("###########################-------------- pced_chamber_piglins_destroyed --------------###########################")
    const villageId = QUERY_GetVillageIDFromEntity(piglinEntity)
    const aliveVillageEntities = FILTER_ByAlive(QUERY_GetEntitiesOwnedByVillage(villageId))
    const chamberData = legend5ChamberData[payload.int]
    const chamber1PiglinCount = FILTER_ByTagFilter(aliveVillageEntities, chamberData.unitTag, [])
    if (QUERY_GetEntitiesCount(chamber1PiglinCount) > 0) {
        return
    } else {
        Logi("###########################-------------- TRIGGERING CHAMBER " + chamberData + " DEFEAT CHAMBER --------------###########################")
        _DefeatChamber(villageId, payload.int)
        Once()
    }
})

//Chamber 9 is handled differently from 0-8 since we don't have a barracks and we are listening for all the units spawned from the portal axe instead
SNIPPET_SpatialPartitionEntered("spe_l5_chamber9_tv_entered", (triggerEntity, _intruderEntity, payload) => {
    const villageId = payload.ownerVillageId
    SetAudioPhaseForBase(villageId, ll5Val.audioChamberArray[9], ll5Val.audioEntityTag)
    Logi("!!!!!!!!!!!!!!!!!!!!!!!!!Player has entered chamber 9!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!")
    OUTPUT_AnnounceInterrupt(ONBOARDING_MESSAGE_PRIORITY)

    OUTPUT_Announce("l5_hud_boss", [])

    const bossEntity = QUERY_GetEntitiesWithTags(["boss"])
    OUTPUT_SetObjectiveHealthBarVisible(bossEntity, true)

    LISTENFOR_LocalTimer({
        snippet: "lt_l5_activate_boss_spawn",
        ownerVillageId: villageId,
        waitTime: 5,
        payloadInt: villageId
    })
    const currentChamberVar = "9"
    // OUTPUT_Announce("l5_hud_current_chamber", [currentChamberVar])

    const chamber9EngineerDeck = DECK_Empty()
    DECK_PutOnBottomOf(BuildableCard("piglinTower", 4), chamber9EngineerDeck)
    DECK_PutOnBottomOf(BuildableCard("piglinKnockbackTower", 4), chamber9EngineerDeck)
    DECK_MultiplyByMultipleRules(chamber9EngineerDeck, [ZoneFilterCard("defChamber9Walls"), PlacementPreferenceCard(PLACEMENT_RANDOM)])
    DECK_Shuffle(chamber9EngineerDeck)
    OUTPUT_AppendNamedDeck(TICKET_BUILD_DECK_NAME + villageId, chamber9EngineerDeck)

    // trigger volume only needed once then the volume can be despawned
    OUTPUT_DespawnEntities(triggerEntity)
    Once()
})

SNIPPET_SpatialPartitionExited("spx_l5_chamber9_audio_tv_exited", (triggerEntity, _intruderEntity, payload) => {
    const villageId = payload.ownerVillageId
    const intrudersInsideTriggerVolume = QUERY_GetIntruders(triggerEntity)
    if (QUERY_GetEntitiesCount(intrudersInsideTriggerVolume) <= 1) {
        SetAudioPhaseForBase(villageId, ll5Val.audioChamberArray[0], ll5Val.audioEntityTag)
        Logi("Audio Phase:"+ll5Val.audioChamberArray[0])
    }
})

//BOSS SPAWN TIMER
SNIPPET_LocalTimer("lt_l5_activate_boss_spawn", (payload) => {
    Logi("=======================ACTIVATING BOSS SPAWNS========================")
    const boss = QUERY_GetEntitiesWithTags("finalBoss")
    const villageId = payload.ownerVillageId
    const axeSpawnsCount = QUERY_GetEntitiesCount(QUERY_GetEntitiesWithTags("axeSpawns"))
    const axeSpawnsCountMax = 20
    const spawnGroup = QUERY_RandomNumber(1, 3)

    //if the boss has spawned the max axe spawn count, do nothing
    if (axeSpawnsCount > axeSpawnsCountMax) {
        LISTENFOR_LocalTimer({
            snippet: "lt_l5_activate_boss_spawn",
            ownerVillageId: villageId,
            waitTime: 5,
            payloadInt: villageId
        })
        return
    }

    //if there is no boss, do nothing
    if (!HasEntities(boss)) {
        return
    }

    //each time we trigger the local timer, choose a random group of spawns to pick a single spawn from
    let chosenSpawn = []
    if (spawnGroup === 1) {
        chosenSpawn = ChooseFromArray(defendVal.bossSpawnGroup1)
        OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll5_boss_spawn_group_1", "Music")
    } else if (spawnGroup === 2) {
        chosenSpawn = ChooseFromArray(defendVal.bossSpawnGroup2)
        OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll5_boss_spawn_group_2", "Music")
    } else if (spawnGroup === 3) {
        chosenSpawn = ChooseFromArray(defendVal.bossSpawnGroup3)
        OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll5_boss_spawn_group_3", "Music")
    }

    //spawn all the unis from the bossSpawnGroup arrays and tag them with axeSpawns for later tracking
    if (chosenSpawn.length > 0) {
        for (const unitEntry of chosenSpawn) {
            const newSpawns = SpawnEntitiesAt(boss, unitEntry.unit, unitEntry.amount, TEAM_ORANGE, villageId)
            OUTPUT_AddTag(newSpawns, "axeSpawns")
        }
    }

    //no matter what, make sure we reset the timer so mobs can continue to spawn
    LISTENFOR_LocalTimer({
        snippet: "lt_l5_activate_boss_spawn",
        ownerVillageId: villageId,
        waitTime: 30,
        payloadInt: villageId
    })
})

//GIVE CHAMBER RESOURCES
const _GrantChamberResources = () => {
    Logi("*************************** granting chamber resources ************************************")
    const lapisAmt = ll5Val.resources.lapis
    const emeraldAmt = ll5Val.resources.emerald
    const chamberNumber = QUERY_GetGlobalVariable(ll5Val.chambers.cleared)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "emerald", lapisAmt, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "xp_common", emeraldAmt, false)
    OUTPUT_Announce("l5_hud_resources_received", [String(lapisAmt), String(emeraldAmt), String(chamberNumber)])
}

//INVULNERABILITY FOR STRUCTURES
const SetBuildingInvulnerable = (entity, isInvulnerable) => {
    OUTPUT_SetInvulnerable(entity, isInvulnerable)
    if (isInvulnerable) {
        OUTPUT_AddVisualState(entity, "portal_invulnerable")
        OUTPUT_ApplyBuff(entity, "badger:buff_portal_invulnerable")
        OUTPUT_AddTag(entity, TAG_DO_NOT_ATTACK)
    } else {
        OUTPUT_RemoveVisualState(entity, "portal_invulnerable")
        OUTPUT_RemoveBuff(entity, "badger:buff_portal_invulnerable")
        OUTPUT_RemoveTag(entity, TAG_DO_NOT_ATTACK)
    }
}

// MOB SPAWN AUDIO SNIPPETS
SNIPPET_BuildingComplete("bc_player_spawner_ll5", (buildingEntity, payload) => {
    Logi("$$$$$$$$$$$$$$$$$$$$$$$ SPAWNER CONSTRUCTED $$$$$$$$$$$$$$$$$$$$$$$$$$$$")
    LISTENFOR_BuildableSpawnerBatchSpawned({
        snippet: "bss_player_batch_ll5",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        buildableSpawner: buildingEntity,
        payloadString: payload.string
    })
})

SNIPPET_BuildableSpawnerBatchSpawned("bss_player_batch_ll5", (buildableSpawner, _spawnedEntities, payload) => {
    Logi("$$$$$$$$$$$$$$$$$$$$$$$ SPAWNER STINGER PLAYING $$$$$$$$$$$$$$$$$$$$$$$$$$$$")
    OUTPUT_SendPositionalAudio(payload.string, buildableSpawner)
    Once()
})

///// -GAME TIMER- /////
SNIPPET_LocalTimer("lt_l5_timer_display", (_payload) => {
    OUTPUT_SetNamedTimer("LL5countdownTimer", timerConfig.totalTime)
    OUTPUT_DisplayNamedTimer("LL5countdownTimer", true, true)
    Logi("$$$$$$$$$$$$$$$$$$$$$$$ lt_l5_timer_display HAS TRIGGERED $$$$$$$$$$$$$$$$$$$$$$$$$$$$")
    LISTENFOR_Timer({
        snippet: "t_l5_timer_20",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: timerConfig.timeAnnouncement20,
        timerName: "LL5countdownTimer"
    })
    LISTENFOR_Timer({
        snippet: "t_l5_timer_10",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: timerConfig.timeAnnouncement10,
        timerName: "LL5countdownTimer"
    })
    LISTENFOR_Timer({
        snippet: "t_l5_timer_5",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: timerConfig.timeAnnouncement5,
        timerName: "LL5countdownTimer"
    })
    LISTENFOR_Timer({
        snippet: "t_l5_timer_last_minute",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: timerConfig.timeAnnouncementsSeconds,
        timerName: "LL5countdownTimer"
    })
    LISTENFOR_Timer({
        snippet: "t_l5_timer_flash",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: timerConfig.flashTime,
        timerName: "LL5countdownTimer"
    })
    LISTENFOR_Timer({
        snippet: "t_l5_timer_end",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: 0,
        timerName: "LL5countdownTimer"
    })
    _FinalSecondsAudio()
})

const _FinalSecondsAudio = () => {
    for (let i = 1; i <= 10; i++) {
        LISTENFOR_Timer({
            snippet: "t_l5_timer_final_seconds",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            threshold: i,
            timerName: "LL5countdownTimer"
        })
    }
}
SNIPPET_Timer("t_l5_timer_final_seconds", (timeLeft) => {
    if (timeLeft > 1) {
        OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll5_final_countdown_0" + String(Math.floor(timeLeft) - 1), "Music")
    } else {
        OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll5_final_countdown_final", "Music")
    }
    Once()
})

SNIPPET_Timer("t_l5_timer_20", (timeLeft) => {
    const timeLeftInt = Math.floor(timeLeft)
    OUTPUT_Announce("timer_announcement_minutes", String(timeLeftInt / 60))
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll5_time_20", "Music")
    Once()
})
SNIPPET_Timer("t_l5_timer_10", (timeLeft) => {
    const timeLeftInt = Math.floor(timeLeft)
    OUTPUT_Announce("timer_announcement_minutes_low", String(timeLeftInt / 60))
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll5_time_10", "Music")
    Once()
})
SNIPPET_Timer("t_l5_timer_5", (timeLeft) => {
    const timeLeftInt = Math.floor(timeLeft)
    OUTPUT_Announce("timer_announcement_minutes_low", String(timeLeftInt / 60))
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll5_time_5", "Music")
    Once()
})
SNIPPET_Timer("t_l5_timer_last_minute", (timeLeft) => {
    const timeLeftInt = Math.floor(timeLeft)
    OUTPUT_Announce("timer_announcement_seconds", String(timeLeftInt))
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll5_time_1", "Music")
    Once()
})
SNIPPET_Timer("t_l5_timer_flash", () => {
    OUTPUT_FlashNamedTimer("LL5countdownTimer", 10)
    Once()
})
SNIPPET_Timer("t_l5_timer_end", (_timeLeft) => {
    // timer has reached the total time, which means defeat
    OUTPUT_Announce("timer_announcement_end", [])
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll5_lose", "Music")
    OUTPUT_SetInvulnerable(GetPlayers(), true)
    OUTPUT_SetInvulnerable(QUERY_GetEntitiesWithTags("boss"), true)

    // insert defeat logic here
    LISTENFOR_LocalTimer({
        snippet: "lt_l5_fail_timer",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
    Once()
})

///// -BOSS STUFF- /////
SNIPPET_CinematicStarted("cs_l5_boss_dead", (payload) => {
    OUTPUT_PauseNamedTimer("LL5countdownTimer")
    Once()
})
SNIPPET_NonPopCappedEntityDestroyed("ed_l5_boss_death", (_destroyedEntity, _payload) => {
    _Victory()
    Once()
})

///// -END GAME FLOW- /////
//DEFEAT
SNIPPET_NonPopCappedEntityDestroyed("ed_l5_player_death", (_player, _payload) => {
    Logi("=-=-=-=-=-= PLAYER DIED -=-=-=-=-=")
})

SNIPPET_LocalTimer("lt_l5_fail_timer", (_payload) => {
    _GameOver()
})

const _GameOver = () => {
    OUTPUT_EndMatch("piglin_team")
}

//VICTORY
const _Victory = () => {
    const piglinMobs = QUERY_GetEntitiesWithTagFilter(["piglin"], ["piglin_wall"])
    OUTPUT_DestroyEntities(piglinMobs)

    const chamberAudioTriggerVolume = QUERY_GetEntitiesWithTags( ["ll5_audio_tv"])
    OUTPUT_DespawnEntities(chamberAudioTriggerVolume)
    OUTPUT_TelemetryCreateServerEvent("cm_success_event", false)
    OUTPUT_TelemetryRecordEvent()
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll5_win", "Music")
    OUTPUT_Announce("l5_hud_victory", [])
    OUTPUT_SetInvulnerable(GetPlayers(), true)
    LISTENFOR_LocalTimer({
        snippet: "lt_l5_reward_announce",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 15
    })
}

SNIPPET_LocalTimer("lt_l5_reward_announce", (_payload) => {
    OUTPUT_EndMatch("team_two")
})

//audio stinger functions
const _playDefendAttackStinger = (portal) => {
    PlayStingerToClosePlayers("BAE_mus_stinger_rallyman_piglin_tactic_attack", portal)
}

const _playDefendTargetStinger = (portal) => {
    PlayStingerToClosePlayers("BAE_mus_stinger_rallyman_piglin_tactic_target", portal)
}

const _playDefendBuildStinger = (portal) => {
    PlayStingerToClosePlayers("BAE_mus_stinger_rallyman_piglin_tactic_build", portal)
}

const _playLegend2GenericTimeStinger = () => {
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll2_time_generic", "Music")
}

// TELEMETRY
SetupDefaultTelemetryForPiglinBase(FACTION_NAME_DEFEND)