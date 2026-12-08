function solve(input) {
  const initialBalance = Number(input[0]);
  let balance = initialBalance;

  const catalog = {
    "OutFall 4": 39.99,
    "CS: OG": 15.99,
    "Zplinter Zell": 19.99,
    "Honored 2": 59.99,
    "RoverWatch": 29.99,
    "RoverWatch Origins Edition": 39.99,
  };

  for (let i = 1; i < input.length; i++) {
    const command = input[i];
    if (command === "Game Time") {
      break;
    }

    const price = catalog[command];
    if (price === undefined) {
      console.log("Not Found");
      continue;
    }

    if (balance < price) {
      console.log("Too Expensive");
      continue;
    }

    balance -= price;
    console.log(`Bought ${command}`);

    if (balance === 0) {
      console.log("Out of money!");
      return;
    }
  }

  const totalSpent = initialBalance - balance;
  console.log(`Total spent: $${totalSpent.toFixed(2)}. Remaining: $${balance.toFixed(2)}`);
}

// Примерни извиквания:
solve(["120", "RoverWatch", "Honored 2", "Game Time"]);
solve(["19.99", "Re Logic", "RoverWatch", "Zplinter Zell", "Game Time"]);
