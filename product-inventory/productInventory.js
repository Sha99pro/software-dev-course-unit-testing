
// calculate Discount function
function calculateDiscount(price, discount) {
  if (price < 0) {
    throw new Error("Price cannot be negative");
  }

  if (discount < 0) {
    throw new Error("Invalid discount percentage");
  }

  return price - (price * discount) / 100;
}



//Filter products
function filterProducts(products) {
  return products.filter(prod => {
    if (prod.stock < 0) {
      throw new Error("The stock quantity cannot be negative");
    }
    return prod.stock < 10;
  });
}



//Sort Inventory
function sortInventory(products) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].stock < 0) {
      throw new Error("items cannot have negative stock values");
    }
  }

  return products.sort((a, b) => b.stock - a.stock);
}

module.exports ={calculateDiscount, filterProducts, sortInventory};