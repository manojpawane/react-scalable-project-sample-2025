import { useTodosQuery } from "../hooks/useTodosQuery";

export default function TodoList() {
  const { data, isLoading } = useTodosQuery();

  if (isLoading) return <p>Loading todos...</p>;

  return (
    <>
      <h3>Server Todos</h3>
      {data.map((todo) => (
        <p key={todo.id}>{todo.title}</p>
      ))}
    </>
  );
}
