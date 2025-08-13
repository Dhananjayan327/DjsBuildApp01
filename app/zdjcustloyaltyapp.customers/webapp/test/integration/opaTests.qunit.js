sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'zdjcustloyaltyapp/customers/test/integration/FirstJourney',
		'zdjcustloyaltyapp/customers/test/integration/pages/CustomersList',
		'zdjcustloyaltyapp/customers/test/integration/pages/CustomersObjectPage'
    ],
    function(JourneyRunner, opaJourney, CustomersList, CustomersObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('zdjcustloyaltyapp/customers') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheCustomersList: CustomersList,
					onTheCustomersObjectPage: CustomersObjectPage
                }
            },
            opaJourney.run
        );
    }
);