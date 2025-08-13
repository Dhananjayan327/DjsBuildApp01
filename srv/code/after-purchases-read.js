/**
 * The custom logic attached to the Purchases entity to perform calculations after a READ event, ensuring the data source remains unchanged.
 * @After(event = { "READ" }, entity = "zdjcustloyaltyappSrv.Purchases")
 * @param {(Object|Object[])} results - For the After phase only: the results of the event processing
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 */
module.exports = async function(results, request) {
    if (!results) return;

    // Ensure results is an array for uniform processing
    const purchases = Array.isArray(results) ? results : [results];

    for (const purchase of purchases) {
        // Calculate total purchase value and total reward points
        // Assuming purchaseValue and rewardPoints are already part of the purchase entity
        if (purchase.purchaseValue !== undefined && purchase.rewardPoints !== undefined) {
            purchase.totalPurchaseValue = purchase.purchaseValue;
            purchase.totalRewardPoints = purchase.rewardPoints;
        }
    }
};
