import { Routes, Route } from "react-router-dom";
import LoginPage from "../features/auth/pages/LoginPage";
import TodoPage from "../features/todos/pages/TodoPage";
import AuthGuard from "../features/auth/components/AuthGuard";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      <Route
        path="/todos"
        element={
          <AuthGuard>
            <TodoPage />
          </AuthGuard>
        }
      />
    </Routes>
  );
}
