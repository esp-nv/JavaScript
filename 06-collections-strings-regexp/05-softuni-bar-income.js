function solve(lines) {
  const orderRegex =
    /^%(?<customer>[A-Z][a-z]+)%[^|$%.]*<(?<product>[^|$%.]+)>[^|$%.]*\|(?<count>\d+)\|[^|$%.\d]*(?<price>\d+(?:\.\d+)?)\$$/;

  let totalIncome = 0;

  for (const line of lines) {
    if (line === "end of shift") {
      break;
    }

    const match = line.match(orderRegex);
    if (match) {
      const { customer, product, count, price } = match.groups;
      const orderTotal = Number(count) * Number(price);
      totalIncome += orderTotal;

      console.log(`${customer}: ${product} - ${orderTotal.toFixed(2)}`);
    }
  }

  console.log(`Total income: ${totalIncome.toFixed(2)}`);
}

// Примерни извиквания:
solve([
  "%George%<Croissant>|2|10.3$",
  "%Peter%<Gum>|1|1.3$",
  "%Maria%<Cola>|1|2.4$",
  "end of shift",
]);
