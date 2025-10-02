const WorldGenDefinition = {
    base: null,
    modify: (filterManager) => {
        filterManager.AppendFilter(["leg_5", "center"], 1)
        filterManager.AppendFilter(["leg_5", "jungle"], 1)
        filterManager.AppendFilter(["leg_5", "mountains"], 1)
        filterManager.AppendFilter(["leg_5", "drylands"], 1)
        filterManager.AppendFilter(["leg_5", "forest"], 1)
        //filterManager.AppendFilter(["leg_5", "piglin_outpost"], 1)
        filterManager.AppendFilter(["leg_5", "piglin_bases"], 1)
    }
}

SNIPPET_InheritsFromGameMode("lost_legend_05", () => {
    SetWorldGenDefinition(WorldGenDefinition)
})
