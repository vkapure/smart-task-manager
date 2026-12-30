import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useSearchParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthCard from "@/component/AuthCard";
import FormError from "@/component/FormError";
import TextField from "@/component/TextField";
import { Button, buttonVariants } from "@/components/ui/button";
import { resetPassword } from "@/services/authService";
import { resetPasswordSchema } from "@/utils/validation";

// Opened from the link in the reset email: /reset-password?token=...
function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [isDone, setIsDone] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(resetPasswordSchema) });

  async function onSubmit({ newPassword }) {
    try {
      await resetPassword({ token, newPassword });
      setIsDone(true);
    } catch (error) {
      setError("root", { message: error.message });
    }
  }

  if (isDone) {
    return (
      <AuthCard
        title="Password changed"
        description="You can now log in with your new password."
      >
        <Link to="/login" className={buttonVariants({ className: "w-full" })}>
          Go to login
        </Link>
      </AuthCard>
    );
  }

  if (!token) {
    return (
      <AuthCard
        title="This link doesn't work"
        description="It's missing the code from your reset email. Request a new link to continue."
      >
        <Link
          to="/forgot-password"
          className={buttonVariants({ className: "w-full" })}
        >
          Request a new link
        </Link>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Choose a new password"
      description="You'll use it the next time you log in"
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="grid gap-5"
      >
        <FormError error={errors.root} />
        <TextField
          label="New password"
          type="password"
          autoComplete="new-password"
          error={errors.newPassword}
          {...register("newPassword")}
        />
        <TextField
          label="Confirm new password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword}
          {...register("confirmPassword")}
        />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Change password"}
        </Button>
      </form>
    </AuthCard>
  );
}

export default ResetPassword;
