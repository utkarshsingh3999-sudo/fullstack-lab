function unstableAPI() {
  return new Promise((resolve, reject) => {
    Math.random() < 0.3
      ? resolve("Success")
      : reject("Random failure");
  });
}

async function retry(fn, attempts) {
  for (let i = 1; i <= attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === attempts) {
        throw new Error("Failed after retries");
      }
      console.log(`Retrying... (${i})`);
    }
  }
}

retry(unstableAPI, 3)
  .then(console.log)
  .catch((err) => console.error(err.message));