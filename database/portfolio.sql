-- Portfolio Database Schema for Assefa Chalie
-- Created: 2026-05-16

CREATE DATABASE IF NOT EXISTS assefa_portfolio;
USE assefa_portfolio;

-- Table for Contact Form Submissions
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(200),
    message TEXT NOT NULL,
    status ENUM('new', 'read', 'archived') DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for Projects
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    tech_stack TEXT, -- Comma separated or JSON
    image_url VARCHAR(255),
    github_url VARCHAR(255),
    live_url VARCHAR(255),
    order_id INT DEFAULT 0
);

-- Table for Skills
CREATE TABLE IF NOT EXISTS skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    category VARCHAR(50),
    proficiency INT CHECK (proficiency BETWEEN 0 AND 100),
    icon_name VARCHAR(50)
);

-- Initial Skills Data
INSERT INTO skills (name, category, proficiency, icon_name) VALUES
('HTML5', 'Frontend', 95, 'Code'),
('CSS3', 'Frontend', 90, 'Layers'),
('JavaScript', 'Frontend', 85, 'Terminal'),
('Artificial Intelligence', 'Specialization', 75, 'Brain'),
('Cloud Computing', 'Specialization', 70, 'Cloud');
