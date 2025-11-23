import { useQuery } from "@tanstack/react-query";
import { getTodos } from "../services/todoApi";

export function useTodosQuery() {
  return useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });
}
