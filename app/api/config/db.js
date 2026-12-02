import mysql from "mysql2/promise";
import { hashPassword } from "../utils/cryptoAuth.js";

function getDbConfig() {
  const host = process.env.MYSQL_HOST || process.env.DB_HOST || "127.0.0.1";
  const port = Number(process.env.MYSQL_PORT || process.env.DB_PORT || 3306);
  const user = process.env.MYSQL_USER || process.env.DB_USER || "root";
  const password =
    process.env.MYSQL_PASSWORD ?? process.env.DB_PASSWORD ?? "";
  const database =
    process.env.MYSQL_DATABASE || process.env.DB_NAME || "pcpdb";

  return { host, port, user, password, database };
}

const DB_CONFIG = new Proxy(
  {},
  {
    get(_target, prop) {
      return getDbConfig()[prop];
    },
    ownKeys() {
      return Object.keys(getDbConfig());
    },
    getOwnPropertyDescriptor(_target, prop) {
      return {
        enumerable: true,
        configurable: true,
        value: getDbConfig()[prop],
      };
    },
  }
);

function getGlobalStore() {
  if (!globalThis.__pcpMysqlState) {
    globalThis.__pcpMysqlState = {
      pool: null,
      initPromise: null,
      databaseKey: null,
    };
  }
  return globalThis.__pcpMysqlState;
}

