function api1() {
  return new Promise((resolve) => setTimeout(() => resolve("API 1"), 1000));
}

function api2() {
  return new Promise((resolve) => setTimeout(() => resolve("API 2"), 2000));
}

function api3() {
  return new Promise((resolve) => setTimeout(() => resolve("API 3"), 3000));
}

async function runParallel() {
  const start = Date.now();

  const results = await Promise.all([api1(), api2(), api3()]);

  const end = Date.now();
  console.log(results);
  console.log("Time:", (end - start) / 1000, "seconds");
}

runParallel();