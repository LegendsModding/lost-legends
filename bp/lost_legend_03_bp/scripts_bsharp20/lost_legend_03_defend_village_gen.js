/*
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const gateRandomGroupName = "lost_legend_03_gate_rng_group"

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const hazardRandomGroupName = "lost_legend_03_hazard_rng_group"

/* This table is used for randomly picking hazard buildables for each medium-sized
 * Piglin Base.
 *
 * This is to help provide some structure to the variety and avoid repeating
 * the same buildable (eg: towers with extra towers isn't terribly interesting).

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const hazardBuildableMappingTables = [
    {
        offensiveBuildable: "piglinTower",
        complimentaryOffensiveBuildable: "netherSpreader",
        coverDecoration: "decorativeMushroomCover"
    }
]

// Snippet extracted from `badger_dlc\behavior_packs\lost_legend_03\scripts_bsharp20\base_response\base_response_piglin_defend.js`
// Used for LL3 defend layouts
SNIPPET_VillageGenerated("vg_defend", (villageId, _payload) => {
    /* This table is used for randomly picking gate directions that are on
     * opposite ends. (eg: a medium-size base will never gave two gates facing
     * east)
     *
     * This is to help ensure that the player has to navigate bases, and cannot
     * expect an easy stroll towards the portal.
     */
