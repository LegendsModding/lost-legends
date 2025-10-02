const WorldGenDefinition = {
    base: null,
    modify: (filterManager) => {
        filterManager.AppendFilter(["lg0", "center"], 1)
        filterManager.AppendFilter(["lg0", "grasslands"], 1)

        // Tutorial-esque base
        filterManager.AppendFilter(["lg0", "piglin_defend_large"], 1)

        filterManager.AppendFilter(["lg0", "piglin_defend_vanguard"], 1)
        filterManager.AppendFilter(["lg0", "piglin_horderunners_vanguard"], 1)
        filterManager.AppendFilter(["lg0", "piglin_obstacle_vanguard"], 1)

        //filterManager.AppendFilter(["lg0", "wellOfFate"], 1)
        // filterManager.AppendFilter(["lg0", "brokenlands"], 2)
        filterManager.AppendFilter(["lg0", "forest"], 4)
        // filterManager.AppendFilter(["lg0", "frostlands"], 2)
        filterManager.AppendFilter(["lg0", "wetlands"], 4)
        //filterManager.AppendFilter(["lg0", "jungle"], 2)
        // filterManager.AppendFilter(["lg0", "mountains"], 2)
        // filterManager.AppendFilter(["lg0", "drylands"], 2)
        //filterManager.AppendFilter(["lg0", "village_01"], 1)
        filterManager.AppendFilter(["lg0", "piglin_obstacle_small"], 1)
        //filterManager.AppendFilter(["lg0", "village_02"], 1)
        filterManager.AppendFilter(["lg0", "piglin_defend_small"], 1)
        filterManager.AppendFilter(["lg0", "piglin_defend_medium"], 1)
        //filterManager.AppendFilter(["lg0", "village_03"], 1)
        filterManager.AppendFilter(["lg0", "piglin_horderunners_small"], 1)
        filterManager.AppendFilter(["lg0", "piglin_obstacle_medium"], 1)
        //filterManager.AppendFilter(["lg0", "village_04"], 1)
        filterManager.AppendFilter(["lg0", "piglin_obstacle_large"], 1)
        //filterManager.AppendFilter(["lg0", "village_05"], 1)
        filterManager.AppendFilter(["lg0", "piglin_horderunners_medium"], 1)
        filterManager.AppendFilter(["lg0", "piglin_horderunners_large"], 1)
    }
}

SNIPPET_InheritsFromGameMode("lost_legend_07", () => {
    SetWorldGenDefinition(WorldGenDefinition)
})
