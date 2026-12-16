import "dotenv/config";
import app from "./app";
import pool from "./config/db";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Test database connection
    await pool.query("SELECT NOW()");

    console.log("Database connected successfully!");

    app.listen(PORT, () => {
      console.log(`EventHive server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
};

startServer();