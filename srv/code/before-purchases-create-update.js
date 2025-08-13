/**
 * The custom logic attached to the Purchases entity to calculate reward points as one tenth of the purchase value and update the total purchase value of the related customer.
 * @Before(event = { "CREATE","UPDATE" }, entity = "zdjcustloyaltyappSrv.Purchases")
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 */
module.exports = async function(request) {
  const { Purchases, Customers } = cds.entities;

  // Extract data from the request
  const { purchaseValue, customer_ID } = request.data;

  // Ensure purchaseValue and customer_ID are defined
  if (purchaseValue !== undefined && customer_ID !== undefined) {
    // Calculate reward points as one tenth of the purchase value
    const rewardPoints = Math.floor(purchaseValue / 10);

    // Set the reward points in the request data
    request.data.rewardPoints = rewardPoints;

    // Update the total purchase value of the related customer
    const customer = await SELECT.one.from(Customers).where({ ID: customer_ID });

    if (customer) {
      const updatedTotalPurchaseValue = (customer.totalPurchaseValue || 0) + purchaseValue;
      await UPDATE(Customers).set({ totalPurchaseValue: updatedTotalPurchaseValue }).where({ ID: customer_ID });
    }
  }
}
