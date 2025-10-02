const RWRD_CREEPERS = "reward_creepers"
const RWRD_ZOMBIES = "reward_zombies"
const RWRD_SKELETONS = "reward_skeletons"
const RWRD_MOSSY = "reward_mossy"
const RWRD_GRINDSTONE = "reward_grindstone"
const RWRD_SHIELD = "reward_shield"
const RWRD_SNIPER = "reward_sniper"
const RWRD_CARRIER = "reward_carrier"
const RWRD_FALLEN_WARRIOR = "reward_fallen_warrior"
const RWRD_ALLAYS = "reward_allays"

const lost_legend_02 = {
    [RWRD_CREEPERS]: {
        resources: [
            {
                resName: "gather_coal",
                amount: 1
            },
            {
                resName: "unlock_spawner_creeper",
                amount: 1
            },
            {
                resName: "coal",
                amount: 400
            }
        ],
        tickets: [],
        allies: [],
        towers: [],
        hudMessage: "reward_creeper",
        cageOpenMessage: "lost_legend_02_cage_open_creeper",
        cagedMobArchetype: "badger:mob_creeper",
        cagedMobAmount: 10
    },
    [RWRD_ZOMBIES]: {
        resources: [
            {
                resName: "gather_redstone",
                amount: 1
            },
            {
                resName: "unlock_spawner_zombie",
                amount: 1
            },
            {
                resName: "ui_tracking_gather_redstone",
                amount: 1
            },
            {
                resName: "redstone",
                amount: 400
            }
        ],
        tickets: [],
        allies: [],
        towers: [],
        hudMessage: "reward_zombie",
        cageOpenMessage:"lost_legend_02_cage_open_zombie",
        cagedMobArchetype: "badger:mob_zombie",
        cagedMobAmount: 10
    },
    [RWRD_SKELETONS]: {
        resources: [
            {
                resName: "gather_rare_resource",
                amount: 1
            },
            {
                resName: "unlock_spawner_skeleton",
                amount: 1
            },
            {
                resName: "ui_tracking_gather_rare",
                amount: 1
            },
            {
                resName: "diamond",
                amount: 400
            }
        ],
        tickets: [],
        allies: [],
        towers: [],
        hudMessage: "reward_skeleton",
        cageOpenMessage:"lost_legend_02_cage_open_skeleton",
        cagedMobArchetype: "badger:mob_skeleton",
        cagedMobAmount: 10
    },
    [RWRD_MOSSY]: {
        resources: [
            {
                resName: "gather_uncommon_resource",
                amount: 1
            },
            {
                resName: "ui_tracking_gather_uncommon",
                amount: 1
            },
            {
                resName: "unlock_spawner_support",
                amount: 1
            },
            {
                resName: "iron",
                amount: 400
            }
        ],
        tickets: [],
        allies: [],
        towers: [],
        hudMessage: "reward_support",
        cageOpenMessage:"lost_legend_02_cage_open_support",
        cagedMobArchetype: "badger:mob_golem_support",
        cagedMobAmount: 10
    },
    [RWRD_GRINDSTONE]: {
        resources: [
            {
                resName: "gather_uncommon_resource",
                amount: 1
            },
            {
                resName: "ui_tracking_gather_uncommon",
                amount: 1
            },
            {
                resName: "unlock_spawner_golemcavalry",
                amount: 1
            },
            {
                resName: "iron",
                amount: 400
            }
        ],
        tickets: [],
        allies: [],
        towers: [],
        hudMessage: "reward_cavalry",
        cageOpenMessage:"lost_legend_02_cage_open_cavalry",
        cagedMobArchetype: "badger:mob_golem_cavalry",
        cagedMobAmount: 10
    },
    [RWRD_SHIELD]: {
        resources: [
            {
                resName: "unlock_poi_golem_resource_shield",
                amount: 1
            }
        ],
        tickets: [],
        allies: [],
        towers: [],
        hudMessage: "reward_shield",
        cageOpenMessage:"lost_legend_02_cage_open_brick",
        cagedMobArchetype: "badger:mob_golem_shield",
        cagedMobAmount: 1
    },
    [RWRD_SNIPER]: {
        resources: [
            {
                resName: "unlock_poi_golem_resource_sniper",
                amount: 1
            }
        ],
        tickets: [],
        allies: [],
        towers: [],
        hudMessage: "reward_sniper",
        cageOpenMessage:"lost_legend_02_cage_open_oak",
        cagedMobArchetype: "badger:mob_golem_sniper",
        cagedMobAmount: 1
    },
    [RWRD_CARRIER]: {
        resources: [
            {
                resName: "unlock_poi_golem_resource_carrier",
                amount: 1
            }
        ],
        tickets: [],
        allies: [],
        towers: [],
        hudMessage: "reward_carrier",
        cageOpenMessage:"lost_legend_02_cage_open_diorite",
        cagedMobArchetype: "badger:mob_golem_carrier",
        cagedMobAmount: 1
    },
    [RWRD_FALLEN_WARRIOR]: {
        resources: [
            {
                resName: "unlock_poi_golem_resource_warrior",
                amount: 1
            }
        ],
        tickets: [],
        allies: [],
        towers: [],
        hudMessage: "reward_fallen_warrior",
        cageOpenMessage:"lost_legend_02_cage_open_stone",
        cagedMobArchetype: "badger:mob_fallen_warrior",
        cagedMobAmount: 1

    }
}
