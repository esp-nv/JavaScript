function solve(sequence, bombInfo) {
  const numbers = [...sequence];
  const [bombNumber, power] = bombInfo;

  let bombIndex = numbers.indexOf(bombNumber);

  while (bombIndex !== -1) {
    const startIndex = Math.max(0, bombIndex - power);
    const endIndex = Math.min(numbers.length - 1, bombIndex + power);
    const deleteCount = endIndex - startIndex + 1;

    numbers.splice(startIndex, deleteCount);
    bombIndex = numbers.indexOf(bombNumber);
  }

  const remainingSum = numbers.reduce((acc, num) => acc + num, 0);
  console.log(remainingSum);
}

// Примерни извиквания:
solve([1, 2, 2, 4, 2, 2, 2, 9], [4, 2]);             // 12
solve([1, 4, 4, 2, 8, 9, 1], [9, 3]);                // 5
solve([1, 7, 7, 1, 2, 3], [7, 1]);                   // 6
solve([1, 1, 2, 1, 1, 1, 2, 1, 1, 1], [2, 1]);       // 4
