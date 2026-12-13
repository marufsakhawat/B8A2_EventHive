import express from "express";

const app = express();

// Middleware
app.use(express.json());

// Test route
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to EventHive API",
    data: null
  });
});

export default app;
