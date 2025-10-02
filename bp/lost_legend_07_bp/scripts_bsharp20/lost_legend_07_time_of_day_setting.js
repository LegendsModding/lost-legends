// When LL07 starts, lock the time to midnight darksun
SNIPPET_InheritsFromGameMode("lost_legend_07", () => {
    OUTPUT_SetTimeOfDay(0.3)
    OUTPUT_SetSkyState(SKY_STATE_SUN_MOON)
    OUTPUT_RemoveAmbienceTimeOfDayOverride()
    OUTPUT_LockDayNightCycle(true)
})
