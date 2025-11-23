import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../store/authStore";
import { validateTokenApi } from "../services/authApi";

export function useAuthCheck() {
  const token = useAuthStore((s) => s.token);
  const setUser = useAuthStore((s) => s.setUser);

  return useQuery({
    queryKey: ["auth-check", token],
    queryFn: () => validateTokenApi(token),
    enabled: !!token,        // only run if token exists
    retry: false,

    onSuccess: (user) => {
      setUser(user);
    },

    onError: () => {
      // token invalid, remove it
      localStorage.removeItem("token");
    },
  });
}
