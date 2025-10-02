const STAT_TYPES = {
    BUFF: "BUFF",
    RESOURCE: "RESOURCE",
    TICKET: "TICKET",
    RESOURCE_AND_TICKET: "RESOURCE_AND_TICKET",
    CUSTOM: "CUSTOM",
    DO_NOTHING: "DO_NOTHING"
}

const BUFF_APPLICATION_TYPE = {
    JUST_PLAYER: "JUST_PLAYER",
    JUST_PLAYER_AND_MOUNT: "JUST_PLAYER_AND_MOUNT",
    ALL_CURRENT_UNITS: "ALL_CURRENT_UNITS",
    ALL_NEW_AND_OLD_UNITS: "ALL_NEW_AND_OLD_UNITS",
    PLAYER_AND_ALL_CURRENT_UNITS: "PLAYER_AND_ALL_CURRENT_UNITS",
    APPLY_TO_ALL_ENEMIES: "APPLY_TO_ALL_ENEMIES"
}

/* eslint-disable prettier/prettier */
const LostLegendStats = {
    "speed_level_player": {
        resource: "speed_level_player",
        displayName: "lost_legend_08.buff.speed_level_player.name",
        description: "lost_legend_08.buff.speed_level_player.description",
        maxLevel: 10,
        startingLevel: 0,
        statType: STAT_TYPES.BUFF,
        buff: {
            name: "badger:buff_speed_level",
            stacking: true,
            applicationType: BUFF_APPLICATION_TYPE.JUST_PLAYER_AND_MOUNT
        }
    },
    "resistance_player": {
        resource: "resistance_player",
        displayName: "lost_legend_08.buff.resistance_player.name",
        description: "lost_legend_08.buff.resistance_player.description",
        maxLevel: 10,
        startingLevel: 0,
        statType: STAT_TYPES.BUFF,
        buff: {
            name: "badger:buff_resistance",
            stacking: false,
            applicationType: BUFF_APPLICATION_TYPE.JUST_PLAYER
        }
    },
    "max_health_player": {
        resource: "max_health_player",
        displayName: "lost_legend_08.buff.max_health_player.name",
        description: "lost_legend_08.buff.max_health_player.description",
        maxLevel: 10,
        startingLevel: 0,
        statType: STAT_TYPES.BUFF,
        buff: {
            name: "badger:buff_max_health",
            stacking: true,
            applicationType: BUFF_APPLICATION_TYPE.JUST_PLAYER
        }
    },
    "damage_level_player": {
        resource: "damage_level_player",
        displayName: "lost_legend_08.buff.damage_level_player.name",
        description: "lost_legend_08.buff.damage_level_player.description",
        maxLevel: -1,
        startingLevel: 0,
        statType: STAT_TYPES.BUFF,
        buff: {
            name: "badger:buff_damage_level",
            stacking: true,
            applicationType: BUFF_APPLICATION_TYPE.JUST_PLAYER
        }
    },
    "damage_level_unit": {
        resource: "damage_level_unit",
        displayName: "lost_legend_08.buff.damage_level_unit.name",
        description: "lost_legend_08.buff.damage_level_unit.description",
        maxLevel: -1,
        startingLevel: 0,
        get poolSizeMultiplier() {
            const playerMobs = QUERY_GetEntitiesWithTags(["mob", "luredirect"])
            if (QUERY_GetEntitiesCount(playerMobs) > 25) {
                return 1
            }
            return 0
        },
        statType: STAT_TYPES.BUFF,
        buff: {
            name: "badger:buff_damage_level_mob_existing",
            stacking: true,
            applicationType: BUFF_APPLICATION_TYPE.ALL_CURRENT_UNITS
        }
    },
    "damage_level_unit_all": {
        resource: "damage_level_unit_all",
        displayName: "lost_legend_08.buff.damage_level_unit_all.name",
        description: "lost_legend_08.buff.damage_level_unit_all.description",
        maxLevel: -1,
        startingLevel: 0,
        statType: STAT_TYPES.BUFF,
        buff: {
            name: "badger:buff_damage_level_mob_perm",
            stacking: true,
            applicationType: BUFF_APPLICATION_TYPE.ALL_NEW_AND_OLD_UNITS
        }
    },
    "arrow_tower": {
        resource: "arrow_tower",
        displayName: "lost_legend_08.buff.arrow_tower.name",
        description: "lost_legend_08.buff.arrow_tower.description",
        maxLevel: 50,
        startingLevel: 0,
        statType: STAT_TYPES.RESOURCE,
        resourceToGrant: "arrow_tower_resource",
        resourceAmount: 5
    },
    "spawn_cap": {
        resource: "spawn_cap",
        displayName: "lost_legend_08.buff.spawn_cap.name",
        description: "lost_legend_08.buff.spawn_cap.description",
        maxLevel: (100 - 20) / 5, // Drop until cap of 100 (player starts with default spawn cap of 20)
        startingLevel: 0,
        statType: STAT_TYPES.RESOURCE_AND_TICKET,
        ticketToGrant: TICKET_SPAWN,
        ticketAmount: 5,
        resourceToGrant: "lure_cap",
        resourceAmount: 5
    },
    "extra_life": {
        resource: "extra_life",
        displayName: "lost_legend_08.buff.extra_life.name",
        description: "lost_legend_08.buff.extra_life.description",
        maxLevel: 10,
        startingLevel: 0,
        get poolSizeMultiplier() {
            const currentLives = QUERY_GetGlobalVariable(GV_LL8_CURRENT_LIVES)
            if (currentLives >= StartingLives) {
                return 0
            }
            if (currentLives === 1) {
                return 1.2
            }
            return 0.5
        },
        statType: STAT_TYPES.CUSTOM,
        customLogic: (_teamId, _previousAmount, _currentAmount) => {
            const currentLives = IncrementGlobal(GV_LL8_CURRENT_LIVES)
            OUTPUT_SetLivesCounter(currentLives, TEAM_BLUE, true)
            OUTPUT_FlashLivesCounter(TEAM_BLUE, 6)
            OUTPUT_SendGlobalEventToAll("BAE_ll8_livecounter_increase", "Music")
        }
    },
    "health_regen_player": {
        resource: "health_regen_player",
        displayName: "lost_legend_08.buff.health_regen_player.name",
        description: "lost_legend_08.buff.health_regen_player.description",
        maxLevel: 10,
        startingLevel: 0,
        statType: STAT_TYPES.BUFF,
        buff: {
            name: "badger:buff_health_regen",
            stacking: false,
            applicationType: BUFF_APPLICATION_TYPE.JUST_PLAYER
        }
    },
    "thorns_damage_player": {
        resource: "thorns_damage_player",
        displayName: "lost_legend_08.buff.thorns_damage_player.name",
        get description() {
            if (QUERY_GetTeamResource(TEAM_BLUE, "thorns_damage_player") <= 0) {
                return "lost_legend_08.buff.thorns_damage_player.description"
            }
            return "lost_legend_08.buff.thorns_damage_player.description_more"
        },
        maxLevel: 10,
        startingLevel: 0,
        statType: STAT_TYPES.DO_NOTHING // This buff's behaviour is hard-coded and handled in custom snippet hc_player_taken_damage_legend_stats
    },
    "life_leech_player": {
        resource: "life_leech_player",
        displayName: "lost_legend_08.buff.life_leech_player.name",
        description: "lost_legend_08.buff.life_leech_player.description",
        maxLevel: 10,
        startingLevel: 0,
        statType: STAT_TYPES.DO_NOTHING // This buff's behaviour is hard-coded and handled in custom snippet ed_piglin_died_stat_system_settings
    },
    "knockback_aoe_player": {
        resource: "knockback_aoe_player",
        displayName: "lost_legend_08.buff.knockback_aoe_player.name",
        get description() {
            if (QUERY_GetTeamResource(TEAM_BLUE, "knockback_aoe_player") <= 0) {
                return "lost_legend_08.buff.knockback_aoe_player.description"
            }
            return "lost_legend_08.buff.knockback_aoe_player.description_more"
        },
        maxLevel: 5,
        startingLevel: 0,
        statType: STAT_TYPES.BUFF,
        buff: {
            name: "badger:buff_knockback_aoe",
            stacking: false,
            applicationType: BUFF_APPLICATION_TYPE.JUST_PLAYER
        }
    }
}

