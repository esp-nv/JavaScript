function solve(a, b, c) {
  const minOfTwo = (x, y) => (x < y ? x : y);
  const smallest = minOfTwo(minOfTwo(a, b), c);

  console.log(smallest);
}

// Примерни извиквания:
solve(2, 5, 3);       // 2
solve(600, 342, 123); // 123
solve(25, 21, 4);     // 4
