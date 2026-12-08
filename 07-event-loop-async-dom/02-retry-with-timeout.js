function withTimeout(promise, timeoutMs) {
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeoutMs);
  });

  return Promise.race([promise, timeoutPromise]);
}

async function fetchWithTimeoutAndRetry(asyncTask, timeoutMs, maxRetries) {
  let lastError;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const result = await withTimeout(asyncTask(attempt), timeoutMs);
      console.log(`Success on attempt ${attempt}: ${result}`);
      return result;
    } catch (error) {
      lastError = error;
    }
  }

  console.log(`Failed after ${maxRetries} attempts: ${lastError.message}`);
  return null;
}

// Примерен тест: симулира операция, която успява на 2-рия опит
const flakyService = (attempt) =>
  new Promise((resolve, reject) => {
    const delay = attempt === 1 ? 300 : 50;
    setTimeout(() => resolve("Data received"), delay);
  });

await fetchWithTimeoutAndRetry(flakyService, 150, 3);
