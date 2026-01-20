sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"innoweek/innoweekcr/test/integration/pages/CR_I_TRANSPORT_REQUESTList",
	"innoweek/innoweekcr/test/integration/pages/CR_I_TRANSPORT_REQUESTObjectPage",
	"innoweek/innoweekcr/test/integration/pages/CR_I_TRANSPORT_OBJECTObjectPage"
], function (JourneyRunner, CR_I_TRANSPORT_REQUESTList, CR_I_TRANSPORT_REQUESTObjectPage, CR_I_TRANSPORT_OBJECTObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('innoweek/innoweekcr') + '/test/flp.html#app-preview',
        pages: {
			onTheCR_I_TRANSPORT_REQUESTList: CR_I_TRANSPORT_REQUESTList,
			onTheCR_I_TRANSPORT_REQUESTObjectPage: CR_I_TRANSPORT_REQUESTObjectPage,
			onTheCR_I_TRANSPORT_OBJECTObjectPage: CR_I_TRANSPORT_OBJECTObjectPage
        },
        async: true
    });

    return runner;
});

