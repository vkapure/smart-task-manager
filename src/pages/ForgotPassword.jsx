import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthCard from "@/component/AuthCard";
import FormError from "@/component/FormError";
import TextField from "@/component/TextField";
import { Button, buttonVariants } from "@/components/ui/button";
import { requestPasswordReset } from "@/services/authService";
import { forgotPasswordSchema } from "@/utils/validation";

function ForgotPassword() {
  const [sentTo, setSentTo] = useState("");
  const [demoToken, setDemoToken] = useState(null); // only set in demo mode
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(forgotPasswordSchema) });

  async function onSubmit({ email }) {
    try {
      const response = await requestPasswordReset(email);
      setDemoToken(response?.demo_reset_token);
      setSentTo(email);
    } catch (error) {
      setError("root", { message: error.message });
    }
  }

  if (sentTo) {
    return (
      <AuthCard
        title="Check your email"
        description={`If ${sentTo} has an account, a link to reset the password is on its way.`}
      >
        <div className="grid gap-4">
          {demoToken && (
            <p className="text-muted-foreground">
              Demo mode can&apos;t send email, so{" "}
              <Link
                to={`/reset-password?token=${demoToken}`}
                className="text-foreground underline underline-offset-4"
              >
                open the reset link here
              </Link>
              .
            </p>
          )}
          <Link to="/login" className={buttonVariants({ variant: "outline" })}>
            Back to login
          </Link>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Forgot your password?"
      description="Enter your email and we'll send you a link to reset it"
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
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send reset link"}
        </Button>
        <Link
          to="/login"
          className="text-center text-sm underline-offset-4 hover:underline"
        >
          Back to login
        </Link>
      </form>
    </AuthCard>
  );
}

export default ForgotPassword;
