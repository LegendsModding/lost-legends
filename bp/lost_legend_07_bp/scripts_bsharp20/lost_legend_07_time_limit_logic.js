// eslint-disable-next-line @typescript-eslint/no-unused-vars
const LL7_ONE_MINUTE_IN_SECONDS = 60

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const LL7_GLOBAL_TIMER_NAME = "lost_legend_07_global_timer"

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const LL7_STARTING_TIME = 5 * LL7_ONE_MINUTE_IN_SECONDS

const LL7_TIME_BONUS_TABLE = {
    vanguardA: {
        // eslint-disable-next-line @typescript-eslint/camelcase
        time_bonus: 2 * LL7_ONE_MINUTE_IN_SECONDS
    },
    frontlineA: {
        // eslint-disable-next-line @typescript-eslint/camelcase
        time_bonus: 3 * LL7_ONE_MINUTE_IN_SECONDS
    },
    small: {
        // eslint-disable-next-line @typescript-eslint/camelcase
        time_bonus: 5 * LL7_ONE_MINUTE_IN_SECONDS
    },
    medium: {
        // eslint-disable-next-line @typescript-eslint/camelcase
        time_bonus: 6 * LL7_ONE_MINUTE_IN_SECONDS
    },

    // Large-sized bases are reserved for the tutorial area
    large: {
        // eslint-disable-next-line @typescript-eslint/camelcase
        time_bonus: 5 * LL7_ONE_MINUTE_IN_SECONDS
    }
}

// This is iterated to hook snippets/listeners for the countdown times
const LL7_TIMER_COUNTDOWN_BAES = [
    {
        secondsLeft: 59,
        bae: "BAE_ll7_time_low"
    },
    {
        secondsLeft: 15 * LL7_ONE_MINUTE_IN_SECONDS,
        bae: "BAE_ll7_time_15"
    },
    {
        secondsLeft: 10 * LL7_ONE_MINUTE_IN_SECONDS,
        bae: "BAE_ll7_time_10"
    },
    {
        secondsLeft: 5 * LL7_ONE_MINUTE_IN_SECONDS,
        bae: "BAE_ll7_time_5"
    },
    {
        secondsLeft: 3 * LL7_ONE_MINUTE_IN_SECONDS,
        bae: "BAE_ll7_time_3"
    },
    {
        secondsLeft: 9,
        bae: "BAE_ui_ig_ll7_final_countdown_09"
    },
    {
        secondsLeft: 8,
        bae: "BAE_ui_ig_ll7_final_countdown_08"
    },
    {
        secondsLeft: 7,
        bae: "BAE_ui_ig_ll7_final_countdown_07"
    },
    {
        secondsLeft: 6,
        bae: "BAE_ui_ig_ll7_final_countdown_06"
    },
    {
        secondsLeft: 5,
        bae: "BAE_ui_ig_ll7_final_countdown_05"
    },
    {
        secondsLeft: 4,
        bae: "BAE_ui_ig_ll7_final_countdown_04"
    },
    {
        secondsLeft: 3,
        bae: "BAE_ui_ig_ll7_final_countdown_03"
    },
    {
        secondsLeft: 2,
        bae: "BAE_ui_ig_ll7_final_countdown_02"
    },
    {
        secondsLeft: 1,
        bae: "BAE_ui_ig_ll7_final_countdown_01"
    },
    {
        secondsLeft: 0,
        bae: "BAE_ui_ig_ll7_final_countdown_final"
    }
]
LL7_TIMER_COUNTDOWN_BAES.forEach((data, _index) => {
    SNIPPET_Timer("lost_legend_07_countdown_timer_check_" + data.secondsLeft, (_timeLeft, _payload) => {
        OUTPUT_SendGlobalEventToAll(data.bae, "Music")
        OUTPUT_FlashNamedTimer(LL7_GLOBAL_TIMER_NAME, 0.5)
    })
})

SNIPPET_InheritsFromGameMode("lost_legend_07", () => {
    LL7_TIMER_COUNTDOWN_BAES.forEach((data, _index) => {
        LISTENFOR_Timer({
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            snippet: "lost_legend_07_countdown_timer_check_" + data.secondsLeft,
            timerName: LL7_GLOBAL_TIMER_NAME,
            threshold: data.secondsLeft + 1
        })
    })
})

