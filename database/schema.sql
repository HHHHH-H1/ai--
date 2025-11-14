-- AI教育平台数据库结构

CREATE DATABASE IF NOT EXISTS `ai_education` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE `ai_education`;

-- 用户表
CREATE TABLE IF NOT EXISTS `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL COMMENT '用户名',
  `email` varchar(100) DEFAULT NULL COMMENT '邮箱',
  `phone` varchar(20) DEFAULT NULL COMMENT '手机号',
  `password` varchar(255) NOT NULL COMMENT '密码',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 题目记录表
CREATE TABLE IF NOT EXISTS `questions` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) DEFAULT NULL COMMENT '用户ID',
  `question` text NOT NULL COMMENT '题目内容',
  `subject` varchar(50) DEFAULT NULL COMMENT '科目',
  `grade` varchar(20) DEFAULT NULL COMMENT '年级',
  `type` varchar(20) DEFAULT NULL COMMENT '类型：explain/exercise/answer',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='题目记录表';

-- 答案记录表
CREATE TABLE IF NOT EXISTS `answers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `question_id` int(11) DEFAULT NULL COMMENT '题目ID',
  `user_id` int(11) DEFAULT NULL COMMENT '用户ID',
  `user_answer` text COMMENT '学生答案',
  `ai_response` text COMMENT 'AI回复',
  `score` decimal(5,2) DEFAULT NULL COMMENT '评分',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `question_id` (`question_id`),
  KEY `user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='答案记录表';

-- 作文记录表
CREATE TABLE IF NOT EXISTS `essays` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) DEFAULT NULL COMMENT '用户ID',
  `topic` varchar(255) DEFAULT NULL COMMENT '作文题目',
  `content` text NOT NULL COMMENT '作文内容',
  `ai_feedback` text COMMENT 'AI批改反馈',
  `score` decimal(5,2) DEFAULT NULL COMMENT '评分',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='作文记录表';

-- API调用记录表（用于统计和计费）
CREATE TABLE IF NOT EXISTS `api_logs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) DEFAULT NULL COMMENT '用户ID',
  `api_type` varchar(50) NOT NULL COMMENT 'API类型',
  `tokens_used` int(11) DEFAULT 0 COMMENT '使用的token数',
  `cost` decimal(10,4) DEFAULT 0 COMMENT '成本',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='API调用记录表';

