function fetchUser() {
  return new Promise((resolve, reject) => {
    Math.random() > 0.3 ? resolve("User data") : reject("User error");
  });
}

function fetchOrders() {
  return new Promise((resolve, reject) => {
    Math.random() > 0.3 ? resolve("Orders data") : reject("Orders error");
  });
}

function fetchPayments() {
  return new Promise((resolve, reject) => {
    Math.random() > 0.3 ? resolve("Payments data") : reject("Payments error");
  });
}

async function fetchAll() {
  try {
    const user = await fetchUser();
    const orders = await fetchOrders();
    const payments = await fetchPayments();
    console.log(user, orders, payments);
  } catch (err) {
    console.log("Something went wrong");
  }
}

fetchAll();