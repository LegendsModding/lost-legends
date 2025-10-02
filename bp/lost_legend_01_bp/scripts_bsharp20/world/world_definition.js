const WorldGenDefinition = {
    base: null,
    modify: (filterManager) => {
        filterManager.AppendFilter(["leg_1", "center"], 1)
        filterManager.AppendFilter(["leg_1", "center_village"], 1)
        filterManager.AppendFilter(["leg_1", "wetlands"], 1)
        filterManager.AppendFilter(["leg_1", "grasslands"], 1)
        filterManager.AppendFilter(["leg_1", "jungle"], 1)
        filterManager.AppendFilter(["leg_1", "brokenlands"], 1)
        filterManager.AppendFilter(["leg_1", "mountains"], 1)
        filterManager.AppendFilter(["leg_1", "forest"], 1)
        filterManager.AppendFilter(["leg_1", "frostlands"], 1)
        filterManager.AppendFilter(["leg_1", "piglin_bases"], 1)
    }
}

SNIPPET_InheritsFromGameMode("lost_legend_01", () => {
    SetWorldGenDefinition(WorldGenDefinition)
})
