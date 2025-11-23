import { useState } from "react";
import useLogin from "../hooks/useLogin";

export default function LoginForm() {
  const [values, setValues] = useState({ email: "", password: "" });
  const login = useLogin();

  const handleSubmit = async () => {
    const res = await login(values);
    if (res) window.location.href = "/todos";
  };

  return (
    <div>
      <input
        placeholder="Email"
        onChange={(e) => setValues({ ...values, email: e.target.value })}
      />
      <input
        placeholder="Password"
        type="password"
        onChange={(e) =>
          setValues({ ...values, password: e.target.value })
        }
      />
      <button onClick={handleSubmit}>Login</button>
    </div>
  );
}
