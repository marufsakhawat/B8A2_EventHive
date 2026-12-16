
import { RequestHandler } from "express";
import { z } from "zod";
import AppError from "../../utils/appError";

// Signup Validation Schema
const signupSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
  role: z.enum(["attendee", "organizer"]).optional(),
});

// Login Validation Schema
const loginSchema = z.object({
  email: z.string().trim().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

// Reusable Validation Middleware
const validateRequest = (schema: z.ZodType): RequestHandler => {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const errorMessage = result.error.issues
        .map((issue) => issue.message)
        .join(", ");

      return next(new AppError(errorMessage, 400));
    }

    req.body = result.data;
    next();
  };
};

// Export Validation Middlewares
export const validateSignup = validateRequest(signupSchema);
export const validateLogin = validateRequest(loginSchema);
