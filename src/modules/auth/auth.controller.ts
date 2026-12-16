
import { Request, Response, NextFunction } from "express";
import {
  signupUser,
  loginUser,
} from "./auth.service";

// User Signup Controller
export const signupController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email, password, role } = req.body;

    const newUser = await signupUser(
      name,
      email,
      password,
      role
    );

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: newUser,
    });
  } catch (error) {
    next(error);
  }
};

// User Login Controller
export const loginController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;

    const loginData = await loginUser(email, password);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: loginData,
    });
  } catch (error) {
    next(error);
  }
};
