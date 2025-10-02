const challenge1WorldGenDefinition = {
    base: null,
    modify: (filterManager) => {
        filterManager.AppendFilter(["lg2", "center"], 1)
        filterManager.AppendFilter(["lg2", "wellOfFate"], 1)
        filterManager.AppendFilter(["lg2", "outer_biome"], 1)
        filterManager.AppendFilter(["lg2", "outer_biome_2"], 1)
        filterManager.AppendFilter(["lg2", "outer_biome_3"], 1)
        filterManager.AppendFilter(["lg2", "outer_biome_4"], 1)
        filterManager.AppendFilter(["lg2", "piglin_bases_defend_boss"], 1)
        filterManager.AppendFilter(["lg2", "piglin_bases_defend_large"], 1)
        filterManager.AppendFilter(["lg2", "piglin_bases_obstacle_large"], 1)
        filterManager.AppendFilter(["lg2", "piglin_bases_attack_large"], 1)
        filterManager.AppendFilter(["lg2", "piglin_bases_defend_medium"], 1)
        filterManager.AppendFilter(["lg2", "piglin_bases_attack_medium"], 1)
        filterManager.AppendFilter(["lg2", "piglin_bases_obstacle_medium"], 1)
        filterManager.AppendFilter(["lg2", "piglin_bases_defend_small"], 1)
        filterManager.AppendFilter(["lg2", "piglin_bases_obstacle_small"], 1)
        filterManager.AppendFilter(["lg2", "piglin_bases_attack_small"], 1)
        filterManager.AppendFilter(["lg2", "invasionBaseSlotLg2"], 1)
        filterManager.AppendFilter(["lg2", "village1"], 1)
        filterManager.AppendFilter(["lg2", "village2"], 1)
        filterManager.AppendFilter(["lg2", "village3"], 1)
        filterManager.AppendFilter(["lg2", "village4"], 1)
    }
}

SNIPPET_InheritsFromGameMode("lost_legend_02", () => {
    SetWorldGenDefinition(challenge1WorldGenDefinition)
})
