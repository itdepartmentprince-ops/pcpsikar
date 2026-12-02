import { query } from "../config/db.js";
import { hashPassword } from "../utils/cryptoAuth.js";

const SAFE_COLUMNS =
  "`id`, `name`, `email`, `username`, `role`, `status`, `last_login_at`, DATE_FORMAT(`last_login_at`, '%d %b %Y, %H:%i') AS `last_login_display`, `created_at`, `updated_at`";

export async function findByIdentifier(identifier) {
  const clean = String(identifier || "").trim().toLowerCase();
  if (!clean) return null;
  const [rows] = await query(
    "SELECT `id`, `name`, `email`, `username`, `password`, `role`, `status`, `last_login_at`, `created_at` FROM `login` WHERE LOWER(`email`) = ? OR LOWER(`username`) = ? LIMIT 1",
    [clean, clean]
  );
  return rows[0] || null;
}

export async function findById(id) {
  const [rows] = await query(
    `SELECT ${SAFE_COLUMNS} FROM \`login\` WHERE \`id\` = ? LIMIT 1`,
    [Number(id)]
  );
  return rows[0] || null;
}

export async function findWithPasswordById(id) {
  const [rows] = await query(
    "SELECT `id`, `name`, `email`, `username`, `password`, `role`, `status` FROM `login` WHERE `id` = ? LIMIT 1",
    [Number(id)]
  );
  return rows[0] || null;
}

export async function touchLastLogin(id) {
  await query("UPDATE `login` SET `last_login_at` = NOW() WHERE `id` = ?", [
    Number(id),
  ]);
}

export async function listUsers() {
  const [rows] = await query(
    `SELECT ${SAFE_COLUMNS} FROM \`login\` ORDER BY \`id\` DESC`
  );
  return rows;
}

export async function createUser({ name, email, username, password, role = "admin", status = "active" }) {
  const cleanEmail = String(email).trim().toLowerCase();
  const cleanUsername = String(username || cleanEmail.split("@")[0])
    .trim()
    .toLowerCase();
  const passwordHash = hashPassword(password);

  const [result] = await query(
    "INSERT INTO `login` (`name`, `email`, `username`, `password`, `role`, `status`) VALUES (?, ?, ?, ?, ?, ?)",
    [String(name).trim(), cleanEmail, cleanUsername, passwordHash, role, status]
  );
  return findById(result.insertId);
}

export async function updateUser(id, { name, email, username, role, status, password }) {
  const fields = [];
  const params = [];

  if (name !== undefined) {
    fields.push("`name` = ?");
    params.push(String(name).trim());
  }
  if (email !== undefined) {
    fields.push("`email` = ?");
    params.push(String(email).trim().toLowerCase());
  }
  if (username !== undefined) {
    fields.push("`username` = ?");
    params.push(String(username).trim().toLowerCase());
  }
  if (role !== undefined) {
    fields.push("`role` = ?");
    params.push(role);
  }
  if (status !== undefined) {
    fields.push("`status` = ?");
    params.push(status);
  }
  if (password && String(password).trim().length > 0) {
    fields.push("`password` = ?");
    params.push(hashPassword(String(password).trim()));
  }

  if (fields.length === 0) return findById(id);

  params.push(Number(id));
  await query(`UPDATE \`login\` SET ${fields.join(", ")} WHERE \`id\` = ?`, params);
  return findById(id);
}

export async function deleteUser(id) {
  const [result] = await query("DELETE FROM `login` WHERE `id` = ?", [Number(id)]);
  return result.affectedRows > 0;
}
