sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheCR_I_TRANSPORT_REQUESTList.iSeeThisPage();

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheCR_I_TRANSPORT_REQUESTList.onFilterBar().iExecuteSearch();
            
            Then.onTheCR_I_TRANSPORT_REQUESTList.onTable().iCheckRows();

            When.onTheCR_I_TRANSPORT_REQUESTList.onTable().iPressRow(0);
            Then.onTheCR_I_TRANSPORT_REQUESTObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});