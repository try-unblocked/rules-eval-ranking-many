import { pool } from '../utils/dbPool';

export async function findUserById(id: string) {
  const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
  return result.rows[0] || null;
}

export async function softDeleteUser(id: string) {
  await pool.query('UPDATE users SET deleted_at = NOW() WHERE id = $1', [id]);
}
