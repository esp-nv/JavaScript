function solve(input) {
  const catalogue = input.map((entry) => {
    const [name, priceStr] = entry.split(" : ");
    return {
      name,
      price: Number(priceStr),
    };
  });

  catalogue.sort((a, b) => a.name.localeCompare(b.name));

  let currentGroupLetter = "";

  for (const product of catalogue) {
    const firstLetter = product.name[0].toUpperCase();

    if (firstLetter !== currentGroupLetter) {
      currentGroupLetter = firstLetter;
      console.log(currentGroupLetter);
    }

    console.log(`  ${product.name}: ${product.price}`);
  }
}

// Примерни извиквания:
solve([
  "Appricot : 20.4",
  "Fridge : 1500",
  "TV : 1499",
  "Deodorant : 10",
  "Boiler : 300",
  "Apple : 1.25",
  "Anti-Bug Spray : 15",
  "T-Shirt : 10",
]);
