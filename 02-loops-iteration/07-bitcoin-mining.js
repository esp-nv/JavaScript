function solve(goldShift) {
  const GOLD_PRICE_PER_GRAM = 67.51;
  const BITCOIN_PRICE = 11949.16;

  let totalMoney = 0;
  let bitcoinsBought = 0;
  let firstBitcoinDay = 0;

  for (let i = 0; i < goldShift.length; i++) {
    const day = i + 1;
    let dailyGold = goldShift[i];

    // На всеки трети ден се крадат 30% от дневното злато
    if (day % 3 === 0) {
      dailyGold *= 0.70;
    }

    totalMoney += dailyGold * GOLD_PRICE_PER_GRAM;

    while (totalMoney >= BITCOIN_PRICE) {
      totalMoney -= BITCOIN_PRICE;
      bitcoinsBought++;

      if (firstBitcoinDay === 0) {
        firstBitcoinDay = day;
      }
    }
  }

  console.log(`Bought bitcoins: ${bitcoinsBought}`);
  if (bitcoinsBought > 0) {
    console.log(`Day of the first purchased bitcoin: ${firstBitcoinDay}`);
  }
  console.log(`Left money: ${totalMoney.toFixed(2)} lv.`);
}

// Примерни извиквания:
solve([100, 200, 300]);
solve([50, 100]);
