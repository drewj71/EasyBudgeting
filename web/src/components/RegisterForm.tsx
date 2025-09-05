// src/components/RegisterForm.tsx
import { useForm } from "react-hook-form";
import { useAuth } from "../hooks/useAuth";

interface RegisterFormValues {
  email: string;
  password: string;
}

export const RegisterForm: React.FC = () => {
  const { register: registerInput, handleSubmit } = useForm<RegisterFormValues>();
  const { register: registerUser } = useAuth();

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      await registerUser(data.email, data.password);
      alert("Registered! You can now log in.");
    } catch (err) {
      alert("Registration failed");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...registerInput("email")} placeholder="Email" />
      <input {...registerInput("password")} type="password" placeholder="Password" />
      <button type="submit">Register</button>
    </form>
  );
};
