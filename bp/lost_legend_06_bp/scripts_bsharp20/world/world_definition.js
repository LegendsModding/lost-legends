const WorldGenDefinition = {
    base: null,
    modify: (filterManager) => {
        filterManager.AppendFilter(["lg0", "center"], 1)
        filterManager.AppendFilter(["lg0", "wellOfFate"], 1)
        filterManager.AppendFilter(["lg0", "jungle_01"], 1)

        //filterManager.AppendFilter(["lg2", "outer_biome"], 1)

        // Piglin bases
        filterManager.AppendFilter(["lg3", "piglin_start_base"], 1)
        filterManager.AppendFilter(["lg3", "piglin_second_base"], 1)
        filterManager.AppendFilter(["lg3", "piglin_third_base"], 1)
        //filterManager.AppendFilter(["lg3", "piglin_second_base"], 6)
    }
}

SNIPPET_InheritsFromGameMode("lost_legend_06", () => {
    SetWorldGenDefinition(WorldGenDefinition)
})
