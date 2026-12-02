CREATE DATABASE IF NOT EXISTS `pcpdb`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `pcpdb`;

CREATE TABLE IF NOT EXISTS `login` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `username` VARCHAR(80) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('super_admin', 'admin', 'editor') NOT NULL DEFAULT 'admin',
  `status` ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  `last_login_at` DATETIME NULL DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_login_email` (`email`),
  UNIQUE KEY `uniq_login_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `courses` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(140) NOT NULL,
  `title` VARCHAR(180) NOT NULL,
  `category` ENUM('NEET', 'JEE', 'Pre-Foundation', 'Board + Foundation') NOT NULL DEFAULT 'NEET',
  `badge` VARCHAR(80) NULL DEFAULT NULL,
  `target_exam` VARCHAR(120) NOT NULL,
  `duration` VARCHAR(80) NOT NULL,
  `fee_summary` VARCHAR(80) NOT NULL,
  `campus` ENUM('Sikar Palwas', 'Sikar Piprali', 'Jaipur', 'All Campuses') NOT NULL DEFAULT 'All Campuses',
  `status` ENUM('active', 'draft', 'archived') NOT NULL DEFAULT 'active',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_course_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `results` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `student_name` VARCHAR(140) NOT NULL,
  `exam_name` VARCHAR(100) NOT NULL,
  `exam_year` SMALLINT UNSIGNED NOT NULL,
  `rank_label` VARCHAR(80) NOT NULL,
  `score_or_percentile` VARCHAR(80) NOT NULL,
  `stream` ENUM('NEET', 'JEE Advanced', 'JEE Main', 'Foundation') NOT NULL DEFAULT 'NEET',
  `campus` VARCHAR(100) NOT NULL DEFAULT 'PCP Sikar',
  `is_featured` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `enquiries` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `student_name` VARCHAR(140) NOT NULL,
  `phone` VARCHAR(30) NOT NULL,
  `email` VARCHAR(190) NULL DEFAULT NULL,
  `course_interest` VARCHAR(140) NOT NULL,
  `campus` ENUM('Sikar Palwas', 'Sikar Piprali', 'Jaipur', 'Undecided') NOT NULL DEFAULT 'Sikar Palwas',
  `city` VARCHAR(100) NULL DEFAULT NULL,
  `message` TEXT NULL,
  `status` ENUM('new', 'contacted', 'enrolled', 'closed') NOT NULL DEFAULT 'new',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
