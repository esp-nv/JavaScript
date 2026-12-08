function solve(input) {
  const tickets = input.split(/\s*,\s*/);
  const winningRegex = /([@#$^])\1{5,9}/;

  for (const ticket of tickets) {
    if (ticket.length !== 20) {
      console.log("invalid ticket");
      continue;
    }

    const leftHalf = ticket.slice(0, 10);
    const rightHalf = ticket.slice(10);

    const leftMatch = leftHalf.match(winningRegex);
    const rightMatch = rightHalf.match(winningRegex);

    if (leftMatch && rightMatch && leftMatch[1] === rightMatch[1]) {
      const symbol = leftMatch[1];
      const matchLength = Math.min(leftMatch[0].length, rightMatch[0].length);

      if (matchLength === 10) {
        console.log(`ticket "${ticket}" - ${matchLength}${symbol} Jackpot!`);
      } else {
        console.log(`ticket "${ticket}" - ${matchLength}${symbol}`);
      }
    } else {
      console.log(`ticket "${ticket}" - no match`);
    }
  }
}

// Примерни извиквания:
solve("Cash$$$$$$Ca$$$$$$sh");
solve("$$$$$$$$$$$$$$$$$$$$, aabb  , th@@@@@@eemo@@@@@@ey");
