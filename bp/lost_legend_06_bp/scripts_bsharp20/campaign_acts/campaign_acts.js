SNIPPET_RuleInitialized(GAME_RULE_NAMES.campaignActsEnabled, (ruleValue) => {
        // Need to wait until WoF emerges in the game world to enable fast travel
        LISTENFOR_VillagePlanned({
            snippet: campaignActsVal.snippets.act1AWofBasePlanned,
            ownerVillageId: OWNER_VILLAGE_OPT_OUT,
            factionName: WELL_OF_FATE
        })
})

SNIPPET_VillagePlanned(campaignActsVal.snippets.act1AWofBasePlanned, (villageId, _payload) => {
    OUTPUT_SetFastTravelEnabled(villageId, true)
})
