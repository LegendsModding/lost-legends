const poiWoFVal = {
    global: {
        hasVisited: "gv_well_of_fate_has_visited",
        hasLeft: "gv_well_of_fate_has_left",
        canPlayGreetingVO: "gv_well_of_fate_can_play_greeting_vo",
        canPlayLeavingVO: "gv_well_of_fate_can_play_leaving_vo",
        knowledgeHostDespawnedAtEpilogue: "gv_knowledge_host"
    },
    hosts: {
        knowledge: "knowledge",
        action: "action",
        foresight: "foresight"
    },
    act2_mobs: {
        global: "gv_act2_wof_mob_spawned",
        behaviorCooldown: 90,
        minSpawnRadius: 30,
        maxSpawnRadius: 70,
        mobData: [
            {
                archetype: MOB_ARCHETYPE.ZOMBIE,
                amount: 16,
                behavior: MOB_BEHAVIOUR_DICTIONARY.zombie.act2,
            },
            {
                archetype: MOB_ARCHETYPE.CREEPER,
                amount: 14,
                behavior: MOB_BEHAVIOUR_DICTIONARY.creeper.act2,
            },
            {
                archetype: MOB_ARCHETYPE.SKELETON,
                amount: 16,
                behavior: MOB_BEHAVIOUR_DICTIONARY.skeleton.act2,
            }
        ]
    },
    behaviour: {
        knowledge: {
            carefree: "badger:behavior_host_knowledge_carefree",
            guarded: "badger:behavior_host_knowledge_guarded",
            happy: "badger:behavior_host_knowledge_happy",
            sentinel: "badger:behavior_host_knowledge_sentinel"
        },
        action: {
            carefree: "badger:behavior_host_action_carefree",
            guarded: "badger:behavior_host_action_guarded",
            happy: "badger:behavior_host_action_happy",
            sentinel: "badger:behavior_host_action_sentinel"
        },
        foresight: {
            carefree: "badger:behavior_host_foresight_carefree",
            guarded: "badger:behavior_host_foresight_guarded",
            happy: "badger:behavior_host_foresight_happy",
            sentinel: "badger:behavior_host_foresight_sentinel"
        }
    },
    upgradesToTrack: [
        { tag: "increase_gather_build_cap", builtPresentationVO: "wofxp_increase_all_allays", playedFirstTime: "gv_wof_xp_gather_build_allay_max_played_first_time" },
        { tag: "increase_spawner_cap", builtPresentationVO: "wofxp_spawner_max", playedFirstTime: "gv_wof_xp_spawner_max_played_first_time" },
        { tag: "increase_starting_cap", builtPresentationVO: "wofxp_fatebank_upgrade", playedFirstTime: "gv_wof_xp_fatebank_upgrade_first_time" },
        { tag: "increase_lure_cap", builtPresentationVO: "wofxp_banner_upgrade", playedFirstTime: "gv_wof_xp_banner_upgrade" },
        { tag: "unlock_clear_nether", builtPresentationVO: "wofxp_clear_netherrack", playedFirstTime: "gv_wof_xp_clear_netherrack" },
        { tag: "unlock_gather_uncommon", builtPresentationVO: "wofxp_unlock_iron", playedFirstTime: "gv_wof_xp_unlock_iron" },
        { tag: "unlock_gather_rare", builtPresentationVO: "wofxp_unlock_diamond", playedFirstTime: "gv_wof_xp_unlock_diamond" },
        { tag: "unlock_gather_redstone", builtPresentationVO: "wofxp_unlock_redstone", playedFirstTime: "gv_wof_xp_unlock_redstone" },
        { tag: "unlock_gather_gold", builtPresentationVO: "wofxp_unlock_gold", playedFirstTime: "gv_wof_xp_unlock_gold" },
        { tag: "unlock_gather_coal", builtPresentationVO: "wofxp_gather_coal", playedFirstTime: "gv_wof_xp_gather_coal" },
        { tag: "unlock_poi_tower", builtPresentationVO: "wofxp_unlock_towers", playedFirstTime: "gv_wof_xp_unlock_towers" },
        { tag: "unlock_poi_golem", builtPresentationVO: "wofxp_unlock_firsts", playedFirstTime: "gv_wof_xp_unlock_first" },
        { tag: "unlock_linked_village_chests", builtPresentationVO: "wofxp_link_village_chests", playedFirstTime: "gv_wof_xp_link_village_chests" }
    ],
    hostBehaviorRefresherTimer: 3,
    setZonerToWildTeamFlag: 1,
    greetingCooldownTime: 60,
    leavingCooldownTime: 60,
    upgradeVODelay: 1.5,
    // Players within this distance of the wof will hear the greeting and leaving, even if they didnt trigger it.
    // Should be larger than the size of the trigger volume!
    greetingAudibleDistance: 300,
    leavingAudibleDistance: 300
}

SNIPPET_Bootstrap("", () => {
    LISTENFOR_VillageGenerated({
        snippet: "vg_zoner_xp_well_of_fate",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        factionName: WELL_OF_FATE
    })
})

SNIPPET_VillageGenerated("vg_zoner_xp_well_of_fate", (villageId) => {
    const baseDeck = DECK_Empty()
    //this is the central zone - requireed for an actual center point
    //9 giuves us a perfect square
    const centerZone = ZonesCard("addZone", 1)
    DECK_PutOnBottomOf(centerZone, baseDeck)

    //layer of zones - perfect rings around the square - 6 feels like too many, reduce if possible
    const centerLayer = LayerOfZonesCard("addLayerOfZones", 2)
    DECK_PutOnBottomOf(centerLayer, baseDeck)

    //most important structure places first
    const wellOfFateDeck = BuildableCard("poiWellOfFate", 1)
    DECK_MultiplyByMultipleRules(wellOfFateDeck, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("facingSouth"), ForceBuildingPlacementCard("forceBuildingPlacement")])
    DECK_PutOnBottomOf(wellOfFateDeck, baseDeck)

    OUTPUT_SetNamedDeck(INSTANT_BUILD_DECK_NAME + villageId, baseDeck)

    LISTENFOR_BuildingComplete({
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        snippet: "bc_ll6_wof_built",
        includeTags: ["zoner_xp_well_of_fate"]
    })
})

SNIPPET_BuildingComplete("bc_ll6_wof_built", (stageEntity, _payload) => {
    Logv("bc_ll6_wof_built")
    const stageVillageID = QUERY_GetVillageIDFromEntity(stageEntity)

    LISTENFOR_PlayerEnteredVillage({
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        snippet: "pev_ll6_player_is_in_wof",
        villageId: stageVillageID
    })

    Once()
})

SNIPPET_PlayerEnteredVillage("pev_ll6_player_is_in_wof", (_villageId, _playerCount, _payload) => {
    Logv("pev_ll6_player_is_in_wof")
    const stageEntity = QUERY_GetEntitiesWithTags(["zoner_xp_well_of_fate"])
    if (QUERY_GetEntitiesCount(stageEntity) < 1) {
        throw new Error("LL6 Opening NIS: Unable to find the stage! Please double-check usage of `SNIPPET_BuildingComplete`.")
    }

    // Only the stage buildable needs to be provided. Player entities are acquired via audition.
    OUTPUT_TriggerCinematic("ll06_c01", stageEntity)

    Once()
})
