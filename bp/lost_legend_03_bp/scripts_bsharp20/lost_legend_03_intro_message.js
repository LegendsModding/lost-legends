/* Ths file is responsible for dsiplaying a "welcome message" when the player starts the game.
 *
 * To do this, it checks for when the intro cinematic has finished playing and then sends
 * a message to all connected clients after a delay
 */

SNIPPET_InheritsFromGameMode("lost_legend_03", () => {
    LISTENFOR_CinematicFinished({
        snippet: "lost_legend_03_intro_cinematic_finished",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        cinematicName: "ll03_c01"
    })
})

SNIPPET_CinematicFinished("lost_legend_03_intro_cinematic_finished", (_payload) => {
    LISTENFOR_LocalTimer({
        snippet: "lost_legend_03_intro_cinematic_finished_buffer",
        ownerVillageId: OWNER_VILLAGE_OPT_OUT,
        waitTime: 2
    })
})

SNIPPET_LocalTimer("lost_legend_03_intro_cinematic_finished_buffer", (_payload) => {
    OUTPUT_Announce("lost_legend_3_defeat_piglin_bases", [])
})
