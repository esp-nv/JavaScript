function solve(arr, rotations) {
  const result = [...arr];
  const effectiveRotations = rotations % result.length;

  for (let i = 0; i < effectiveRotations; i++) {
    const firstElement = result.shift();
    result.push(firstElement);
  }

  console.log(result.join(" "));
}

// Примерни извиквания:
solve([51, 47, 32, 61, 21], 2);
solve([32, 21, 61, 1], 4);
solve([2, 4, 15, 31], 5);
