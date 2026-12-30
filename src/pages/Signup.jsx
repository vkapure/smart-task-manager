import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthCard from "@/component/AuthCard";
import FormError from "@/component/FormError";
import TextField from "@/component/TextField";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { signupSchema } from "@/utils/validation";

function Signup() {
  const { signup } = useAuth();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(signupSchema) });

  async function onSubmit({ name, email, newPassword }) {
    try {
      await signup({ name, email, password: newPassword });
    } catch (error) {
      setError("root", { message: error.message });
    }
  }

  return (
    <AuthCard
      title="Create an account"
      description="Start keeping track of your tasks"
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="grid gap-5"
      >
        <FormError error={errors.root} />
        <TextField
          label="Name"
          autoComplete="name"
          error={errors.name}
          {...register("name")}
        />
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
          autoComplete="new-password"
          error={errors.newPassword}
          {...register("newPassword")}
        />
        <TextField
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword}
          {...register("confirmPassword")}
        />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Sign up"}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-foreground underline-offset-4 hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}

export default Signup;
