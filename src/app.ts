import express from "express";
import globalErrorHandler from "./middleware/globalErrorHandler";

const app = express();

// Middleware
app.use(express.json());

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
