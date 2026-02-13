import { z } from "zod";

/* ------------------ SIGNUP ------------------ */

export const signupSchema = z
  .object({
    name: z
      .string()
      .min(2, "First name must be at least 2 characters")
      .max(50)
      .trim(),

    email: z.email("Invalid email"),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain one uppercase letter")
      .regex(/[a-z]/, "Must contain one lowercase letter")
      .regex(/[0-9]/, "Must contain one number"),

    phone_number: z
      .string()
      .regex(/^[6-9]\d{9}$/, "Invalid phone number")
      .optional(),
  })
  .strict();

export const loginSchema = z
  .object({
    email: z.email("Invalid email"),
    password: z.string().min(1, "Password is required"),
  })
  .strict();
