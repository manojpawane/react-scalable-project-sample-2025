import { loginSchema } from "../schema/loginSchema";
import { loginApi } from "../services/authApi";
import { useAuthStore } from "../store/authStore";

export default function useLogin() {
  const setUser = useAuthStore((s) => s.setUser);

  return async function handleLogin(values) {
    const result = loginSchema.safeParse(values);

    if (!result.success) {
      alert("Invalid input");
      return null;
    }

    const user = await loginApi(values);
    // Mapper
    const mappedUser = authMapper(apiResponse);
    setUser(user);
    return user;
  };
}
