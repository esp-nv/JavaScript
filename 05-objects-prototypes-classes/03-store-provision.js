function solve(currentStock, delivery) {
  const store = {};

  for (let i = 0; i < currentStock.length; i += 2) {
    const product = currentStock[i];
    const quantity = Number(currentStock[i + 1]);
    store[product] = quantity;
  }

  for (let i = 0; i < delivery.length; i += 2) {
    const product = delivery[i];
    const quantity = Number(delivery[i + 1]);

    if (Object.hasOwn(store, product)) {
      store[product] += quantity;
    } else {
      store[product] = quantity;
    }
  }

  for (const [product, quantity] of Object.entries(store)) {
    console.log(`${product} -> ${quantity}`);
  }
}

// Примерни извиквания:
solve(
  ["Chips", "5", "CocaCola", "9", "Bananas", "14", "Pasta", "4", "Beer", "2"],
  ["Flour", "44", "Oil", "12", "Pasta", "7", "Tomatoes", "70", "Bananas", "30"]
);
