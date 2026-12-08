function solve(age) {
  if (typeof age !== "number" || Number.isNaN(age) || age < 0) {
    console.log("out of bounds");
    return;
  }

  if (age <= 2) {
    console.log("baby");
  } else if (age <= 13) {
    console.log("child");
  } else if (age <= 19) {
    console.log("teenager");
  } else if (age <= 65) {
    console.log("adult");
  } else {
    console.log("elder");
  }
}

// Примерни извиквания:
solve(20);  // adult
solve(1);   // baby
solve(100); // elder
solve(-1);  // out of bounds
