sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'innoweek.innoweekcr',
            componentId: 'CR_I_TRANSPORT_REQUESTList',
            contextPath: '/CR_I_TRANSPORT_REQUEST'
        },
        CustomPageDefinitions
    );
});