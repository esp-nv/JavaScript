function solve(number, precision) {
  const safePrecision = precision > 15 ? 15 : precision;
  const rounded = Number(number.toFixed(safePrecision));
  console.log(rounded);
}

// Примерни извиквания:
solve(3.1415926535897932384626433832795, 2); // 3.14
solve(10.5, 3);                              // 10.5
solve(3.0001, 2);                            // 3
