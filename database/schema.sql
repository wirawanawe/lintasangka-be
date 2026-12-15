-- PahamKilat Database Schema (MySQL / MariaDB)
-- Database-agnostic DDL: pilih database terlebih dahulu dengan `USE pahamkilat;`
-- atau jalankan melalui `npm run db:setup` di direktori backend.

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS grades (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  level ENUM('SD', 'SMP', 'SMA') NOT NULL,
  grade_number TINYINT UNSIGNED NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_grades_number (grade_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS curricula (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  code VARCHAR(32) NOT NULL,
  name VARCHAR(100) NOT NULL,
  region_type ENUM('national', 'legacy', 'international') NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_curricula_code (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS subjects (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL,
  icon_name VARCHAR(64) NOT NULL DEFAULT 'BookOpen',
  PRIMARY KEY (id),
  UNIQUE KEY uq_subjects_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(191) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('student', 'admin') NOT NULL DEFAULT 'student',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS topics (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  subject_id INT UNSIGNED NOT NULL,
  parent_topic_id INT UNSIGNED NULL,
  title VARCHAR(180) NOT NULL,
  slug VARCHAR(180) NOT NULL,
  description TEXT NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_topics_slug (slug),
  KEY idx_topics_subject (subject_id),
  KEY idx_topics_parent (parent_topic_id),
  CONSTRAINT fk_topics_subject FOREIGN KEY (subject_id) REFERENCES subjects(id) ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_topics_parent FOREIGN KEY (parent_topic_id) REFERENCES topics(id) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS topic_curricula (
  topic_id INT UNSIGNED NOT NULL,
  curriculum_id INT UNSIGNED NOT NULL,
  grade_id INT UNSIGNED NOT NULL,
  PRIMARY KEY (topic_id, curriculum_id, grade_id),
  KEY idx_tc_curriculum (curriculum_id),
  KEY idx_tc_grade (grade_id),
  CONSTRAINT fk_tc_topic FOREIGN KEY (topic_id) REFERENCES topics(id) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_tc_curriculum FOREIGN KEY (curriculum_id) REFERENCES curricula(id) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_tc_grade FOREIGN KEY (grade_id) REFERENCES grades(id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS materials (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  topic_id INT UNSIGNED NOT NULL,
  type ENUM('concept', 'trick') NOT NULL,
  title VARCHAR(200) NOT NULL,
  content_md MEDIUMTEXT NOT NULL,
  trick_condition TEXT NULL,
  order_index INT NOT NULL DEFAULT 1,
  PRIMARY KEY (id),
  KEY idx_materials_topic_order (topic_id, type, order_index),
  CONSTRAINT fk_materials_topic FOREIGN KEY (topic_id) REFERENCES topics(id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS questions (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  topic_id INT UNSIGNED NOT NULL,
  curriculum_id INT UNSIGNED NOT NULL,
  difficulty ENUM('easy', 'medium', 'hard') NOT NULL DEFAULT 'medium',
  question_type ENUM('mcq', 'short_answer') NOT NULL DEFAULT 'mcq',
  question_style ENUM('standard', 'visual', 'story') NOT NULL DEFAULT 'standard',
  body_md TEXT NOT NULL,
  options_json JSON NULL,
  correct_answer VARCHAR(255) NOT NULL,
  hints_json JSON NULL,
  PRIMARY KEY (id),
  KEY idx_questions_topic (topic_id),
  KEY idx_questions_topic_style (topic_id, question_style),
  KEY idx_questions_curriculum (curriculum_id),
  CONSTRAINT fk_questions_topic FOREIGN KEY (topic_id) REFERENCES topics(id) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_questions_curriculum FOREIGN KEY (curriculum_id) REFERENCES curricula(id) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS question_solutions (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  question_id INT UNSIGNED NOT NULL,
  method_type ENUM('standard', 'trick') NOT NULL,
  steps_md MEDIUMTEXT NOT NULL,
  estimated_seconds INT UNSIGNED NOT NULL DEFAULT 60,
  PRIMARY KEY (id),
  UNIQUE KEY uq_qs_question_method (question_id, method_type),
  CONSTRAINT fk_qs_question FOREIGN KEY (question_id) REFERENCES questions(id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS user_attempts (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id INT UNSIGNED NOT NULL,
  question_id INT UNSIGNED NOT NULL,
  user_answer VARCHAR(255) NOT NULL,
  is_correct BOOLEAN NOT NULL,
  time_spent_sec INT UNSIGNED NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_ua_user_question (user_id, question_id),
  KEY idx_ua_user_correct (user_id, is_correct),
  CONSTRAINT fk_ua_user FOREIGN KEY (user_id) REFERENCES users(id) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_ua_question FOREIGN KEY (question_id) REFERENCES questions(id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
