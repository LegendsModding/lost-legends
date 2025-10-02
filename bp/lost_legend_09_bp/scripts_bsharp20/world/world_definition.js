const WorldGenDefinition = {
    base: null,
    modify: (filterManager) => {

        filterManager.AppendFilter(["lg9", "center"], 1)
        // filterManager.AppendFilter(["lg9", "outer_biome"], 1)
        filterManager.AppendFilter(["lg9", "frostlands"], 1)
        filterManager.AppendFilter(["lg9", "piglin_base"], 1)
        filterManager.AppendFilter(["lg9", "fountain_village"], 1)

    }
}

SNIPPET_InheritsFromGameMode("lost_legend_09", () => {
    SetWorldGenDefinition(WorldGenDefinition)
})
