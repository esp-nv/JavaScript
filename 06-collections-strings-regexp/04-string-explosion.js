function solve(text) {
  const result = [];
  let explosionStrength = 0;

  for (let i = 0; i < text.length; i++) {
    const currentChar = text[i];

    if (currentChar === ">") {
      result.push(currentChar);
      explosionStrength += Number(text[i + 1]);
    } else if (explosionStrength > 0) {
      explosionStrength--;
    } else {
      result.push(currentChar);
    }
  }

  console.log(result.join(""));
}

// Примерни извиквания:
solve("abv>1>1>2>2asdasd");
solve("pesho>2sis>1a>2akarate>4hexmaster");
