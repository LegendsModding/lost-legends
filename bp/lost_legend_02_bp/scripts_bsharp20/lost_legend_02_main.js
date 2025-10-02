const GV_LG2_GAME_STATE_TRACKER = "gv_lg2_game_state_tracker"
const VICTORY_GAME_STATE_VALUE_LG2 = 1
const DEFEAT_GAME_STATE_VALUE_LG2 = 2
const GV_LG2_VILLAGES_DESTROYED = "lg2_villages_destroyed"
const GV_LG2_TIMER = "gv_lg2_timer"

const lg2Val = {
    lapisGivenPerChest: 200,
    cinematic: {
        loading: "loading",
        llOpening: "ll02_c01"
    },
    chosenCombination: "gv_lg2_possible_combination_index",
    possibleCombinations: {
        [0]: {
            [BASE_SIZE_SMALL]: {
                [FACTION_NAME_ATTACK]: lost_legend_02[RWRD_CREEPERS],
                [FACTION_NAME_DEFEND]: lost_legend_02[RWRD_ZOMBIES],
                [FACTION_NAME_OBSTACLE]: lost_legend_02[RWRD_SKELETONS]
            },
            [BASE_SIZE_MEDIUM]: {
                [FACTION_NAME_ATTACK]: lost_legend_02[RWRD_MOSSY],
                [FACTION_NAME_DEFEND]: lost_legend_02[RWRD_GRINDSTONE],
                [FACTION_NAME_OBSTACLE]: lost_legend_02[RWRD_FALLEN_WARRIOR]
            },
            [BASE_SIZE_LARGE]: {
                [FACTION_NAME_ATTACK]: lost_legend_02[RWRD_SHIELD],
                [FACTION_NAME_DEFEND]: lost_legend_02[RWRD_SNIPER],
                [FACTION_NAME_OBSTACLE]: lost_legend_02[RWRD_CARRIER]
            }
        }
    }
}

const timerConfig = {
    totalTime: 60*60,
    timeToAttemptBoss: 30*60,
    flashTime: 10,
    timeAnnouncement45: 45*60,
    timeAnnouncement20: 20*60,
    timeAnnouncement10: 10*60,
    timeAnnouncement5: 5*60,
    timeAnnouncementsSeconds: 60
}

const _SetStarterResources = () => {
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "wood", 1000, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "stone", 1000, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "unlock_spawner_golemwood", 1, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "unlock_spawner_golemstone", 1, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "emerald", 200, false)
}

