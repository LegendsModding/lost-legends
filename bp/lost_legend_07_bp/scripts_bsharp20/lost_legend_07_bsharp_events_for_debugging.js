SNIPPET_InheritsFromGameMode("lost_legend_07", () => {
    LISTENFOR_ExternalEvent({
        snippet: "lost_legend_07_set_timer_to_one_hour",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        eventName: "ll7_one_hour"
    })

    LISTENFOR_ExternalEvent({
        snippet: "lost_legend_07_set_timer_to_five_hours",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        eventName: "ll7_five_hours"
    })

    LISTENFOR_ExternalEvent({
        snippet: "lost_legend_07_set_timer_to_one_minute",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        eventName: "ll7_one_minute"
    })

    LISTENFOR_ExternalEvent({
        snippet: "lost_legend_07_set_timer_to_fifteen_seconds",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        eventName: "ll7_fifteen_seconds"
    })
})

SNIPPET_ExternalEvent("lost_legend_07_set_timer_to_fifteen_seconds", (_variant, _payload) => {
    // BBI-HACK: (dsavage) assume that this is set in the global scope
    // eslint-disable-next-line no-undef
    const timerName = LL7_GLOBAL_TIMER_NAME

    OUTPUT_SetNamedTimer(timerName, 15)
})

SNIPPET_ExternalEvent("lost_legend_07_set_timer_to_one_minute", (_variant, _payload) => {
    // BBI-HACK: (dsavage) assume that this is set in the global scope
    // eslint-disable-next-line no-undef
    const timerName = LL7_GLOBAL_TIMER_NAME

    OUTPUT_SetNamedTimer(timerName, 1 * 60)
})

SNIPPET_ExternalEvent("lost_legend_07_set_timer_to_one_hour", (_variant, _payload) => {
    // BBI-HACK: (dsavage) assume that this is set in the global scope
    // eslint-disable-next-line no-undef
    const timerName = LL7_GLOBAL_TIMER_NAME

    OUTPUT_SetNamedTimer(timerName, 60 * 60)
})

SNIPPET_ExternalEvent("lost_legend_07_set_timer_to_five_hours", (_variant, _payload) => {
    // BBI-HACK: (dsavage) assume that this is set in the global scope
    // eslint-disable-next-line no-undef
    const timerName = LL7_GLOBAL_TIMER_NAME

    OUTPUT_SetNamedTimer(timerName, 60 * 60 * 5)
})

