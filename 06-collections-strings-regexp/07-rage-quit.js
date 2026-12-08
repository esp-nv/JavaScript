function solve(input) {
  const pairRegex = /(?<text>[^\d]+)(?<count>\d+)/g;
  const outputParts = [];

  for (const match of input.matchAll(pairRegex)) {
    const upperText = match.groups.text.toUpperCase();
    const repeatCount = Number(match.groups.count);

    outputParts.push(upperText.repeat(repeatCount));
  }

  const finalMessage = outputParts.join("");
  const uniqueSymbolsCount = new Set(finalMessage).size;

  console.log(`Unique symbols used: ${uniqueSymbolsCount}`);
  console.log(finalMessage);
}

// Примерни извиквания:
solve("a3");
solve("aSd2&5s@1");
