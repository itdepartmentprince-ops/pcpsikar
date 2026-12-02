import { query } from "../config/db.js";

export async function listEnquiries({ status = "", search = "" } = {}) {
  const conditions = [];
  const params = [];

  if (status && status !== "all") {
    conditions.push("`status` = ?");
    params.push(status);
  }
  if (search) {
    conditions.push(
      "(`student_name` LIKE ? OR `phone` LIKE ? OR `course_interest` LIKE ? OR `city` LIKE ?)"
    );
    const q = `%${search.trim()}%`;
    params.push(q, q, q, q);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const [rows] = await query(
    `SELECT * FROM \`enquiries\` ${where} ORDER BY \`id\` DESC`,
    params
  );
  return rows;
}

export async function findEnquiryById(id) {
  const [rows] = await query("SELECT * FROM `enquiries` WHERE `id` = ? LIMIT 1", [
    Number(id),
  ]);
  return rows[0] || null;
}

export async function createEnquiry({
  student_name,
  phone,
  email = "",
  course_interest,
  campus = "Sikar Palwas",
  city = "",
  message = "",
  status = "new",
}) {
  const [result] = await query(
    "INSERT INTO `enquiries` (`student_name`, `phone`, `email`, `course_interest`, `campus`, `city`, `message`, `status`) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [
      String(student_name).trim(),
      String(phone).trim(),
      email ? String(email).trim() : null,
      String(course_interest).trim(),
      campus,
      city ? String(city).trim() : null,
      message ? String(message).trim() : null,
      status,
    ]
  );
  return findEnquiryById(result.insertId);
}

export async function updateEnquiry(id, data) {
  const allowed = [
    "student_name",
    "phone",
    "email",
    "course_interest",
    "campus",
    "city",
    "message",
    "status",
  ];
  const fields = [];
  const params = [];

  for (const key of allowed) {
    if (data[key] !== undefined) {
      fields.push(`\`${key}\` = ?`);
      params.push(typeof data[key] === "string" ? data[key].trim() : data[key]);
    }
  }

  if (fields.length === 0) return findEnquiryById(id);

  params.push(Number(id));
  await query(`UPDATE \`enquiries\` SET ${fields.join(", ")} WHERE \`id\` = ?`, params);
  return findEnquiryById(id);
}

export async function deleteEnquiry(id) {
  const [result] = await query("DELETE FROM `enquiries` WHERE `id` = ?", [Number(id)]);
  return result.affectedRows > 0;
}
