/**
 * The custom logic attached to the Redemptions entity to perform calculations after a READ event, ensuring the data source remains unchanged.
 * @After(event = { "READ" }, entity = "zdjcustloyaltyappSrv.Redemptions")
 * @param {(Object|Object[])} results - For the After phase only: the results of the event processing
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 */
module.exports = async function(results, request) {
    if (!results) return;

    const { Customers } = cds.entities;

    // Ensure results is an array for uniform processing
    const redemptions = Array.isArray(results) ? results : [results];

    for (const redemption of redemptions) {
        if (!redemption.customer_ID) continue;

        // Fetch the related customer data
        const customer = await SELECT.one.from(Customers).where({ ID: redemption.customer_ID });

        if (customer) {
            // Perform calculations or enrich the redemption data
            redemption.customerName = customer.name;
            redemption.totalRewardPoints = customer.totalRewardPoints;
            redemption.totalRedeemedRewardPoints = customer.totalRedeemedRewardPoints;
            redemption.remainingRewardPoints = customer.totalRewardPoints - customer.totalRedeemedRewardPoints;
        }
    }
};
