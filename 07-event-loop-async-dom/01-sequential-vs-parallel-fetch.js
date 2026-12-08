function fetchUserById(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) {
        reject(new Error(`Invalid user ID: ${id}`));
        return;
      }
      resolve({ id, name: `User #${id}` });
    }, 100);
  });
}

async function solve(userIds) {
  try {
    const userPromises = userIds.map((id) => fetchUserById(id));
    const users = await Promise.all(userPromises);

    const names = users.map((u) => u.name).join(", ");
    console.log(`Loaded users: ${names}`);
  } catch (error) {
    console.log(`Error loading users: ${error.message}`);
  }
}

// Примерни извиквания:
await solve([1, 2, 3]);
await solve([1, -5, 3]);
