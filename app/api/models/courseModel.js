import { query } from "../config/db.js";

function toSlug(input) {
  return String(input || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function listCourses({ search = "", category = "" } = {}) {
  const conditions = [];
  const params = [];

  if (search) {
    conditions.push("(`title` LIKE ? OR `target_exam` LIKE ? OR `slug` LIKE ?)");
    const q = `%${search.trim()}%`;
    params.push(q, q, q);
  }
  if (category && category !== "all") {
    conditions.push("`category` = ?");
    params.push(category);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const [rows] = await query(
    `SELECT * FROM \`courses\` ${where} ORDER BY \`id\` DESC`,
    params
  );
  return rows;
}

export async function findCourseById(id) {
  const [rows] = await query("SELECT * FROM `courses` WHERE `id` = ? LIMIT 1", [
    Number(id),
  ]);
  return rows[0] || null;
}

export async function createCourse({
  title,
  slug,
  category = "NEET",
  badge = "",
  target_exam,
  duration,
  fee_summary,
  campus = "All Campuses",
  status = "active",
}) {
  const finalSlug = toSlug(slug || title) || `course-${Date.now()}`;
  const [result] = await query(
    "INSERT INTO `courses` (`slug`, `title`, `category`, `badge`, `target_exam`, `duration`, `fee_summary`, `campus`, `status`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [
      finalSlug,
      String(title).trim(),
      category,
      badge ? String(badge).trim() : null,
      String(target_exam).trim(),
      String(duration).trim(),
      String(fee_summary).trim(),
      campus,
      status,
    ]
  );
  return findCourseById(result.insertId);
}

export async function updateCourse(id, data) {
  const allowed = [
    "title",
    "slug",
    "category",
    "badge",
    "target_exam",
    "duration",
    "fee_summary",
    "campus",
    "status",
  ];
  const fields = [];
  const params = [];

  for (const key of allowed) {
    if (data[key] !== undefined) {
      fields.push(`\`${key}\` = ?`);
      if (key === "slug") {
        params.push(toSlug(data[key]));
      } else if (key === "badge") {
        params.push(data[key] ? String(data[key]).trim() : null);
      } else {
        params.push(typeof data[key] === "string" ? data[key].trim() : data[key]);
      }
    }
  }

  if (fields.length === 0) return findCourseById(id);

  params.push(Number(id));
  await query(`UPDATE \`courses\` SET ${fields.join(", ")} WHERE \`id\` = ?`, params);
  return findCourseById(id);
}

export async function deleteCourse(id) {
  const [result] = await query("DELETE FROM `courses` WHERE `id` = ?", [Number(id)]);
  return result.affectedRows > 0;
}
