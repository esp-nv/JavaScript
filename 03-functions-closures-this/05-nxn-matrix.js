function solve(n) {
  const generateRow = (size, value) => {
    const rowElements = [];
    for (let i = 0; i < size; i++) {
      rowElements.push(value);
    }
    return rowElements.join(" ");
  };

  const singleRow = generateRow(n, n);

  for (let row = 0; row < n; row++) {
    console.log(singleRow);
  }
}

// Примерни извиквания:
solve(3);
solve(2);
