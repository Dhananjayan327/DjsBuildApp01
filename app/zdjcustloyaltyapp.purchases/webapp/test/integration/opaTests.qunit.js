sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'zdjcustloyaltyapp/purchases/test/integration/FirstJourney',
		'zdjcustloyaltyapp/purchases/test/integration/pages/PurchasesList',
		'zdjcustloyaltyapp/purchases/test/integration/pages/PurchasesObjectPage'
    ],
    function(JourneyRunner, opaJourney, PurchasesList, PurchasesObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('zdjcustloyaltyapp/purchases') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onThePurchasesList: PurchasesList,
					onThePurchasesObjectPage: PurchasesObjectPage
                }
            },
            opaJourney.run
        );
    }
);