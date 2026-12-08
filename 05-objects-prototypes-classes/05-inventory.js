function solve(input) {
  const heroes = input.map((line) => {
    const [name, levelStr, itemsStr] = line.split(" / ");
    return {
      name,
      level: Number(levelStr),
      items: itemsStr ? itemsStr.split(", ") : [],
    };
  });

  heroes.sort((a, b) => a.level - b.level);

  for (const hero of heroes) {
    console.log(`Hero: ${hero.name}`);
    console.log(`level => ${hero.level}`);
    console.log(`items => ${hero.items.join(", ")}`);
  }
}

// Примерни извиквания:
solve([
  "Isacc / 25 / Apple, GravityGun",
  "Derek / 12 / BarrelVest, DestructionSword",
  "Hes / 1 / Desolator, Sentinel, Antara",
]);
