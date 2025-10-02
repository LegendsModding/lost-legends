
const _RandomIntFromIntervalVillager = (min, max) => {
    return RandomIntFromIntervalGroup(min, max, RANDOM_GROUP_VILLAGER)
}

const _DeckShuffleVillager = (deck) => {
    DECK_ShuffleGroup(deck, RANDOM_GROUP_VILLAGER)
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const VillageDeckO = () => {
    const villageDeck = DECK_Empty()

    //Central District
    const centralFountainZone = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(centralFountainZone, ZoneTagCard("villageDeadCenter"))

    DECK_MultiplyBySingle(centralFountainZone, ZoneTagCard("villageRing1"))
    DECK_PutOnBottomOf(centralFountainZone, villageDeck)

    const villageRing1Fountain = BuildableCard("centerFountain")
    DECK_MultiplyByMultipleRules(villageRing1Fountain, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), ForceBuildingPlacementCard("forceBuildingPlacement"), ZoneFilterCard("villageRing1")])
    DECK_MultiplyBySingle(villageRing1Fountain, PlacementPreferenceCard("facingNorth"))
    DECK_PutOnBottomOf(villageRing1Fountain, villageDeck)

    DECK_PutOnTopOf(EntityClearingCard("clearPiglinInvisibleSpawners"), villageDeck)
    DECK_PutOnTopOf(EntityClearingCard("clearPiglins"), villageDeck)

    const onboardingGenericMarker = BuildableCard("onboardingGenericMarker", 1)
    DECK_MultiplyByMultipleRules(onboardingGenericMarker, [ZoneFilterCard("villageCageZone"), PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START)])
    DECK_PutOnBottomOf(onboardingGenericMarker, villageDeck)

    return villageDeck
}
