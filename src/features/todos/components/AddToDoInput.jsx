import { useState } from "react";
import { useAddTodo } from "../hooks/useAddTodo";
import { useTodoStore } from "../store/todoStore";

export default function AddTodoInput() {
  const [title, setTitle] = useState("");
  const addTodo = useAddTodo();
  const todos = useTodoStore((s) => s.todos);

  return (
    <div>
      <input
        placeholder="Add todo"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addTodo(title)}
      />
      <h3>Local Todos</h3>
      {todos.map((t, i) => (
        <p key={i}>{t.title}</p>
      ))}
    </div>
  );
}