/*
    const oppositeGateMappingTables = [
        {
            direction: PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush"),
            opposite: PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush")
        },
        {
            direction: PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush"),
            opposite: PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush")
        },
        {
            direction: PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush"),
            opposite: PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush")
        },
        {
            direction: PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush"),
            opposite: PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush")
        }
    ]

    // Roll a random gate direction for the base
    const gateRollValue = QUERY_RandomNumberGroup(0, oppositeGateMappingTables.length - 1, hazardRandomGroupName)
    const gateDirectionData = oppositeGateMappingTables[gateRollValue]

    // Create the "piglin base deck" that we'll be submitting to village generation
    const piglinBaseDeck = DECK_Empty()
    SetupBasicVillageClearingCards(piglinBaseDeck)

    // Get the size of the base for size-checking
    const baseSize = QUERY_GetFactionSizeFromVillageID(villageId)

    // Create a deck representing the first zone
    let firstZone = DECK_Empty()
    firstZone = ZonesCard("defCenterZone", 1)
    DECK_MultiplyByMultipleRules(firstZone, [ZoneTagCard("defInnerKeepWallTag"), ZoneTagCard("defInnerKeepSecondWallTag"), ZoneTagCard("defPathStart"), ZoneHeightChangeCard("def1Height")])

    // Create a deck representing the portal
    const portal = BuildableCard("defendPortalSmall")
    DECK_MultiplyBySingle(portal, PlacementPreferenceCard("facingNorth"))
    DECK_MultiplyBySingle(portal, PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START))
    DECK_MultiplyBySingle(portal, ZoneFilterCard("placeInsideVillageAlways"))
    DECK_MultiplyBySingle(portal, ForceBuildingPlacementCard("forceBuildingPlacement"))
    DECK_MultiplyByMultipleRules(portal, [ZoneFilterCard("defInnerKeepWall"), ZoneTagCard("defInnerKeepSecondWallTag")])

    // Create a zone with padding around the portal
    const portalPadding = LayerOfZonesCard("defAddLayerOfZones", 2)
    DECK_MultiplyByMultipleRules(portalPadding, [ZoneTagCard("defInnerKeepWallTag"), ZoneTagCard("defBetweenWallsTag"), ZoneTagCard("defInnerKeepSecondWallTag"), ZoneHeightChangeCard("def1Height")])

    // Create a deck representing a round of walls
    const innerWalls = WallsCard("defInnerWalls")
    DECK_MultiplyBySingle(innerWalls, ZoneFilterCard("defInnerKeepWall"))

    // Create some padding around the walls
    const outerPadding = LayerOfZonesCard("defAddLayerOfZones", 1)
    DECK_MultiplyByMultipleRules(outerPadding, [ZoneTagCard("defOuterLayerOfZones"), ZoneTagCard("defInnerKeepSecondWallTag"), ZoneHeightChangeCard("def1Height")])

    // If we're a medium base, add some cages and hazards
    if (IsMedium(baseSize)) {
        // Roll for the hazards to place in this base
        const hazardRollValue = QUERY_RandomNumberGroup(0, hazardBuildableMappingTables.length - 1, gateRandomGroupName)
        const hazardData = hazardBuildableMappingTables[hazardRollValue]

        const initialMushroomCover = BuildableCard(hazardData.coverDecoration, 1)
        DECK_MultiplyByMultipleRules(initialMushroomCover, [ZoneFilterCard("defBetweenWallsArea"), PlacementPreferenceCard("closeToGate"), PlacementPreferenceCard("placeWithoutSpacing")])
        DECK_PutOnBottomOf(initialMushroomCover, piglinBaseDeck)

        const netherObstacle = BuildableCard(hazardData.complimentaryOffensiveBuildable, 3)
        DECK_MultiplyByMultipleRules(netherObstacle, [ZoneFilterCard("defOuterLayerOfZones"), PlacementPreferenceCard("closeToGate")])
        DECK_PutOnBottomOf(netherObstacle, piglinBaseDeck)

        const towerObstacle = BuildableCard(hazardData.offensiveBuildable, 3)
        DECK_MultiplyByMultipleRules(towerObstacle, [ZoneFilterCard("defOuterLayerOfZones"), PlacementPreferenceCard("closeToGate")])
        DECK_PutOnBottomOf(towerObstacle, piglinBaseDeck)

        const mushroomCoverNearGate = BuildableCard(hazardData.coverDecoration, 3)
        DECK_MultiplyByMultipleRules(mushroomCoverNearGate, [ZoneFilterCard("defOuterLayerOfZones"), PlacementPreferenceCard("closeToGate"), PlacementPreferenceCard("placeWithoutSpacing")])
        DECK_PutOnBottomOf(mushroomCoverNearGate, piglinBaseDeck)

        const mushroomCoverAroundBase = BuildableCard(hazardData.coverDecoration, 2)
        DECK_MultiplyByMultipleRules(mushroomCoverAroundBase, [ZoneFilterCard("defOuterLayerOfZones"), PlacementPreferenceCard("placeRandomly"), PlacementPreferenceCard("placeWithoutSpacing")])
        DECK_PutOnBottomOf(mushroomCoverAroundBase, piglinBaseDeck)

        const extraTower = BuildableCard(hazardData.offensiveBuildable, 1)
        DECK_MultiplyByMultipleRules(extraTower, [ZoneFilterCard("defOuterLayerOfZones"), PlacementPreferenceCard("placeFarFromGate")])
        DECK_PutOnBottomOf(extraTower, piglinBaseDeck)

        // Add some cages for the player to liberate
        const cages = BuildableCard("mobCage", 3)
        DECK_MultiplyByMultipleRules(cages, [ZoneFilterCard("defOuterLayerOfZones"), PlacementPreferenceCard("placeWithoutSpacing"), PlacementPreferenceCard("placeCloseToWalls"), PlacementPreferenceCard("placeFarFromGate"), TagCard("piglinBaseCages"), ZoneTagCard("defInnerKeepSecondWallTag")])
        DECK_PutOnBottomOf(cages, piglinBaseDeck)
    }

    const betweenWallsStartZone = ZonesCard("add1Zone", 1)
    DECK_MultiplyByMultipleRules(betweenWallsStartZone, [ZoneTagCard("defBetweenWallsArea"), ZoneHeightChangeCard("def1Height"), ZoneTagCard("defInnerKeepSecondWallTag"), gateDirectionData.opposite])

    // Add our first zone deck to the piglin base deck
    DECK_PutOnBottomOf(firstZone, piglinBaseDeck)

    // Add our portal deck to the piglin base deck
    DECK_PutOnBottomOf(portal, piglinBaseDeck)

    // If we're a samll base, add some cages next to the portal
    if (IsSmall(baseSize)) {
        const cages = BuildableCard("mobCage", 3)
        DECK_MultiplyByMultipleRules(cages, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeWithoutSpacing"), PlacementPreferenceCard(PLACEMENT_RANDOM), TagCard("piglinBaseCages"), ZoneTagCard("defInnerKeepSecondWallTag")])
        DECK_PutOnBottomOf(cages, piglinBaseDeck)
    } else if (IsMedium(baseSize)) {
        const towerObstacle = BuildableCard("piglinTower", 3)
        DECK_MultiplyByMultipleRules(towerObstacle, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeWithoutSpacing"), PlacementPreferenceCard(PLACEMENT_RANDOM), ZoneTagCard("defInnerKeepSecondWallTag")])
        DECK_PutOnBottomOf(towerObstacle, piglinBaseDeck)
    }

    // Add some padding around the portal
    DECK_PutOnBottomOf(portalPadding, piglinBaseDeck)

    // Add our walls and extra padding
    DECK_PutOnBottomOf(innerWalls, piglinBaseDeck)
    DECK_PutOnBottomOf(outerPadding, piglinBaseDeck)

    DECK_PutOnBottomOf(betweenWallsStartZone, piglinBaseDeck)

    // If the size of the base is medium, then lets add an extra layer of walls
    if (IsMedium(baseSize)) {
        const secondSetOfOuterPadding = LayerOfZonesCard("defAddLayerOfZones", 1)
        DECK_MultiplyByMultipleRules(secondSetOfOuterPadding, [ZoneTagCard("defOutsideWallsTag"), ZoneTagCard("defInnerKeepSecondWallTag"), ZoneHeightChangeCard("def1Height")])
        DECK_PutOnBottomOf(secondSetOfOuterPadding, piglinBaseDeck)

        const secondSetOfWalls = WallsCard("defTowerWallLight")
        DECK_MultiplyBySingle(secondSetOfWalls, ZoneFilterCard("defInnerKeepSecondWall"))
        DECK_PutOnBottomOf(secondSetOfWalls, piglinBaseDeck)

        const furtherOuterPadding = LayerOfZonesCard("defAddLayerOfZones", 1)
        DECK_MultiplyByMultipleRules(furtherOuterPadding, [ZoneTagCard("defSecondOuterLayerOfZones")])
        DECK_PutOnBottomOf(furtherOuterPadding, piglinBaseDeck)

        const outsideWallsEndZone = ZonesCard("add1Zone", 1)
        DECK_MultiplyByMultipleRules(outsideWallsEndZone, [ZoneTagCard("defOutsideWallsArea"), gateDirectionData.opposite])
        DECK_PutOnBottomOf(outsideWallsEndZone, piglinBaseDeck)
    }

    // Add a path request so a gate is created for the first layer of walls
    const innerKeepPathStartRules = [ZoneFilterCard("defPathStart")]
    const innerKeepPathEndRules = [ZoneFilterCard("defOuterLayerOfZones")]
    innerKeepPathEndRules.push(gateDirectionData.direction)
    CreatePathRequestOnBottomOf("defend_district_path", innerKeepPathStartRules, innerKeepPathEndRules, piglinBaseDeck)

    // If the size of the base is medium, create an additional path request so a second gate is created
    if (IsMedium(baseSize)) {
        const outerKeepPathStartRules = [ZoneFilterCard("defBetweenWallsArea")]
        const outerKeepPathEndRules = [ZoneFilterCard("defOutsideWallsArea")]
        outerKeepPathEndRules.push(gateDirectionData.opposite)
        CreatePathRequestOnBottomOf("defend_district_path", outerKeepPathStartRules, outerKeepPathEndRules, piglinBaseDeck)
    }

    // Submit the piglin base deck to village generation
    OUTPUT_SetNamedDeck(INSTANT_BUILD_DECK_NAME + villageId, piglinBaseDeck)
})
*/