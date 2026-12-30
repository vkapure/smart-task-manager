import { z } from "zod";
import { PRIORITY_LABELS, STATUS_LABELS } from "./taskOptions";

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

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Enter a title")
    .max(120, "Use at most 120 characters"),
  description: z.string().trim().max(1000, "Use at most 1000 characters"),
  priority: z.enum(Object.keys(PRIORITY_LABELS)),
  status: z.enum(Object.keys(STATUS_LABELS)),
  dueDate: z.string(),
});

export const profileSchema = z.object({ name, email });

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password"),
    newPassword,
    confirmPassword: z.string(),
  })
  .refine(passwordsMatch, passwordsMatchError);
