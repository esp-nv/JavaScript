function solve(input) {
  const username = input[0];
  let correctPassword = "";

  // Обръщане на низа чрез цикъл
  for (let i = username.length - 1; i >= 0; i--) {
    correctPassword += username[i];
  }

  let failedAttempts = 0;
  let index = 1;

  while (index < input.length) {
    const attempt = input[index];

    if (attempt === correctPassword) {
      console.log(`User ${username} logged in.`);
      return;
    }

    failedAttempts++;

    if (failedAttempts === 4) {
      console.log(`User ${username} blocked!`);
      return;
    }

    console.log("Incorrect password. Try again.");
    index++;
  }
}

// Примерни извиквания:
solve(["Acer", "login", "go", "let me in", "recA"]);
solve(["sunny", "rainy", "cloudy", "sunny", "not sunny"]);
