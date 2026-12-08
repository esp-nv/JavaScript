function solve(input) {
  const companies = new Map();

  for (const line of input) {
    const [company, employeeId] = line.split(" -> ");

    if (!companies.has(company)) {
      companies.set(company, new Set());
    }

    companies.get(company).add(employeeId);
  }

  const sortedCompanies = [...companies.entries()].sort((a, b) =>
    a[0].localeCompare(b[0])
  );

  for (const [company, employeeIds] of sortedCompanies) {
    console.log(company);
    for (const id of employeeIds) {
      console.log(`-- ${id}`);
    }
  }
}

// Примерни извиквания:
solve([
  "SoftUni -> AA12345",
  "SoftUni -> BB12345",
  "Microsoft -> CC12345",
  "HP -> BB12345",
]);
