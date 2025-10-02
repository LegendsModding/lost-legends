// Do not spawn any overworld mounts for LL07.
// The tiger is all you get!
SNIPPET_InheritsFromGameMode("lost_legend_07", () => {
    SetMountWorldSpawnerState(false)
})