SNIPPET_InheritsFromGameMode("lost_legend_07", () => {
    LISTENFOR_PlayersReady({
        snippet: "lost_legend_07_pr_starting_time_limit",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    OUTPUT_SetGlobalVariable("gv_ll7_player_has_run_out_of_time", 0)
})

// When the first player connects, set the global timer for the legend
SNIPPET_PlayersReady("lost_legend_07_pr_starting_time_limit", (_entity) => {
    OUTPUT_SetNamedTimer(LL7_GLOBAL_TIMER_NAME, LL7_STARTING_TIME)
    OUTPUT_DisplayNamedTimer(LL7_GLOBAL_TIMER_NAME, true, true)

    LISTENFOR_Timer({
        snippet: "lost_legend_07_global_timer_exhausted",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        timerName: LL7_GLOBAL_TIMER_NAME,
        threshold: 0
    })

    LISTENFOR_VillageDestroyed({
        snippet: "lost_legend_07_base_destroyed",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    Once()
})

const _TimeExtension = (villageSize) => {
    const timeBonusData = LL7_TIME_BONUS_TABLE[villageSize]
    if (timeBonusData === undefined) {
        throw new Error("Village size not found for time bonus: " + villageSize)
    }

    const remainingLL7Time = QUERY_GetNamedTimerSecondsElapsed(LL7_GLOBAL_TIMER_NAME)

    const timeBonus = timeBonusData.time_bonus

    OUTPUT_SetNamedTimer(LL7_GLOBAL_TIMER_NAME, remainingLL7Time + timeBonus)
    OUTPUT_FlashNamedTimer(LL7_GLOBAL_TIMER_NAME, 5.0)

    const timeBonusMinutes = ~~(timeBonus / LL7_ONE_MINUTE_IN_SECONDS)
    const timeBonusSeconds = timeBonus % LL7_ONE_MINUTE_IN_SECONDS

    if (timeBonusMinutes > 0) {
        if (timeBonusSeconds <= 0) {
            OUTPUT_Announce("lost_legend_07_time_extension_minutes_" + villageSize, [timeBonusMinutes.toString()])
        } else {
            OUTPUT_Announce("lost_legend_07_time_extension_minutes_seconds_" + villageSize, [timeBonusMinutes.toString(), timeBonusSeconds.toString()])
        }
    } else {
        OUTPUT_Announce("lost_legend_07_time_extension_seconds_" + villageSize, [timeBonusSeconds.toString()])
    }

    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll7_timer_extended", "Music")
}

SNIPPET_LocalTimer("lost_legend_07_deferred_time_extension", (payload) => {
    if (!payload.string) {
        throw new Error("LL7 Time Extension was provided an invalid payload for a base size: " + payload.string)
    }

    _TimeExtension(payload.string)

    OUTPUT_ResumeNamedTimer(LL7_GLOBAL_TIMER_NAME)
})

SNIPPET_VillageDestroyed("lost_legend_07_base_destroyed", (villageId, _payload) => {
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

    // If we're an outpost or a large (eg: starting) base, immediately give the bonus message. If we're not,
    // then add a bit of delay time as the NIS will space things out.
    const shouldGiveImmediateTimeExtension = IsOutpost(villageSize) || IsLarge(villageSize) || IsVanguard(villageSize)
    if (shouldGiveImmediateTimeExtension) {
        _TimeExtension(villageSize)
    } else {
        OUTPUT_PauseNamedTimer(LL7_GLOBAL_TIMER_NAME)
        LISTENFOR_LocalTimer({
            snippet: "lost_legend_07_deferred_time_extension",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            waitTime: 5,
            payloadString: villageSize
        })
    }
})

const _Defeat = () => {
    // BBI-TODO: (dsavage) Return early if the player has won the game

    if (QUERY_GetGlobalVariable("gv_ll7_player_has_run_out_of_time") !== 0) {
        return
    }
    OUTPUT_SetGlobalVariable("gv_ll7_player_has_run_out_of_time", 1)

    OUTPUT_SetInvulnerable(GetPlayers(), true)

    LISTENFOR_LocalTimer({
        snippet: "lost_legend_07_player_runs_out_of_time",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })

    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll7_lose", "Music")

    OUTPUT_Announce("lost_legend_07_fail", [])
}

// If this timer is exhausted, the match is over and the player(s) have lost
SNIPPET_Timer("lost_legend_07_global_timer_exhausted", (_timeLeft, _payload) => {
    _Defeat()
})

SNIPPET_LocalTimer("lost_legend_07_player_runs_out_of_time", (_payload) => {
    OUTPUT_EndMatch("piglin_team")
})
