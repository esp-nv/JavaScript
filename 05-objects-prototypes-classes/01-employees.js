function solve(names) {
  const employees = names.map((name) => ({
    name,
    personalNum: name.length,
  }));

  for (const employee of employees) {
    console.log(`Name: ${employee.name} -- Personal Number: ${employee.personalNum}`);
  }
}

// Примерни извиквания:
solve([
  "Silas Butler",
  "Adnaan Buckley",
  "Juan Peterson",
  "Brendan Villarreal",
]);

