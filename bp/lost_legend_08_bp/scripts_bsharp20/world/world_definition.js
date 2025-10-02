const WorldGenDefinition = {
    base: null,
    modify: (filterManager) => {
        // Manditory Below
        filterManager.AppendFilter(["lg8", "center"], 1)
        // Manditory Above
        filterManager.AppendFilter(["lg8", "colosseum"], 1)
    }
}

SNIPPET_InheritsFromGameMode("lost_legend_08", () => {
    SetWorldGenDefinition(WorldGenDefinition)
})
