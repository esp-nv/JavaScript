function solve(n) {
  for (let row = 1; row <= n; row++) {
    let line = "";

    for (let col = 1; col <= row; col++) {
      line += col === row ? `${row}` : `${row} `;
    }

    console.log(line);
  }
}

// Примерни извиквания:
solve(3);
solve(5);
