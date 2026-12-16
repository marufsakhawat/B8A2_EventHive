
import bcrypt from "bcrypt";
import jwt, { type SignOptions } from "jsonwebtoken";
import AppError from "../../utils/appError";

import {
  createUser,
  findUserByEmail,
} from "./auth.repository";

// User Signup
export const signupUser = async (
  name: string,
  email: string,
  password: string,
  role: "attendee" | "organizer" = "attendee"
) => {
  // Check if user already exists
  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new AppError("Email already registered", 409);
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user in database
  const newUser = await createUser(
    name,
    email,
    hashedPassword,
    role
  );

  return newUser;
};

// User Login
export const loginUser = async (
  email: string,
  password: string
) => {
  // Find user by email
  const user = await findUserByEmail(email);

  // Same error for invalid email or password
  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  // Compare password with hashed password
  const isPasswordMatched = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordMatched) {
    throw new AppError("Invalid email or password", 401);
  }

  // Check JWT Secret
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new AppError("JWT_SECRET is not configured", 500);
  }

  // Generate JWT Token
  const expiresIn = (process.env.JWT_EXPIRES_IN || "7d") as SignOptions["expiresIn"];

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    jwtSecret,
    { expiresIn }
  );

  // Return token and safe user information
  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};
