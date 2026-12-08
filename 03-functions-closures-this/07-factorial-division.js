function solve(firstNum, secondNum) {
  const calculateFactorial = (n) => {
    if (n <= 1) return 1;
    return n * calculateFactorial(n - 1);
  };

  const firstFactorial = calculateFactorial(firstNum);
  const secondFactorial = calculateFactorial(secondNum);
  const divisionResult = firstFactorial / secondFactorial;

  console.log(divisionResult.toFixed(2));
}

// Примерни извиквания:
solve(5, 2); // 60.00
solve(6, 2); // 360.00
