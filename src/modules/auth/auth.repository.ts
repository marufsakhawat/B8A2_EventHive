
import pool from "../../config/db";

// Find user by email
export const findUserByEmail = async (email: string) => {
  const result = await pool.query(
    `SELECT id, name, email, password, role
     FROM users
     WHERE email = $1`,
    [email]
  );

  return result.rows[0]
    ? {
        ...result.rows[0],
        id: Number(result.rows[0].id),
      }
    : undefined;
};

// Create new user
export const createUser = async (
  name: string,
  email: string,
  hashedPassword: string,
  role: "attendee" | "organizer" = "attendee"
) => {
  const result = await pool.query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, role, created_at, updated_at`,
    [name, email, hashedPassword, role]
  );

  return {
    ...result.rows[0],
    id: Number(result.rows[0].id),
  };
};
