function solve(input) {
  const resources = new Map();

  for (let i = 0; i < input.length; i += 2) {
    const resource = input[i];
    const quantity = Number(input[i + 1]);

    const currentAmount = resources.get(resource) ?? 0;
    resources.set(resource, currentAmount + quantity);
  }

  for (const [resource, quantity] of resources) {
    console.log(`${resource} -> ${quantity}`);
  }
}

// Примерни извиквания:
solve(["Gold", "155", "Silver", "10", "Copper", "17"]);
solve(["gold", "155", "silver", "10", "copper", "17", "gold", "15"]);

