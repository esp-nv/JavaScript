function solve() {
  const executionOrder = [];

  executionOrder.push("1. Sync Start");

  setTimeout(() => {
    executionOrder.push("5. Macrotask (setTimeout)");
    console.log(executionOrder.join(" -> "));
  }, 0);

  Promise.resolve().then(() => {
    executionOrder.push("3. Microtask (Promise)");
  });

  queueMicrotask(() => {
    executionOrder.push("4. Microtask (queueMicrotask)");
  });

  executionOrder.push("2. Sync End");
}

// Изпълнение:
solve();
