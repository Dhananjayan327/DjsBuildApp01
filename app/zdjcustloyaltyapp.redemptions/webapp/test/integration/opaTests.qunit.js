sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'zdjcustloyaltyapp/redemptions/test/integration/FirstJourney',
		'zdjcustloyaltyapp/redemptions/test/integration/pages/RedemptionsList',
		'zdjcustloyaltyapp/redemptions/test/integration/pages/RedemptionsObjectPage'
    ],
    function(JourneyRunner, opaJourney, RedemptionsList, RedemptionsObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('zdjcustloyaltyapp/redemptions') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheRedemptionsList: RedemptionsList,
					onTheRedemptionsObjectPage: RedemptionsObjectPage
                }
            },
            opaJourney.run
        );
    }
);