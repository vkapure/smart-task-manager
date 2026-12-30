import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthCard from "@/component/AuthCard";
import FormError from "@/component/FormError";
import TextField from "@/component/TextField";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { loginSchema } from "@/utils/validation";

function Login() {
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema) });

  async function onSubmit(values) {
    try {
      await login(values); // PublicRoute then redirects into the app
    } catch (error) {
      setError("root", { message: error.message });
    }
  }

  return (
    <AuthCard
      title="Login to your account"
      description="Enter your email below to login to your account"
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="grid gap-5"
      >
        <FormError error={errors.root} />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="m@example.com"
          error={errors.email}
          {...register("email")}
        />
        <TextField
          label="Password"
          type="password"
          autoComplete="current-password"
          error={errors.password}
          {...register("password")}
        />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Login"}
        </Button>
        <div className="flex justify-between text-sm">
          <Link to="/signup" className="underline-offset-4 hover:underline">
            Create an account
          </Link>
          <Link
            to="/forgot-password"
            className="text-muted-foreground underline-offset-4 hover:underline"
          >
            Forgot your password?
          </Link>
        </div>
      </form>
    </AuthCard>
  );
}

export default Login;