////////////////////////////////////////////////////
/////////////       CUSTOM CODE       //////////////
////////////////////////////////////////////////////

SNIPPET_InheritsFromGameMode("lost_legend_08", () => {
    LISTENFOR_PlayersReady({
        snippet: "pr_load_ll_stat_system_settings",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT
    })

    LISTENFOR_VillageGenerated({
        snippet: "vg_arena_base_generated_stat_system_settings",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        factionName: FACTION_NAME_DBB
    })
})

SNIPPET_VillageGenerated("vg_arena_base_generated_stat_system_settings", (villageId, _payload) => {
    LISTENFOR_PopCappedEntityDestroyed({
        snippet: "ed_piglin_died_stat_system_settings",
        includeTags: ["piglin"],
        excludeTags: [],
        despawned: false,
        ownerVillageId: villageId,
        destroyerTeamName: TEAM_BLUE
    })
    Once()
})

SNIPPET_PlayersReady("pr_load_ll_stat_system_settings", () => {
    LISTENFOR_HealthChanged({
        snippet: "hc_player_taken_damage_legend_stats",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        includeTags: ["player"],
        excludeTags: [],
        direction: HEALTH_DIRECTION.DAMAGE
    })
    Once()
})

const thornsDamagePlayerBuffs = [
    "no_buff",
    "thorns_aoe_01",
    "thorns_aoe_02",
    "thorns_aoe_03",
    "thorns_aoe_04",
    "thorns_aoe_05",
    "thorns_aoe_06",
    "thorns_aoe_07",
    "thorns_aoe_08",
    "thorns_aoe_09",
    "thorns_aoe_10"
]

