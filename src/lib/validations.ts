import { z } from "zod";

export const shayariSchema = z.object({
  content: z
    .string()
    .trim()
    .min(3, "Shayari must contain at least 3 characters.")
    .max(8000, "Shayari is too long."),
});

export const adminUserSchema = z.object({
  name: z.string().trim().min(2, "Name is required."),
  email: z.email("Enter a valid email address.").trim().toLowerCase(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long."),
  role: z.enum(["super_admin", "admin"]),
});

export const loginSchema = z.object({
  email: z.email("Enter a valid email address.").trim().toLowerCase(),
  password: z.string().min(1, "Password is required."),
});
