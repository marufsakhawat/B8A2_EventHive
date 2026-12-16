import AppError from "../../utils/appError";

import bcrypt from "bcrypt";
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
