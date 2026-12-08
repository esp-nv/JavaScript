function solve(commands) {
  const guests = [];

  for (const command of commands) {
    const tokens = command.split(" ");
    const name = tokens[0];
    const isNotGoing = command.includes("not going!");

    if (isNotGoing) {
      const index = guests.indexOf(name);
      if (index !== -1) {
        guests.splice(index, 1);
      } else {
        console.log(`${name} is not in the list!`);
      }
    } else {
      if (guests.includes(name)) {
        console.log(`${name} is already in the list!`);
      } else {
        guests.push(name);
      }
    }
  }

  console.log(guests.join("\n"));
}

// Примерни извиквания:
solve(["Allie is going!", "George is going!", "John is not going!", "George is not going!"]);
solve(["Tom is going!", "Annie is going!", "Tom is going!", "Garry is going!", "Jerry is going!"]);
