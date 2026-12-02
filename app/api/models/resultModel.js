import { query } from "../config/db.js";

export async function listResults({ stream = "", year = "" } = {}) {
  const conditions = [];
  const params = [];

  if (stream && stream !== "all") {
    conditions.push("`stream` = ?");
    params.push(stream);
  }
  if (year && year !== "all") {
    conditions.push("`exam_year` = ?");
    params.push(Number(year));
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const [rows] = await query(
    `SELECT * FROM \`results\` ${where} ORDER BY \`exam_year\` DESC, \`id\` DESC`,
    params
  );
  return rows;
}

export async function findResultById(id) {
  const [rows] = await query("SELECT * FROM `results` WHERE `id` = ? LIMIT 1", [
    Number(id),
  ]);
  return rows[0] || null;
}

export async function createResult({
  student_name,
  exam_name,
  exam_year,
  rank_label,
  score_or_percentile,
  stream = "NEET",
  campus = "PCP Sikar",
  is_featured = 1,
}) {
  const [result] = await query(
    "INSERT INTO `results` (`student_name`, `exam_name`, `exam_year`, `rank_label`, `score_or_percentile`, `stream`, `campus`, `is_featured`) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [
      String(student_name).trim(),
      String(exam_name).trim(),
      Number(exam_year),
      String(rank_label).trim(),
      String(score_or_percentile).trim(),
      stream,
      String(campus).trim(),
      is_featured ? 1 : 0,
    ]
  );
  return findResultById(result.insertId);
}

export async function updateResult(id, data) {
  const allowed = [
    "student_name",
    "exam_name",
    "exam_year",
    "rank_label",
    "score_or_percentile",
    "stream",
    "campus",
    "is_featured",
  ];
  const fields = [];
  const params = [];

  for (const key of allowed) {
    if (data[key] !== undefined) {
      fields.push(`\`${key}\` = ?`);
      if (key === "exam_year") params.push(Number(data[key]));
      else if (key === "is_featured") params.push(data[key] ? 1 : 0);
      else params.push(typeof data[key] === "string" ? data[key].trim() : data[key]);
    }
  }

  if (fields.length === 0) return findResultById(id);

  params.push(Number(id));
  await query(`UPDATE \`results\` SET ${fields.join(", ")} WHERE \`id\` = ?`, params);
  return findResultById(id);
}

export async function deleteResult(id) {
  const [result] = await query("DELETE FROM `results` WHERE `id` = ?", [Number(id)]);
  return result.affectedRows > 0;
}
