function solve(year) {
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  console.log(isLeap ? "yes" : "no");
}

// Примерни извиквания:
solve(1984); // yes
solve(2003); // no
solve(4);    // yes
solve(1900); // no
