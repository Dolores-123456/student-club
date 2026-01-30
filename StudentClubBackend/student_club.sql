/*
 Navicat MySQL Data Transfer

 Source Server         : localhost
 Source Server Type    : MySQL
 Source Server Version : 90500 (9.5.0)
 Source Host           : localhost:3306
 Source Schema         : student_club

 Target Server Type    : MySQL
 Target Server Version : 90500 (9.5.0)
 File Encoding         : 65001

 Date: 30/01/2026 15:30:57
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for activities
-- ----------------------------
DROP TABLE IF EXISTS `activities`;
CREATE TABLE `activities` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `club_id` bigint NOT NULL,
  `content` text,
  `location` varchar(255) NOT NULL,
  `start_time` datetime(6) NOT NULL,
  `title` varchar(255) NOT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'ACTIVE',
  `audit_status` varchar(20) NOT NULL DEFAULT 'NOT_REQUIRED',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Records of activities
-- ----------------------------
BEGIN;
INSERT INTO `activities` (`id`, `club_id`, `content`, `location`, `start_time`, `title`, `status`, `audit_status`) VALUES (1, 5, '街舞活动内容xxxxxx', '教室xxxxx', '2026-01-22 20:02:32.000000', '街舞活动xxxxxx', 'ENDED', 'NOT_REQUIRED');
INSERT INTO `activities` (`id`, `club_id`, `content`, `location`, `start_time`, `title`, `status`, `audit_status`) VALUES (2, 5, '滑冰活动内容1', '教室1', '2026-01-21 19:50:59.000000', '滑冰活动1', 'ENDED', 'REQUIRED');
INSERT INTO `activities` (`id`, `club_id`, `content`, `location`, `start_time`, `title`, `status`, `audit_status`) VALUES (3, 1, '街舞活动内容', '教室', '2026-01-22 14:29:12.000000', '街舞活动', 'ACTIVE', 'NOT_REQUIRED');
INSERT INTO `activities` (`id`, `club_id`, `content`, `location`, `start_time`, `title`, `status`, `audit_status`) VALUES (4, 1, '街舞活动内容x', '教室', '2026-01-22 14:29:12.000000', '街舞活动x', 'ACTIVE', 'NOT_REQUIRED');
INSERT INTO `activities` (`id`, `club_id`, `content`, `location`, `start_time`, `title`, `status`, `audit_status`) VALUES (5, 1, '街舞活动内容11111', '教室1111', '2026-01-22 14:29:12.000000', '街舞活动1111', 'ACTIVE', 'REQUIRED');
INSERT INTO `activities` (`id`, `club_id`, `content`, `location`, `start_time`, `title`, `status`, `audit_status`) VALUES (6, 1, '街舞活动内容2222', '教室2222', '2026-01-22 14:29:12.000000', '街舞活动2222', 'ACTIVE', 'REQUIRED');
INSERT INTO `activities` (`id`, `club_id`, `content`, `location`, `start_time`, `title`, `status`, `audit_status`) VALUES (7, 1, '街舞活动内容3333', '教室33333', '2026-01-22 14:29:12.000000', '街舞活动3333', 'ACTIVE', 'REQUIRED');
INSERT INTO `activities` (`id`, `club_id`, `content`, `location`, `start_time`, `title`, `status`, `audit_status`) VALUES (8, 1, '街舞活动内容4444', '教室4444', '2026-01-22 14:29:12.000000', '街舞活动4444', 'ACTIVE', 'PASSED');
INSERT INTO `activities` (`id`, `club_id`, `content`, `location`, `start_time`, `title`, `status`, `audit_status`) VALUES (9, 1, '街舞活动内容5555', '教室55555', '2026-01-22 14:29:12.000000', '街舞活动55555', 'ACTIVE', 'NOT_REQUIRED');
INSERT INTO `activities` (`id`, `club_id`, `content`, `location`, `start_time`, `title`, `status`, `audit_status`) VALUES (10, 9, '滑雪比赛活动', '崇礼云顶', '2026-01-31 15:10:34.000000', '滑雪比赛活动', 'ACTIVE', 'NOT_REQUIRED');
INSERT INTO `activities` (`id`, `club_id`, `content`, `location`, `start_time`, `title`, `status`, `audit_status`) VALUES (11, 10, '游泳比赛123', '学校游泳馆', '2026-01-30 17:56:11.000000', '游泳比赛', 'ENDED', 'NOT_REQUIRED');
INSERT INTO `activities` (`id`, `club_id`, `content`, `location`, `start_time`, `title`, `status`, `audit_status`) VALUES (12, 10, '游泳活动', '学校游泳馆', '2026-02-01 18:02:18.000000', '游泳活动', 'ACTIVE', 'NOT_REQUIRED');
INSERT INTO `activities` (`id`, `club_id`, `content`, `location`, `start_time`, `title`, `status`, `audit_status`) VALUES (13, 10, '游泳集训', '长江', '2026-01-30 18:12:42.000000', '游泳集训', 'ACTIVE', 'REJECTED');
INSERT INTO `activities` (`id`, `club_id`, `content`, `location`, `start_time`, `title`, `status`, `audit_status`) VALUES (14, 10, '游泳训练', '黄河', '2026-01-31 21:28:03.000000', '游泳训练', 'ACTIVE', 'PASSED');
COMMIT;

-- ----------------------------
-- Table structure for activity_participants
-- ----------------------------
DROP TABLE IF EXISTS `activity_participants`;
CREATE TABLE `activity_participants` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `activity_id` bigint NOT NULL,
  `user_id` bigint NOT NULL,
  `signup_time` datetime NOT NULL,
  `checkin_time` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_activity_user` (`activity_id`,`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Records of activity_participants
-- ----------------------------
BEGIN;
INSERT INTO `activity_participants` (`id`, `activity_id`, `user_id`, `signup_time`, `checkin_time`) VALUES (1, 1, 5, '2026-01-26 15:01:26', NULL);
INSERT INTO `activity_participants` (`id`, `activity_id`, `user_id`, `signup_time`, `checkin_time`) VALUES (2, 1, 6, '2026-01-26 15:06:31', NULL);
INSERT INTO `activity_participants` (`id`, `activity_id`, `user_id`, `signup_time`, `checkin_time`) VALUES (3, 1, 7, '2026-01-26 15:10:58', '2026-01-26 16:54:50');
INSERT INTO `activity_participants` (`id`, `activity_id`, `user_id`, `signup_time`, `checkin_time`) VALUES (4, 1, 8, '2026-01-26 15:14:52', '2026-01-26 16:54:37');
INSERT INTO `activity_participants` (`id`, `activity_id`, `user_id`, `signup_time`, `checkin_time`) VALUES (5, 10, 7, '2026-01-29 16:56:37', NULL);
INSERT INTO `activity_participants` (`id`, `activity_id`, `user_id`, `signup_time`, `checkin_time`) VALUES (6, 10, 8, '2026-01-29 17:04:58', '2026-01-29 17:05:01');
INSERT INTO `activity_participants` (`id`, `activity_id`, `user_id`, `signup_time`, `checkin_time`) VALUES (7, 10, 5, '2026-01-29 17:06:27', NULL);
INSERT INTO `activity_participants` (`id`, `activity_id`, `user_id`, `signup_time`, `checkin_time`) VALUES (8, 11, 6, '2026-01-29 17:56:22', NULL);
INSERT INTO `activity_participants` (`id`, `activity_id`, `user_id`, `signup_time`, `checkin_time`) VALUES (9, 12, 6, '2026-01-29 18:02:26', NULL);
INSERT INTO `activity_participants` (`id`, `activity_id`, `user_id`, `signup_time`, `checkin_time`) VALUES (10, 13, 6, '2026-01-29 18:12:50', NULL);
INSERT INTO `activity_participants` (`id`, `activity_id`, `user_id`, `signup_time`, `checkin_time`) VALUES (11, 14, 6, '2026-01-29 21:28:11', NULL);
COMMIT;

-- ----------------------------
-- Table structure for club_applications_records
-- ----------------------------
DROP TABLE IF EXISTS `club_applications_records`;
CREATE TABLE `club_applications_records` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `club_id` bigint NOT NULL,
  `applicant_id` bigint NOT NULL COMMENT '发起申请用户在系统的 id',
  `description` text NOT NULL COMMENT '申请描述',
  `status` varchar(20) NOT NULL DEFAULT 'PENDING',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Records of club_applications_records
-- ----------------------------
BEGIN;
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (1, 5, 7, '申请理由', 'APPROVED', '2026-01-28 18:24:04');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (2, 5, 6, '申请理由1', 'PENDING', '2026-01-28 18:24:04');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (3, 5, 6, '申请理由2', 'PENDING', '2026-01-28 18:24:04');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (4, 5, 6, '申请理由3', 'PENDING', '2026-01-28 18:24:04');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (5, 5, 7, '申请理由7', 'REJECTED', '2026-01-28 18:24:04');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (6, 6, 7, '申请理由7', 'PENDING', '2026-01-28 18:24:04');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (7, 6, 7, '申请理由7', 'PENDING', '2026-01-28 18:24:04');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (8, 6, 7, '申请理由7', 'APPROVED', '2026-01-28 18:24:04');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (10, 1, 7, '申请理由7', 'APPROVED', '2026-01-28 18:24:04');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (13, 1, 12, 'I want to join', 'APPROVED', '2026-01-29 12:05:46');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (14, 1, 6, '我想加入这个社团', 'APPROVED', '2026-01-29 12:11:44');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (15, 1, 6, '我想加入这个社团', 'REJECTED', '2026-01-29 14:23:39');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (16, 1, 6, '123', 'PENDING', '2026-01-29 14:36:36');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (17, 9, 7, '123', 'APPROVED', '2026-01-29 15:55:09');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (18, 9, 8, '123', 'APPROVED', '2026-01-29 17:04:12');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (19, 9, 9, '123', 'PENDING', '2026-01-29 17:28:39');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (20, 10, 7, '123', 'APPROVED', '2026-01-29 17:55:24');
INSERT INTO `club_applications_records` (`id`, `club_id`, `applicant_id`, `description`, `status`, `create_time`) VALUES (21, 10, 8, '123', 'PENDING', '2026-01-29 18:06:06');
COMMIT;

-- ----------------------------
-- Table structure for club_members
-- ----------------------------
DROP TABLE IF EXISTS `club_members`;
CREATE TABLE `club_members` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `club_id` bigint NOT NULL,
  `join_time` datetime(6) NOT NULL,
  `user_id` bigint NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Records of club_members
-- ----------------------------
BEGIN;
INSERT INTO `club_members` (`id`, `club_id`, `join_time`, `user_id`) VALUES (3, 1, '2026-01-21 17:48:58.606903', 8);
INSERT INTO `club_members` (`id`, `club_id`, `join_time`, `user_id`) VALUES (4, 1, '2026-01-21 17:49:00.942867', 9);
INSERT INTO `club_members` (`id`, `club_id`, `join_time`, `user_id`) VALUES (5, 1, '2026-01-21 17:49:09.304501', 10);
INSERT INTO `club_members` (`id`, `club_id`, `join_time`, `user_id`) VALUES (7, 6, '2026-01-26 19:21:37.338864', 7);
INSERT INTO `club_members` (`id`, `club_id`, `join_time`, `user_id`) VALUES (8, 5, '2026-01-29 11:53:29.134144', 7);
INSERT INTO `club_members` (`id`, `club_id`, `join_time`, `user_id`) VALUES (9, 1, '2026-01-29 11:58:40.369263', 7);
INSERT INTO `club_members` (`id`, `club_id`, `join_time`, `user_id`) VALUES (10, 1, '2026-01-29 12:06:24.853703', 12);
INSERT INTO `club_members` (`id`, `club_id`, `join_time`, `user_id`) VALUES (12, 9, '2026-01-29 15:56:02.530004', 7);
INSERT INTO `club_members` (`id`, `club_id`, `join_time`, `user_id`) VALUES (13, 9, '2026-01-29 16:10:25.018291', 5);
INSERT INTO `club_members` (`id`, `club_id`, `join_time`, `user_id`) VALUES (14, 9, '2026-01-29 17:04:36.256142', 8);
INSERT INTO `club_members` (`id`, `club_id`, `join_time`, `user_id`) VALUES (15, 10, '2026-01-29 17:19:54.094175', 6);
INSERT INTO `club_members` (`id`, `club_id`, `join_time`, `user_id`) VALUES (16, 10, '2026-01-29 18:06:40.723642', 7);
INSERT INTO `club_members` (`id`, `club_id`, `join_time`, `user_id`) VALUES (19, 11, '2026-01-29 19:53:15.274699', 12);
COMMIT;

-- ----------------------------
-- Table structure for clubs
-- ----------------------------
DROP TABLE IF EXISTS `clubs`;
CREATE TABLE `clubs` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `create_time` datetime(6) NOT NULL,
  `description` text,
  `name` varchar(255) NOT NULL,
  `president_id` bigint NOT NULL,
  `status` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_7x7wph0bo1s930dmfh32t3soh` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Records of clubs
-- ----------------------------
BEGIN;
INSERT INTO `clubs` (`id`, `create_time`, `description`, `name`, `president_id`, `status`) VALUES (1, '2026-01-21 08:20:00.718388', '街舞社', '街舞社', 5, 'ACTIVE');
INSERT INTO `clubs` (`id`, `create_time`, `description`, `name`, `president_id`, `status`) VALUES (2, '2026-01-21 08:38:19.363344', '~~~街舞社1~~~', '街舞社1', 5, 'ACTIVE');
INSERT INTO `clubs` (`id`, `create_time`, `description`, `name`, `president_id`, `status`) VALUES (3, '2026-01-21 08:38:25.443990', '~~~街舞社2~~~', '街舞社2', 5, 'ACTIVE');
INSERT INTO `clubs` (`id`, `create_time`, `description`, `name`, `president_id`, `status`) VALUES (4, '2026-01-21 16:49:47.215506', '~~~街舞社3~~~', '街舞社3', 5, 'DISBANDED');
INSERT INTO `clubs` (`id`, `create_time`, `description`, `name`, `president_id`, `status`) VALUES (5, '2026-01-21 16:51:19.329896', '滑冰社', '滑冰社', 6, 'ACTIVE');
INSERT INTO `clubs` (`id`, `create_time`, `description`, `name`, `president_id`, `status`) VALUES (6, '2026-01-21 16:58:14.500683', '~~~滑冰社1~~~', '滑冰社1', 6, 'DISBANDED');
INSERT INTO `clubs` (`id`, `create_time`, `description`, `name`, `president_id`, `status`) VALUES (7, '2026-01-21 16:59:31.190210', '~~~滑冰社2~~~', '滑冰社2', 6, 'ACTIVE');
INSERT INTO `clubs` (`id`, `create_time`, `description`, `name`, `president_id`, `status`) VALUES (8, '2026-01-21 16:59:57.071633', '~~~滑冰社3~~~', '滑冰社3', 6, 'ACTIVE');
INSERT INTO `clubs` (`id`, `create_time`, `description`, `name`, `president_id`, `status`) VALUES (9, '2026-01-28 17:18:39.855793', '滑雪社团1111', '滑雪社团', 5, 'ACTIVE');
INSERT INTO `clubs` (`id`, `create_time`, `description`, `name`, `president_id`, `status`) VALUES (10, '2026-01-28 17:28:29.454977', '游泳社团游泳社团游泳社团', '游泳社团', 6, 'ACTIVE');
INSERT INTO `clubs` (`id`, `create_time`, `description`, `name`, `president_id`, `status`) VALUES (11, '2026-01-29 19:16:55.364449', '摄影社团', '摄影社团', 12, 'ACTIVE');
COMMIT;

-- ----------------------------
-- Table structure for users
-- ----------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `password` varchar(255) NOT NULL,
  `role` enum('STUDENT','ADMIN') NOT NULL,
  `username` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_r43af9ap4edm43mmtq01oddj6` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Records of users
-- ----------------------------
BEGIN;
INSERT INTO `users` (`id`, `password`, `role`, `username`) VALUES (4, '$2a$10$Wd7o.KW3OLdLSyp61syKrOAdofqQZsudbjVG0hJemPaxOy0qbJHHW', 'ADMIN', 'admin');
INSERT INTO `users` (`id`, `password`, `role`, `username`) VALUES (5, '$2a$10$8SkIZt4Zqwbg1OBS5VZrHe4kbZVwwSj//wxu1eF4rRlYMEGttpYW6', 'STUDENT', 'hao123');
INSERT INTO `users` (`id`, `password`, `role`, `username`) VALUES (6, '$2a$10$nCK0QAQnabNWcT1JLzc4NOZhgVXw2CZTH04gwoPswGeRN45TbIUXS', 'STUDENT', 'hao123456');
INSERT INTO `users` (`id`, `password`, `role`, `username`) VALUES (7, '$2a$10$xzBym85nV286yChZft9HyOhss1g.8GsxY0WuZKCCm7RRQvtkcGa0i', 'STUDENT', 'user1');
INSERT INTO `users` (`id`, `password`, `role`, `username`) VALUES (8, '$2a$10$gfFKb.3PgoY3I043Zxc2DerSj9dQucp3petdXO/nFqyTmyPI/wEvq', 'STUDENT', 'user2');
INSERT INTO `users` (`id`, `password`, `role`, `username`) VALUES (9, '$2a$10$gKutloYLX0rwJwBbRkKvw.ABfHkMeRvBQKmzze6l40d/CKel7rD0a', 'STUDENT', 'user3');
INSERT INTO `users` (`id`, `password`, `role`, `username`) VALUES (10, '$2a$10$f0DDW1ZeNn026RvqXIN0S.A.GVE/YBsKrA0pTqQAgX32rd6AqZIqG', 'STUDENT', 'user4');
INSERT INTO `users` (`id`, `password`, `role`, `username`) VALUES (11, '$2a$10$qAG7aWInOEjQvan3WfDnp.XHx/8kK2urLzaSTb9F9zomBMcgROUcO', 'STUDENT', 'user5');
INSERT INTO `users` (`id`, `password`, `role`, `username`) VALUES (12, '$2a$10$qEcuUGVV53LO1dkB6R3jz.K7TYIpRmYDoqfcRXIZIZYyjx29x4ybu', 'STUDENT', 'tester');
INSERT INTO `users` (`id`, `password`, `role`, `username`) VALUES (13, '$2a$10$R1vzp//goZ5s2P9qhcBupObPJyu1SA7K9IMpE/HSOZSm9iF/eGxse', 'STUDENT', 'user6');
COMMIT;

SET FOREIGN_KEY_CHECKS = 1;
