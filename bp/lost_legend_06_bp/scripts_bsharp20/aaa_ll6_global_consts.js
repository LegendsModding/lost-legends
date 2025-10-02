/* eslint-disable @typescript-eslint/no-unused-vars */
const LL6Settings = {
    TimeLimitMinutes: 60,
    GlideReminderTimerSeconds: 35,
    RemindPlayerBuildSpawnerSeconds: 40,
    RemindPlayerBuildBridgeSeconds: 80,
    BaseCount: 3
}

const LL6Data = {
    BaseDefeatedCounter: "lg_6_baseCount",
    Timers: {
        RemindPlayerBuildSpawner: "LL06_RemindPlayerBuildSpawner",
        RemindPlayerBuildBridge: "LL06_RemindPlayerBuildBridge"
    }
}

const GV_LL6_GAME_STATE_TRACKER = "gv_game_state_tracker"
const VICTORY_GAME_STATE_VALUE = 1
const DEFEAT_GAME_STATE_VALUE = 2

const ObstacleHeightLL6 = {
    Flatten: "Flatten",
    H1: "1Height",
    H2: "2Height",
    H3: "3Height",
    H4: "4Height",
    H5: "5Height",
    H6: "6Height",
    H7: "7Height",
    H8: "8Height",
    H9: "9Height",
    H10: "10Height",
    H11: "11Height",
    H12: "12Height",
    H13: "13Height",
    H14: "14Height",
    H15: "15Height",
    H16: "16Height",
    H17: "17Height",
    H18: "18Height",
    H19: "19Height",
    H20: "20Height",
    H21: "21Height",
    H22: "22Height",
    H23: "23Height",
    H24: "24Height",
    H25: "25Height", // New
    H26: "26Height",
    H28: "28Height",
    H29: "29Height",
    H30: "30Height",
    H32: "32Height",
    H34: "34Height",
    H35: "35Height", // New
    H36: "36Height",
    H38: "38Height",
    H40: "40Height",
    H42: "42Height",
    H44: "44Height",
    H46: "46Height",
    H48: "48Height",
    H50: "50Height",
    H52: "52Height",
    H54: "54Height",
    // New
    H55: "55Height",
    H56: "56Height",
    H57: "57Height",
    H58: "58Height",
    H59: "59Height",
    H60: "60Height"
}

const DIRECTION_CARD_LL6 = {
    none: "",
    northWedge80: "placeInDirectionNorthWithWedgeBrush80",
    eastWedge80: "placeInDirectionEastWithWedgeBrush80",
    southWedge80: "placeInDirectionSouthWithWedgeBrush80",
    westWedge80: "placeInDirectionWestWithWedgeBrush80",
    rect: {
        east: "placeInDirectionEastWithRectangleBrush", // 0
        east10: "placeInDirectionEast10WithRectangleBrush",
        east20: "placeInDirectionEast20WithRectangleBrush",
        east30: "placeInDirectionEast30WithRectangleBrush",
        east40: "placeInDirectionEast40WithRectangleBrush",
        southEast: "placeInDirectionSouthEastWithRectangleBrush", // 45
        southEast10: "placeInDirectionSouthEast10WithRectangleBrush",
        southEast20: "placeInDirectionSouthEast20WithRectangleBrush",
        southEast30: "placeInDirectionSouthEast30WithRectangleBrush",
        southEast40: "placeInDirectionSouthEast40WithRectangleBrush",
        south: "placeInDirectionSouthWithRectangleBrush", // 90
        south10: "placeInDirectionSouth10WithRectangleBrush",
        south20: "placeInDirectionSouth20WithRectangleBrush",
        south30: "placeInDirectionSouth30WithRectangleBrush",
        south40: "placeInDirectionSouth40WithRectangleBrush",
        southWest: "placeInDirectionSouthWestWithRectangleBrush", // 135
        southWest10: "placeInDirectionSouthWest10WithRectangleBrush",
        southWest20: "placeInDirectionSouthWest20WithRectangleBrush",
        southWest30: "placeInDirectionSouthWest30WithRectangleBrush",
        southWest40: "placeInDirectionSouthWest40WithRectangleBrush",
        west: "placeInDirectionWestWithRectangleBrush", // 180
        west10: "placeInDirectionWest10WithRectangleBrush",
        west20: "placeInDirectionWest20WithRectangleBrush",
        west30: "placeInDirectionWest30WithRectangleBrush",
        west40: "placeInDirectionWest40WithRectangleBrush",
        northWest: "placeInDirectionNorthWestWithRectangleBrush", //225
        northWest10: "placeInDirectionNorthWest10WithRectangleBrush",
        northWest20: "placeInDirectionNorthWest20WithRectangleBrush",
        northWest30: "placeInDirectionNorthWest30WithRectangleBrush",
        northWest40: "placeInDirectionNorthWest40WithRectangleBrush",
        north: "placeInDirectionNorthWithRectangleBrush", // 270
        north10: "placeInDirectionNorth10WithRectangleBrush",
        north20: "placeInDirectionNorth20WithRectangleBrush",
        north30: "placeInDirectionNorth30WithRectangleBrush",
        north40: "placeInDirectionNorth40WithRectangleBrush",
        northEast: "placeInDirectionNorthEastWithRectangleBrush", // 315
        northEast10: "placeInDirectionNorthEast10WithRectangleBrush",
        northEast20: "placeInDirectionNorthEast20WithRectangleBrush",
        northEast30: "placeInDirectionNorthEast30WithRectangleBrush",
        northEast40: "placeInDirectionNorthEast40WithRectangleBrush"
    }
}

const RANGE_PLACEMENTS = {
    R210: "spire_distance_range_210",
    R200: "spire_distance_range_200",
    R190: "spire_distance_range_190",
    R180: "spire_distance_range_180",
    R170: "spire_distance_range_170",
    R160: "spire_distance_range_160",
    R150: "spire_distance_range_150"
}
