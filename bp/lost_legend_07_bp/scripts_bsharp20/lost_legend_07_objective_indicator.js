SNIPPET_InheritsFromGameMode("lost_legend_07", () => {
    LISTENFOR_VillageDestroyed({
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        snippet: "lost_legend_07_update_objective"
    })

    LISTENFOR_NonPopCappedEntityDestroyed({
        snippet: "lost_legend_07_player_death",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["player"],
        despawned: false
    })
})

SNIPPET_VillageDestroyed("lost_legend_07_update_objective", (villageId, _payload) => {
    // Only update this message when a large-sized base gets destroyed
    const villageSize = QUERY_GetFactionSizeFromVillageID(villageId)
    if (!IsSmallOrGreater(villageSize)) {
        return
    }

    // If we've defeated the starting area, show a tutorialesque-message isntead of the "remaining" one
    if (IsLargeOrGreater(villageSize)) {
        LISTENFOR_LocalTimer({
            snippet: "lost_legend_07_show_objective_after_intro_message",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            waitTime: 30
        })

        OUTPUT_Announce("lost_legend_07_intro_message", [])
        return
    }

    OUTPUT_AnnounceInterrupt(ONBOARDING_MESSAGE_PRIORITY)
    const numberOfAlivePortalVillages = GetAliveVillages([FACTION_NAME_OBSTACLE, FACTION_NAME_ATTACK, FACTION_NAME_DEFEND], BASE_SIZE_ALL_PORTALS)
    if (numberOfAlivePortalVillages.length > 1) {
        OUTPUT_Announce("lost_legend_07_remaining_piglin_portals", [numberOfAlivePortalVillages.length.toString()])
    } else if (numberOfAlivePortalVillages.length === 1) {
        OUTPUT_Announce("lost_legend_07_remaining_piglin_portals_single", [numberOfAlivePortalVillages.length.toString()])
    }
})

SNIPPET_LocalTimer("lost_legend_07_show_objective_after_intro_message", () => {
    OUTPUT_AnnounceInterrupt(ONBOARDING_MESSAGE_PRIORITY)
    const numberOfAlivePortalVillages = GetAliveVillages([FACTION_NAME_OBSTACLE, FACTION_NAME_ATTACK, FACTION_NAME_DEFEND], BASE_SIZE_ALL_PORTALS)
    if (numberOfAlivePortalVillages.length > 1) {
        OUTPUT_Announce("lost_legend_07_remaining_piglin_portals", [numberOfAlivePortalVillages.length.toString()])
    } else if (numberOfAlivePortalVillages.length === 1) {
        OUTPUT_Announce("lost_legend_07_remaining_piglin_portals_single", [numberOfAlivePortalVillages.length.toString()])
    }

    Once()
})

// In the event that the player dies, we update the objective indicator with an extra note.
SNIPPET_NonPopCappedEntityDestroyed("lost_legend_07_player_death", (_player, _payload) => {
    OUTPUT_AnnounceInterrupt(ONBOARDING_MESSAGE_PRIORITY)
    const numberOfAlivePortalVillages = GetAliveVillages([FACTION_NAME_OBSTACLE, FACTION_NAME_ATTACK, FACTION_NAME_DEFEND], BASE_SIZE_ALL_PORTALS)
    if (numberOfAlivePortalVillages.length > 1) {
        OUTPUT_Announce("lost_legend_07_remaining_piglin_portals_after_death", [numberOfAlivePortalVillages.length.toString()])
    } else if (numberOfAlivePortalVillages.length === 1) {
        OUTPUT_Announce("lost_legend_07_remaining_piglin_portals_after_death_single", [numberOfAlivePortalVillages.length.toString()])
    }
})
