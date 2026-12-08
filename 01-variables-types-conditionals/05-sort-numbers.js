function solve(a, b, c) {
  let first = a;
  let second = b;
  let third = c;

  if (first < second) {
    [first, second] = [second, first];
  }
  if (first < third) {
    [first, third] = [third, first];
  }
  if (second < third) {
    [second, third] = [third, second];
  }

  console.log(first);
  console.log(second);
  console.log(third);
}

// Примерни извиквания:
solve(2, 1, 3);  // 3, 2, 1
solve(-2, 1, 3); // 3, 1, -2