SNIPPET_InheritsFromGameMode("lost_legend_02", () => {
    OUTPUT_SetGlobalVariable(lg2Val.chosenCombination, Math.random(0, Object.keys(lg2Val.possibleCombinations).length - 1))
    for (const horde of FACTION_PIGLINS_ALL) {
        LISTENFOR_VillageGenerated({
            snippet: "vg_lg2_spawn",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            factionName: horde
        })
    }
    LISTENFOR_VillageGenerated({
        snippet: "vg_lg2_villager_villages",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        factionName: CULTURE_NAME_VILLAGERS
    })
    LISTENFOR_PlayersReady({
        snippet: "pr_lg2_lost_legend_02_starts",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    LISTENFOR_PlayerConnected({
        snippet: "pc_load_lost_legend_2",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })
})

SNIPPET_PlayerConnected("pc_load_lost_legend_2", (_playerEntity, _isReconnecting, _payload) => {
    OUTPUT_UpdateHUDVisibility("hud_compass", true)
    const gameState = QUERY_GetGlobalVariable(GV_LG2_GAME_STATE_TRACKER)
    if (gameState === VICTORY_GAME_STATE_VALUE_LG2) {
        LISTENFOR_PlayersReady({
            snippet: "pr_legend_players_ready_victory",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT
        })
    } else if (gameState === DEFEAT_GAME_STATE_VALUE_LG2) {
        LISTENFOR_PlayersReady({
            snippet: "pr_legend_players_ready_defeat",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT
        })
    }
})

SNIPPET_PlayersReady("pr_legend_players_ready_victory", (_entity) => {
    _victory()
    Once()
})

SNIPPET_PlayersReady("pr_legend_players_ready_defeat", (_entity) => {
    OUTPUT_Announce("timer_announcement_end", [])
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll2_lose", "Music")
    OUTPUT_SetInvulnerable(GetPlayers(), true)
    OUTPUT_SetInvulnerable(QUERY_GetEntitiesWithTags("boss"), true)
    LISTENFOR_LocalTimer({
        snippet: "lt_lg2_fail",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
    Once()
})

SNIPPET_PlayersReady("pr_lg2_lost_legend_02_starts", (_payload) => {
    OUTPUT_SetGlobalVariable(GV_DISABLE_HOSTS, 1)
    _SetStarterResources()
    LISTENFOR_CinematicFinished({
        snippet: "cf_lg2_boss_dead",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: defendVal.cinematic.bossDead
    })

    OUTPUT_SetGlobalVariable("gv_timer_music_threshold", 60)

    LISTENFOR_PlayerConnected({
        snippet: "pc_lg2_lost_legend_02_reconnects",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })
    Once()
})

SNIPPET_PlayerConnected("pc_lg2_lost_legend_02_reconnects", (_payload) => {
    const timerThreshold = QUERY_GetGlobalVariable("gv_timer_music_threshold")
    switch (timerThreshold) {
        case 60:
            OUTPUT_SendGlobalEventToAll("BAE_ll02_saved_game_load", "Music")
            break
        case 5:
            OUTPUT_SendGlobalEventToAll("BAE_ll02_saved_game_load_last_5_minutes", "Music")
            break
    }
})

SNIPPET_CinematicFinished("cf_lg2_intro_nis_played", (_payload) => {
    const friendlyVillages = FILTER_ByFactionName(QUERY_GetAllAliveVillages(), [CULTURE_NAME_VILLAGERS])
    ForEachEntities(friendlyVillages, (village) => {
        const villageId = QUERY_GetVillageIDFromEntity(village)
        OUTPUT_SetVillageRespawnPointsEnabled(villageId, true)
    })
    LISTENFOR_LocalTimer({
        snippet: "lt_leg2_intro_message_buffer",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 2
    })
})

SNIPPET_LocalTimer("lt_leg2_intro_message_buffer", () => {
    OUTPUT_Announce("lost_legend_02_intro", [])
    _playLegend2GenericTimeStinger()
    LISTENFOR_LocalTimer({
        snippet: "lt_timer_display",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 15
    })
})

SNIPPET_LocalTimer("lt_timer_display", (_payload) => {
    OUTPUT_SetNamedTimer("LL2countdownTimer", timerConfig.totalTime)
    OUTPUT_DisplayNamedTimer("LL2countdownTimer", true, true)
    LISTENFOR_Timer({
        snippet: "t_timer_45",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: timerConfig.timeAnnouncement45,
        timerName: "LL2countdownTimer"
    })
    LISTENFOR_Timer({
        snippet: "t_timer_boss",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: timerConfig.timeToAttemptBoss,
        timerName: "LL2countdownTimer"
    })
    LISTENFOR_Timer({
        snippet: "t_timer_20",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: timerConfig.timeAnnouncement20,
        timerName: "LL2countdownTimer"
    })
    LISTENFOR_Timer({
        snippet: "t_timer_10",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: timerConfig.timeAnnouncement10,
        timerName: "LL2countdownTimer"
    })
    LISTENFOR_Timer({
        snippet: "t_timer_5",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: timerConfig.timeAnnouncement5,
        timerName: "LL2countdownTimer"
    })
    LISTENFOR_Timer({
        snippet: "t_timer_last_minute",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: timerConfig.timeAnnouncementsSeconds,
        timerName: "LL2countdownTimer"
    })
    LISTENFOR_Timer({
        snippet: "t_timer_flash",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: timerConfig.flashTime,
        timerName: "LL2countdownTimer"
    })
    LISTENFOR_Timer({
        snippet: "t_timer_end",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        threshold: 0,
        timerName: "LL2countdownTimer"
    })
    _FinalSecondsAudio()
})

const _FinalSecondsAudio = () => {
    for (let i = 1; i <= 10; i++) {
        LISTENFOR_Timer({
            snippet: "t_timer_final_seconds",
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            threshold: i,
            timerName: "LL2countdownTimer"
        })
    }
}
SNIPPET_Timer("t_timer_final_seconds", (timeLeft) => {
    if (timeLeft > 1) {
        OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll2_final_countdown_0" + String(Math.floor(timeLeft) - 1), "Music")
    } else {
        OUTPUT_SendGlobalEventToAll("BAE_ui_ig_ll2_final_countdown_final", "Music")
    }
})

SNIPPET_Timer("t_timer_45", (timeLeft) => {
    const timeLeftInt = Math.floor(timeLeft)
    OUTPUT_Announce("timer_announcement_minutes", String(timeLeftInt / 60))
    _playLegend2GenericTimeStinger()
    Once()
})
SNIPPET_Timer("t_timer_boss", (timeLeft) => {
    const timeLeftInt = Math.floor(timeLeft)
    OUTPUT_Announce("timer_announcement_attempt_boss", String(timeLeftInt / 60))
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll2_time_30", "Music")
    Once()
})
SNIPPET_Timer("t_timer_20", (timeLeft) => {
    const timeLeftInt = Math.floor(timeLeft)
    OUTPUT_Announce("timer_announcement_minutes", String(timeLeftInt / 60))
    _playLegend2GenericTimeStinger()
    Once()
})
SNIPPET_Timer("t_timer_10", (timeLeft) => {
    const timeLeftInt = Math.floor(timeLeft)
    OUTPUT_Announce("timer_announcement_minutes_low", String(timeLeftInt / 60))
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll2_time_10", "Music")
    Once()
})
SNIPPET_Timer("t_timer_5", (timeLeft) => {
    const timeLeftInt = Math.floor(timeLeft)
    OUTPUT_Announce("timer_announcement_minutes_low", String(timeLeftInt / 60))
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll2_time_5", "Music")
    OUTPUT_SetGlobalVariable("gv_timer_music_threshold", 5)
    Once()
})
SNIPPET_Timer("t_timer_last_minute", (timeLeft) => {
    const timeLeftInt = Math.floor(timeLeft)
    OUTPUT_Announce("timer_announcement_seconds", String(timeLeftInt))
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll2_time_1", "Music")
    Once()
})
SNIPPET_Timer("t_timer_flash", () => {
    OUTPUT_FlashNamedTimer("LL2countdownTimer", 10)
})
SNIPPET_Timer("t_timer_end", (timeLeft) => {
    // timer has reached the total time, which means defeat
    OUTPUT_Announce("timer_announcement_end", [])
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll2_lose", "Music")
    OUTPUT_SetInvulnerable(GetPlayers(), true)
    OUTPUT_SetInvulnerable(QUERY_GetEntitiesWithTags("boss"), true)
    OUTPUT_SetGlobalVariable(GV_LG2_GAME_STATE_TRACKER, DEFEAT_GAME_STATE_VALUE_LG2)
    // insert defeat logic here
    LISTENFOR_LocalTimer({
        snippet: "lt_lg2_fail",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 10
    })
    Once()
})
SNIPPET_LocalTimer("lt_lg2_fail", (_payload) => {
    OUTPUT_EndMatch("piglin_team")
})

SNIPPET_VillageGenerated("vg_lg2_villager_villages", (villageId, _payload) => {
    OUTPUT_SetFastTravelEnabled(villageId, true)
    Logi("Enabling Fast Travel")

    LISTENFOR_BuildingComplete({
        snippet: "bc_ll2_respawn_point",
        ownerVillageId: villageId,
        includeTags: [TAG_VILLAGE_FOUNTAIN],
        villageId: villageId
    })

    LISTENFOR_VillageFinishedBuilding({
        snippet: "vfb_lg2_village_built",
        ownerVillageId: villageId,
        villageId: villageId
    })
})

SNIPPET_BuildingComplete("bc_ll2_respawn_point", (_eg, payload) => {
    const villageId = payload.ownerVillageId
    OUTPUT_SetVillageRespawnPointsEnabled(villageId, false)
})

SNIPPET_VillageFinishedBuilding("vfb_lg2_village_built", (villageId, _payload) => {
    _LG2SetupVillageChest(villageId)
})

const _LG2SetupVillageChest = (villageId) => {
    const chest = GetEntitiesWithTagsAndVillage(["village_treasure_chest_interact"], villageId)
    OUTPUT_AddVisualState(chest, "closed_chest")
    OUTPUT_SetInteractionState(chest, true)
    LISTENFOR_PlayerInteracted({
        snippet: "pi_lg2_village_chest_interacted",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["village_treasure_chest_interact"]
    })
}
SNIPPET_PlayerInteracted("pi_lg2_village_chest_interacted", (_playerEntity, interactedEntity, _payload) => {
    OUTPUT_AddVisualState(interactedEntity, "open_chest")
    OUTPUT_SetInteractionState(interactedEntity, false)
    OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, "emerald", lg2Val.lapisGivenPerChest, false)
    OUTPUT_Announce("lost_legend_02_chest_open", String(lg2Val.lapisGivenPerChest))
})

SNIPPET_VillageGenerated("vg_lg2_spawn", (villageId, _payload) => {
    const comboIndex = QUERY_GetGlobalVariable(lg2Val.chosenCombination)
    const faction = QUERY_GetFactionNameFromVillageID(villageId)
    const size = QUERY_GetFactionSizeFromVillageID(villageId)
    if (size === BASE_SIZE_OUTPOST) {
        LISTENFOR_VillageFinishedBuilding({
            snippet: "vfb_lg2_outpost_built",
            ownerVillageId: villageId,
            villageId: villageId
        })
    } else if (size !== BASE_SIZE_BOSS) {
        const reward = lg2Val.possibleCombinations[comboIndex][size][faction]
        if (reward.cagedMobArchetype !== "" && reward.cagedMobArchetype !== undefined && reward.cagedMobAmount >= 1 && reward.cagedMobAmount !== undefined) {
            SetupMobCages(villageId, "mob_alliance_mob_cage", reward.cagedMobArchetype, reward.cagedMobAmount)
            const villageEntity = GetVillageEntityFromID(villageId)
            OUTPUT_MapSetKeyValue(villageEntity, MAP_KEY.PRISONER, reward.cagedMobArchetype)
        }
        LISTENFOR_VillageDestroyed({
            snippet: "vd_lg2_destroyportals",
            ownerVillageId: villageId,
            villageId: villageId,
            despawned: false
        })
    }
})
SNIPPET_VillageFinishedBuilding("vfb_lg2_outpost_built", (villageId, _payload) => {
    LISTENFOR_PlayerEnteredVillage({
        snippet: "pev_play_l2_opening_nis",
        ownerVillageId: villageId,
        villageId: villageId,
        threshold: 1
    })
    Once()
})

SNIPPET_PlayerEnteredVillage("pev_play_l2_opening_nis", (villageId) => {
    OUTPUT_TriggerCinematic(lg2Val.cinematic.loading, [])
    LISTENFOR_CinematicFinished({
        snippet: "cf_lg2_loading",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: lg2Val.cinematic.loading
    })
    Once()
})

SNIPPET_CinematicFinished("cf_lg2_loading", () => {
    Logi("===================================TRIGGERING CINEMATIC===================================")
    const mobCage = RandomEntity(QUERY_GetEntitiesWithTags("ll2_nis_cage"))
    const cinestage = RandomEntity(QUERY_GetEntitiesWithTags(["cine","stage"]))
    OUTPUT_TriggerCinematic(lg2Val.cinematic.llOpening, [cinestage, mobCage])

    LISTENFOR_CinematicFinished({
        snippet: "cf_lg2_intro_nis_played",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: lg2Val.cinematic.llOpening
    })
    Once()
})

SNIPPET_CinematicFinished("cf_lg2_boss_dead", () => {
    OUTPUT_SetGlobalVariable(GV_LG2_GAME_STATE_TRACKER, VICTORY_GAME_STATE_VALUE_LG2)
    _victory()
})

SNIPPET_VillageDestroyed("vd_lg2_destroyportals", (villageId, _payload) => {
    Logi("=-=-=-=-=-=-=- AN OBJECTIVE BASE HAS BEEN DESTROYED =-=-=-=-=--=-=-")
    const villageEntity = GetVillageEntityFromID(villageId)
    const comboIndex = QUERY_GetGlobalVariable(lg2Val.chosenCombination)
    const faction = QUERY_GetFactionNameFromVillageID(villageId)
    const size = QUERY_GetFactionSizeFromVillageID(villageId)
    const reward = lg2Val.possibleCombinations[comboIndex][size][faction]
    if (reward.resources.length > 0) {
        reward.resources.forEach((res) => {
            if (res !== "") {
                Logi("###  reward.resources.forEach ###")
                OUTPUT_AddOrRemoveTeamResource(TEAM_BLUE, res.resName, res.amount, false)
            }
        })
    }
    if (reward.tickets.length > 0) {
        reward.tickets.forEach((ticket) => {
            if (ticket !== "") {
                Logi("###  reward.tickets.forEach ###")
                OUTPUT_ApplyTicketModifierToTeam(TEAM_BLUE, ticket, 1)
            }
        })
    }
    if (reward.allies.length > 0) {
        let player = EMPTY_ENTITY_GROUP
        player = GetClosestPlayer(villageEntity)
        if (!HasEntities(player)) {
            player = RandomEntity(QUERY_GetAlivePlayers())
        }
        reward.allies.forEach((ally) => {
            if (ally !== "") {
                Logi("###  reward.ally.forEach ###")
                const spawnedAlly = OUTPUT_SpawnEntitiesAt(player, ally, 1)
                if (HasEntities(spawnedAlly)) {
                    OUTPUT_SetTeam(spawnedAlly, TEAM_BLUE)
                }
            }
        })
    }
    if (reward.towers.length > 0) {
    }
    OUTPUT_Announce(reward.hudMessage, [])
})

const _victory = () => {
    OUTPUT_TelemetryCreateServerEvent("cm_success_event", false)
    OUTPUT_TelemetryRecordEvent()
    OUTPUT_Announce("lost_legend_02_victory", [])
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll2_win", "Music")
    OUTPUT_SetInvulnerable(GetPlayers(), true)
    LISTENFOR_LocalTimer({
        snippet: "lt_lg2_reward_announce",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 20
    })
}
SNIPPET_LocalTimer("lt_lg2_reward_announce", (_payload) => {
    OUTPUT_EndMatch("team_two")
})

//audio stinger functions
const _playLegend2GenericTimeStinger = () => {
    OUTPUT_SendGlobalEventToAll("BAE_mus_stinger_ll2_time_generic", "Music")
}