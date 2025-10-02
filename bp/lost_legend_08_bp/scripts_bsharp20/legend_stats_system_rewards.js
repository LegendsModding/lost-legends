/*
# Legend Stats Documentation:

## rewardTable
Each reward table has a name, which is associated with a stat entry in legend_stat_system_settings.js
The other field is a number which demonstrates the size that entry takes in the pool of possible options.
So, for example, if you had a rewardTable like:
["stat_1", 50],
["stat_2", 30],
["stat_3", 20]
"stat_1" would have a 50% chance of dropping, stat_2 30%, stat_3 20%.

These values don't need to add up to 100, the system will automatically balance itself out.
So if you had a table with "20, 40, 20, 80, 10" then the first entry with 20 would have an about ~10% chance of dropping, 
because of the total size of the pool (170 in this example).
*/
const LostLegendStatRewards = {
    Combat: {
        displayName: "Combat",
        interactableTag: "CombatReward",
        rewardTable: [
            ["damage_level_player", 20],
            ["damage_level_unit", 20],
            ["damage_level_unit_all", 15],
            ["life_leech_player", 20],
            ["knockback_aoe_player", 20]
        ],
        maxMultiplier: 1
    },
    Defense: {
        displayName: "Defensive",
        interactableTag: "DefenseReward",
        rewardTable: [
            ["resistance_player", 40],
            ["max_health_player", 30],
            ["health_regen_player", 30],
            ["thorns_damage_player", 30]
        ],
        maxMultiplier: 1
    },
    Utility: {
        displayName: "Utility",
        interactableTag: "UtilityReward",
        rewardTable: [
            ["extra_life", 20], // This reward only shows up if the player is low health, that's why it's default weighting is so high
            ["speed_level_player", 5],
            //["arrow_tower", 15], // Disabled for art concerns, no player structures on the nether!
            ["spawn_cap", 10]
            // TODO: We need a fallback utility stat that has endless buffing
        ],
        maxMultiplier: 1
    }
}
