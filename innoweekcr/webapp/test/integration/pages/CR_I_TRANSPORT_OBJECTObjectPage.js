sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'innoweek.innoweekcr',
            componentId: 'CR_I_TRANSPORT_OBJECTObjectPage',
            contextPath: '/CR_I_TRANSPORT_REQUEST/_object'
        },
        CustomPageDefinitions
    );
});