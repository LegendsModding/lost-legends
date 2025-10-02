
const _RandomIntFromIntervalVillager = (min, max) => {
    return RandomIntFromIntervalGroup(min, max, RANDOM_GROUP_VILLAGER)
}

const _DeckShuffleVillager = (deck) => {
    DECK_ShuffleGroup(deck, RANDOM_GROUP_VILLAGER)
}

const VillageDeckO = () => {
    const villageDeck = DECK_Empty()

    //Central District
    const centralFountainZone = ZonesCard("addZone", 1)
    DECK_MultiplyBySingle(centralFountainZone, ZoneTagCard("villageDeadCenter"))

    DECK_MultiplyBySingle(centralFountainZone, ZoneTagCard("villageRing1"))
    DECK_PutOnBottomOf(centralFountainZone, villageDeck)

    const villageRing1Fountain = BuildableCard("centerFountain")
    DECK_MultiplyByMultipleRules(villageRing1Fountain, [PlacementPreferenceCard(PLACEMENT_CLOSE_TO_VILLAGE_START), ForceBuildingPlacementCard("forceBuildingPlacement"), ZoneFilterCard("villageRing1")])
    DECK_PutOnBottomOf(villageRing1Fountain, villageDeck)

    return villageDeck
}
