const WorldGenDefinition = {
    base: null,
    modify: (filterManager) => {
        filterManager.AppendFilter(["lg3", "center"], 1)
        filterManager.AppendFilter(["lg3", "grasslands"], 1)
        filterManager.AppendFilter(["lg3", "center_village"], 1)
        filterManager.AppendFilter(["lg3", "wetlands"], 1)
        filterManager.AppendFilter(["lg3", "jungle"], 1)
        filterManager.AppendFilter(["lg3", "brokenlands"], 1)
        //filterManager.AppendFilter(["lg3", "mountains"], 1)
        //filterManager.AppendFilter(["lg3", "forest"], 1)
        filterManager.AppendFilter(["lg3", "frostlands"], 1)
        filterManager.AppendFilter(["lg3", "piglin_start_base"], 1)
        filterManager.AppendFilter(["lg3", "piglin_bases_obstacle"], 1)
        filterManager.AppendFilter(["lg3", "piglin_bases_attack"], 1)
        filterManager.AppendFilter(["lg3", "piglin_bases_defend"], 1)
    }
}

SNIPPET_InheritsFromGameMode("lost_legend_03", () => {
    SetWorldGenDefinition(WorldGenDefinition)
})
