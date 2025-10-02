
const _RandomIntFromIntervalVillager = (min, max) => {
    return RandomIntFromIntervalGroup(min, max, RANDOM_GROUP_VILLAGER)
}

const _DeckShuffleVillager = (deck) => {
    DECK_ShuffleGroup(deck, RANDOM_GROUP_VILLAGER)
}

const FirstVillageDeck = () => {
    const villageDeck = DECK_Empty()

    //Central District + Zone
    const centralFountainZone = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(centralFountainZone, ZoneTagCard("villageDeadCenter"))

    const villageFountainNorthConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainNorthConnection, [ZoneTagCard("pathConnectionZoneInnerNorth"), PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush")])
    DECK_PutOnBottomOf(villageFountainNorthConnection, centralFountainZone)

    const villageFountainEastConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainEastConnection, [ZoneTagCard("pathConnectionZoneInnerEast"), PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush")])
    DECK_PutOnBottomOf(villageFountainEastConnection, centralFountainZone)

    const villageFountainSouthConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainSouthConnection, [ZoneTagCard("pathConnectionZoneInnerSouth"), PlacementPreferenceCard("placeInDirectionSouthWithWedgeBrush")])
    DECK_PutOnBottomOf(villageFountainSouthConnection, centralFountainZone)

    const villageFountainWestConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainWestConnection, [ZoneTagCard("pathConnectionZoneInnerWest"), PlacementPreferenceCard("placeInDirectionWestWithWedgeBrush")])
    DECK_PutOnBottomOf(villageFountainWestConnection, centralFountainZone)

    DECK_MultiplyBySingle(centralFountainZone, ZoneTagCard("villageRing1"))
    DECK_PutOnBottomOf(centralFountainZone, villageDeck)
    const cageLayer = LayerOfZonesCard("addLayerOfZones", 1)
    DECK_MultiplyByMultipleRules(cageLayer, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), ZoneTagCard("villageCageZone")])
    DECK_PutOnBottomOf(cageLayer, villageDeck)

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    // Add Districts

    //North District
    const districtNorth = DistrictCard("district1")
    DECK_MultiplyByMultipleRules(districtNorth, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush")])
    DECK_PutOnBottomOf(districtNorth, villageDeck)

    //East District
    const districtEast = DistrictCard("district2")
    DECK_MultiplyByMultipleRules(districtEast, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush")])
    DECK_PutOnBottomOf(districtEast, villageDeck)

    //South District
    const districtSouth = DistrictCard("district3")
    DECK_MultiplyByMultipleRules(districtSouth, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush")])
    DECK_PutOnBottomOf(districtSouth, villageDeck)

    //West District
    const districtWest = DistrictCard("district4")
    DECK_MultiplyByMultipleRules(districtWest, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush")])
    DECK_PutOnBottomOf(districtWest, villageDeck)

    //North East District
    const districtNorthEast = DistrictCard("districtNorthEast")
    DECK_MultiplyByMultipleRules(districtNorthEast, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionNorthEastWithWedgeBrush")])
    DECK_PutOnBottomOf(districtNorthEast, villageDeck)

    //South West District
    const districtSouthWest = DistrictCard("districtSouthWest")
    DECK_MultiplyByMultipleRules(districtSouthWest, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionSouthWestWithWedgeBrush")])
    DECK_PutOnBottomOf(districtSouthWest, villageDeck)


    // Add Far Districts
    //East Far District
    const districtFarNorthEast = DistrictCard("district5") // Northeast placement for village 1
    DECK_MultiplyByMultipleRules(districtFarNorthEast, [PlacementPreferenceCard("placeFarFromVillageStart"), PlacementPreferenceCard("placeInDirectionNorthEastWithWedgeBrush")])
    DECK_PutOnBottomOf(districtFarNorthEast, villageDeck)

    const farNorthEastZone = ZonesCard("addZone", 24)
    DECK_MultiplyByMultipleRules(farNorthEastZone, [DistrictCard("district5"), PlacementPreferenceCard("clearResourcesInZone"), ZoneTagCard("villageOutskirts")])
    DECK_PutOnBottomOf(farNorthEastZone, villageDeck)

    // Add District Zones

    // North
    const villageZoneNorth = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneNorth, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneNorth)
    DECK_MultiplyByMultipleRules(villageZoneNorth, [DistrictCard("district1"), ZoneTagCard("district1")])
    DECK_PutOnBottomOf(villageZoneNorth, villageDeck)

    const zoneExtensionNorth = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionNorth, [PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionNorth, [DistrictCard("district1"), ZoneTagCard("district1")])
    DECK_PutOnBottomOf(zoneExtensionNorth, villageDeck)

    // East
    const villageZoneEast = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneEast, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneEast)
    DECK_MultiplyByMultipleRules(villageZoneEast, [DistrictCard("district2"), ZoneTagCard("district2")])
    DECK_PutOnBottomOf(villageZoneEast, villageDeck)

    const zoneExtensionEast = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionEast, [PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionEast, [DistrictCard("district2"), ZoneTagCard("district2")])
    DECK_PutOnBottomOf(zoneExtensionEast, villageDeck)

    // South
    const villageZoneSouth = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneSouth, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneSouth)
    DECK_MultiplyByMultipleRules(villageZoneSouth, [DistrictCard("district3"), ZoneTagCard("district3")])
    DECK_PutOnBottomOf(villageZoneSouth, villageDeck)

    const zoneExtensionSouth = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionSouth, [PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionSouth, [DistrictCard("district3"), ZoneTagCard("district3")])
    DECK_PutOnBottomOf(zoneExtensionSouth, villageDeck)

    // West
    const villageZoneWest = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneWest, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneWest)
    DECK_MultiplyByMultipleRules(villageZoneWest, [DistrictCard("district4"), ZoneTagCard("district4")])
    DECK_PutOnBottomOf(villageZoneWest, villageDeck)

    const zoneExtensionWest = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionWest, [PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionWest, [DistrictCard("district4"), ZoneTagCard("district4")])
    DECK_PutOnBottomOf(zoneExtensionWest, villageDeck)

    //Districts we might use later
    const villageZoneNorthEast = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneNorthEast, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneNorthEast)
    DECK_MultiplyByMultipleRules(villageZoneNorthEast, [DistrictCard("districtNorthEast"), ZoneTagCard("districtNorthEast")])
    DECK_PutOnBottomOf(villageZoneNorthEast, villageDeck)

    const villageZoneSouthWest = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneSouthWest, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneSouthWest)
    DECK_MultiplyByMultipleRules(villageZoneSouthWest, [DistrictCard("districtSouthWest"), ZoneTagCard("districtSouthWest")])
    DECK_PutOnBottomOf(villageZoneSouthWest, villageDeck)

    // Add Far District Zones
    // East
    const villageZoneFarEast = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneFarEast, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneFarEast)
    DECK_MultiplyByMultipleRules(villageZoneFarEast, [DistrictCard("district5"), ZoneTagCard("district5")])
    DECK_PutOnBottomOf(villageZoneFarEast, villageDeck)

    const zoneExtensionFarEast = ZonesCard("addZone", 36)
    DECK_MultiplyByMultipleRules(zoneExtensionFarEast, [PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionFarEast, [DistrictCard("district5"), ZoneTagCard("district5")])
    DECK_PutOnBottomOf(zoneExtensionFarEast, villageDeck)


    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    //Paths
    // Place inner paths, gaurentees they align with the village structure
    const innerNorthPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerNorthPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerNorth")]
    CreatePathRequestOnBottomOf("example_district_path", innerNorthPathStartRules, innerNorthPathEndRules, villageDeck)

    const innerEastPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerEastPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerEast")]
    CreatePathRequestOnBottomOf("example_district_path", innerEastPathStartRules, innerEastPathEndRules, villageDeck)

    const innerSouthPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerSouthPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerSouth")]
    CreatePathRequestOnBottomOf("example_district_path", innerSouthPathStartRules, innerSouthPathEndRules, villageDeck)

    const innerWestPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerWestPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerWest")]
    CreatePathRequestOnBottomOf("example_district_path", innerWestPathStartRules, innerWestPathEndRules, villageDeck)


    // //Place paths outwards
    //Place paths outwards
    const northPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerNorth")]
    const northPathEndRules = [ZoneFilterCard("district1"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", northPathStartRules, northPathEndRules, villageDeck)

    const eastPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerEast")]
    const eastPathEndRules = [ZoneFilterCard("district2"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", eastPathStartRules, eastPathEndRules, villageDeck)

    const southPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerSouth")]
    const southPathEndRules = [ZoneFilterCard("district3"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", southPathStartRules, southPathEndRules, villageDeck)

    const westPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerWest")]
    const westPathEndRules = [ZoneFilterCard("district4"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", westPathStartRules, westPathEndRules, villageDeck)

    const farEastPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerEast")]
    const farEastPathEndRules = [ZoneFilterCard("district5"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", farEastPathStartRules, farEastPathEndRules, villageDeck)



    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    const comboVillageDrawDeck = DECK_Empty()

    const smallHouseDeck = BuildableCard("culture1HouseSmall", 5)
    const mediumHouseDeck = BuildableCard("culture1HouseMedium", 3)
    const largeHouseDeck = BuildableCard("culture1HouseLarge", 1)

    DECK_PutOnBottomOf(smallHouseDeck, comboVillageDrawDeck)
    DECK_PutOnBottomOf(mediumHouseDeck, comboVillageDrawDeck)

    _DeckShuffleVillager(comboVillageDrawDeck)

    //Divide the houses
    const villageHouseDeck = []
    let amountToDraw = 0
    let minAmount = 999
    let minIndex = 0
    for (let i = 0; i < 4; i++) {
        amountToDraw = _RandomIntFromIntervalVillager(1, 3)
        if (amountToDraw < minAmount) {
            minAmount = amountToDraw
            minIndex = i
        }
        villageHouseDeck[i] = DECK_DrawFromTop(comboVillageDrawDeck, amountToDraw)
    }

    //Add large house to least populated
    DECK_PutOnTopOf(largeHouseDeck, villageHouseDeck[minIndex])

    const comboVillageDeckNorth = villageHouseDeck[0]
    const comboVillageDeckEast = villageHouseDeck[1]
    const comboVillageDeckSouth = villageHouseDeck[2]
    const comboVillageDeckWest = villageHouseDeck[3]

    //Bench and Planter Along Path

    const comboVillagePathDecorationsAlongPathDeck = DECK_Empty()

    const decoVillagePathBench01 = BuildableCard("village_bench_01", 20)

    const decoVillagePathPlanter01 = BuildableCard("village_planter_01", 10)
    const decoVillagePathPlanter02 = BuildableCard("village_planter_02", 10)
    const decoVillagePathPlanter03 = BuildableCard("village_planter_03", 10)
    const decoVillagePathPlanter04 = BuildableCard("village_planter_04", 10)

    DECK_PutOnBottomOf(decoVillagePathBench01, comboVillagePathDecorationsAlongPathDeck)

    DECK_PutOnBottomOf(decoVillagePathPlanter01, comboVillagePathDecorationsAlongPathDeck)
    DECK_PutOnBottomOf(decoVillagePathPlanter02, comboVillagePathDecorationsAlongPathDeck)
    DECK_PutOnBottomOf(decoVillagePathPlanter03, comboVillagePathDecorationsAlongPathDeck)
    DECK_PutOnBottomOf(decoVillagePathPlanter04, comboVillagePathDecorationsAlongPathDeck)

    _DeckShuffleVillager(comboVillagePathDecorationsAlongPathDeck)

    const villageAlongPathDecorationCenter = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageAlongPathDecorationNorth = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationEast = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(6, 10))
    const villageAlongPathDecorationSouth = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationWest = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageAlongPathDecorationNorthEast = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(6, 10))
    const villageAlongPathDecorationSouthWest = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))

    //Arches over Path
    const comboVillagePathDecorationsOverPathDeck = DECK_Empty()

    const decoVillagePathArch01 = BuildableCard("village_arch_01", 35)

    DECK_PutOnBottomOf(decoVillagePathArch01, comboVillagePathDecorationsOverPathDeck)

    const villageOverPathDecorationCenter = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageOverPathDecorationNorth = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationEast = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationSouth = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationWest = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageOverPathDecorationNorthEast = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationSouthWest = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    const villageRing1Fountain = BuildableCard("centerFountain")
    DECK_MultiplyByMultipleRules(villageRing1Fountain, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("facingNorth"), ForceBuildingPlacementCard("forceBuildingPlacement"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageRing1Fountain, villageDeck)

    //North Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckNorth, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district1")])
    DECK_PutOnBottomOf(comboVillageDeckNorth, villageDeck)

    //East Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckEast, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district2")])
    DECK_PutOnBottomOf(comboVillageDeckEast, villageDeck)

    //South Houses
    // DECK_MultiplyByMultipleRules(comboVillageDeckSouth, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district3")])
    // DECK_PutOnBottomOf(comboVillageDeckSouth, villageDeck)

    //West Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckWest, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district4")])
    DECK_PutOnBottomOf(comboVillageDeckWest, villageDeck)

    // // Benches and Planters Along Path
    // Benches and Planters Along Path
    DECK_MultiplyByMultipleRules(villageAlongPathDecorationCenter, [PlacementPreferenceCard("villageAlongPath"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageAlongPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationCenter, [PlacementPreferenceCard("villageAlongPath"), ZoneFilterCard("villageCageZone")])
    DECK_PutOnBottomOf(villageAlongPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationNorth, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district1")])
    DECK_PutOnBottomOf(villageAlongPathDecorationNorth, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district2")])
    DECK_PutOnBottomOf(villageAlongPathDecorationEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationSouth, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district3")])
    DECK_PutOnBottomOf(villageAlongPathDecorationSouth, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district4")])
    DECK_PutOnBottomOf(villageAlongPathDecorationWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationNorthEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("districtNorthEast")])
    DECK_PutOnBottomOf(villageAlongPathDecorationNorthEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationSouthWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("districtSouthWest")])
    DECK_PutOnBottomOf(villageAlongPathDecorationSouthWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district5")])
    DECK_PutOnBottomOf(villageAlongPathDecorationEast, villageDeck)


    DECK_MultiplyByMultipleRules(villageAlongPathDecorationWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district6")])
    DECK_PutOnBottomOf(villageAlongPathDecorationWest, villageDeck)

    //Arches Over Path
    DECK_MultiplyByMultipleRules(villageOverPathDecorationCenter, [PlacementPreferenceCard("villageAcrossPath"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageOverPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationCenter, [PlacementPreferenceCard("villageAcrossPath"), ZoneFilterCard("villageCageZone")])
    DECK_PutOnBottomOf(villageAlongPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationNorth, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district1")])
    DECK_PutOnBottomOf(villageOverPathDecorationNorth, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationEast, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district2")])
    DECK_PutOnBottomOf(villageOverPathDecorationEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationSouth, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district3")])
    DECK_PutOnBottomOf(villageOverPathDecorationSouth, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationWest, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district4")])
    DECK_PutOnBottomOf(villageOverPathDecorationWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationNorthEast, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("districtNorthEast")])
    DECK_PutOnBottomOf(villageOverPathDecorationNorthEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationSouthWest, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("districtSouthWest")])
    DECK_PutOnBottomOf(villageOverPathDecorationSouthWest, villageDeck)

    const midWayHouseDeck = BuildableCard("smallHouse_LL4", 1)
    DECK_MultiplyByMultipleRules(midWayHouseDeck, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), DistrictCard("district5"), PlacementPreferenceCard("example_build_from_district_path"), PlacementPreferenceCard("example_close_to_district_center"), PlacementPreferenceCard("placeInDirectionNorthEastWithWedgeBrush"), PlacementPreferenceCard("connectToPath"), ZoneFilterCard("district5")])
    DECK_PutOnBottomOf(midWayHouseDeck, villageDeck)

    //bespoke archways over path
    const archesOverPath1 = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPath1, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_far_from_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district5"), ZoneFilterCard("district5")])
    DECK_PutOnBottomOf(archesOverPath1, villageDeck)

    const archesOverPath2 = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPath2, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_far_from_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district5"), ZoneFilterCard("district5")])
    DECK_PutOnBottomOf(archesOverPath2, villageDeck)




    DECK_PutOnTopOf(EntityClearingCard("clearPiglinInvisibleSpawners"), villageDeck)
    DECK_PutOnTopOf(EntityClearingCard("clearPiglins"), villageDeck)

    const onboardingGenericMarker = BuildableCard("onboardingGenericMarker", 1)
    DECK_MultiplyByMultipleRules(onboardingGenericMarker, [ZoneFilterCard("villageCageZone"), PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START)])
    DECK_PutOnBottomOf(onboardingGenericMarker, villageDeck)

    return villageDeck
}

const SecondVillageDeck = () => {
    const villageDeck = DECK_Empty()

    //Central District + Zone
    const centralFountainZone = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(centralFountainZone, ZoneTagCard("villageDeadCenter"))

    const villageFountainNorthConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainNorthConnection, [ZoneTagCard("pathConnectionZoneInnerNorth"), PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush")])
    DECK_PutOnBottomOf(villageFountainNorthConnection, centralFountainZone)

    const villageFountainEastConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainEastConnection, [ZoneTagCard("pathConnectionZoneInnerEast"), PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush")])
    DECK_PutOnBottomOf(villageFountainEastConnection, centralFountainZone)

    const villageFountainSouthConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainSouthConnection, [ZoneTagCard("pathConnectionZoneInnerSouth"), PlacementPreferenceCard("placeInDirectionSouthWithWedgeBrush")])
    DECK_PutOnBottomOf(villageFountainSouthConnection, centralFountainZone)

    const villageFountainWestConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainWestConnection, [ZoneTagCard("pathConnectionZoneInnerWest"), PlacementPreferenceCard("placeInDirectionWestWithWedgeBrush")])
    DECK_PutOnBottomOf(villageFountainWestConnection, centralFountainZone)

    DECK_MultiplyBySingle(centralFountainZone, ZoneTagCard("villageRing1"))
    DECK_PutOnBottomOf(centralFountainZone, villageDeck)
    const cageLayer = LayerOfZonesCard("addLayerOfZones", 1)
    DECK_MultiplyByMultipleRules(cageLayer, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), ZoneTagCard("villageCageZone")])
    DECK_PutOnBottomOf(cageLayer, villageDeck)

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    // Add Districts

    //North District
    const districtNorth = DistrictCard("district1")
    DECK_MultiplyByMultipleRules(districtNorth, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush")])
    DECK_PutOnBottomOf(districtNorth, villageDeck)

    //East District
    const districtEast = DistrictCard("district2")
    DECK_MultiplyByMultipleRules(districtEast, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush")])
    DECK_PutOnBottomOf(districtEast, villageDeck)

    //South District
    const districtSouth = DistrictCard("district3")
    DECK_MultiplyByMultipleRules(districtSouth, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush")])
    DECK_PutOnBottomOf(districtSouth, villageDeck)

    //West District
    const districtWest = DistrictCard("district4")
    DECK_MultiplyByMultipleRules(districtWest, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush")])
    DECK_PutOnBottomOf(districtWest, villageDeck)

    //North East District
    const districtNorthEast = DistrictCard("districtNorthEast")
    DECK_MultiplyByMultipleRules(districtNorthEast, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionNorthEastWithWedgeBrush")])
    DECK_PutOnBottomOf(districtNorthEast, villageDeck)

    //South West District
    const districtSouthWest = DistrictCard("districtSouthWest")
    DECK_MultiplyByMultipleRules(districtSouthWest, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionSouthWestWithWedgeBrush")])
    DECK_PutOnBottomOf(districtSouthWest, villageDeck)


    // Add Far Districts
    //Far East District
    const farDistrictEast = DistrictCard("district5")
    DECK_MultiplyByMultipleRules(farDistrictEast, [PlacementPreferenceCard("placeFarFromVillageStart"), PlacementPreferenceCard("placeInDirectionSouthEastWithRectangleBrush")])
    DECK_PutOnBottomOf(farDistrictEast, villageDeck)

    //Far West District
    const farDistrictNorthWest = DistrictCard("district6")
    DECK_MultiplyByMultipleRules(farDistrictNorthWest, [PlacementPreferenceCard("placeFarFromVillageStart"), PlacementPreferenceCard("placeInDirectionSouthWestWithRectangleBrush")])
    DECK_PutOnBottomOf(farDistrictNorthWest, villageDeck)


    // Add District Zones
    // North
    const villageZoneNorth = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneNorth, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneNorth)
    DECK_MultiplyByMultipleRules(villageZoneNorth, [DistrictCard("district1"), ZoneTagCard("district1")])
    DECK_PutOnBottomOf(villageZoneNorth, villageDeck)

    const zoneExtensionNorth = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionNorth, [PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionNorth, [DistrictCard("district1"), ZoneTagCard("district1")])
    DECK_PutOnBottomOf(zoneExtensionNorth, villageDeck)

    // East
    const villageZoneEast = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneEast, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneEast)
    DECK_MultiplyByMultipleRules(villageZoneEast, [DistrictCard("district2"), ZoneTagCard("district2")])
    DECK_PutOnBottomOf(villageZoneEast, villageDeck)

    const zoneExtensionEast = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionEast, [PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionEast, [DistrictCard("district2"), ZoneTagCard("district2")])
    DECK_PutOnBottomOf(zoneExtensionEast, villageDeck)

    // South
    const villageZoneSouth = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneSouth, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneSouth)
    DECK_MultiplyByMultipleRules(villageZoneSouth, [DistrictCard("district3"), ZoneTagCard("district3")])
    DECK_PutOnBottomOf(villageZoneSouth, villageDeck)

    const zoneExtensionSouth = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionSouth, [PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionSouth, [DistrictCard("district3"), ZoneTagCard("district3")])
    DECK_PutOnBottomOf(zoneExtensionSouth, villageDeck)

    // West
    const villageZoneWest = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneWest, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneWest)
    DECK_MultiplyByMultipleRules(villageZoneWest, [DistrictCard("district4"), ZoneTagCard("district4")])
    DECK_PutOnBottomOf(villageZoneWest, villageDeck)

    const zoneExtensionWest = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionWest, [PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionWest, [DistrictCard("district4"), ZoneTagCard("district4")])
    DECK_PutOnBottomOf(zoneExtensionWest, villageDeck)

    //Districts we might use later
    const villageZoneNorthEast = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneNorthEast, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneNorthEast)
    DECK_MultiplyByMultipleRules(villageZoneNorthEast, [DistrictCard("districtNorthEast"), ZoneTagCard("districtNorthEast")])
    DECK_PutOnBottomOf(villageZoneNorthEast, villageDeck)

    const villageZoneSouthWest = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneSouthWest, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneSouthWest)
    DECK_MultiplyByMultipleRules(villageZoneSouthWest, [DistrictCard("districtSouthWest"), ZoneTagCard("districtSouthWest")])
    DECK_PutOnBottomOf(villageZoneSouthWest, villageDeck)

    // Far East
    const villageZoneFarEast = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneFarEast, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneFarEast)
    DECK_MultiplyByMultipleRules(villageZoneFarEast, [DistrictCard("district5"), ZoneTagCard("district5")])
    DECK_PutOnBottomOf(villageZoneFarEast, villageDeck)

    const zoneExtensionFarEast = ZonesCard("addZone", 36)
    DECK_MultiplyByMultipleRules(zoneExtensionFarEast, [PlacementPreferenceCard("placeInDirectionSouthEastWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionFarEast, [DistrictCard("district5"), ZoneTagCard("district5")])
    DECK_PutOnBottomOf(zoneExtensionFarEast, villageDeck)

    // Far West
    const villageZoneFarWest = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneFarWest, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneFarWest)
    DECK_MultiplyByMultipleRules(villageZoneFarWest, [DistrictCard("district6"), ZoneTagCard("district6")])
    DECK_PutOnBottomOf(villageZoneFarWest, villageDeck)

    const zoneExtensionFarWest = ZonesCard("addZone", 36)
    DECK_MultiplyByMultipleRules(zoneExtensionFarWest, [PlacementPreferenceCard("placeInDirectionSouthWestWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionFarWest, [DistrictCard("district6"), ZoneTagCard("district6")])
    DECK_PutOnBottomOf(zoneExtensionFarWest, villageDeck)


    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    //Paths
    // Place inner paths, gaurentees they align with the village structure
    const innerNorthPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerNorthPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerNorth")]
    CreatePathRequestOnBottomOf("example_district_path", innerNorthPathStartRules, innerNorthPathEndRules, villageDeck)

    const innerEastPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerEastPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerEast")]
    CreatePathRequestOnBottomOf("example_district_path", innerEastPathStartRules, innerEastPathEndRules, villageDeck)

    const innerSouthPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerSouthPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerSouth")]
    CreatePathRequestOnBottomOf("example_district_path", innerSouthPathStartRules, innerSouthPathEndRules, villageDeck)

    const innerWestPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerWestPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerWest")]
    CreatePathRequestOnBottomOf("example_district_path", innerWestPathStartRules, innerWestPathEndRules, villageDeck)

    // //Place paths outwards

    const northPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerNorth")]
    const northPathEndRules = [ZoneFilterCard("district1"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", northPathStartRules, northPathEndRules, villageDeck)

    const eastPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerEast")]
    const eastPathEndRules = [ZoneFilterCard("district2"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", eastPathStartRules, eastPathEndRules, villageDeck)

    const southPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerSouth")]
    const southPathEndRules = [ZoneFilterCard("district3"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", southPathStartRules, southPathEndRules, villageDeck)

    const westPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerWest")]
    const westPathEndRules = [ZoneFilterCard("district4"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", westPathStartRules, westPathEndRules, villageDeck)

    const farEastPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerEast")]
    const farEastPathEndRules = [ZoneFilterCard("district5"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", farEastPathStartRules, farEastPathEndRules, villageDeck)

    const farWestPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerWest")]
    const farWestPathEndRules = [ZoneFilterCard("district6"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", farWestPathStartRules, farWestPathEndRules, villageDeck)

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    const comboVillageDrawDeck = DECK_Empty()

    const smallHouseDeck = BuildableCard("culture1HouseSmall", 5)
    const mediumHouseDeck = BuildableCard("culture1HouseMedium", 3)
    const largeHouseDeck = BuildableCard("culture1HouseLarge", 1)

    DECK_PutOnBottomOf(smallHouseDeck, comboVillageDrawDeck)
    DECK_PutOnBottomOf(mediumHouseDeck, comboVillageDrawDeck)

    _DeckShuffleVillager(comboVillageDrawDeck)

    //Divide the houses
    const villageHouseDeck = []
    let amountToDraw = 0
    let minAmount = 999
    let minIndex = 0
    for (let i = 0; i < 4; i++) {
        amountToDraw = _RandomIntFromIntervalVillager(1, 3)
        if (amountToDraw < minAmount) {
            minAmount = amountToDraw
            minIndex = i
        }
        villageHouseDeck[i] = DECK_DrawFromTop(comboVillageDrawDeck, amountToDraw)
    }

    //Add large house to least populated
    DECK_PutOnTopOf(largeHouseDeck, villageHouseDeck[minIndex])

    const comboVillageDeckNorth = villageHouseDeck[0]
    const comboVillageDeckEast = villageHouseDeck[1]
    const comboVillageDeckSouth = villageHouseDeck[2]
    const comboVillageDeckWest = villageHouseDeck[3]


    //Bench and Planter Along Path

    const comboVillagePathDecorationsAlongPathDeck = DECK_Empty()

    const decoVillagePathBench01 = BuildableCard("village_bench_01", 10)

    const decoVillagePathPlanter01 = BuildableCard("village_planter_01", 5)
    const decoVillagePathPlanter02 = BuildableCard("village_planter_02", 5)
    const decoVillagePathPlanter03 = BuildableCard("village_planter_03", 5)
    const decoVillagePathPlanter04 = BuildableCard("village_planter_04", 5)

    DECK_PutOnBottomOf(decoVillagePathBench01, comboVillagePathDecorationsAlongPathDeck)

    DECK_PutOnBottomOf(decoVillagePathPlanter01, comboVillagePathDecorationsAlongPathDeck)
    DECK_PutOnBottomOf(decoVillagePathPlanter02, comboVillagePathDecorationsAlongPathDeck)
    DECK_PutOnBottomOf(decoVillagePathPlanter03, comboVillagePathDecorationsAlongPathDeck)
    DECK_PutOnBottomOf(decoVillagePathPlanter04, comboVillagePathDecorationsAlongPathDeck)

    _DeckShuffleVillager(comboVillagePathDecorationsAlongPathDeck)

    const villageAlongPathDecorationCenter = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageAlongPathDecorationNorth = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationEast = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationSouth = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationWest = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageAlongPathDecorationNorthEast = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationSouthWest = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))

    //Arches over Path
    const comboVillagePathDecorationsOverPathDeck = DECK_Empty()

    const decoVillagePathArch01 = BuildableCard("village_arch_01", 35)

    DECK_PutOnBottomOf(decoVillagePathArch01, comboVillagePathDecorationsOverPathDeck)

    const villageOverPathDecorationCenter = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageOverPathDecorationNorth = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationEast = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(6, 10))
    const villageOverPathDecorationSouth = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationWest = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageOverPathDecorationNorthEast = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationSouthWest = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    const villageRing1Fountain = BuildableCard("centerFountain")
    DECK_MultiplyByMultipleRules(villageRing1Fountain, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), ForceBuildingPlacementCard("forceBuildingPlacement"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageRing1Fountain, villageDeck)

    //North Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckNorth, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district1")])
    DECK_PutOnBottomOf(comboVillageDeckNorth, villageDeck)

    //East Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckEast, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district2")])
    DECK_PutOnBottomOf(comboVillageDeckEast, villageDeck)

    //South Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckSouth, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district3")])
    DECK_PutOnBottomOf(comboVillageDeckSouth, villageDeck)

    //West Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckWest, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district4")])
    DECK_PutOnBottomOf(comboVillageDeckWest, villageDeck)

    // // Benches and Planters Along Path
    // Benches and Planters Along Path
    DECK_MultiplyByMultipleRules(villageAlongPathDecorationCenter, [PlacementPreferenceCard("villageAlongPath"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageAlongPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationCenter, [PlacementPreferenceCard("villageAlongPath"), ZoneFilterCard("villageCageZone")])
    DECK_PutOnBottomOf(villageAlongPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationNorth, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district1")])
    DECK_PutOnBottomOf(villageAlongPathDecorationNorth, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district2")])
    DECK_PutOnBottomOf(villageAlongPathDecorationEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationSouth, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district3")])
    DECK_PutOnBottomOf(villageAlongPathDecorationSouth, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district4")])
    DECK_PutOnBottomOf(villageAlongPathDecorationWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationNorthEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("districtNorthEast")])
    DECK_PutOnBottomOf(villageAlongPathDecorationNorthEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationSouthWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("districtSouthWest")])
    DECK_PutOnBottomOf(villageAlongPathDecorationSouthWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district5")])
    DECK_PutOnBottomOf(villageAlongPathDecorationEast, villageDeck)


    DECK_MultiplyByMultipleRules(villageAlongPathDecorationWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district6")])
    DECK_PutOnBottomOf(villageAlongPathDecorationWest, villageDeck)

    //Arches Over Path
    DECK_MultiplyByMultipleRules(villageOverPathDecorationCenter, [PlacementPreferenceCard("villageAcrossPath"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageOverPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationCenter, [PlacementPreferenceCard("villageAcrossPath"), ZoneFilterCard("villageCageZone")])
    DECK_PutOnBottomOf(villageAlongPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationNorth, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district1")])
    DECK_PutOnBottomOf(villageOverPathDecorationNorth, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationEast, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district2")])
    DECK_PutOnBottomOf(villageOverPathDecorationEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationSouth, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district3")])
    DECK_PutOnBottomOf(villageOverPathDecorationSouth, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationWest, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district4")])
    DECK_PutOnBottomOf(villageOverPathDecorationWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationNorthEast, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("districtNorthEast")])
    DECK_PutOnBottomOf(villageOverPathDecorationNorthEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationSouthWest, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("districtSouthWest")])
    DECK_PutOnBottomOf(villageOverPathDecorationSouthWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district5")])
    DECK_PutOnBottomOf(villageAlongPathDecorationEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district6")])
    DECK_PutOnBottomOf(villageAlongPathDecorationWest, villageDeck)


    //bespoke archways over path
    const archesOverPathNorthEast1 = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPathNorthEast1, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_close_to_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district5"), ZoneFilterCard("district5")])
    DECK_PutOnBottomOf(archesOverPathNorthEast1, villageDeck)

    const archesOverPathNorthEast2 = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPathNorthEast2, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_close_to_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district5"), ZoneFilterCard("district5")])
    DECK_PutOnBottomOf(archesOverPathNorthEast2, villageDeck)

    const midWayHouseEast = BuildableCard("smallHouse_LL4", 1)
    DECK_MultiplyByMultipleRules(midWayHouseEast, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), DistrictCard("district5"), PlacementPreferenceCard("example_build_from_district_path"), PlacementPreferenceCard("example_far_from_district_center"), PlacementPreferenceCard("placeInDirectionSouthEastWithWedgeBrush"), PlacementPreferenceCard("connectToPath"), ZoneFilterCard("district5")])
    DECK_PutOnBottomOf(midWayHouseEast, villageDeck)


    const archesOverPathSouthWest1 = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPathSouthWest1, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_close_to_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district6"), ZoneFilterCard("district6")])
    DECK_PutOnBottomOf(archesOverPathSouthWest1, villageDeck)

    const archesOverPathSouthWest2 = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPathSouthWest2, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_close_to_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district6"), ZoneFilterCard("district6")])
    DECK_PutOnBottomOf(archesOverPathSouthWest2, villageDeck)

    const midWayHouseWest = BuildableCard("smallHouse_LL4", 1)
    DECK_MultiplyByMultipleRules(midWayHouseWest, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), DistrictCard("district6"), PlacementPreferenceCard("example_build_from_district_path"), PlacementPreferenceCard("example_far_from_district_center"), PlacementPreferenceCard("placeInDirectionSouthWestWithWedgeBrush"), PlacementPreferenceCard("connectToPath"), ZoneFilterCard("district6")])
    DECK_PutOnBottomOf(midWayHouseWest, villageDeck)


    DECK_PutOnTopOf(EntityClearingCard("clearPiglinInvisibleSpawners"), villageDeck)
    DECK_PutOnTopOf(EntityClearingCard("clearPiglins"), villageDeck)

    const onboardingGenericMarker = BuildableCard("onboardingGenericMarker", 1)
    DECK_MultiplyByMultipleRules(onboardingGenericMarker, [ZoneFilterCard("villageCageZone"), PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START)])
    DECK_PutOnBottomOf(onboardingGenericMarker, villageDeck)

    return villageDeck
}

const ThirdVillageDeck = () => {
    const villageDeck = DECK_Empty()

    //Central District + Zone
    const centralFountainZone = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(centralFountainZone, ZoneTagCard("villageDeadCenter"))

    const villageFountainNorthConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainNorthConnection, [ZoneTagCard("pathConnectionZoneInnerNorth"), PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush")])
    DECK_PutOnBottomOf(villageFountainNorthConnection, centralFountainZone)

    const villageFountainEastConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainEastConnection, [ZoneTagCard("pathConnectionZoneInnerEast"), PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush")])
    DECK_PutOnBottomOf(villageFountainEastConnection, centralFountainZone)

    const villageFountainSouthConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainSouthConnection, [ZoneTagCard("pathConnectionZoneInnerSouth"), PlacementPreferenceCard("placeInDirectionSouthWithWedgeBrush")])
    DECK_PutOnBottomOf(villageFountainSouthConnection, centralFountainZone)

    const villageFountainWestConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainWestConnection, [ZoneTagCard("pathConnectionZoneInnerWest"), PlacementPreferenceCard("placeInDirectionWestWithWedgeBrush")])
    DECK_PutOnBottomOf(villageFountainWestConnection, centralFountainZone)

    DECK_MultiplyBySingle(centralFountainZone, ZoneTagCard("villageRing1"))
    DECK_PutOnBottomOf(centralFountainZone, villageDeck)
    const cageLayer = LayerOfZonesCard("addLayerOfZones", 1)
    DECK_MultiplyByMultipleRules(cageLayer, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), ZoneTagCard("villageCageZone")])
    DECK_PutOnBottomOf(cageLayer, villageDeck)

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    // Add Districts

    //North District
    const districtNorth = DistrictCard("district1")
    DECK_MultiplyByMultipleRules(districtNorth, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush")])
    DECK_PutOnBottomOf(districtNorth, villageDeck)

    //East District
    const districtEast = DistrictCard("district2")
    DECK_MultiplyByMultipleRules(districtEast, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush")])
    DECK_PutOnBottomOf(districtEast, villageDeck)

    //South District
    const districtSouth = DistrictCard("district3")
    DECK_MultiplyByMultipleRules(districtSouth, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush")])
    DECK_PutOnBottomOf(districtSouth, villageDeck)

    //West District
    const districtWest = DistrictCard("district4")
    DECK_MultiplyByMultipleRules(districtWest, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush")])
    DECK_PutOnBottomOf(districtWest, villageDeck)

    //North East District
    const districtNorthEast = DistrictCard("districtNorthEast")
    DECK_MultiplyByMultipleRules(districtNorthEast, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionNorthEastWithWedgeBrush")])
    DECK_PutOnBottomOf(districtNorthEast, villageDeck)

    //South West District
    const districtSouthWest = DistrictCard("districtSouthWest")
    DECK_MultiplyByMultipleRules(districtSouthWest, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionSouthWestWithWedgeBrush")])
    DECK_PutOnBottomOf(districtSouthWest, villageDeck)


    // Add Far Districts
    //Far East District
    const farDistrictSouthEast = DistrictCard("district5")
    DECK_MultiplyByMultipleRules(farDistrictSouthEast, [PlacementPreferenceCard("placeFarFromVillageStart"), PlacementPreferenceCard("placeInDirectionSouthEastWithRectangleBrush")])
    DECK_PutOnBottomOf(farDistrictSouthEast, villageDeck)

    //Far West District
    const farDistrictNorthWest = DistrictCard("district6")
    DECK_MultiplyByMultipleRules(farDistrictNorthWest, [PlacementPreferenceCard("placeFarFromVillageStart"), PlacementPreferenceCard("placeInDirectionNorthWestWithRectangleBrush")])
    DECK_PutOnBottomOf(farDistrictNorthWest, villageDeck)


    // Add District Zones
    // North
    const villageZoneNorth = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneNorth, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneNorth)
    DECK_MultiplyByMultipleRules(villageZoneNorth, [DistrictCard("district1"), ZoneTagCard("district1")])
    DECK_PutOnBottomOf(villageZoneNorth, villageDeck)

    const zoneExtensionNorth = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionNorth, [PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionNorth, [DistrictCard("district1"), ZoneTagCard("district1")])
    DECK_PutOnBottomOf(zoneExtensionNorth, villageDeck)

    // East
    const villageZoneEast = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneEast, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneEast)
    DECK_MultiplyByMultipleRules(villageZoneEast, [DistrictCard("district2"), ZoneTagCard("district2")])
    DECK_PutOnBottomOf(villageZoneEast, villageDeck)

    const zoneExtensionEast = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionEast, [PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionEast, [DistrictCard("district2"), ZoneTagCard("district2")])
    DECK_PutOnBottomOf(zoneExtensionEast, villageDeck)

    // South
    const villageZoneSouth = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneSouth, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneSouth)
    DECK_MultiplyByMultipleRules(villageZoneSouth, [DistrictCard("district3"), ZoneTagCard("district3")])
    DECK_PutOnBottomOf(villageZoneSouth, villageDeck)

    const zoneExtensionSouth = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionSouth, [PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionSouth, [DistrictCard("district3"), ZoneTagCard("district3")])
    DECK_PutOnBottomOf(zoneExtensionSouth, villageDeck)

    // West
    const villageZoneWest = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneWest, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneWest)
    DECK_MultiplyByMultipleRules(villageZoneWest, [DistrictCard("district4"), ZoneTagCard("district4")])
    DECK_PutOnBottomOf(villageZoneWest, villageDeck)

    const zoneExtensionWest = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionWest, [PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionWest, [DistrictCard("district4"), ZoneTagCard("district4")])
    DECK_PutOnBottomOf(zoneExtensionWest, villageDeck)

    //Districts we might use later
    const villageZoneNorthEast = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneNorthEast, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneNorthEast)
    DECK_MultiplyByMultipleRules(villageZoneNorthEast, [DistrictCard("districtNorthEast"), ZoneTagCard("districtNorthEast")])
    DECK_PutOnBottomOf(villageZoneNorthEast, villageDeck)

    const villageZoneSouthWest = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneSouthWest, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneSouthWest)
    DECK_MultiplyByMultipleRules(villageZoneSouthWest, [DistrictCard("districtSouthWest"), ZoneTagCard("districtSouthWest")])
    DECK_PutOnBottomOf(villageZoneSouthWest, villageDeck)

    // Far East
    const villageZoneFarSouthEast = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneFarSouthEast, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneFarSouthEast)
    DECK_MultiplyByMultipleRules(villageZoneFarSouthEast, [DistrictCard("district5"), ZoneTagCard("district5")])
    DECK_PutOnBottomOf(villageZoneFarSouthEast, villageDeck)

    const zoneExtensionFarSouthEast = ZonesCard("addZone", 36)
    DECK_MultiplyByMultipleRules(zoneExtensionFarSouthEast, [PlacementPreferenceCard("placeInDirectionSouthEastWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionFarSouthEast, [DistrictCard("district5"), ZoneTagCard("district5")])
    DECK_PutOnBottomOf(zoneExtensionFarSouthEast, villageDeck)

    // Far West
    const villageZoneFarNorthWest = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneFarNorthWest, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneFarNorthWest)
    DECK_MultiplyByMultipleRules(villageZoneFarNorthWest, [DistrictCard("district6"), ZoneTagCard("district6")])
    DECK_PutOnBottomOf(villageZoneFarNorthWest, villageDeck)

    const zoneExtensionFarNorthWest = ZonesCard("addZone", 36)
    DECK_MultiplyByMultipleRules(zoneExtensionFarNorthWest, [PlacementPreferenceCard("placeInDirectionNorthWestWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionFarNorthWest, [DistrictCard("district6"), ZoneTagCard("district6")])
    DECK_PutOnBottomOf(zoneExtensionFarNorthWest, villageDeck)


    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    //Paths
    // Place inner paths, gaurentees they align with the village structure
    const innerNorthPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerNorthPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerNorth")]
    CreatePathRequestOnBottomOf("example_district_path", innerNorthPathStartRules, innerNorthPathEndRules, villageDeck)

    const innerEastPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerEastPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerEast")]
    CreatePathRequestOnBottomOf("example_district_path", innerEastPathStartRules, innerEastPathEndRules, villageDeck)

    const innerSouthPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerSouthPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerSouth")]
    CreatePathRequestOnBottomOf("example_district_path", innerSouthPathStartRules, innerSouthPathEndRules, villageDeck)

    const innerWestPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerWestPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerWest")]
    CreatePathRequestOnBottomOf("example_district_path", innerWestPathStartRules, innerWestPathEndRules, villageDeck)

    // //Place paths outwards

    const northPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerNorth")]
    const northPathEndRules = [ZoneFilterCard("district1"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", northPathStartRules, northPathEndRules, villageDeck)

    const eastPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerEast")]
    const eastPathEndRules = [ZoneFilterCard("district2"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", eastPathStartRules, eastPathEndRules, villageDeck)

    const southPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerSouth")]
    const southPathEndRules = [ZoneFilterCard("district3"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", southPathStartRules, southPathEndRules, villageDeck)

    const westPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerWest")]
    const westPathEndRules = [ZoneFilterCard("district4"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", westPathStartRules, westPathEndRules, villageDeck)

    const farEastPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerEast")]
    const farEastPathEndRules = [ZoneFilterCard("district5"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", farEastPathStartRules, farEastPathEndRules, villageDeck)

    const farWestPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerWest")]
    const farWestPathEndRules = [ZoneFilterCard("district6"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", farWestPathStartRules, farWestPathEndRules, villageDeck)

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    const comboVillageDrawDeck = DECK_Empty()

    const smallHouseDeck = BuildableCard("culture1HouseSmall", 5)
    const mediumHouseDeck = BuildableCard("culture1HouseMedium", 3)
    const largeHouseDeck = BuildableCard("culture1HouseLarge", 1)

    DECK_PutOnBottomOf(smallHouseDeck, comboVillageDrawDeck)
    DECK_PutOnBottomOf(mediumHouseDeck, comboVillageDrawDeck)

    _DeckShuffleVillager(comboVillageDrawDeck)

    //Divide the houses
    const villageHouseDeck = []
    let amountToDraw = 0
    let minAmount = 999
    let minIndex = 0
    for (let i = 0; i < 4; i++) {
        amountToDraw = _RandomIntFromIntervalVillager(1, 3)
        if (amountToDraw < minAmount) {
            minAmount = amountToDraw
            minIndex = i
        }
        villageHouseDeck[i] = DECK_DrawFromTop(comboVillageDrawDeck, amountToDraw)
    }

    //Add large house to least populated
    DECK_PutOnTopOf(largeHouseDeck, villageHouseDeck[minIndex])

    const comboVillageDeckNorth = villageHouseDeck[0]
    const comboVillageDeckEast = villageHouseDeck[1]
    const comboVillageDeckSouth = villageHouseDeck[2]
    const comboVillageDeckWest = villageHouseDeck[3]

    //Bench and Planter Along Path

    const comboVillagePathDecorationsAlongPathDeck = DECK_Empty()

    const decoVillagePathBench01 = BuildableCard("village_bench_01", 10)

    const decoVillagePathPlanter01 = BuildableCard("village_planter_01", 5)
    const decoVillagePathPlanter02 = BuildableCard("village_planter_02", 5)
    const decoVillagePathPlanter03 = BuildableCard("village_planter_03", 5)
    const decoVillagePathPlanter04 = BuildableCard("village_planter_04", 5)

    DECK_PutOnBottomOf(decoVillagePathBench01, comboVillagePathDecorationsAlongPathDeck)

    DECK_PutOnBottomOf(decoVillagePathPlanter01, comboVillagePathDecorationsAlongPathDeck)
    DECK_PutOnBottomOf(decoVillagePathPlanter02, comboVillagePathDecorationsAlongPathDeck)
    DECK_PutOnBottomOf(decoVillagePathPlanter03, comboVillagePathDecorationsAlongPathDeck)
    DECK_PutOnBottomOf(decoVillagePathPlanter04, comboVillagePathDecorationsAlongPathDeck)

    _DeckShuffleVillager(comboVillagePathDecorationsAlongPathDeck)

    const villageAlongPathDecorationCenter = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageAlongPathDecorationNorth = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationEast = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationSouth = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationWest = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageAlongPathDecorationNorthEast = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationSouthWest = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))

    //Arches over Path
    const comboVillagePathDecorationsOverPathDeck = DECK_Empty()

    const decoVillagePathArch01 = BuildableCard("village_arch_01", 35)

    DECK_PutOnBottomOf(decoVillagePathArch01, comboVillagePathDecorationsOverPathDeck)

    const villageOverPathDecorationCenter = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageOverPathDecorationNorth = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationEast = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationSouth = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationWest = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageOverPathDecorationNorthEast = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationSouthWest = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    const villageRing1Fountain = BuildableCard("centerFountain")
    DECK_MultiplyByMultipleRules(villageRing1Fountain, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), ForceBuildingPlacementCard("forceBuildingPlacement"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageRing1Fountain, villageDeck)

    //North Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckNorth, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district1")])
    DECK_PutOnBottomOf(comboVillageDeckNorth, villageDeck)

    //East Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckEast, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district2")])
    DECK_PutOnBottomOf(comboVillageDeckEast, villageDeck)

    //South Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckSouth, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district3")])
    DECK_PutOnBottomOf(comboVillageDeckSouth, villageDeck)

    //West Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckWest, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district4")])
    DECK_PutOnBottomOf(comboVillageDeckWest, villageDeck)

    // // Benches and Planters Along Path
    // Benches and Planters Along Path
    DECK_MultiplyByMultipleRules(villageAlongPathDecorationCenter, [PlacementPreferenceCard("villageAlongPath"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageAlongPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationCenter, [PlacementPreferenceCard("villageAlongPath"), ZoneFilterCard("villageCageZone")])
    DECK_PutOnBottomOf(villageAlongPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationNorth, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district1")])
    DECK_PutOnBottomOf(villageAlongPathDecorationNorth, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district2")])
    DECK_PutOnBottomOf(villageAlongPathDecorationEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationSouth, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district3")])
    DECK_PutOnBottomOf(villageAlongPathDecorationSouth, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district4")])
    DECK_PutOnBottomOf(villageAlongPathDecorationWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationNorthEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("districtNorthEast")])
    DECK_PutOnBottomOf(villageAlongPathDecorationNorthEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationSouthWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("districtSouthWest")])
    DECK_PutOnBottomOf(villageAlongPathDecorationSouthWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district5")])
    DECK_PutOnBottomOf(villageAlongPathDecorationEast, villageDeck)


    DECK_MultiplyByMultipleRules(villageAlongPathDecorationWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district6")])
    DECK_PutOnBottomOf(villageAlongPathDecorationWest, villageDeck)

    //Arches Over Path
    DECK_MultiplyByMultipleRules(villageOverPathDecorationCenter, [PlacementPreferenceCard("villageAcrossPath"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageOverPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationCenter, [PlacementPreferenceCard("villageAcrossPath"), ZoneFilterCard("villageCageZone")])
    DECK_PutOnBottomOf(villageAlongPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationNorth, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district1")])
    DECK_PutOnBottomOf(villageOverPathDecorationNorth, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationEast, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district2")])
    DECK_PutOnBottomOf(villageOverPathDecorationEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationSouth, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district3")])
    DECK_PutOnBottomOf(villageOverPathDecorationSouth, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationWest, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district4")])
    DECK_PutOnBottomOf(villageOverPathDecorationWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationNorthEast, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("districtNorthEast")])
    DECK_PutOnBottomOf(villageOverPathDecorationNorthEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationSouthWest, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("districtSouthWest")])
    DECK_PutOnBottomOf(villageOverPathDecorationSouthWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district5")])
    DECK_PutOnBottomOf(villageAlongPathDecorationEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district6")])
    DECK_PutOnBottomOf(villageAlongPathDecorationWest, villageDeck)

    //bespoke archways over path
    const archesOverPathNorthEast = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPathNorthEast, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_close_to_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district5"), ZoneFilterCard("district5")])
    DECK_PutOnBottomOf(archesOverPathNorthEast, villageDeck)

    const archesOverPathNorthEast2 = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPathNorthEast2, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_close_to_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district5"), ZoneFilterCard("district5")])
    DECK_PutOnBottomOf(archesOverPathNorthEast2, villageDeck)

    const midWayHouseEast = BuildableCard("smallHouse_LL4", 1)
    DECK_MultiplyByMultipleRules(midWayHouseEast, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), DistrictCard("district5"), PlacementPreferenceCard("example_build_from_district_path"), PlacementPreferenceCard("example_far_from_district_center"), PlacementPreferenceCard("placeInDirectionSouthEastWithWedgeBrush"), PlacementPreferenceCard("connectToPath"), ZoneFilterCard("district5")])
    DECK_PutOnBottomOf(midWayHouseEast, villageDeck)

    const archesOverPathSouthWest1 = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPathSouthWest1, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_close_to_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district6"), ZoneFilterCard("district6")])
    DECK_PutOnBottomOf(archesOverPathSouthWest1, villageDeck)

    const archesOverPathSouthWest2 = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPathSouthWest2, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_close_to_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district6"), ZoneFilterCard("district6")])
    DECK_PutOnBottomOf(archesOverPathSouthWest2, villageDeck)

    const midWayHouseWest = BuildableCard("smallHouse_LL4", 1)
    DECK_MultiplyByMultipleRules(midWayHouseWest, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), DistrictCard("district6"), PlacementPreferenceCard("example_build_from_district_path"), PlacementPreferenceCard("example_far_from_district_center"), PlacementPreferenceCard("placeInDirectionNorthWestWithWedgeBrush"), PlacementPreferenceCard("connectToPath"), ZoneFilterCard("district6")])
    DECK_PutOnBottomOf(midWayHouseWest, villageDeck)


    DECK_PutOnTopOf(EntityClearingCard("clearPiglinInvisibleSpawners"), villageDeck)
    DECK_PutOnTopOf(EntityClearingCard("clearPiglins"), villageDeck)

    const onboardingGenericMarker = BuildableCard("onboardingGenericMarker", 1)
    DECK_MultiplyByMultipleRules(onboardingGenericMarker, [ZoneFilterCard("villageCageZone"), PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START)])
    DECK_PutOnBottomOf(onboardingGenericMarker, villageDeck)

    return villageDeck
}

const FourthVillageDeck = () => {
    const villageDeck = DECK_Empty()

    //Central District + Zone
    const centralFountainZone = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(centralFountainZone, ZoneTagCard("villageDeadCenter"))

    const villageFountainNorthConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainNorthConnection, [ZoneTagCard("pathConnectionZoneInnerNorth"), PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush")])
    DECK_PutOnBottomOf(villageFountainNorthConnection, centralFountainZone)

    const villageFountainEastConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainEastConnection, [ZoneTagCard("pathConnectionZoneInnerEast"), PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush")])
    DECK_PutOnBottomOf(villageFountainEastConnection, centralFountainZone)

    const villageFountainSouthConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainSouthConnection, [ZoneTagCard("pathConnectionZoneInnerSouth"), PlacementPreferenceCard("placeInDirectionSouthWithWedgeBrush")])
    DECK_PutOnBottomOf(villageFountainSouthConnection, centralFountainZone)

    const villageFountainWestConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainWestConnection, [ZoneTagCard("pathConnectionZoneInnerWest"), PlacementPreferenceCard("placeInDirectionWestWithWedgeBrush")])
    DECK_PutOnBottomOf(villageFountainWestConnection, centralFountainZone)

    DECK_MultiplyBySingle(centralFountainZone, ZoneTagCard("villageRing1"))
    DECK_PutOnBottomOf(centralFountainZone, villageDeck)
    const cageLayer = LayerOfZonesCard("addLayerOfZones", 1)
    DECK_MultiplyByMultipleRules(cageLayer, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), ZoneTagCard("villageCageZone")])
    DECK_PutOnBottomOf(cageLayer, villageDeck)

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    // Add Districts

    //North District
    const districtNorth = DistrictCard("district1")
    DECK_MultiplyByMultipleRules(districtNorth, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush")])
    DECK_PutOnBottomOf(districtNorth, villageDeck)

    //East District
    const districtEast = DistrictCard("district2")
    DECK_MultiplyByMultipleRules(districtEast, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush")])
    DECK_PutOnBottomOf(districtEast, villageDeck)

    //South District
    const districtSouth = DistrictCard("district3")
    DECK_MultiplyByMultipleRules(districtSouth, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush")])
    DECK_PutOnBottomOf(districtSouth, villageDeck)

    //West District
    const districtWest = DistrictCard("district4")
    DECK_MultiplyByMultipleRules(districtWest, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush")])
    DECK_PutOnBottomOf(districtWest, villageDeck)

    //North East District
    const districtNorthEast = DistrictCard("districtNorthEast")
    DECK_MultiplyByMultipleRules(districtNorthEast, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionNorthEastWithWedgeBrush")])
    DECK_PutOnBottomOf(districtNorthEast, villageDeck)

    //South West District
    const districtSouthWest = DistrictCard("districtSouthWest")
    DECK_MultiplyByMultipleRules(districtSouthWest, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionSouthWestWithWedgeBrush")])
    DECK_PutOnBottomOf(districtSouthWest, villageDeck)


    // Add Far Districts
    //Far East District
    const farDistrictNorthEast = DistrictCard("district5")
    DECK_MultiplyByMultipleRules(farDistrictNorthEast, [PlacementPreferenceCard("placeFarFromVillageStart"), PlacementPreferenceCard("placeInDirectionNorthEastWithRectangleBrush")])
    DECK_PutOnBottomOf(farDistrictNorthEast, villageDeck)

    //Far West District
    const farDistrictNorthWest = DistrictCard("district6")
    DECK_MultiplyByMultipleRules(farDistrictNorthWest, [PlacementPreferenceCard("placeFarFromVillageStart"), PlacementPreferenceCard("placeInDirectionNorthWestWithRectangleBrush")])
    DECK_PutOnBottomOf(farDistrictNorthWest, villageDeck)


    // Add District Zones
    // North
    const villageZoneNorth = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneNorth, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneNorth)
    DECK_MultiplyByMultipleRules(villageZoneNorth, [DistrictCard("district1"), ZoneTagCard("district1")])
    DECK_PutOnBottomOf(villageZoneNorth, villageDeck)

    const zoneExtensionNorth = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionNorth, [PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionNorth, [DistrictCard("district1"), ZoneTagCard("district1")])
    DECK_PutOnBottomOf(zoneExtensionNorth, villageDeck)

    // East
    const villageZoneEast = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneEast, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneEast)
    DECK_MultiplyByMultipleRules(villageZoneEast, [DistrictCard("district2"), ZoneTagCard("district2")])
    DECK_PutOnBottomOf(villageZoneEast, villageDeck)

    const zoneExtensionEast = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionEast, [PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionEast, [DistrictCard("district2"), ZoneTagCard("district2")])
    DECK_PutOnBottomOf(zoneExtensionEast, villageDeck)

    // South
    const villageZoneSouth = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneSouth, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneSouth)
    DECK_MultiplyByMultipleRules(villageZoneSouth, [DistrictCard("district3"), ZoneTagCard("district3")])
    DECK_PutOnBottomOf(villageZoneSouth, villageDeck)

    const zoneExtensionSouth = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionSouth, [PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionSouth, [DistrictCard("district3"), ZoneTagCard("district3")])
    DECK_PutOnBottomOf(zoneExtensionSouth, villageDeck)

    // West
    const villageZoneWest = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneWest, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneWest)
    DECK_MultiplyByMultipleRules(villageZoneWest, [DistrictCard("district4"), ZoneTagCard("district4")])
    DECK_PutOnBottomOf(villageZoneWest, villageDeck)

    const zoneExtensionWest = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionWest, [PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionWest, [DistrictCard("district4"), ZoneTagCard("district4")])
    DECK_PutOnBottomOf(zoneExtensionWest, villageDeck)

    //Districts we might use later
    const villageZoneNorthEast = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneNorthEast, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneNorthEast)
    DECK_MultiplyByMultipleRules(villageZoneNorthEast, [DistrictCard("districtNorthEast"), ZoneTagCard("districtNorthEast")])
    DECK_PutOnBottomOf(villageZoneNorthEast, villageDeck)

    const villageZoneSouthWest = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneSouthWest, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneSouthWest)
    DECK_MultiplyByMultipleRules(villageZoneSouthWest, [DistrictCard("districtSouthWest"), ZoneTagCard("districtSouthWest")])
    DECK_PutOnBottomOf(villageZoneSouthWest, villageDeck)

    // Far East
    const villageZoneFarEast = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneFarEast, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneFarEast)
    DECK_MultiplyByMultipleRules(villageZoneFarEast, [DistrictCard("district5"), ZoneTagCard("district5")])
    DECK_PutOnBottomOf(villageZoneFarEast, villageDeck)

    const zoneExtensionFarEast = ZonesCard("addZone", 36)
    DECK_MultiplyByMultipleRules(zoneExtensionFarEast, [PlacementPreferenceCard("placeInDirectionNorthEastWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionFarEast, [DistrictCard("district5"), ZoneTagCard("district5")])
    DECK_PutOnBottomOf(zoneExtensionFarEast, villageDeck)

    // Far West
    const villageZoneFarWest = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneFarWest, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneFarWest)
    DECK_MultiplyByMultipleRules(villageZoneFarWest, [DistrictCard("district6"), ZoneTagCard("district6")])
    DECK_PutOnBottomOf(villageZoneFarWest, villageDeck)

    const zoneExtensionFarWest = ZonesCard("addZone", 36)
    DECK_MultiplyByMultipleRules(zoneExtensionFarWest, [PlacementPreferenceCard("placeInDirectionNorthWestWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionFarWest, [DistrictCard("district6"), ZoneTagCard("district6")])
    DECK_PutOnBottomOf(zoneExtensionFarWest, villageDeck)


    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    //Paths
    // Place inner paths, gaurentees they align with the village structure
    const innerNorthPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerNorthPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerNorth")]
    CreatePathRequestOnBottomOf("example_district_path", innerNorthPathStartRules, innerNorthPathEndRules, villageDeck)

    const innerEastPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerEastPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerEast")]
    CreatePathRequestOnBottomOf("example_district_path", innerEastPathStartRules, innerEastPathEndRules, villageDeck)

    const innerSouthPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerSouthPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerSouth")]
    CreatePathRequestOnBottomOf("example_district_path", innerSouthPathStartRules, innerSouthPathEndRules, villageDeck)

    const innerWestPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerWestPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerWest")]
    CreatePathRequestOnBottomOf("example_district_path", innerWestPathStartRules, innerWestPathEndRules, villageDeck)

    // //Place paths outwards

    const northPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerNorth")]
    const northPathEndRules = [ZoneFilterCard("district1"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", northPathStartRules, northPathEndRules, villageDeck)

    const eastPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerEast")]
    const eastPathEndRules = [ZoneFilterCard("district2"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", eastPathStartRules, eastPathEndRules, villageDeck)

    const southPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerSouth")]
    const southPathEndRules = [ZoneFilterCard("district3"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", southPathStartRules, southPathEndRules, villageDeck)

    const westPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerWest")]
    const westPathEndRules = [ZoneFilterCard("district4"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", westPathStartRules, westPathEndRules, villageDeck)

    const farEastPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerEast")]
    const farEastPathEndRules = [ZoneFilterCard("district5"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", farEastPathStartRules, farEastPathEndRules, villageDeck)

    const farWestPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerWest")]
    const farWestPathEndRules = [ZoneFilterCard("district6"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", farWestPathStartRules, farWestPathEndRules, villageDeck)

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    const comboVillageDrawDeck = DECK_Empty()

    const smallHouseDeck = BuildableCard("culture1HouseSmall", 5)
    const mediumHouseDeck = BuildableCard("culture1HouseMedium", 3)
    const largeHouseDeck = BuildableCard("culture1HouseLarge", 1)

    DECK_PutOnBottomOf(smallHouseDeck, comboVillageDrawDeck)
    DECK_PutOnBottomOf(mediumHouseDeck, comboVillageDrawDeck)

    _DeckShuffleVillager(comboVillageDrawDeck)

    //Divide the houses
    const villageHouseDeck = []
    let amountToDraw = 0
    let minAmount = 999
    let minIndex = 0
    for (let i = 0; i < 4; i++) {
        amountToDraw = _RandomIntFromIntervalVillager(1, 3)
        if (amountToDraw < minAmount) {
            minAmount = amountToDraw
            minIndex = i
        }
        villageHouseDeck[i] = DECK_DrawFromTop(comboVillageDrawDeck, amountToDraw)
    }

    //Add large house to least populated
    DECK_PutOnTopOf(largeHouseDeck, villageHouseDeck[minIndex])

    const comboVillageDeckNorth = villageHouseDeck[0]
    const comboVillageDeckEast = villageHouseDeck[1]
    const comboVillageDeckSouth = villageHouseDeck[2]
    const comboVillageDeckWest = villageHouseDeck[3]

    //Bench and Planter Along Path

    const comboVillagePathDecorationsAlongPathDeck = DECK_Empty()

    const decoVillagePathBench01 = BuildableCard("village_bench_01", 10)

    const decoVillagePathPlanter01 = BuildableCard("village_planter_01", 5)
    const decoVillagePathPlanter02 = BuildableCard("village_planter_02", 5)
    const decoVillagePathPlanter03 = BuildableCard("village_planter_03", 5)
    const decoVillagePathPlanter04 = BuildableCard("village_planter_04", 5)

    DECK_PutOnBottomOf(decoVillagePathBench01, comboVillagePathDecorationsAlongPathDeck)

    DECK_PutOnBottomOf(decoVillagePathPlanter01, comboVillagePathDecorationsAlongPathDeck)
    DECK_PutOnBottomOf(decoVillagePathPlanter02, comboVillagePathDecorationsAlongPathDeck)
    DECK_PutOnBottomOf(decoVillagePathPlanter03, comboVillagePathDecorationsAlongPathDeck)
    DECK_PutOnBottomOf(decoVillagePathPlanter04, comboVillagePathDecorationsAlongPathDeck)

    _DeckShuffleVillager(comboVillagePathDecorationsAlongPathDeck)

    const villageAlongPathDecorationCenter = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageAlongPathDecorationNorth = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationEast = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationSouth = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationWest = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageAlongPathDecorationNorthEast = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationSouthWest = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))

    //Arches over Path
    const comboVillagePathDecorationsOverPathDeck = DECK_Empty()

    const decoVillagePathArch01 = BuildableCard("village_arch_01", 35)

    DECK_PutOnBottomOf(decoVillagePathArch01, comboVillagePathDecorationsOverPathDeck)

    const villageOverPathDecorationCenter = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageOverPathDecorationNorth = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationEast = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationSouth = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationWest = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageOverPathDecorationNorthEast = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationSouthWest = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    const villageRing1Fountain = BuildableCard("centerFountain")
    DECK_MultiplyByMultipleRules(villageRing1Fountain, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), ForceBuildingPlacementCard("forceBuildingPlacement"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageRing1Fountain, villageDeck)

    //North Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckNorth, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district1")])
    DECK_PutOnBottomOf(comboVillageDeckNorth, villageDeck)

    //East Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckEast, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district2")])
    DECK_PutOnBottomOf(comboVillageDeckEast, villageDeck)

    //South Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckSouth, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district3")])
    DECK_PutOnBottomOf(comboVillageDeckSouth, villageDeck)

    //West Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckWest, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district4")])
    DECK_PutOnBottomOf(comboVillageDeckWest, villageDeck)

    // // Benches and Planters Along Path
    // Benches and Planters Along Path
    DECK_MultiplyByMultipleRules(villageAlongPathDecorationCenter, [PlacementPreferenceCard("villageAlongPath"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageAlongPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationCenter, [PlacementPreferenceCard("villageAlongPath"), ZoneFilterCard("villageCageZone")])
    DECK_PutOnBottomOf(villageAlongPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationNorth, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district1")])
    DECK_PutOnBottomOf(villageAlongPathDecorationNorth, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district2")])
    DECK_PutOnBottomOf(villageAlongPathDecorationEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationSouth, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district3")])
    DECK_PutOnBottomOf(villageAlongPathDecorationSouth, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district4")])
    DECK_PutOnBottomOf(villageAlongPathDecorationWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationNorthEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("districtNorthEast")])
    DECK_PutOnBottomOf(villageAlongPathDecorationNorthEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationSouthWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("districtSouthWest")])
    DECK_PutOnBottomOf(villageAlongPathDecorationSouthWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district5")])
    DECK_PutOnBottomOf(villageAlongPathDecorationEast, villageDeck)


    DECK_MultiplyByMultipleRules(villageAlongPathDecorationWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district6")])
    DECK_PutOnBottomOf(villageAlongPathDecorationWest, villageDeck)

    //Arches Over Path
    DECK_MultiplyByMultipleRules(villageOverPathDecorationCenter, [PlacementPreferenceCard("villageAcrossPath"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageOverPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationCenter, [PlacementPreferenceCard("villageAcrossPath"), ZoneFilterCard("villageCageZone")])
    DECK_PutOnBottomOf(villageAlongPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationNorth, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district1")])
    DECK_PutOnBottomOf(villageOverPathDecorationNorth, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationEast, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district2")])
    DECK_PutOnBottomOf(villageOverPathDecorationEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationSouth, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district3")])
    DECK_PutOnBottomOf(villageOverPathDecorationSouth, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationWest, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district4")])
    DECK_PutOnBottomOf(villageOverPathDecorationWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationNorthEast, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("districtNorthEast")])
    DECK_PutOnBottomOf(villageOverPathDecorationNorthEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationSouthWest, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("districtSouthWest")])
    DECK_PutOnBottomOf(villageOverPathDecorationSouthWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district5")])
    DECK_PutOnBottomOf(villageAlongPathDecorationEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district6")])
    DECK_PutOnBottomOf(villageAlongPathDecorationWest, villageDeck)

    //bespoke archways over path
    const archesOverPathNorthEast1 = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPathNorthEast1, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_close_to_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district5"), ZoneFilterCard("district5")])
    DECK_PutOnBottomOf(archesOverPathNorthEast1, villageDeck)

    const archesOverPathNorthEast2 = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPathNorthEast2, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_close_to_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district5"), ZoneFilterCard("district5")])
    DECK_PutOnBottomOf(archesOverPathNorthEast2, villageDeck)

    const midWayHouseEast = BuildableCard("smallHouse_LL4", 1)
    DECK_MultiplyByMultipleRules(midWayHouseEast, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), DistrictCard("district5"), PlacementPreferenceCard("example_build_from_district_path"), PlacementPreferenceCard("example_far_from_district_center"), PlacementPreferenceCard("placeInDirectionNorthEastWithWedgeBrush"), PlacementPreferenceCard("connectToPath"), ZoneFilterCard("district5")])
    DECK_PutOnBottomOf(midWayHouseEast, villageDeck)

    const archesOverPathSouthWest1 = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPathSouthWest1, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_close_to_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district6"), ZoneFilterCard("district6")])
    DECK_PutOnBottomOf(archesOverPathSouthWest1, villageDeck)

    const archesOverPathSouthWest2 = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPathSouthWest2, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_close_to_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district6"), ZoneFilterCard("district6")])
    DECK_PutOnBottomOf(archesOverPathSouthWest2, villageDeck)

    const midWayHouseWest = BuildableCard("smallHouse_LL4", 1)
    DECK_MultiplyByMultipleRules(midWayHouseWest, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), DistrictCard("district6"), PlacementPreferenceCard("example_build_from_district_path"), PlacementPreferenceCard("example_far_from_district_center"), PlacementPreferenceCard("placeInDirectionNorthWestWithWedgeBrush"), PlacementPreferenceCard("connectToPath"), ZoneFilterCard("district6")])
    DECK_PutOnBottomOf(midWayHouseWest, villageDeck)


    DECK_PutOnTopOf(EntityClearingCard("clearPiglinInvisibleSpawners"), villageDeck)
    DECK_PutOnTopOf(EntityClearingCard("clearPiglins"), villageDeck)

    const onboardingGenericMarker = BuildableCard("onboardingGenericMarker", 1)
    DECK_MultiplyByMultipleRules(onboardingGenericMarker, [ZoneFilterCard("villageCageZone"), PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START)])
    DECK_PutOnBottomOf(onboardingGenericMarker, villageDeck)

    return villageDeck
}

const FifthVillageDeck = () => {
    const villageDeck = DECK_Empty()

    //Central District + Zone
    const centralFountainZone = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(centralFountainZone, ZoneTagCard("villageDeadCenter"))

    const villageFountainNorthConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainNorthConnection, [ZoneTagCard("pathConnectionZoneInnerNorth"), PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush")])
    DECK_PutOnBottomOf(villageFountainNorthConnection, centralFountainZone)

    const villageFountainEastConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainEastConnection, [ZoneTagCard("pathConnectionZoneInnerEast"), PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush")])
    DECK_PutOnBottomOf(villageFountainEastConnection, centralFountainZone)

    const villageFountainSouthConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainSouthConnection, [ZoneTagCard("pathConnectionZoneInnerSouth"), PlacementPreferenceCard("placeInDirectionSouthWithWedgeBrush")])
    DECK_PutOnBottomOf(villageFountainSouthConnection, centralFountainZone)

    const villageFountainWestConnection = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(villageFountainWestConnection, [ZoneTagCard("pathConnectionZoneInnerWest"), PlacementPreferenceCard("placeInDirectionWestWithWedgeBrush")])
    DECK_PutOnBottomOf(villageFountainWestConnection, centralFountainZone)

    DECK_MultiplyBySingle(centralFountainZone, ZoneTagCard("villageRing1"))
    DECK_PutOnBottomOf(centralFountainZone, villageDeck)
    const cageLayer = LayerOfZonesCard("addLayerOfZones", 1)
    DECK_MultiplyByMultipleRules(cageLayer, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), ZoneTagCard("villageCageZone")])
    DECK_PutOnBottomOf(cageLayer, villageDeck)

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    // Add Districts

    //North District
    const districtNorth = DistrictCard("district1")
    DECK_MultiplyByMultipleRules(districtNorth, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush")])
    DECK_PutOnBottomOf(districtNorth, villageDeck)

    //East District
    const districtEast = DistrictCard("district2")
    DECK_MultiplyByMultipleRules(districtEast, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush")])
    DECK_PutOnBottomOf(districtEast, villageDeck)

    //South District
    const districtSouth = DistrictCard("district3")
    DECK_MultiplyByMultipleRules(districtSouth, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush")])
    DECK_PutOnBottomOf(districtSouth, villageDeck)

    //West District
    const districtWest = DistrictCard("district4")
    DECK_MultiplyByMultipleRules(districtWest, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush")])
    DECK_PutOnBottomOf(districtWest, villageDeck)

    //North East District
    const districtNorthEast = DistrictCard("districtNorthEast")
    DECK_MultiplyByMultipleRules(districtNorthEast, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionNorthEastWithWedgeBrush")])
    DECK_PutOnBottomOf(districtNorthEast, villageDeck)

    //South West District
    const districtSouthWest = DistrictCard("districtSouthWest")
    DECK_MultiplyByMultipleRules(districtSouthWest, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("placeInDirectionSouthWestWithWedgeBrush")])
    DECK_PutOnBottomOf(districtSouthWest, villageDeck)


    // Add Far Districts
    //Far East District
    // const farDistrictEast = DistrictCard("district5")
    // DECK_MultiplyByMultipleRules(farDistrictEast, [PlacementPreferenceCard("placeFarFromVillageStart"), PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush")])
    // DECK_PutOnBottomOf(farDistrictEast, villageDeck)

    //Far West District
    const farDistrictSouthWest = DistrictCard("district6")
    DECK_MultiplyByMultipleRules(farDistrictSouthWest, [PlacementPreferenceCard("placeFarFromVillageStart"), PlacementPreferenceCard("placeInDirectionSouthWestWithRectangleBrush")])
    DECK_PutOnBottomOf(farDistrictSouthWest, villageDeck)


    // Add District Zones
    // North
    const villageZoneNorth = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneNorth, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneNorth)
    DECK_MultiplyByMultipleRules(villageZoneNorth, [DistrictCard("district1"), ZoneTagCard("district1")])
    DECK_PutOnBottomOf(villageZoneNorth, villageDeck)

    const zoneExtensionNorth = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionNorth, [PlacementPreferenceCard("placeInDirectionNorthWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionNorth, [DistrictCard("district1"), ZoneTagCard("district1")])
    DECK_PutOnBottomOf(zoneExtensionNorth, villageDeck)

    // East
    const villageZoneEast = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneEast, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneEast)
    DECK_MultiplyByMultipleRules(villageZoneEast, [DistrictCard("district2"), ZoneTagCard("district2")])
    DECK_PutOnBottomOf(villageZoneEast, villageDeck)

    const zoneExtensionEast = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionEast, [PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionEast, [DistrictCard("district2"), ZoneTagCard("district2")])
    DECK_PutOnBottomOf(zoneExtensionEast, villageDeck)

    // South
    const villageZoneSouth = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneSouth, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneSouth)
    DECK_MultiplyByMultipleRules(villageZoneSouth, [DistrictCard("district3"), ZoneTagCard("district3")])
    DECK_PutOnBottomOf(villageZoneSouth, villageDeck)

    const zoneExtensionSouth = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionSouth, [PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionSouth, [DistrictCard("district3"), ZoneTagCard("district3")])
    DECK_PutOnBottomOf(zoneExtensionSouth, villageDeck)

    // West
    const villageZoneWest = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneWest, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneWest)
    DECK_MultiplyByMultipleRules(villageZoneWest, [DistrictCard("district4"), ZoneTagCard("district4")])
    DECK_PutOnBottomOf(villageZoneWest, villageDeck)

    const zoneExtensionWest = ZonesCard("addZone", 3)
    DECK_MultiplyByMultipleRules(zoneExtensionWest, [PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionWest, [DistrictCard("district4"), ZoneTagCard("district4")])
    DECK_PutOnBottomOf(zoneExtensionWest, villageDeck)

    //Districts we might use later
    const villageZoneNorthEast = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneNorthEast, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneNorthEast)
    DECK_MultiplyByMultipleRules(villageZoneNorthEast, [DistrictCard("districtNorthEast"), ZoneTagCard("districtNorthEast")])
    DECK_PutOnBottomOf(villageZoneNorthEast, villageDeck)

    const villageZoneSouthWest = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneSouthWest, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneSouthWest)
    DECK_MultiplyByMultipleRules(villageZoneSouthWest, [DistrictCard("districtSouthWest"), ZoneTagCard("districtSouthWest")])
    DECK_PutOnBottomOf(villageZoneSouthWest, villageDeck)

    // Far East
    const villageZoneFarEast = ZonesCard("addZone", 1)
    // DECK_MultiplyBySingle(villageZoneFarEast, ZoneTagCard("pathConnectionZone"))
    // DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneFarEast)
    // DECK_MultiplyByMultipleRules(villageZoneFarEast, [DistrictCard("district5"), ZoneTagCard("district5")])
    // DECK_PutOnBottomOf(villageZoneFarEast, villageDeck)

    // const zoneExtensionFarEast = ZonesCard("addZone", 36)
    // DECK_MultiplyByMultipleRules(zoneExtensionFarEast, [PlacementPreferenceCard("placeInDirectionEastWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    // DECK_MultiplyByMultipleRules(zoneExtensionFarEast, [DistrictCard("district5"), ZoneTagCard("district5")])
    // DECK_PutOnBottomOf(zoneExtensionFarEast, villageDeck)

    // Far West
    const villageZoneFarWest = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(villageZoneFarWest, ZoneTagCard("pathConnectionZone"))
    DECK_PutOnBottomOf(LayerOfZonesCard("addLayerOfZones", 1), villageZoneFarWest)
    DECK_MultiplyByMultipleRules(villageZoneFarWest, [DistrictCard("district6"), ZoneTagCard("district6")])
    DECK_PutOnBottomOf(villageZoneFarWest, villageDeck)

    const zoneExtensionFarWest = ZonesCard("addZone", 36)
    DECK_MultiplyByMultipleRules(zoneExtensionFarWest, [PlacementPreferenceCard("placeInDirectionSouthWestWithRectangleBrush"), PlacementPreferenceCard("closeToDistrictStart")])
    DECK_MultiplyByMultipleRules(zoneExtensionFarWest, [DistrictCard("district6"), ZoneTagCard("district6")])
    DECK_PutOnBottomOf(zoneExtensionFarWest, villageDeck)


    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    //Paths
    // Place inner paths, gaurentees they align with the village structure
    const innerNorthPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerNorthPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerNorth")]
    CreatePathRequestOnBottomOf("example_district_path", innerNorthPathStartRules, innerNorthPathEndRules, villageDeck)

    const innerEastPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerEastPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerEast")]
    CreatePathRequestOnBottomOf("example_district_path", innerEastPathStartRules, innerEastPathEndRules, villageDeck)

    const innerSouthPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerSouthPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerSouth")]
    CreatePathRequestOnBottomOf("example_district_path", innerSouthPathStartRules, innerSouthPathEndRules, villageDeck)

    const innerWestPathStartRules = [PlacementPreferenceCard("closeToDistrictStart"), ZoneFilterCard("villageDeadCenter")]
    const innerWestPathEndRules = [ZoneFilterCard("pathConnectionZoneInnerWest")]
    CreatePathRequestOnBottomOf("example_district_path", innerWestPathStartRules, innerWestPathEndRules, villageDeck)

    // //Place paths outwards

    const northPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerNorth")]
    const northPathEndRules = [ZoneFilterCard("district1"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", northPathStartRules, northPathEndRules, villageDeck)

    const eastPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerEast")]
    const eastPathEndRules = [ZoneFilterCard("district2"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", eastPathStartRules, eastPathEndRules, villageDeck)

    const southPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerSouth")]
    const southPathEndRules = [ZoneFilterCard("district3"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", southPathStartRules, southPathEndRules, villageDeck)

    const westPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerWest")]
    const westPathEndRules = [ZoneFilterCard("district4"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", westPathStartRules, westPathEndRules, villageDeck)

    // const farEastPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerEast")]
    // const farEastPathEndRules = [ZoneFilterCard("district5"), ZoneFilterCard("pathConnectionZone")]
    // CreatePathRequestOnBottomOf("example_district_path", farEastPathStartRules, farEastPathEndRules, villageDeck)

    const farWestPathStartRules = [ZoneFilterCard("pathConnectionZoneInnerWest")]
    const farWestPathEndRules = [ZoneFilterCard("district6"), ZoneFilterCard("pathConnectionZone")]
    CreatePathRequestOnBottomOf("example_district_path", farWestPathStartRules, farWestPathEndRules, villageDeck)

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    const comboVillageDrawDeck = DECK_Empty()

    const smallHouseDeck = BuildableCard("culture1HouseSmall", 5)
    const mediumHouseDeck = BuildableCard("culture1HouseMedium", 3)
    const largeHouseDeck = BuildableCard("culture1HouseLarge", 1)

    DECK_PutOnBottomOf(smallHouseDeck, comboVillageDrawDeck)
    DECK_PutOnBottomOf(mediumHouseDeck, comboVillageDrawDeck)

    _DeckShuffleVillager(comboVillageDrawDeck)

    //Divide the houses
    const villageHouseDeck = []
    let amountToDraw = 0
    let minAmount = 999
    let minIndex = 0
    for (let i = 0; i < 4; i++) {
        amountToDraw = _RandomIntFromIntervalVillager(1, 3)
        if (amountToDraw < minAmount) {
            minAmount = amountToDraw
            minIndex = i
        }
        villageHouseDeck[i] = DECK_DrawFromTop(comboVillageDrawDeck, amountToDraw)
    }

    //Add large house to least populated
    DECK_PutOnTopOf(largeHouseDeck, villageHouseDeck[minIndex])

    const comboVillageDeckNorth = villageHouseDeck[0]
    const comboVillageDeckEast = villageHouseDeck[1]
    const comboVillageDeckSouth = villageHouseDeck[2]
    const comboVillageDeckWest = villageHouseDeck[3]

    // const largeHouseEast = BuildableCard("culture1HouseLarge", 1)
    // DECK_MultiplyByMultipleRules(largeHouseEast, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), DistrictCard("district5"), PlacementPreferenceCard("example_build_from_district_path"), PlacementPreferenceCard("connectToPath"), ZoneFilterCard("district5")])
    // DECK_PutOnBottomOf(largeHouseEast, villageDeck)



    //Bench and Planter Along Path

    const comboVillagePathDecorationsAlongPathDeck = DECK_Empty()

    const decoVillagePathBench01 = BuildableCard("village_bench_01", 10)

    const decoVillagePathPlanter01 = BuildableCard("village_planter_01", 5)
    const decoVillagePathPlanter02 = BuildableCard("village_planter_02", 5)
    const decoVillagePathPlanter03 = BuildableCard("village_planter_03", 5)
    const decoVillagePathPlanter04 = BuildableCard("village_planter_04", 5)

    DECK_PutOnBottomOf(decoVillagePathBench01, comboVillagePathDecorationsAlongPathDeck)

    DECK_PutOnBottomOf(decoVillagePathPlanter01, comboVillagePathDecorationsAlongPathDeck)
    DECK_PutOnBottomOf(decoVillagePathPlanter02, comboVillagePathDecorationsAlongPathDeck)
    DECK_PutOnBottomOf(decoVillagePathPlanter03, comboVillagePathDecorationsAlongPathDeck)
    DECK_PutOnBottomOf(decoVillagePathPlanter04, comboVillagePathDecorationsAlongPathDeck)

    _DeckShuffleVillager(comboVillagePathDecorationsAlongPathDeck)

    const villageAlongPathDecorationCenter = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageAlongPathDecorationNorth = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationEast = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationSouth = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationWest = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageAlongPathDecorationNorthEast = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageAlongPathDecorationSouthWest = DECK_DrawFromTop(comboVillagePathDecorationsAlongPathDeck, _RandomIntFromIntervalVillager(1, 6))

    //Arches over Path
    const comboVillagePathDecorationsOverPathDeck = DECK_Empty()

    const decoVillagePathArch01 = BuildableCard("village_arch_01", 35)

    DECK_PutOnBottomOf(decoVillagePathArch01, comboVillagePathDecorationsOverPathDeck)

    const villageOverPathDecorationCenter = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageOverPathDecorationNorth = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationEast = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationSouth = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationWest = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))

    const villageOverPathDecorationNorthEast = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))
    const villageOverPathDecorationSouthWest = DECK_DrawFromTop(comboVillagePathDecorationsOverPathDeck, _RandomIntFromIntervalVillager(1, 6))

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    const villageRing1Fountain = BuildableCard("centerFountain")
    DECK_MultiplyByMultipleRules(villageRing1Fountain, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), ForceBuildingPlacementCard("forceBuildingPlacement"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageRing1Fountain, villageDeck)

    //North Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckNorth, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district1")])
    DECK_PutOnBottomOf(comboVillageDeckNorth, villageDeck)

    //East Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckEast, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district2")])
    DECK_PutOnBottomOf(comboVillageDeckEast, villageDeck)

    //South Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckSouth, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district3")])
    DECK_PutOnBottomOf(comboVillageDeckSouth, villageDeck)

    //West Houses
    DECK_MultiplyByMultipleRules(comboVillageDeckWest, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("connectToPath"), PlacementPreferenceCard("example_build_from_district_path"), DistrictCard("district4")])
    DECK_PutOnBottomOf(comboVillageDeckWest, villageDeck)

    // // Benches and Planters Along Path
    // Benches and Planters Along Path
    DECK_MultiplyByMultipleRules(villageAlongPathDecorationCenter, [PlacementPreferenceCard("villageAlongPath"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageAlongPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationCenter, [PlacementPreferenceCard("villageAlongPath"), ZoneFilterCard("villageCageZone")])
    DECK_PutOnBottomOf(villageAlongPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationNorth, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district1")])
    DECK_PutOnBottomOf(villageAlongPathDecorationNorth, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district2")])
    DECK_PutOnBottomOf(villageAlongPathDecorationEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationSouth, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district3")])
    DECK_PutOnBottomOf(villageAlongPathDecorationSouth, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district4")])
    DECK_PutOnBottomOf(villageAlongPathDecorationWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationNorthEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("districtNorthEast")])
    DECK_PutOnBottomOf(villageAlongPathDecorationNorthEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationSouthWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("districtSouthWest")])
    DECK_PutOnBottomOf(villageAlongPathDecorationSouthWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district5")])
    DECK_PutOnBottomOf(villageAlongPathDecorationEast, villageDeck)


    DECK_MultiplyByMultipleRules(villageAlongPathDecorationWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district6")])
    DECK_PutOnBottomOf(villageAlongPathDecorationWest, villageDeck)

    //Arches Over Path
    DECK_MultiplyByMultipleRules(villageOverPathDecorationCenter, [PlacementPreferenceCard("villageAcrossPath"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageOverPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationCenter, [PlacementPreferenceCard("villageAcrossPath"), ZoneFilterCard("villageCageZone")])
    DECK_PutOnBottomOf(villageAlongPathDecorationCenter, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationNorth, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district1")])
    DECK_PutOnBottomOf(villageOverPathDecorationNorth, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationEast, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district2")])
    DECK_PutOnBottomOf(villageOverPathDecorationEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationSouth, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district3")])
    DECK_PutOnBottomOf(villageOverPathDecorationSouth, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationWest, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district4")])
    DECK_PutOnBottomOf(villageOverPathDecorationWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationNorthEast, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("districtNorthEast")])
    DECK_PutOnBottomOf(villageOverPathDecorationNorthEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageOverPathDecorationSouthWest, [PlacementPreferenceCard("villageAcrossPath"), DistrictCard("districtSouthWest")])
    DECK_PutOnBottomOf(villageOverPathDecorationSouthWest, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationEast, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district5")])
    DECK_PutOnBottomOf(villageAlongPathDecorationEast, villageDeck)

    DECK_MultiplyByMultipleRules(villageAlongPathDecorationWest, [PlacementPreferenceCard("villageAlongPath"), DistrictCard("district6")])
    DECK_PutOnBottomOf(villageAlongPathDecorationWest, villageDeck)

    //bespoke archways over path
    // const archesOverPathNorthEast = BuildableCard("village_arch_01", 2)
    // DECK_MultiplyByMultipleRules(archesOverPathNorthEast, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district5"), ZoneFilterCard("district5")])
    // DECK_PutOnBottomOf(archesOverPathNorthEast, villageDeck)

    const archesOverPathSouthWest1 = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPathSouthWest1, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_close_to_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district6"), ZoneFilterCard("district6")])
    DECK_PutOnBottomOf(archesOverPathSouthWest1, villageDeck)

    const archesOverPathSouthWest2 = BuildableCard("village_arch_01", 1)
    DECK_MultiplyByMultipleRules(archesOverPathSouthWest2, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), PlacementPreferenceCard("example_close_to_district_center"), PlacementPreferenceCard("villageAcrossPath"), DistrictCard("district6"), ZoneFilterCard("district6")])
    DECK_PutOnBottomOf(archesOverPathSouthWest2, villageDeck)

    const midWayHouseWest = BuildableCard("smallHouse_LL4", 1)
    DECK_MultiplyByMultipleRules(midWayHouseWest, [PlacementPreferenceCard("ignoreZoneFilterForOverlappingZones"), DistrictCard("district6"), PlacementPreferenceCard("example_build_from_district_path"), PlacementPreferenceCard("example_far_from_district_center"), PlacementPreferenceCard("placeInDirectionSouthWestWithWedgeBrush"), PlacementPreferenceCard("connectToPath"), ZoneFilterCard("district6")])
    DECK_PutOnBottomOf(midWayHouseWest, villageDeck)

    DECK_PutOnTopOf(EntityClearingCard("clearPiglinInvisibleSpawners"), villageDeck)
    DECK_PutOnTopOf(EntityClearingCard("clearPiglins"), villageDeck)

    const onboardingGenericMarker = BuildableCard("onboardingGenericMarker", 1)
    DECK_MultiplyByMultipleRules(onboardingGenericMarker, [ZoneFilterCard("villageCageZone"), PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START)])
    DECK_PutOnBottomOf(onboardingGenericMarker, villageDeck)

    return villageDeck
}