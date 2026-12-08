function solve(input) {
  const wagons = input[0].split(" ").map(Number);
  const maxCapacity = Number(input[1]);

  for (let i = 2; i < input.length; i++) {
    const command = input[i];

    if (command.startsWith("Add ")) {
      const passengers = Number(command.split(" ")[1]);
      wagons.push(passengers);
    } else {
      const incomingPassengers = Number(command);
      const targetIndex = wagons.findIndex(
        (currentPassengers) => currentPassengers + incomingPassengers <= maxCapacity
      );

      if (targetIndex !== -1) {
        wagons[targetIndex] += incomingPassengers;
      }
    }
  }

  console.log(wagons.join(" "));
}

// Примерни извиквания:
solve(["32 54 21 12 4 0 23", "75", "Add 10", "Add 0", "30", "10", "75"]);
solve(["0 0 0 10 2 4", "10", "Add 10", "10", "10", "10", "8", "6"]);
