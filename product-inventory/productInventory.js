
// calculate Discount function
function calculateDiscount(price, discount) {
  if (price < 0) {
    throw new Error("Price cannot be negative");
  }

  if (discount < 0) {
    throw new Error("Invalid discount percentage");
  }

  //  Added for checking the type of price and discount 
  if(typeof price !== "number" || typeof discount !== "number" ) {
    throw new Error('Price and discount must be number');
  }


  return price - (price * discount) / 100;
}


//Filter products
function filterProducts(products) {
  // Added for testing product is an Array
  if (!Array.isArray(products)){
    throw new Error("Product must be an array");
  }
  return products.filter(prod => {
    if (prod.stock < 0) {
      throw new Error("The stock quantity cannot be negative");
    }
    return prod.stock < 10;
  });
}

//Sort Inventory
function sortInventory(products,key) {
  // new code
    if (!Array.isArray(products)) {
        throw new Error("products must be an array");
    }

    if (typeof key !== "string") {
        throw new Error("Key must be a string");
    }

    // validation BEFORE sorting
    for (let p of products) {
       if (!(key in p)) {
         throw new Error(`Key "${key}" does not exist`);
      }

      if (typeof p[key] === "number" && p[key] < 0) {
          throw new Error(`${key} cannot be negative`);
      }
      
    }
  
    return [...products].sort((a, b) => {
    const valA = a[key];
    const valB = b[key];

    if (typeof valA === "number" && typeof valB === "number") {
        return valB - valA; // numeric sort (descending)
    }

    return valA.localeCompare(valB); // string sort (A-Z)

    });
  }
   // console.log(sortInventory(products,"stock"));
   //  console.log(sortInventory(products,"item"));

    //old code

  /* //Sort Inventory
    function sortInventory(products){
    for (let i = 0; i < products.length; i++) {
    if (products[i].stock < 0) {
      throw new Error("items cannot have negative stock values");
    }
  }
  
  return products.sort((a, b) => b.stock - a.stock);
  }*/


module.exports ={calculateDiscount, filterProducts, sortInventory};