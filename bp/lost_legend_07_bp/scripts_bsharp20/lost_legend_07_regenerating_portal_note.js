SNIPPET_InheritsFromGameMode("lost_legend_07", () => {
    LISTENFOR_HealthChanged({
        snippet: "lost_legend_07_portal_health_changed",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["ll07_regen_portal"],
        normalizedThreshold: 0.9,
        triggerMode: HEALTH_TRIGGER_MODE.CROSS,
        direction: HEALTH_DIRECTION.DAMAGE
    })
})

SNIPPET_HealthChanged("lost_legend_07_portal_health_changed", (_entity, _currentHealth, _previousHealth, _payload) => {
    OUTPUT_Announce("lost_legend_07_regenerating_portal", [])

    Once()
})
