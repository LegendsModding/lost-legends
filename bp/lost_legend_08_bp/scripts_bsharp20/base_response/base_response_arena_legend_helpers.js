const _MakeArenaBase = (villageId) => {
    const baseDeck = DECK_Empty()

    //Center zone for barracks
    const center = ZonesCard("addZone", 1)
    DECK_MultiplyByMultipleRules(center, [ZoneTagCard("CenterArea"), ZoneHeightChangeCard("6DownRelativeToCentre"), PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START)])

    const ring0 = LayerOfZonesCard("addLayerOfZones", 1)
    DECK_MultiplyByMultipleRules(ring0, [ZoneTagCard("Ring0"), ZoneHeightChangeCard("5DownRelativeToCentre")])

    const ring1 = LayerOfZonesCard("addLayerOfZones", 1)
    DECK_MultiplyByMultipleRules(ring1, [ZoneTagCard("Ring1"), ZoneHeightChangeCard("4DownRelativeToCentre")])

    const ring2 = LayerOfZonesCard("addLayerOfZones", 1)
    DECK_MultiplyByMultipleRules(ring2, [ZoneTagCard("Ring2"), ZoneHeightChangeCard("3DownRelativeToCentre")])

    const ring3 = LayerOfZonesCard("addLayerOfZones", 1)
    DECK_MultiplyByMultipleRules(ring3, [ZoneTagCard("Ring3"), ZoneHeightChangeCard("2DownRelativeToCentre")])

    const ring4 = LayerOfZonesCard("addLayerOfZones", 2)
    DECK_MultiplyByMultipleRules(ring4, [ZoneTagCard("Ring4"), ZoneHeightChangeCard("24Height")])

    const ring5 = LayerOfZonesCard("addLayerOfZones", 1)
    DECK_MultiplyByMultipleRules(ring5, [ZoneTagCard("Ring5"), ZoneHeightChangeCard("28Height")])

    const terrainDeck = DECK_Empty()

    DECK_PutOnBottomOf(center, terrainDeck)
    DECK_PutOnBottomOf(ring0, terrainDeck)
    DECK_PutOnBottomOf(ring1, terrainDeck)
    DECK_PutOnBottomOf(ring2, terrainDeck)
    DECK_PutOnBottomOf(ring3, terrainDeck)

    DECK_MultiplyByMultipleRules(terrainDeck, [ZoneTagCard("InsideArena")])
    DECK_PutOnBottomOf(terrainDeck, baseDeck)

    const outerWall = WallsCard("wallNoTowersNoGates")
    DECK_MultiplyBySingle(outerWall, ZoneFilterCard("InsideArena"))
    // DECK_PutOnBottomOf(outerWall, baseDeck)

    DECK_PutOnBottomOf(ring4, baseDeck)
    DECK_PutOnBottomOf(ring5, baseDeck)

    //Weathering
    DECK_PutOnBottomOf(TerrainWeatheringCard("terrainWeathering"), baseDeck)

    //Structures Placement
    _CreateBuildableInDeck("StaticStoneGolemSpawner", 1, baseDeck, [ZoneFilterCard("Ring3"), PlacementPreferenceCard("placeInDirectionNorthWithWedgeBrush"), ForceBuildingPlacementCard("forceBuildingPlacement")])
    _CreateBuildableInDeck("StaticArrowGolemSpawner", 1, baseDeck, [ZoneFilterCard("Ring3"), PlacementPreferenceCard("placeInDirectionNorthEastWithWedgeBrush"), ForceBuildingPlacementCard("forceBuildingPlacement")])
    _CreateBuildableInDeck("StaticCavalryGolemSpawner", 1, baseDeck, [ZoneFilterCard("Ring3"), PlacementPreferenceCard("placeInDirectionEastWithWedgeBrush"), ForceBuildingPlacementCard("forceBuildingPlacement")])
    _CreateBuildableInDeck("StaticSupportGolemSpawner", 1, baseDeck, [ZoneFilterCard("Ring3"), PlacementPreferenceCard("placeInDirectionSouthEastWithWedgeBrush"), ForceBuildingPlacementCard("forceBuildingPlacement")])
    _CreateBuildableInDeck("StaticZombieSpawner", 1, baseDeck, [ZoneFilterCard("Ring3"), PlacementPreferenceCard("placeInDirectionSouthWithWedgeBrush"), ForceBuildingPlacementCard("forceBuildingPlacement")])
    _CreateBuildableInDeck("StaticSkeletonSpawner", 1, baseDeck, [ZoneFilterCard("Ring3"), PlacementPreferenceCard("placeInDirectionSouthWestWithWedgeBrush"), ForceBuildingPlacementCard("forceBuildingPlacement")])
    _CreateBuildableInDeck("StaticCreeperSpawner", 1, baseDeck, [ZoneFilterCard("Ring3"), PlacementPreferenceCard("placeInDirectionWestWithWedgeBrush"), ForceBuildingPlacementCard("forceBuildingPlacement")])

    _CreateBuildableInDeck("ExitChest", 1, baseDeck, [HeartCard(), ZoneFilterCard("CenterArea"), PlacementPreferenceCard("clearResourcesInZone"), PlacementPreferenceCard("placeCloseToVillageStart"), PlacementPreferenceCard("placeInDirectionSouthWithRectangleBrush15"), ForceBuildingPlacementCard("forceBuildingPlacement"), TagCard("donotattack")])
    _CreateBuildableInDeck("cine_ll08_stage01", 1, baseDeck, [ZoneFilterCard("Ring0"), PlacementPreferenceCard("clearResourcesInZone"), PlacementPreferenceCard("placeFarFromVillageStart"), PlacementPreferenceCard("facingNorth"), TagCard("PlayerStart"), PlacementPreferenceCard("placeInDirectionWestWithRectangleBrush15"), ForceBuildingPlacementCard("forceBuildingPlacement")])
    _CreateBuildableInDeck("CombatChest", 1, baseDeck, [HeartCard(), ZoneFilterCard("Ring1"), PlacementPreferenceCard("clearResourcesInZone"), PlacementPreferenceCard("placeCloseToVillageStart"), PlacementPreferenceCard("placeInDirectionNorthWithWedgeBrush"), ForceBuildingPlacementCard("forceBuildingPlacement")])
    _CreateBuildableInDeck("DefenseChest", 1, baseDeck, [HeartCard(), ZoneFilterCard("Ring1"), PlacementPreferenceCard("clearResourcesInZone"), PlacementPreferenceCard("placeCloseToVillageStart"), PlacementPreferenceCard("LL8placeInDirectionEastSouthEastWithWedgeBrush"), ForceBuildingPlacementCard("forceBuildingPlacement")])
    _CreateBuildableInDeck("UtilityChest", 1, baseDeck, [HeartCard(), ZoneFilterCard("Ring1"), PlacementPreferenceCard("clearResourcesInZone"), PlacementPreferenceCard("placeCloseToVillageStart"), PlacementPreferenceCard("LL8placeInDirectionWestSouthWestWithWedgeBrush"), ForceBuildingPlacementCard("forceBuildingPlacement")])
    _CreateBuildableInDeck("piglinRallyingPoint", 5, baseDeck, [ZoneFilterCard("Ring1"), PlacementPreferenceCard("clearResourcesInZone"), PlacementPreferenceCard(PLACEMENT_RANDOM), PlacementPreferenceCard("placeWithoutSpacing"), TagCard("NextWaveTarget"), ForceBuildingPlacementCard("forceBuildingPlacement")])

    /* eslint-disable prettier/prettier */
    // North tower
    _CreateBuildableInDeck("pigThrowerTower", 1, baseDeck, [
        ZoneFilterCard("Ring4"), TagCard("donotattack"), ForceBuildingPlacementCard("forceBuildingPlacement"),
        PlacementPreferenceCard("clearResourcesInZone"), PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("LL8placeInDirectionNorthWithWedgeBrush"), PlacementPreferenceCard("facingNorth")])
    // North boss position
    _CreateBuildableInDeck("piglinRallyingPoint", 1, baseDeck, [
        ZoneFilterCard("Ring4"), TagCard("donotattack"), ForceBuildingPlacementCard("forceBuildingPlacement"), TagCard("northtower"),
        PlacementPreferenceCard("placeWithoutSpacing"), PlacementPreferenceCard("clearResourcesInZone"), PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("LL8placeInDirectionNorthWithWedgeBrush"), PlacementPreferenceCard("facingNorth")])
        
    // South east tower
    _CreateBuildableInDeck("pigThrowerTower2", 1, baseDeck, [
        ZoneFilterCard("Ring4"), TagCard("donotattack"), ForceBuildingPlacementCard("forceBuildingPlacement"),
        PlacementPreferenceCard("clearResourcesInZone"), PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("LL8placeInDirectionEastSouthEastWithWedgeBrush"), PlacementPreferenceCard("facingNorth")])
    // South east boss position
    _CreateBuildableInDeck("piglinRallyingPoint", 1, baseDeck, [
        ZoneFilterCard("Ring4"), TagCard("southeasttower"), TagCard("donotattack"), ForceBuildingPlacementCard("forceBuildingPlacement"),
        PlacementPreferenceCard("placeWithoutSpacing"), PlacementPreferenceCard("clearResourcesInZone"), PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("LL8placeInDirectionEastSouthEastWithWedgeBrush"), PlacementPreferenceCard("facingNorth")])

    // South west tower
    _CreateBuildableInDeck("pigThrowerTower3", 1, baseDeck, [
        ZoneFilterCard("Ring4"), TagCard("donotattack"), ForceBuildingPlacementCard("forceBuildingPlacement"),
        PlacementPreferenceCard("clearResourcesInZone"), PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("LL8placeInDirectionWestSouthWestWithWedgeBrush"), PlacementPreferenceCard("facingNorth")])
    // South west boss position
    _CreateBuildableInDeck("piglinRallyingPoint", 1, baseDeck, [
        ZoneFilterCard("Ring4"), TagCard("southwesttower"), TagCard("donotattack"), ForceBuildingPlacementCard("forceBuildingPlacement"),
        PlacementPreferenceCard("placeWithoutSpacing"), PlacementPreferenceCard("clearResourcesInZone"), PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), PlacementPreferenceCard("LL8placeInDirectionWestSouthWestWithWedgeBrush"), PlacementPreferenceCard("facingNorth")])
    /* eslint-enable prettier/prettier */

    return baseDeck
}

//INVULNERABILITY FOR STRUCTURES
const SetBuildingInvulnerable = (entity, isInvulnerable) => {
    if (isInvulnerable) {
        OUTPUT_AddVisualState(entity, "invuln_effect")
    } else {
        OUTPUT_RemoveVisualState(entity, "invuln_effect")
    }
}

const AddFinishButton = () => {
    const exitChest = QUERY_GetEntitiesWithTagFilter(["exit_chest"], [])
    SetBuildingInvulnerable(exitChest, false)
    OUTPUT_SetInteractionState(exitChest, true)
}
