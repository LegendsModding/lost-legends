const WorldGenDefinition = {
    base: null,
    modify: (filterManager) => {
        filterManager.AppendFilter(["LL4", "center"], 1)
        filterManager.AppendFilter(["LL4", "first_village"], 1)
        filterManager.AppendFilter(["LL4", "second_village"], 1)
        filterManager.AppendFilter(["LL4", "third_village"], 1)
        filterManager.AppendFilter(["LL4", "fourth_village"], 1)
        filterManager.AppendFilter(["LL4", "fifth_village"], 1)
        filterManager.AppendFilter(["LL4", "piglin_portal"], 1)
        filterManager.AppendFilter(["LL4", "grasslands"], 1)
        filterManager.AppendFilter(["LL4", "poi_anchors"], 1)
        filterManager.AppendFilter(["LL4", "poi_firsts"], 1)
        filterManager.AppendFilter(["LL4", "poi_towers"], 1)
        filterManager.AppendFilter(["LL4", "drylands"], 2)
        filterManager.AppendFilter(["LL4", "frostlands"], 2)
        filterManager.AppendFilter(["LL4", "forest"], 2)
        filterManager.AppendFilter(["LL4", "jungle"], 2)
        filterManager.AppendFilter(["LL4", "mountain"], 2)
        filterManager.AppendFilter(["LL4", "badlands"], 2)
        filterManager.AppendFilter(["LL4", "wetlands"], 2)
    }
}

SNIPPET_InheritsFromGameMode("lost_legend_04", () => {
    SetWorldGenDefinition(WorldGenDefinition)
})