async function createDatabaseIfMissing(cfg) {
  const bootstrapConn = await mysql.createConnection({
    host: cfg.host,
    port: cfg.port,
    user: cfg.user,
    password: cfg.password,
  });

  try {
    await bootstrapConn.query(
      `CREATE DATABASE IF NOT EXISTS \`${cfg.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
  } finally {
    await bootstrapConn.end();
  }
}

async function seedInitialData(pool) {
  const [[{ loginCount }]] = await pool.query(
    "SELECT COUNT(*) AS loginCount FROM `login`"
  );
  if (loginCount === 0) {
    const defaultHash = hashPassword("Admin@123");
    await pool.query(
      "INSERT INTO `login` (`name`, `email`, `username`, `password`, `role`, `status`) VALUES (?, ?, ?, ?, 'super_admin', 'active')",
      ["PCP Super Admin", "admin@pcpsikar.com", "admin", defaultHash]
    );
  }

  const [[{ courseCount }]] = await pool.query(
    "SELECT COUNT(*) AS courseCount FROM `courses`"
  );
  if (courseCount === 0) {
    await pool.query(
      "INSERT INTO `courses` (`slug`, `title`, `category`, `badge`, `target_exam`, `duration`, `fee_summary`, `campus`, `status`) VALUES ?",
      [
        [
          ["neet-ug-target-batch", "NEET-UG Target / Dropper Batch", "NEET", "Flagship", "NEET UG 2027", "1 Year", "Scholarship up to 90%", "Sikar Palwas", "active"],
          ["neet-ug-foundation-11-12", "NEET-UG Udaan Integrated (Class XI–XII)", "NEET", "Board + NEET", "NEET UG 2027/28", "2 Years", "P-SAT Merit Based", "All Campuses", "active"],
          ["jee-main-adv-target", "IIT-JEE (Main & Advanced) Achiever", "JEE", "Top Rankers", "JEE Advanced 2027", "1 Year", "Scholarship up to 90%", "Sikar Piprali", "active"],
          ["jee-nurture-integrated", "IIT-JEE Nurture Integrated (Class XI–XII)", "JEE", "Integrated", "JEE 2027/28", "2 Years", "P-SAT Merit Based", "Jaipur", "active"],
          ["pre-foundation-vi-to-x", "Pre-Foundation Olympiad & NTSE (VI–X)", "Pre-Foundation", "Early Start", "SOF / IOQM / Boards", "1 Year", "Nominal Tuition", "All Campuses", "active"],
          ["jaipur-day-scholar-neet", "PCP Jaipur Day-Scholar Medical Wing", "NEET", "Jaipur Wing", "NEET UG 2027", "1–2 Years", "P-SAT Scholarship", "Jaipur", "active"],
        ],
      ]
    );
  }

  const [[{ resultCount }]] = await pool.query(
    "SELECT COUNT(*) AS resultCount FROM `results`"
  );
  if (resultCount === 0) {
    await pool.query(
      "INSERT INTO `results` (`student_name`, `exam_name`, `exam_year`, `rank_label`, `score_or_percentile`, `stream`, `campus`, `is_featured`) VALUES ?",
      [
        [
          ["Mahesh Kumar", "NEET UG", 2025, "AIR 1", "686 / 720", "NEET", "PCP Sikar", 1],
          ["Devesh Joshi", "NEET UG", 2024, "AIR 1", "720 / 720", "NEET", "PCP Sikar", 1],
          ["Vivek Gupta", "JEE Main", 2025, "State Topper", "99.98 %ile", "JEE Main", "PCP Sikar", 1],
          ["Tanmay Shekhawat", "JEE Advanced", 2025, "AIR 48", "312 / 360", "JEE Advanced", "PCP Piprali", 1],
          ["Shambhavi Sharma", "NEET UG", 2026, "AIR 39", "705 / 720", "NEET", "PCP Jaipur", 1],
          ["Harshvardhan Singh", "JEE Main", 2026, "99.95 %ile", "290 / 300", "JEE Main", "PCP Sikar", 1],
        ],
      ]
    );
  }

  const [[{ enquiryCount }]] = await pool.query(
    "SELECT COUNT(*) AS enquiryCount FROM `enquiries`"
  );
  if (enquiryCount === 0) {
    await pool.query(
      "INSERT INTO `enquiries` (`student_name`, `phone`, `email`, `course_interest`, `campus`, `city`, `message`, `status`) VALUES ?",
      [
        [
          ["Aarav Choudhary", "9829011223", "aarav.c@example.com", "NEET-UG Target / Dropper Batch", "Sikar Palwas", "Sikar", "Looking for hostel + target batch fee details.", "new"],
          ["Priya Rathore", "9414055667", "priya.r@example.com", "IIT-JEE Nurture Integrated (Class XI–XII)", "Jaipur", "Jaipur", "Interested in P-SAT scholarship test dates.", "contacted"],
          ["Karanveer Singh", "9785022334", "karan.s@example.com", "Pre-Foundation Olympiad & NTSE (VI–X)", "Sikar Piprali", "Jhunjhunu", "Seeking admission for Class 9 foundation.", "enrolled"],
          ["Neha Kumawat", "9660088991", "neha.k@example.com", "NEET-UG Udaan Integrated (Class XI–XII)", "Sikar Palwas", "Churu", "Need CBSE + NEET integrated timetable.", "new"],
        ],
      ]
    );
  }
}

export async function ensureDatabaseSchema() {
  const cfg = getDbConfig();
  const cfgKey = `${cfg.host}:${cfg.port}/${cfg.database}/${cfg.user}`;
  const store = getGlobalStore();

  if (store.initPromise && store.databaseKey === cfgKey) {
    return store.initPromise;
  }

  if (store.pool && store.databaseKey !== cfgKey) {
    const oldPool = store.pool;
    store.pool = null;
    oldPool.end().catch(() => {});
  }

  store.databaseKey = cfgKey;
  store.initPromise = (async () => {
    const pool = mysql.createPool({
      host: cfg.host,
      port: cfg.port,
      user: cfg.user,
      password: cfg.password,
      database: cfg.database,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    try {
      await pool.query("SELECT 1");
    } catch (err) {
      if (err?.code === "ER_BAD_DB_ERROR") {
        // Local XAMPP database may not exist yet; create it if permissions allow
        await createDatabaseIfMissing(cfg);
        await pool.query("SELECT 1");
      } else {
        await pool.end().catch(() => {});
        throw err;
      }
    }

    store.pool = pool;

    await store.pool.query(`
      CREATE TABLE IF NOT EXISTS \`login\` (
        \`id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
        \`name\` VARCHAR(120) NOT NULL,
        \`email\` VARCHAR(190) NOT NULL,
        \`username\` VARCHAR(80) NOT NULL,
        \`password\` VARCHAR(255) NOT NULL,
        \`role\` ENUM('super_admin', 'admin', 'editor') NOT NULL DEFAULT 'admin',
        \`status\` ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
        \`last_login_at\` DATETIME NULL DEFAULT NULL,
        \`created_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        \`updated_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`),
        UNIQUE KEY \`uniq_login_email\` (\`email\`),
        UNIQUE KEY \`uniq_login_username\` (\`username\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await store.pool.query(`
      CREATE TABLE IF NOT EXISTS \`courses\` (
        \`id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
        \`slug\` VARCHAR(140) NOT NULL,
        \`title\` VARCHAR(180) NOT NULL,
        \`category\` ENUM('NEET', 'JEE', 'Pre-Foundation', 'Board + Foundation') NOT NULL DEFAULT 'NEET',
        \`badge\` VARCHAR(80) NULL DEFAULT NULL,
        \`target_exam\` VARCHAR(120) NOT NULL,
        \`duration\` VARCHAR(80) NOT NULL,
        \`fee_summary\` VARCHAR(80) NOT NULL,
        \`campus\` ENUM('Sikar Palwas', 'Sikar Piprali', 'Jaipur', 'All Campuses') NOT NULL DEFAULT 'All Campuses',
        \`status\` ENUM('active', 'draft', 'archived') NOT NULL DEFAULT 'active',
        \`created_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        \`updated_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`),
        UNIQUE KEY \`uniq_course_slug\` (\`slug\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await store.pool.query(`
      CREATE TABLE IF NOT EXISTS \`results\` (
        \`id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
        \`student_name\` VARCHAR(140) NOT NULL,
        \`exam_name\` VARCHAR(100) NOT NULL,
        \`exam_year\` SMALLINT UNSIGNED NOT NULL,
        \`rank_label\` VARCHAR(80) NOT NULL,
        \`score_or_percentile\` VARCHAR(80) NOT NULL,
        \`stream\` ENUM('NEET', 'JEE Advanced', 'JEE Main', 'Foundation') NOT NULL DEFAULT 'NEET',
        \`campus\` VARCHAR(100) NOT NULL DEFAULT 'PCP Sikar',
        \`is_featured\` TINYINT(1) NOT NULL DEFAULT 1,
        \`created_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        \`updated_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await store.pool.query(`
      CREATE TABLE IF NOT EXISTS \`enquiries\` (
        \`id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
        \`student_name\` VARCHAR(140) NOT NULL,
        \`phone\` VARCHAR(30) NOT NULL,
        \`email\` VARCHAR(190) NULL DEFAULT NULL,
        \`course_interest\` VARCHAR(140) NOT NULL,
        \`campus\` ENUM('Sikar Palwas', 'Sikar Piprali', 'Jaipur', 'Undecided') NOT NULL DEFAULT 'Sikar Palwas',
        \`city\` VARCHAR(100) NULL DEFAULT NULL,
        \`message\` TEXT NULL,
        \`status\` ENUM('new', 'contacted', 'enrolled', 'closed') NOT NULL DEFAULT 'new',
        \`created_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        \`updated_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await seedInitialData(store.pool);
    return store.pool;
  })().catch((err) => {
    store.initPromise = null;
    store.pool = null;
    throw err;
  });

  return store.initPromise;
}

export async function getPool() {
  return ensureDatabaseSchema();
}

export async function query(sql, params = []) {
  const pool = await getPool();
  return pool.query(sql, params);
}

export { DB_CONFIG, getDbConfig };
