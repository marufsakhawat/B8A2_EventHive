
import { Router } from "express";

import {
  signupController,
  loginController,
} from "./auth.controller";

import {
  validateSignup,
  validateLogin,
} from "./auth.validation";

const router = Router();

// Signup Route
router.post("/signup", validateSignup, signupController);

// Login Route
router.post("/login", validateLogin, loginController);

export default router;
