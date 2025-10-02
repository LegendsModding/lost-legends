const LL7_CAP_BONUS_TABLE = {
    vanguardA: {
        // eslint-disable-next-line @typescript-eslint/camelcase
        mob_cap_bonus: 2,
        // eslint-disable-next-line @typescript-eslint/camelcase
        lapis_bonus: 2
    },
    frontlineA: {
        // eslint-disable-next-line @typescript-eslint/camelcase
        mob_cap_bonus: 5,
        // eslint-disable-next-line @typescript-eslint/camelcase
        lapis_bonus: 10
    },
    small: {
        // eslint-disable-next-line @typescript-eslint/camelcase
        mob_cap_bonus: 10,
        // eslint-disable-next-line @typescript-eslint/camelcase
        lapis_bonus: 10
    },
    medium: {
        // eslint-disable-next-line @typescript-eslint/camelcase
        mob_cap_bonus: 15,
        // eslint-disable-next-line @typescript-eslint/camelcase
        lapis_bonus: 15
    },

    // Large-sized bases are reserved for the tutorial area
    large: {
        // eslint-disable-next-line @typescript-eslint/camelcase
        mob_cap_bonus: 2,
        // eslint-disable-next-line @typescript-eslint/camelcase
        lapis_bonus: 1
    }
}

SNIPPET_InheritsFromGameMode("lost_legend_07", () => {
    LISTENFOR_PlayersReady({
        snippet: "lost_legend_07_pr_check_for_base_destruction",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })
})

// When the first player connects, hook in logic for increasing the resource cap
SNIPPET_PlayersReady("lost_legend_07_pr_check_for_base_destruction", (_entity) => {
    LISTENFOR_VillageDestroyed({
        snippet: "lost_legend_07_base_destroyed_new_resources",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    Once()
})

// When a Piglin base is destroyed, increase the emerald cap
SNIPPET_VillageDestroyed("lost_legend_07_base_destroyed_new_resources", (villageId, _payload) => {
    // BBI-TODO: (dsavage) Return early if the player has won the game

    if (QUERY_GetGlobalVariable("gv_ll7_player_has_run_out_of_time") !== 0) {
        return
    }

    // If the destroyed village isn't on the Piglin team, early exit
    const villageEntity = GetVillageEntityFromID(villageId)
    const villageTeam = QUERY_GetTeamName(villageEntity)
    if (villageTeam !== TEAM_ORANGE) {
        return
    }

    const villageSize = QUERY_GetFactionSizeFromVillageID(villageId)
    if (villageSize === "<ERROR>") {
        throw new Error("Invalid LL7 destroyed village ID: " + villageId)
    } else if (villageSize === "ERROR_SIZE") {
        throw new Error("Invalid LL7 destroyed village size for ID: " + villageId)
    }

    const villageBonusData = LL7_CAP_BONUS_TABLE[villageSize]
    if (villageBonusData === undefined) {
        throw new Error("Invalid LL7 destroyed village ID " + villageId + " has unrecognized size: " + villageSize)
    }

    const allPlayers = QUERY_GetAllPlayers()
    const randomPlayer = FILTER_RandomCount(allPlayers, 1)

    const maxNumberOfLapis = QUERY_GetResourceMax(randomPlayer, "emerald")

    OUTPUT_SetResourceCap(randomPlayer, "emerald", maxNumberOfLapis + villageBonusData.lapis_bonus)
    OUTPUT_ApplyTicketModifierToTeam(TEAM_BLUE, TICKET_SPAWN, villageBonusData.mob_cap_bonus)

    OUTPUT_SetEmphasizedHUDItem("emerald", true)
    OUTPUT_SetEmphasizedHUDItem("hud_spawner_bar_flames", true)
    LISTENFOR_LocalTimer({
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 8,
        snippet: "lost_legend_07_dismiss_cap_increase_emphasis"
    })
})

SNIPPET_LocalTimer("lost_legend_07_dismiss_cap_increase_emphasis", (_payload) => {
    OUTPUT_SetEmphasizedHUDItem("emerald", false)
    OUTPUT_SetEmphasizedHUDItem("hud_spawner_bar_flames", false)
})
