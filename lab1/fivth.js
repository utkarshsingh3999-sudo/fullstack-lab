function loginUser() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ userId: 101 }), 1000);
  });
}

function getUserProfile(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ name: "Suryansh" }), 1000);
  });
}

function getUserPosts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["Post1", "Post2"]), 1000);
  });
}

loginUser()
  .then((user) => getUserProfile(user.userId))
  .then((profile) =>
    getUserPosts().then((posts) => ({
      name: profile.name,
      posts,
    }))
  )
  .then((result) => console.log(result))
  .catch(console.error);