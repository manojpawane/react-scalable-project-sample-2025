export async function loginApi({ email, password }) {
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve({
        id: 1,
        name: "Manoj",
        email,
        token: "sample-jwt-token",
      });
    }, 800)
  );
}

export async function validateTokenApi(token) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (token === "sample-jwt-token") {
        resolve({
          id: 1,
          name: "Manoj",
          email: "manoj@gmail.com",
        });
      } else {
        reject("Invalid token");
      }
    }, 500);
  });
}
