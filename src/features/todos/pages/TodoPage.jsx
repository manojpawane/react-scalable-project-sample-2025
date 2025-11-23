import TodoList from "../components/TodoList";
import AddTodoInput from "../components/AddTodoInput";

export default function TodoPage() {
  return (
    <div>
      <h1>Todo App</h1>
      <TodoList />
      <AddTodoInput />
    </div>
  );
}
