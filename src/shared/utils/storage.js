export const storage = {
  get: (key) => JSON.parse(localStorage.getItem(key)),
  set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
  remove: (key) => localStorage.removeItem(key),
};


// import { storage } from "@/shared/utils/storage";

// storage.set("token", "abc123");

// const token = storage.get("token");

// storage.remove("token");
