function solve(rows) {
  for (const row of rows) {
    const [town, latStr, lonStr] = row.split(" | ");

    const townObj = {
      town,
      latitude: Number(latStr).toFixed(2),
      longitude: Number(lonStr).toFixed(2),
    };

    console.log(townObj);
  }
}

// Примерни извиквания:
solve([
  "Sofia | 42.696552 | 23.32601",
  "Beijing | 39.913818 | 116.363625",
]);
