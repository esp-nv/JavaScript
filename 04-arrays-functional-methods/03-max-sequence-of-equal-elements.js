function solve(arr) {
  let maxLength = 1;
  let bestElement = arr[0];

  let currentLength = 1;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] === arr[i - 1]) {
      currentLength++;
      if (currentLength > maxLength) {
        maxLength = currentLength;
        bestElement = arr[i];
      }
    } else {
      currentLength = 1;
    }
  }

  const longestSequence = Array(maxLength).fill(bestElement);
  console.log(longestSequence.join(" "));
}

// Примерни извиквания:
solve([2, 1, 1, 2, 3, 3, 2, 2, 2, 1]);
solve([1, 1, 1, 2, 3, 1, 3, 3]);
solve([0, 1, 1, 5, 2, 2, 6, 3, 3]);
