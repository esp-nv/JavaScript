function solve(input) {
  let index = 0;
  let balance = 0;

  const validCoins = [0.1, 0.2, 0.5, 1, 2];
  const catalog = {
    Nuts: 2.0,
    Water: 0.7,
    Crisps: 1.5,
    Soda: 0.8,
    Coke: 1.0,
  };

  // Фаза 1: Приемане на монети до "Start"
  while (index < input.length && input[index] !== "Start") {
    const coin = Number(input[index]);

    if (validCoins.includes(coin)) {
      balance = Number((balance + coin).toFixed(2));
    } else {
      console.log(`Cannot accept ${input[index]}`);
    }

    index++;
  }

  // Прескачаме командата "Start"
  index++;

  // Фаза 2: Закупуване на продукти до "End"
  while (index < input.length && input[index] !== "End") {
    const product = input[index];
    const price = catalog[product];

    if (price === undefined) {
      console.log("Invalid product");
    } else if (balance < price) {
      console.log("Sorry, not enough money");
    } else {
      balance = Number((balance - price).toFixed(2));
      console.log(`Purchased ${product.toLowerCase()}`);
    }

    index++;
  }

  console.log(`Change: ${balance.toFixed(2)}`);
}

// Примерни извиквания:
solve(["1", "1", "0.5", "0.6", "Start", "Coke", "Soda", "Crisps", "End"]);
