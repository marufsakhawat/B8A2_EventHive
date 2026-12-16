import { Pool } from "pg";

// NeonDB connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Database connection error handler
pool.on("error", (error) => {
  console.error("Unexpected database error:", error);
});

export default pool;