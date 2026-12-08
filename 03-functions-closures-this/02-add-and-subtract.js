function solve(a, b, c) {
  const sum = (x, y) => x + y;
  const subtract = (sumResult, z) => sumResult - z;

  const totalSum = sum(a, b);
  const result = subtract(totalSum, c);

  console.log(result);
}

// Примерни извиквания:
solve(23, 6, 10);  // 19
solve(1, 17, 30);  // -12
solve(42, 58, 100); // 0
