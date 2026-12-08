function solve(firstArr, secondArr) {
  const merged = firstArr.map((element, index) => {
    if (index % 2 === 0) {
      return Number(element) + Number(secondArr[index]);
    }
    return element + secondArr[index];
  });

  console.log(merged.join(" - "));
}

// Примерни извиквания:
solve(["5", "15", "23", "56", "35"], ["17", "22", "87", "36", "11"]);
solve(["13", "12312", "5", "77", "4"], ["22", "333", "5", "122", "44"]);
