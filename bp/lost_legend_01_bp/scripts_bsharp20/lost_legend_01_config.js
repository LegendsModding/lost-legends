const Legend1GeneralConfig = {
    startingWave: 1, //default: 1
    introTimer: 20,
    timeToFlashFor: 5,
    numberOfWavesBeforeReward: 20,
    thresholdOfLivingPiglinsBeforeNextWaveBegins: 2,
    introCinematic: "ll01_c01",
    loadingCine: "loading",
    resourceLowWarningThreshold: 50
}

const StartingResources = {
    wood: {
        name: "wood",
        quantity: 250
    },
    stone: {
        name: "stone",
        quantity: 250
    },
    lapis: {
        name: "emerald",
        quantity: 50
    }
}

const HandcraftedWavesConfig = [
    wave0 = {},
    wave1 = {
        portalsUsed: 1,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.RUNT, quantity: 15 },
            { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 10 }
        ],
        waveResources: [
            { name: "emerald", quantity: 75 },
            { name: "wood", quantity: 250 },
            { name: "stone", quantity: 250 },
            { name: "iron", quantity: 75 }
        ],
        techUnlocked: ["gather_uncommon_resource"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave2 = {
        portalsUsed: 2,
        timeBeforeWaveBegins: 20,
        composition: [{ archetype: PIGLIN_ARCHETYPE.RUNT, quantity: 30 }],
        waveResources: [
            { name: "emerald", quantity: 75 },
            { name: "wood", quantity: 250 },
            { name: "stone", quantity: 250 },
            { name: "iron", quantity: 75 },
            { name: "coal", quantity: 75 }
        ],
        techUnlocked: ["gather_coal"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave3 = {
        portalsUsed: 1,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.RUNT, quantity: 15 },
            { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 20 },
            { archetype: PIGLIN_ARCHETYPE.ENGINEER, quantity: 2 },
            { archetype: PIGLIN_ARCHETYPE.MEDIC, quantity: 4 }
        ],
        waveResources: [
            { name: "emerald", quantity: 75 },
            { name: "wood", quantity: 250 },
            { name: "stone", quantity: 250 },
            { name: "iron", quantity: 75 },
            { name: "coal", quantity: 75 }
        ],
        techUnlocked: ["gather_uncommon_resource"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave4 = {
        portalsUsed: 2,
        timeBeforeWaveBegins: 20,
        composition: [{ archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 40 }],
        waveResources: [
            { name: "emerald", quantity: 75 },
            { name: "wood", quantity: 250 },
            { name: "stone", quantity: 250 },
            { name: "iron", quantity: 75 },
            { name: "coal", quantity: 75 }
        ],
        techUnlocked: ["gather_coal"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave5 = {
        portalsUsed: 2,
        timeBeforeWaveBegins: 20,
        composition: [{ archetype: PIGLIN_ARCHETYPE.SEEKER, quantity: 15 }],
        waveResources: [
            { name: "emerald", quantity: 75 },
            { name: "wood", quantity: 250 },
            { name: "stone", quantity: 250 },
            { name: "iron", quantity: 75 },
            { name: "coal", quantity: 75 },
            { name: "diamond", quantity: 75 }
        ],
        techUnlocked: ["gather_rare_resource"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave6 = {
        portalsUsed: 1,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 50 },
            { archetype: PIGLIN_ARCHETYPE.ENGINEER, quantity: 20 },
            { archetype: PIGLIN_ARCHETYPE.WARBOAR, quantity: 10 }
        ],
        waveResources: [
            { name: "emerald", quantity: 125 },
            { name: "wood", quantity: 500 },
            { name: "stone", quantity: 500 },
            { name: "iron", quantity: 125 },
            { name: "coal", quantity: 125 },
            { name: "redstone", quantity: 125 },
            { name: "diamond", quantity: 125 }
        ],
        techUnlocked: ["gather_redstone"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave7 = {
        portalsUsed: 3,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.RUNT, quantity: 150 },
            { archetype: PIGLIN_ARCHETYPE.MEDIC, quantity: 5 }
        ],
        waveResources: [
            { name: "emerald", quantity: 125 },
            { name: "wood", quantity: 500 },
            { name: "stone", quantity: 500 },
            { name: "iron", quantity: 125 },
            { name: "coal", quantity: 125 },
            { name: "redstone", quantity: 125 },
            { name: "diamond", quantity: 125 }
        ],
        techUnlocked: ["gather_rare_resource"],

        statsBuff: { hp: 0, damage: 0 }
    },
    wave8 = {
        portalsUsed: 1,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 75 },
            { archetype: PIGLIN_ARCHETYPE.MEDIC, quantity: 10 },
            { archetype: PIGLIN_ARCHETYPE.BRUISER, quantity: 15 }
        ],
        waveResources: [
            { name: "emerald", quantity: 125 },
            { name: "wood", quantity: 500 },
            { name: "stone", quantity: 500 },
            { name: "iron", quantity: 125 },
            { name: "coal", quantity: 125 },
            { name: "redstone", quantity: 125 },
            { name: "diamond", quantity: 125 }
        ],
        techUnlocked: ["gather_redstone"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave9 = {
        portalsUsed: 2,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.RUNT, quantity: 50 },
            { archetype: PIGLIN_ARCHETYPE.MEDIC, quantity: 3 },
            { archetype: PIGLIN_ARCHETYPE.LAVA_LAUNCHER, quantity: 1 }
        ],
        waveResources: [
            { name: "emerald", quantity: 125 },
            { name: "wood", quantity: 500 },
            { name: "stone", quantity: 500 },
            { name: "iron", quantity: 125 },
            { name: "coal", quantity: 125 },
            { name: "redstone", quantity: 125 },
            { name: "diamond", quantity: 125 }
        ],
        techUnlocked: ["ui_tracking_increase_starting_cap"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave10 = {
        portalsUsed: 2,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.GRENADIER, quantity: 10 },
            { archetype: PIGLIN_ARCHETYPE.WARBOAR, quantity: 25 },
            { archetype: PIGLIN_ARCHETYPE.BRUISER, quantity: 35 }
        ],
        waveResources: [
            { name: "emerald", quantity: 125 },
            { name: "wood", quantity: 500 },
            { name: "stone", quantity: 500 },
            { name: "iron", quantity: 125 },
            { name: "coal", quantity: 125 },
            { name: "redstone", quantity: 125 },
            { name: "diamond", quantity: 125 }
        ],
        techUnlocked: ["ui_tracking_increase_starting_cap"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave11 = {
        portalsUsed: 2,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.RUNT, quantity: 35 },
            { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 35 },
            { archetype: PIGLIN_ARCHETYPE.MEDIC, quantity: 5 },
            { archetype: PIGLIN_ARCHETYPE.ENGINEER, quantity: 5 }
        ],
        waveResources: [
            { name: "emerald", quantity: 200 },
            { name: "wood", quantity: 750 },
            { name: "stone", quantity: 750 },
            { name: "iron", quantity: 200 },
            { name: "coal", quantity: 200 },
            { name: "redstone", quantity: 200 },
            { name: "diamond", quantity: 200 }
        ],
        techUnlocked: ["poi_tower_01_resource"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave12 = {
        portalsUsed: 2,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.MEDIC, quantity: 5 },
            { archetype: PIGLIN_ARCHETYPE.ENGINEER, quantity: 5 },
            { archetype: PIGLIN_ARCHETYPE.SEEKER, quantity: 20 },
            { archetype: PIGLIN_ARCHETYPE.WARBOAR, quantity: 30 }
        ],
        waveResources: [
            { name: "emerald", quantity: 200 },
            { name: "wood", quantity: 750 },
            { name: "stone", quantity: 750 },
            { name: "iron", quantity: 200 },
            { name: "coal", quantity: 200 },
            { name: "redstone", quantity: 200 },
            { name: "diamond", quantity: 200 }
        ],
        techUnlocked: ["poi_tower_04_resource"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave13 = {
        portalsUsed: 2,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.RUNT, quantity: 50 },
            { archetype: PIGLIN_ARCHETYPE.BRUISER, quantity: 20 }
        ],
        waveResources: [
            { name: "emerald", quantity: 200 },
            { name: "wood", quantity: 750 },
            { name: "stone", quantity: 750 },
            { name: "iron", quantity: 200 },
            { name: "coal", quantity: 200 },
            { name: "redstone", quantity: 200 },
            { name: "diamond", quantity: 200 }
        ],
        techUnlocked: ["poi_tower_02_resource"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave14 = {
        portalsUsed: 2,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 20 },
            { archetype: PIGLIN_ARCHETYPE.ENGINEER, quantity: 10 },
            { archetype: PIGLIN_ARCHETYPE.GRENADIER, quantity: 25 }
        ],
        waveResources: [
            { name: "emerald", quantity: 200 },
            { name: "wood", quantity: 750 },
            { name: "stone", quantity: 750 },
            { name: "iron", quantity: 200 },
            { name: "coal", quantity: 200 },
            { name: "redstone", quantity: 200 },
            { name: "diamond", quantity: 200 }
        ],
        techUnlocked: ["unlock_spawner_vindicator"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave15 = {
        portalsUsed: 3,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.RUNT, quantity: 40 },
            { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 30 },
            { archetype: PIGLIN_ARCHETYPE.SEEKER, quantity: 5 },
            { archetype: PIGLIN_ARCHETYPE.WARBOAR, quantity: 50 },
            { archetype: PIGLIN_ARCHETYPE.PIGMADILO, quantity: 1 }
        ],
        waveResources: [
            { name: "emerald", quantity: 250 },
            { name: "wood", quantity: 1000 },
            { name: "stone", quantity: 1000 },
            { name: "iron", quantity: 250 },
            { name: "coal", quantity: 250 },
            { name: "redstone", quantity: 250 },
            { name: "diamond", quantity: 250 }
        ],
        techUnlocked: ["unlock_spawner_first_carrier"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave16 = {
        portalsUsed: 2,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 20 },
            { archetype: PIGLIN_ARCHETYPE.GRENADIER, quantity: 30 },
            { archetype: PIGLIN_ARCHETYPE.LAVA_LAUNCHER, quantity: 2 }
        ],
        waveResources: [
            { name: "emerald", quantity: 250 },
            { name: "wood", quantity: 1000 },
            { name: "stone", quantity: 1000 },
            { name: "iron", quantity: 250 },
            { name: "coal", quantity: 250 },
            { name: "redstone", quantity: 250 },
            { name: "diamond", quantity: 250 }
        ],
        techUnlocked: ["unlock_spawner_first_fallen_warrior"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave17 = {
        portalsUsed: 3,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.RUNT, quantity: 75 },
            { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 75 },
            { archetype: PIGLIN_ARCHETYPE.MEDIC, quantity: 10 },
            { archetype: PIGLIN_ARCHETYPE.PORTAL_GUARD, quantity: 2 }
        ],
        waveResources: [
            { name: "emerald", quantity: 250 },
            { name: "wood", quantity: 1000 },
            { name: "stone", quantity: 1000 },
            { name: "iron", quantity: 250 },
            { name: "coal", quantity: 250 },
            { name: "redstone", quantity: 250 },
            { name: "diamond", quantity: 250 }
        ],
        techUnlocked: ["unlock_spawner_first_shield"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave18 = {
        portalsUsed: 3,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.RUNT, quantity: 25 },
            { archetype: PIGLIN_ARCHETYPE.ENGINEER, quantity: 10 },
            { archetype: PIGLIN_ARCHETYPE.SEEKER, quantity: 15 },
            { archetype: PIGLIN_ARCHETYPE.BRUISER, quantity: 10 },
            { archetype: PIGLIN_ARCHETYPE.WARBOAR, quantity: 25 },
            { archetype: PIGLIN_ARCHETYPE.PIGMADILO, quantity: 3 }
        ],
        waveResources: [
            { name: "emerald", quantity: 250 },
            { name: "wood", quantity: 1000 },
            { name: "stone", quantity: 1000 },
            { name: "iron", quantity: 250 },
            { name: "coal", quantity: 250 },
            { name: "redstone", quantity: 250 },
            { name: "diamond", quantity: 250 }
        ],
        techUnlocked: ["unlock_spawner_first_sniper"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave19 = {
        portalsUsed: 3,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 25 },
            { archetype: PIGLIN_ARCHETYPE.MEDIC, quantity: 10 },
            { archetype: PIGLIN_ARCHETYPE.BRUISER, quantity: 15 },
            { archetype: PIGLIN_ARCHETYPE.GRENADIER, quantity: 25 },
            { archetype: PIGLIN_ARCHETYPE.LAVA_LAUNCHER, quantity: 3 }
        ],
        waveResources: [
            { name: "emerald", quantity: 250 },
            { name: "wood", quantity: 1000 },
            { name: "stone", quantity: 1000 },
            { name: "iron", quantity: 250 },
            { name: "coal", quantity: 250 },
            { name: "redstone", quantity: 250 },
            { name: "diamond", quantity: 250 }
        ],
        techUnlocked: ["ui_tracking_increase_starting_cap"],
        statsBuff: { hp: 0, damage: 0 }
    },
    wave20 = {
        portalsUsed: 3,
        timeBeforeWaveBegins: 20,
        composition: [
            { archetype: PIGLIN_ARCHETYPE.RUNT, quantity: 50 },
            { archetype: PIGLIN_ARCHETYPE.GRUNTER, quantity: 50 },
            { archetype: PIGLIN_ARCHETYPE.MEDIC, quantity: 3 },
            { archetype: PIGLIN_ARCHETYPE.BRUISER, quantity: 10 },
            { archetype: PIGLIN_ARCHETYPE.GRENADIER, quantity: 10 },
            { archetype: PIGLIN_ARCHETYPE.WARBOAR, quantity: 10 },
            { archetype: PIGLIN_ARCHETYPE.PORTAL_GUARD, quantity: 3 },
            { archetype: PIGLIN_ARCHETYPE.LAVA_LAUNCHER, quantity: 1 },
            { archetype: PIGLIN_ARCHETYPE.PIGMADILO, quantity: 1 }
        ],
        waveResources: [
            { name: "emerald", quantity: 250 },
            { name: "wood", quantity: 1000 },
            { name: "stone", quantity: 1000 },
            { name: "iron", quantity: 250 },
            { name: "coal", quantity: 250 },
            { name: "redstone", quantity: 250 },
            { name: "diamond", quantity: 250 }
        ],
        techUnlocked: [],
        statsBuff: { hp: 0, damage: 0 }
    }
]
