function solve(firstChar, secondChar) {
  const firstCode = firstChar.charCodeAt(0);
  const secondCode = secondChar.charCodeAt(0);

  const startCode = Math.min(firstCode, secondCode);
  const endCode = Math.max(firstCode, secondCode);

  const characters = [];

  for (let code = startCode + 1; code < endCode; code++) {
    characters.push(String.fromCharCode(code));
  }

  console.log(characters.join(" "));
}

// Примерни извиквания:
solve("a", "d"); // b c
solve("#", ":"); // $ % & ' ( ) * + , - . / 0 1 2 3 4 5 6 7 8 9
solve("C", "#"); // $ % & ' ( ) * + , - . / 0 1 2 3 4 5 6 7 8 9 : ; < = > ? @ A B
