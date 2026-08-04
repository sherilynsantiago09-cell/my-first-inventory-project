function checkInventory() {
  var productName = "Sample Product";
  var availableStock = 20;
  var weeklySales = 5;

  var weeksLeft = availableStock / weeklySales;

  Logger.log("Product: " + productName);
  Logger.log("Available stock: " + availableStock);
  Logger.log("Weeks left: " + weeksLeft);

  if (weeksLeft <= 4) {
    Logger.log("Replenishment needed.");
  } else {
    Logger.log("Inventory is healthy.");
  }
}
