const HORDE_THEMES = {
    ATTACK: FACTION_NAME_ATTACK,
    DEFEND: FACTION_NAME_DEFEND,
    OBSTACLE: FACTION_NAME_OBSTACLE,
    ALL: FACTION_NAME_WOF
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const LegendWaveManagerSettings = {
    faction: FACTION_NAME_ATTACK,
    waveLimit: -1,
    startingWave: 1,
    waveThreshold: 0, //how many piglins can be left when a wave ends
    spawnpointTags: ["WaveSpawner"],
    startingCost: 25,
    costIncrease: 25, //cost gets increased then modified
    /* Cost is related to when that group of units gets culled from the pool.
     * If the cost of that unit group plus the costs of all units before it is higher than the max cost of that wave (check the logs for what cost your current wave is)
     * then that unit group gets culled from the pool.
     * Example:
     * You have a max cost of 25 for this example wave.
     * runt comp cost 5
     * medic comp cost 10
     * warboar comp cost 15
     * In this example, the warboars will not spawn in the composition. Since the runt and medic costs are 15, adding the warboar comp cost adds up to 30
     * which is above 25, the max cost of that wave.
     */
    unitComps: [
        {
            name: "AttackHorde_1",
            theme: HORDE_THEMES.ATTACK,
            minWave: 0,
            difficulty: 1,
            spawns: [
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 5, maxCount: 5, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 2, waveScaling: 0.0, cost: 1 }
                    ],
                    buildOptions: []
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 4, maxCount: 4, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 4, maxCount: 4, waveScaling: 0.0, cost: 1 }
                    ],
                    buildOptions: []
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 4, maxCount: 4, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 2, waveScaling: 0.0, cost: 1 }
                    ],
                    buildOptions: []
                }
            ]
        },
        {
            name: "AttackHorde_2",
            theme: HORDE_THEMES.ATTACK,
            minWave: 0,
            difficulty: 2,
            spawns: [
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 5, maxCount: 5, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 3, maxCount: 3, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.WARBOAR, count: 2, maxCount: 2, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 1, waveScaling: 0.0, cost: 1 }
                    ],
                    buildOptions: [{ id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 0 }]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 5, maxCount: 5, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 1, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.WARBOAR, count: 1, maxCount: 1, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 1, waveScaling: 0.0, cost: 75 }
                    ],
                    buildOptions: [{ id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 75 }]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 5, maxCount: 5, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 1, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.WARBOAR, count: 2, maxCount: 2, waveScaling: 0.0, cost: 1 }
                    ],
                    buildOptions: []
                }
            ]
        },
        {
            // Max comp size is 222
            name: "AttackHorde_3",
            theme: HORDE_THEMES.ATTACK,
            minWave: 0,
            difficulty: 3,
            spawns: [
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 3, maxCount: 20, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 5, maxCount: 30, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 10, waveScaling: 0.3, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.WARBOAR, count: 2, maxCount: 10, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 3, waveScaling: 0.25, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_SHIELD, count: 1, cost: 30 },
                        // Later waves
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_SHIELD, count: 1, cost: 300 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 6, maxCount: 35, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 2, maxCount: 15, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 10, waveScaling: 0.3, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.WARBOAR, count: 2, maxCount: 10, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 3, waveScaling: 0.25, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_SHIELD, count: 1, cost: 30 },
                        // Later waves
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 300 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 5, maxCount: 25, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 2, maxCount: 25, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 10, waveScaling: 0.3, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.WARBOAR, count: 2, maxCount: 10, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 3, waveScaling: 0.25, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 15 },
                        // Later waves
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_SHIELD, count: 1, cost: 300 }
                    ]
                },
                {
                    delay: 5,
                    units: [{ id: PIGLIN_ARCHETYPE.PIGMADILO, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 }]
                }
            ]
        },
        {
            // Max comp size is 219
            name: "AttackHorde_4",
            theme: HORDE_THEMES.ATTACK,
            minWave: 0,
            difficulty: 4,
            spawns: [
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 7, maxCount: 30, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 4, maxCount: 20, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 3, maxCount: 8, waveScaling: 0.3, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.WARBOAR, count: 2, maxCount: 10, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 2, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.PIGMADILO, count: 1, maxCount: 3, waveScaling: 0.1, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_SHIELD, count: 1, cost: 30 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 15 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 6, maxCount: 30, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 3, maxCount: 20, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 10, waveScaling: 0.3, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.WARBOAR, count: 2, maxCount: 10, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 2, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.PIGMADILO, count: 1, maxCount: 3, waveScaling: 0.1, cost: 1 }
                    ],
                    buildOptions: [{ id: BUILDABLE_CARD.TOWER_PIGLIN_SHIELD, count: 1, cost: 30 }]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 2, maxCount: 15, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 8, maxCount: 35, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 8, waveScaling: 0.3, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 2, waveScaling: 0.25, cost: 1 },
                        // Later waves
                        { id: PIGLIN_ARCHETYPE.PIGMADILO, count: 1, maxCount: 2, waveScaling: 0.1, cost: 600 }
                    ],
                    buildOptions: [{ id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 15 }]
                },
                {
                    delay: 10,
                    units: [{ id: PIGLIN_ARCHETYPE.WARBOAR, count: 5, maxCount: 15, waveScaling: 0.3, cost: 6 }]
                }
            ]
        },
        {
            // Max comp size is 130 (okay with this because of the number of warboars!)
            name: "AttackHorde_5",
            theme: HORDE_THEMES.ATTACK,
            minWave: 0,
            difficulty: 5,
            spawns: [
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 3, maxCount: 8, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.WARBOAR, count: 5, maxCount: 40, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 2, maxCount: 4, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.PIGMADILO, count: 1, maxCount: 3, waveScaling: 0.1, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_SHIELD, count: 1, cost: 30 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 15 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 3, maxCount: 8, waveScaling: 0.15, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.WARBOAR, count: 5, maxCount: 40, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 2, maxCount: 4, waveScaling: 0.15, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.PIGMADILO, count: 1, maxCount: 3, waveScaling: 0.1, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_SHIELD, count: 1, cost: 30 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 15 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 8, waveScaling: 0.15, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.WARBOAR, count: 5, maxCount: 35, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 2, maxCount: 4, waveScaling: 0.15, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_SHIELD, count: 1, cost: 30 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 15 }
                    ]
                },
                {
                    delay: 10,
                    units: [{ id: PIGLIN_ARCHETYPE.PIGMADILO, count: 1, maxCount: 3, waveScaling: 0.1, cost: 30 }]
                }
            ]
        },
        {
            name: "DefendHorde_1",
            theme: HORDE_THEMES.DEFEND,
            minWave: 0,
            difficulty: 1,
            spawns: [
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 5, maxCount: 5, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 2, waveScaling: 0.0, cost: 1 }
                    ],
                    buildOptions: []
                },
                {
                    units: [{ id: PIGLIN_ARCHETYPE.RUNT, count: 8, maxCount: 4, waveScaling: 0.0, cost: 1 }],
                    buildOptions: []
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 4, maxCount: 4, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 2, waveScaling: 0.0, cost: 1 }
                    ],
                    buildOptions: []
                }
            ]
        },
        {
            name: "DefendHorde_2",
            theme: HORDE_THEMES.DEFEND,
            minWave: 0,
            difficulty: 2,
            spawns: [
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 3, maxCount: 3, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 2, maxCount: 2, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 4, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 2, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 1, maxCount: 4, waveScaling: 0.0, cost: 1 }
                    ],
                    buildOptions: [{ id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 3, maxCount: 3, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 2, maxCount: 2, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 2, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 2, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 1, maxCount: 2, waveScaling: 0.0, cost: 1 }
                    ],
                    buildOptions: [{ id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 3, maxCount: 3, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 2, maxCount: 2, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 2, waveScaling: 0.0, cost: 1 }
                    ],
                    buildOptions: [{ id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 1 }]
                }
            ]
        },
        {
            // Max units 153
            name: "DefendHorde_3",
            theme: HORDE_THEMES.DEFEND,
            minWave: 0,
            difficulty: 3,
            spawns: [
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 5, maxCount: 20, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 3, maxCount: 15, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 4, waveScaling: 0.3, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 3, waveScaling: 0.3, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 2, maxCount: 8, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.PORTAL_GUARD, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_LAVA_SPREADER, count: 1, cost: 20 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 200 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 5, maxCount: 20, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 3, maxCount: 15, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 4, waveScaling: 0.3, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 3, waveScaling: 0.3, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 2, maxCount: 8, waveScaling: 0.25, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 },
                        { id: BUILDABLE_CARD.TOWER_LAVA_SPREADER, count: 1, cost: 300 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 5, maxCount: 20, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 3, maxCount: 15, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 4, waveScaling: 0.3, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 3, waveScaling: 0.3, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 2, maxCount: 8, waveScaling: 0.25, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 },
                        { id: BUILDABLE_CARD.TOWER_LAVA_SPREADER, count: 1, cost: 300 }
                    ]
                }
            ]
        },
        {
            // Max units 162
            name: "DefendHorde_4",
            theme: HORDE_THEMES.DEFEND,
            minWave: 0,
            difficulty: 4,
            spawns: [
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 7, maxCount: 20, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 2, maxCount: 15, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 4, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 2, maxCount: 10, waveScaling: 0.15, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.PORTAL_GUARD, count: 1, maxCount: 3, waveScaling: 0.1, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_LAVA_SPREADER, count: 1, cost: 20 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 7, maxCount: 20, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 3, maxCount: 15, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 4, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 2, maxCount: 10, waveScaling: 0.15, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.PORTAL_GUARD, count: 1, maxCount: 3, waveScaling: 0.1, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_LAVA_SPREADER, count: 1, cost: 20 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 7, maxCount: 20, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 4, maxCount: 15, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 4, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 2, maxCount: 10, waveScaling: 0.15, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_LAVA_SPREADER, count: 1, cost: 20 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }
                    ]
                }
            ]
        },
        {
            // Max units 113 (okay with this because of bruiser counts!)
            name: "DefendHorde_5",
            theme: HORDE_THEMES.DEFEND,
            minWave: 0,
            difficulty: 5,
            spawns: [
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 4, maxCount: 8, waveScaling: 0.25, cost: 3 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 3, maxCount: 6, waveScaling: 0.25, cost: 6 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 7, maxCount: 20, waveScaling: 0.2, cost: 6 },
                        { id: PIGLIN_ARCHETYPE.PORTAL_GUARD, count: 1, maxCount: 3, waveScaling: 0.1, cost: 50 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_LAVA_SPREADER, count: 1, cost: 20 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 4, maxCount: 8, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 10, maxCount: 25, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.PORTAL_GUARD, count: 1, maxCount: 3, waveScaling: 0.1, cost: 50 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_LAVA_SPREADER, count: 1, cost: 20 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 4, maxCount: 8, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 3, maxCount: 6, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 7, maxCount: 20, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.PORTAL_GUARD, count: 1, maxCount: 3, waveScaling: 0.1, cost: 50 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_LAVA_SPREADER, count: 1, cost: 20 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }
                    ]
                }
            ]
        },
        {
            name: "ObstacleHorde_1",
            theme: HORDE_THEMES.OBSTACLE,
            minWave: 0,
            difficulty: 1,
            spawns: [
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 5, maxCount: 5, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 2, waveScaling: 0.0, cost: 1 }
                    ],
                    buildOptions: []
                },
                {
                    units: [{ id: PIGLIN_ARCHETYPE.GRUNTER, count: 8, maxCount: 4, waveScaling: 0.0, cost: 1 }],
                    buildOptions: []
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 4, maxCount: 4, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 2, waveScaling: 0.0, cost: 1 }
                    ],
                    buildOptions: []
                }
            ]
        },
        {
            name: "ObstacleHorde_2",
            theme: HORDE_THEMES.OBSTACLE,
            minWave: 0,
            difficulty: 2,
            spawns: [
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 5, maxCount: 5, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 1, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 1, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRENADIER, count: 1, maxCount: 1, waveScaling: 0.0, cost: 1 }
                    ],
                    buildOptions: [{ id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 5, maxCount: 40, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 1, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 1, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRENADIER, count: 1, maxCount: 1, waveScaling: 0.0, cost: 1 }
                    ],
                    buildOptions: [{ id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 5, maxCount: 40, waveScaling: 0.0, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 1, waveScaling: 0.0, cost: 3 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 1, waveScaling: 0.0, cost: 8 },
                        { id: PIGLIN_ARCHETYPE.GRENADIER, count: 1, maxCount: 1, waveScaling: 0.0, cost: 8 }
                    ],
                    buildOptions: [{ id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }]
                }
            ]
        },
        {
            // Max count 176
            name: "ObstacleHorde_3",
            theme: HORDE_THEMES.OBSTACLE,
            minWave: 0,
            difficulty: 3,
            spawns: [
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 6, maxCount: 37, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 8, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.SEEKER, count: 3, maxCount: 6, waveScaling: 0.15, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRENADIER, count: 2, maxCount: 8, waveScaling: 0.1, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.LAVA_LAUNCHER, count: 1, maxCount: 3, waveScaling: 0.15, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_KNOCKBACK, count: 1, cost: 1 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_KNOCKBACK, count: 1, cost: 250 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 6, maxCount: 37, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 8, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRENADIER, count: 2, maxCount: 8, waveScaling: 0.1, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_KNOCKBACK, count: 1, cost: 20 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_KNOCKBACK, count: 1, cost: 300 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 6, maxCount: 37, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 8, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 2, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRENADIER, count: 2, maxCount: 8, waveScaling: 0.1, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_KNOCKBACK, count: 1, cost: 400 }
                    ]
                }
            ]
        },
        {
            // Max count 173
            name: "ObstacleHorde_4",
            theme: HORDE_THEMES.OBSTACLE,
            minWave: 0,
            difficulty: 4,
            spawns: [
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 7, maxCount: 30, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 8, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.SEEKER, count: 4, maxCount: 8, waveScaling: 0.1, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRENADIER, count: 3, maxCount: 10, waveScaling: 0.1, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.LAVA_LAUNCHER, count: 1, maxCount: 3, waveScaling: 0.1, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_KNOCKBACK, count: 1, cost: 1 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 7, maxCount: 30, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 8, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 3, waveScaling: 0.15, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.SEEKER, count: 4, maxCount: 8, waveScaling: 0.1, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRENADIER, count: 3, maxCount: 8, waveScaling: 0.1, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.LAVA_LAUNCHER, count: 1, maxCount: 3, waveScaling: 0.1, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_KNOCKBACK, count: 1, cost: 20 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 7, maxCount: 30, waveScaling: 0.4, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 1, maxCount: 8, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 1, maxCount: 3, waveScaling: 0.15, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.SEEKER, count: 4, maxCount: 8, waveScaling: 0.1, cost: 1 }
                    ],
                    buildOptions: [{ id: BUILDABLE_CARD.TOWER_PIGLIN_KNOCKBACK, count: 1, cost: 20 }]
                }
            ]
        },
        {
            // Max count 110 (okay with this because of grenadier counts!)
            name: "ObstacleHorde_5",
            theme: HORDE_THEMES.OBSTACLE,
            minWave: 0,
            difficulty: 5,
            spawns: [
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 8, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 2, maxCount: 4, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.SEEKER, count: 5, maxCount: 10, waveScaling: 0.1, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRENADIER, count: 3, maxCount: 10, waveScaling: 0.1, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.LAVA_LAUNCHER, count: 1, maxCount: 3, waveScaling: 0.1, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_KNOCKBACK, count: 1, cost: 1 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 8, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 2, maxCount: 4, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRENADIER, count: 4, maxCount: 10, waveScaling: 0.1, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.LAVA_LAUNCHER, count: 1, maxCount: 3, waveScaling: 0.1, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_KNOCKBACK, count: 1, cost: 20 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }
                    ]
                },
                {
                    units: [
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 2, maxCount: 8, waveScaling: 0.25, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.ENGINEER, count: 2, maxCount: 4, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.SEEKER, count: 5, maxCount: 10, waveScaling: 0.1, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRENADIER, count: 3, maxCount: 10, waveScaling: 0.1, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.LAVA_LAUNCHER, count: 1, maxCount: 3, waveScaling: 0.1, cost: 1 }
                    ],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_KNOCKBACK, count: 1, cost: 20 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 1, cost: 20 }
                    ]
                }
            ]
        },
        {
            name: "AttackStampede",
            theme: HORDE_THEMES.ATTACK,
            minWave: 0,
            difficulty: 99,
            spawns: [
                {
                    // 1st crate
                    units: [{ id: PIGLIN_ARCHETYPE.WARBOAR, count: 10, maxCount: 20, waveScaling: 0.2, cost: 1 }]
                },
                {
                    // 2nd crate
                    units: [{ id: PIGLIN_ARCHETYPE.WARBOAR, count: 10, maxCount: 20, waveScaling: 0.2, cost: 1 }]
                },
                {
                    // 3rd crate
                    units: [{ id: PIGLIN_ARCHETYPE.WARBOAR, count: 10, maxCount: 20, waveScaling: 0.2, cost: 1 }]
                },
                {
                    // 4th crate
                    delay: 10,
                    units: [{ id: PIGLIN_ARCHETYPE.PIGMADILO, count: 1, maxCount: 3, waveScaling: 0.5, cost: 1 }]
                },
                {
                    // 5th crate
                    delay: 15,
                    units: [{ id: PIGLIN_ARCHETYPE.WARBOAR, count: 10, maxCount: 20, waveScaling: 0.2, cost: 1 }]
                }
            ]
        },
        {
            name: "AttackPigmadillosOnly",
            theme: HORDE_THEMES.ATTACK,
            minWave: 0,
            difficulty: 99,
            spawns: [
                {
                    // 1st crate
                    units: [{ id: PIGLIN_ARCHETYPE.PIGMADILO, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 }]
                },
                {
                    // no crate
                    units: []
                },
                {
                    // no crate
                    units: []
                },
                {
                    // 2nd crate
                    delay: 5,
                    units: [{ id: PIGLIN_ARCHETYPE.PIGMADILO, count: 1, maxCount: 3, waveScaling: 0.3, cost: 1 }]
                },
                {
                    // 3rd crate
                    delay: 10,
                    units: [{ id: PIGLIN_ARCHETYPE.PIGMADILO, count: 1, maxCount: 3, waveScaling: 0.3, cost: 1 }]
                },
                {
                    // 4th crate
                    delay: 15,
                    units: [{ id: PIGLIN_ARCHETYPE.PIGMADILO, count: 1, maxCount: 3, waveScaling: 0.3, cost: 1 }]
                },
                {
                    // 5th crate
                    delay: 20,
                    units: [{ id: PIGLIN_ARCHETYPE.PIGMADILO, count: 1, maxCount: 3, waveScaling: 0.3, cost: 1 }]
                }
            ]
        },
        {
            name: "DefendSuperEngineer",
            theme: HORDE_THEMES.DEFEND,
            minWave: 0,
            difficulty: 99,
            spawns: [
                {
                    // 1st crate
                    units: [{ id: "badger:piglin_super_engineer", count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 }],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_KNOCKBACK, count: 5, cost: 1 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 10, cost: 1 },
                        { id: BUILDABLE_CARD.TOWER_LAVA_SPREADER, count: 3, cost: 25 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_SHIELD, count: 3, cost: 40 }
                    ]
                },
                {
                    // 2nd crate
                    units: [{ id: PIGLIN_ARCHETYPE.RUNT, count: 10, maxCount: 40, waveScaling: 0.2, cost: 1 }]
                },
                {
                    // 3rd crate
                    units: [{ id: PIGLIN_ARCHETYPE.RUNT, count: 10, maxCount: 40, waveScaling: 0.2, cost: 1 }]
                },
                {
                    // 4th crate
                    delay: 5,
                    units: [{ id: PIGLIN_ARCHETYPE.RUNT, count: 10, maxCount: 40, waveScaling: 0.2, cost: 1 }]
                },
                {
                    // 5th crate
                    delay: 10,
                    units: [{ id: PIGLIN_ARCHETYPE.RUNT, count: 10, maxCount: 40, waveScaling: 0.2, cost: 1 }]
                },
                {
                    // 6th crate
                    delay: 15,
                    units: [{ id: PIGLIN_ARCHETYPE.RUNT, count: 10, maxCount: 40, waveScaling: 0.2, cost: 1 }]
                },
                {
                    // 7th crate
                    delay: 20,
                    units: [{ id: PIGLIN_ARCHETYPE.RUNT, count: 10, maxCount: 40, waveScaling: 0.2, cost: 1 }]
                },
                {
                    // 8th crate
                    delay: 25,
                    units: [{ id: PIGLIN_ARCHETYPE.RUNT, count: 10, maxCount: 40, waveScaling: 0.2, cost: 1 }]
                }
            ]
        },
        {
            name: "DefendPortalGuards",
            theme: HORDE_THEMES.DEFEND,
            minWave: 0,
            difficulty: 99,
            spawns: [
                {
                    // 1st crate
                    units: [
                        { id: PIGLIN_ARCHETYPE.PORTAL_GUARD, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 10, maxCount: 40, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 3, maxCount: 10, waveScaling: 0.2, cost: 25 }
                    ]
                },
                {
                    // 2nd crate
                    units: [{ id: PIGLIN_ARCHETYPE.RUNT, count: 20, maxCount: 50, waveScaling: 0.2, cost: 1 }]
                },
                {
                    // 3rd crate
                    units: [{ id: PIGLIN_ARCHETYPE.RUNT, count: 20, maxCount: 50, waveScaling: 0.2, cost: 1 }]
                },
                {
                    // 4th crate
                    delay: 10,
                    units: [
                        { id: PIGLIN_ARCHETYPE.PORTAL_GUARD, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 10, maxCount: 40, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 3, maxCount: 10, waveScaling: 0.2, cost: 25 }
                    ]
                },
                {
                    // 5th crate
                    delay: 15,
                    units: [
                        { id: PIGLIN_ARCHETYPE.PORTAL_GUARD, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 10, maxCount: 40, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 3, maxCount: 10, waveScaling: 0.2, cost: 25 }
                    ]
                }
            ]
        },
        {
            name: "ObstacleExplosions",
            theme: HORDE_THEMES.OBSTACLE,
            minWave: 0,
            difficulty: 99,
            spawns: [
                {
                    // 1st crate
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 10, maxCount: 50, waveScaling: 0.3, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.SEEKER, count: 1, maxCount: 10, waveScaling: 0.2, cost: 1 }
                    ]
                },
                {
                    // 2nd crate
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 10, maxCount: 50, waveScaling: 0.3, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.SEEKER, count: 1, maxCount: 10, waveScaling: 0.2, cost: 1 }
                    ]
                },
                {
                    // 3rd crate
                    units: [
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 10, maxCount: 50, waveScaling: 0.3, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.SEEKER, count: 1, maxCount: 10, waveScaling: 0.2, cost: 1 }
                    ]
                },
                {
                    // 4th crate
                    delay: 10,
                    units: [{ id: PIGLIN_ARCHETYPE.SEEKER, count: 3, maxCount: 10, waveScaling: 0.2, cost: 1 }]
                },
                {
                    // 5th crate
                    delay: 15,
                    units: [{ id: PIGLIN_ARCHETYPE.SEEKER, count: 3, maxCount: 10, waveScaling: 0.2, cost: 1 }]
                },
                {
                    // 6th crate
                    delay: 20,
                    units: [{ id: PIGLIN_ARCHETYPE.SEEKER, count: 3, maxCount: 10, waveScaling: 0.2, cost: 1 }]
                }
            ]
        },
        {
            name: "ObstacleLavaLaunchers",
            theme: HORDE_THEMES.OBSTACLE,
            minWave: 0,
            difficulty: 99,
            spawns: [
                {
                    // 1st crate
                    units: [
                        { id: PIGLIN_ARCHETYPE.LAVA_LAUNCHER, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 10, maxCount: 40, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRENADIER, count: 1, maxCount: 5, waveScaling: 0.2, cost: 25 }
                    ]
                },
                {
                    // 2nd crate
                    units: []
                },
                {
                    // 3rd crate
                    units: []
                },
                {
                    // 4th crate
                    delay: 15,
                    units: [
                        { id: PIGLIN_ARCHETYPE.PORTAL_GUARD, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 10, maxCount: 40, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 3, maxCount: 10, waveScaling: 0.2, cost: 25 }
                    ]
                },
                {
                    // 5th crate
                    delay: 20,
                    units: [
                        { id: PIGLIN_ARCHETYPE.LAVA_LAUNCHER, count: 1, maxCount: 3, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 10, maxCount: 40, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRENADIER, count: 1, maxCount: 5, waveScaling: 0.2, cost: 25 }
                    ]
                }
            ]
        },
        {
            name: "AllHordeMega",
            theme: HORDE_THEMES.ALL,
            minWave: 0,
            difficulty: 6,
            spawns: [
                {
                    // 1st crate
                    units: [
                        { id: PIGLIN_ARCHETYPE.LAVA_LAUNCHER, count: 2, maxCount: 5, waveScaling: 0.1, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRUNTER, count: 10, maxCount: 40, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.GRENADIER, count: 1, maxCount: 5, waveScaling: 0.2, cost: 25 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 3, maxCount: 5, waveScaling: 0.2, cost: 50 }
                    ]
                },
                {
                    // 2nd crate
                    units: []
                },
                {
                    // 3rd crate
                    units: []
                },
                {
                    // 4th crate
                    delay: 10,
                    units: [
                        { id: PIGLIN_ARCHETYPE.PORTAL_GUARD, count: 2, maxCount: 5, waveScaling: 0.1, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.RUNT, count: 10, maxCount: 40, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.BRUISER, count: 3, maxCount: 10, waveScaling: 0.2, cost: 25 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 3, maxCount: 5, waveScaling: 0.2, cost: 50 }
                    ]
                },
                {
                    // 5th crate
                    delay: 20,
                    units: [
                        { id: PIGLIN_ARCHETYPE.PIGMADILO, count: 2, maxCount: 5, waveScaling: 0.1, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.WARBOAR, count: 5, maxCount: 20, waveScaling: 0.2, cost: 1 },
                        { id: PIGLIN_ARCHETYPE.SEEKER, count: 1, maxCount: 5, waveScaling: 0.2, cost: 25 },
                        { id: PIGLIN_ARCHETYPE.MEDIC, count: 3, maxCount: 5, waveScaling: 0.2, cost: 50 }
                    ]
                },
                {
                    // 6th crate
                    delay: 25,
                    units: [{ id: PIGLIN_ARCHETYPE.ENGINEER, count: 3, maxCount: 6, waveScaling: 0.2, cost: 1 }],
                    buildOptions: [
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_KNOCKBACK, count: 5, cost: 1 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_ARROW, count: 10, cost: 1 },
                        { id: BUILDABLE_CARD.TOWER_LAVA_SPREADER, count: 3, cost: 1 },
                        { id: BUILDABLE_CARD.TOWER_PIGLIN_SHIELD, count: 3, cost: 1 }
                    ]
                }
            ]
        }
    ],
    wavePacing: [
        // Pacing ranges from 1-6
        // 1 being lowest difficulty, 6 being the highest, 99 being a bespoke wave
        // The unit compositions for each pacing range is defined in unitComps
        // difficulty selection loops until the next wave configuration.
        {
            startWave: 1,
            difficulty: [1, 2, 99, 2, 3, 99, 3, 4, 5, 6],
            hordeCycleIndices: [0, 3, 6]
        },
        {
            startWave: 11,
            difficulty: [3, 4, 99, 3, 4, 99, 4, 5, 5, 6],
            hordeCycleIndices: [0, 3, 6]
        }
    ],
    maxTier3Units: [
        { minWave: 0, unitCount: 0 },
        { minWave: 3, unitCount: 1 },
        { minWave: 5, unitCount: 2 },
        { minWave: 7, unitCount: 3 },
        { minWave: 9, unitCount: 4 },
        { minWave: 15, unitCount: 5 },
        { minWave: 20, unitCount: 6 },
        { minWave: 25, unitCount: 7 },
        { minWave: 30, unitCount: 8 },
        { minWave: 35, unitCount: 9 },
        { minWave: 40, unitCount: 10 },
        { minWave: 45, unitCount: 11 },
        { minWave: 50, unitCount: 12 },
        { minWave: 55, unitCount: 13 },
        { minWave: 60, unitCount: 14 },
        { minWave: 65, unitCount: 15 }
    ],
    maxStructuresBuilt: [{ minWave: 0, structureCount: 20 }],
    buffCounts: [
        { minWave: 0, buffsToGive: 0 },
        { minWave: 3, buffsToGive: 1 },
        { minWave: 8, buffsToGive: 2 },
        { minWave: 10, buffsToGive: 3 },
        { minWave: 15, buffsToGive: 4 },
        { minWave: 20, buffsToGive: 5 },
        { minWave: 25, buffsToGive: 6 },
        { minWave: 25, buffsToGive: 7 },
        { minWave: 30, buffsToGive: 8 },
        { minWave: 35, buffsToGive: 9 },
        { minWave: 40, buffsToGive: 10 },
        { minWave: 45, buffsToGive: 11 },
        { minWave: 50, buffsToGive: 12 },
        { minWave: 55, buffsToGive: 13 },
        { minWave: 60, buffsToGive: 14 },
        { minWave: 65, buffsToGive: 15 },
        { minWave: 70, buffsToGive: 16 },
        { minWave: 75, buffsToGive: 17 },
        { minWave: 80, buffsToGive: 18 },
        { minWave: 85, buffsToGive: 19 },
        { minWave: 90, buffsToGive: 20 },
        { minWave: 95, buffsToGive: 21 },
        { minWave: 100, buffsToGive: 22 }
    ],
    buffs: [
        {
            id: "badger:buff_damage_level_piglin",
            name: "Piglin Damage Level",
            stackable: true,
            maxLevel: -1
        },
        {
            id: "badger:buff_resistance_piglin",
            name: "Piglin Defense Up",
            stackable: false,
            maxLevel: 10
        }
    ]
}