SNIPPET_HealthChanged("hc_player_taken_damage_legend_stats", (playerEntity, currentHealth, previousHealth, _payload) => {
    if (previousHealth - currentHealth < 0.5) {
        return
    }
    // This is where the magic of the "thorns" type buffs happens
    // Hard-coded resource names 😢
    const thornsDamageResource = QUERY_GetResource(playerEntity, "thorns_damage_player")
    if (thornsDamageResource > 0) {
        OUTPUT_ApplyStatusEffect(playerEntity, thornsDamagePlayerBuffs[thornsDamageResource], 1.0)
        return
    }
})

const deathHealBuffs = [
    "no_buff",
    "piglin_death_heal_01",
    "piglin_death_heal_02",
    "piglin_death_heal_03",
    "piglin_death_heal_04",
    "piglin_death_heal_05",
    "piglin_death_heal_06",
    "piglin_death_heal_07",
    "piglin_death_heal_08",
    "piglin_death_heal_09",
    "piglin_death_heal_10"
]

SNIPPET_PopCappedEntityDestroyed("ed_piglin_died_stat_system_settings", (entityGroup, _payload) => {
    // Hard-coded resource names 😢
    const lifeLeechResource = QUERY_GetTeamResource(TEAM_BLUE, "life_leech_player")
    if (lifeLeechResource > 0) {
        const closePlayers = FILTER_ByDistance(QUERY_GetEntitiesWithTags(["player"]), entityGroup, 5)
        OUTPUT_ApplyStatusEffect(closePlayers, deathHealBuffs[lifeLeechResource], 1.0) 
        return
    }
})