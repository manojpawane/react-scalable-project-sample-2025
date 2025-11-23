export const getTodos = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
  return res.json();
};


import { fetcher } from "@/shared/utils/fetcher";
import { API } from "@/shared/utils/endpoints";

const users = await fetcher(API.GET_USERS);
