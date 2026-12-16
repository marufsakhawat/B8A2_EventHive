
import express from "express";
import globalErrorHandler from "./middleware/globalErrorHandler";
import authRoutes from "./modules/auth/auth.route";

const app = express();

// Middleware
app.use(express.json());

// Auth Routes
app.use("/api/v1/auth", authRoutes);

// Test route
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to EventHive API",
    data: null,
  });
});

// Global Error Handler (must be last)
app.use(globalErrorHandler);

export default app;
