import { todoSchema } from "../schema/todoSchema";
import { useTodoStore } from "../store/todoStore";

export function useAddTodo() {
  const addTodo = useTodoStore((s) => s.addTodo);

  return (title) => {
    const result = todoSchema.safeParse({ title });
    if (!result.success) {
      alert("Invalid todo");
      return;
    }
    addTodo({ title });
  };
}
