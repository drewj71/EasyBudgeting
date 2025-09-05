// src/components/LoginForm.tsx
import { useForm } from "react-hook-form";
import { useAuth } from "../hooks/useAuth";

interface LoginFormValues {
  email: string;
  password: string;
}

export const LoginForm: React.FC = () => {
  const { register: registerInput, handleSubmit } = useForm<LoginFormValues>();
  const { login } = useAuth();

  const onSubmit = async (data: LoginFormValues) => {
    try {
      await login(data.email, data.password);
      alert("Logged in!");
    } catch (err) {
      alert("Login failed");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...registerInput("email")} placeholder="Email" />
      <input {...registerInput("password")} type="password" placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  );
};
