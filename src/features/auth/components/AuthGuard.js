import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { useAuthCheck } from "../hooks/useAuthCheck";

export default function AuthGuard({ children }) {
  const token = useAuthStore((s) => s.token);

  const { isLoading, isError } = useAuthCheck();

  if (!token) return <Navigate to="/" />;

  if (isLoading) return <p>Checking authentication...</p>;

  if (isError) return <Navigate to="/" />;

  return children;
}
