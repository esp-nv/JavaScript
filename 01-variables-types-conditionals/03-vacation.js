function solve(count, type, day) {
  let singlePrice = 0;

  switch (type) {
    case "Students":
      if (day === "Friday") singlePrice = 8.45;
      else if (day === "Saturday") singlePrice = 9.80;
      else if (day === "Sunday") singlePrice = 10.46;
      break;

    case "Business":
      if (day === "Friday") singlePrice = 10.90;
      else if (day === "Saturday") singlePrice = 15.60;
      else if (day === "Sunday") singlePrice = 16.00;
      break;

    case "Regular":
      if (day === "Friday") singlePrice = 15.00;
      else if (day === "Saturday") singlePrice = 20.00;
      else if (day === "Sunday") singlePrice = 22.50;
      break;
  }

  let effectiveCount = count;
  if (type === "Business" && count >= 100) {
    effectiveCount -= 10;
  }

  let totalPrice = effectiveCount * singlePrice;

  if (type === "Students" && count >= 30) {
    totalPrice *= 0.85;
  } else if (type === "Regular" && count >= 10 && count <= 20) {
    totalPrice *= 0.95;
  }

  console.log(`Total price: ${totalPrice.toFixed(2)}`);
}

// Примерни извиквания:
solve(30, "Students", "Sunday");   // Total price: 266.73
solve(40, "Regular", "Saturday");  // Total price: 800.00
solve(105, "Business", "Friday");  // Total price: 1035.50