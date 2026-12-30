import { z } from "zod";

const name = z.string().trim().min(1, "Enter your name");
const email = z.email("Enter a valid email address");
const newPassword = z.string().min(8, "Use at least 8 characters");

function passwordsMatch(values) {
  return values.newPassword === values.confirmPassword;
}
const passwordsMatchError = {
  path: ["confirmPassword"],
  message: "Passwords don't match",
};

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password"),
});

export const signupSchema = z
  .object({ name, email, newPassword, confirmPassword: z.string() })
  .refine(passwordsMatch, passwordsMatchError);

export const forgotPasswordSchema = z.object({ email });

export const resetPasswordSchema = z
  .object({ newPassword, confirmPassword: z.string() })
  .refine(passwordsMatch, passwordsMatchError);
