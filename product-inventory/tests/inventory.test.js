const {
  calculateDiscount,
  filterProducts,
  sortInventory
} = require('../productInventory.js');


/*
=========================================
calculate Discount test cases
=========================================
*/

describe('calculateDiscount', () => {

  // Positive cases
  test('should calculate discount for the inventory (100, 20)', () => {
    expect(calculateDiscount(100, 20)).toBe(80);
  });

  test('should calculate discount for the inventory (250, 20)', () => {
    expect(calculateDiscount(250, 20)).toBe(200);
  });

  // Negative cases
  test('should throw error for negative discount percentage', () => {
    expect(() => calculateDiscount(100, -20))
      .toThrow('Invalid discount percentage');
  });

  test('should throw error if price is negative', () => {
    expect(() => calculateDiscount(-100, 20))
      .toThrow('Price cannot be negative');
  });

  // Edge cases
  test('should return original price if discount is 0%', () => {
    expect(calculateDiscount(100, 0)).toBe(100);
  });

  test('should return 0 if discount is 100%', () => {
    expect(calculateDiscount(100, 100)).toBe(0);
  });

  test('should handle decimal values correctly', () => {
    expect(calculateDiscount(99.99, 10)).toBeCloseTo(89.99, 2);
  });

});


/*
=========================================
Filter products test cases
=========================================
*/

describe('filterProducts', () => {

  // Positive case
  test('should filter products whose stock is less than 10', () => {
    const products = [
      { item: "Laptop", stock: 20 },
      { item: "Mobile", stock: 9 },
      { item: "Ipad", stock: 2 },
      { item: "Watch", stock: 15 }
    ];

    const expectedResult = [
      { item: "Mobile", stock: 9 },
      { item: "Ipad", stock: 2 }
    ];

    expect(filterProducts(products)).toEqual(expectedResult);
  });

  // Negative case
  test('should throw error if stock is negative', () => {
    const products = [
      { item: "Laptop", stock: 20 },
      { item: "Broken Item", stock: -5 }
    ];

    expect(() => filterProducts(products))
      .toThrow('The stock quantity cannot be negative');
  });

  // Edge case: stock = 0
  test('should include products with stock 0', () => {
    const products = [
      { item: "Laptop", stock: 0 },
      { item: "Mouse", stock: 0 }
    ];

    expect(filterProducts(products)).toEqual([
      { item: "Laptop", stock: 0 },
      { item: "Mouse", stock: 0 }
    ]);
  });

  // Edge case: empty array
  test('should return empty array if input is empty', () => {
    expect(filterProducts([])).toEqual([]);
  });

  // Edge case: stock = 10 not included
  test('should not include products with stock exactly 10', () => {
    const products = [{ item: "Tablet", stock: 10 }];
    expect(filterProducts(products)).toEqual([]);
  });

});


/*
=========================================
sortInventory test cases
=========================================
*/

describe('sortInventory', () => {

  // Positive case
  test('should sort items in descending stock order', () => {
    const products = [
      { item: "Mobile", stock: 2 },
      { item: "Ipad", stock: 19 },
      { item: "charger", stock: 10 }
    ];

    expect(sortInventory(products,"stock")).toEqual([
      { item: "Ipad", stock: 19 },
      { item: "charger", stock: 10 },
      { item: "Mobile", stock: 2 }
    ]);

    });
    test('should sort items in alphabetical order by item name', () => {
      const products = [
        { item: "Mobile", stock: 2 },
        { item: "Ipad", stock: 19 },
        { item: "charger", stock: 10 }
      ];

     expect(sortInventory(products,"item")).toEqual([
      { item: "charger", stock: 10 },
      { item: "Ipad", stock: 19 },
      { item: "Mobile", stock: 2 }
    ]);
  });

  // Negative case
  test('should throw error for negative stock values', () => {
    expect(() =>
      sortInventory([{ item: "Mobile", stock: -2 }],"stock")
    ).toThrow("stock cannot be negative");;
  });

  // Edge case: all zero stock
  test('should return same order when all stock is 0', () => {
    const products = [
      { item: "Laptop", stock: 0 },
      { item: "Mobile", stock: 0 }
    ];

    expect(sortInventory(products,"stock")).toEqual( [
        { item: "Laptop", stock: 0 },
        { item: "Mobile", stock: 0 }]);
  });

  // Mixed case
  test('should sort valid items and keep order as per logic', () => {
    const products = [
      { item: "Laptop", stock: 0 },
      { item: "Mobile", stock: 20 },
      { item: "Ipad", stock: 0 }
    ];

    expect(sortInventory(products,"stock")).toEqual([
      { item: "Mobile", stock: 20 },
      { item: "Laptop", stock: 0 },
      { item: "Ipad", stock: 0 }
    ]);
  });

});