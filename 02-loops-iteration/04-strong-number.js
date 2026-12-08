function solve(num) {
  let temp = num;
  let factorialSum = 0;

  while (temp > 0) {
    const digit = temp % 10;

    let factorial = 1;
    for (let i = 2; i <= digit; i++) {
      factorial *= i;
    }

    factorialSum += factorial;
    temp = Math.trunc(temp / 10);
  }

  console.log(factorialSum === num ? "yes" : "no");
}

// Примерни извиквания:
solve(145);   // yes
solve(3451);  // no
solve(40585); // yes
