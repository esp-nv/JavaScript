function solve(startingYield) {
  let currentYield = startingYield;
  let days = 0;
  let totalSpice = 0;

  while (currentYield >= 100) {
    days++;
    totalSpice += currentYield;
    totalSpice -= 26; // Дневна консумация на миньорите
    currentYield -= 10;
  }

  // Финална консумация при изоставяне на находището
  if (totalSpice >= 26) {
    totalSpice -= 26;
  } else {
    totalSpice = 0;
  }

  console.log(days);
  console.log(totalSpice);
}

// Примерни извиквания:
solve(111); // 2, 134
solve(450); // 36, 8938
