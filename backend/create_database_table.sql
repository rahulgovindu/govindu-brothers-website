-- Schema for the Govindu Brothers contact enquiry system.
-- Run this once in your Hostinger MySQL database.

CREATE TABLE IF NOT EXISTS contact_enquiries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    country VARCHAR(100) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    ip_address VARCHAR(45) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('new', 'in_progress', 'completed') DEFAULT 'new',
    admin_notes TEXT,
    INDEX idx_email (email),
    INDEX idx_created_at (created_at),
    INDEX idx_status (status),
    INDEX idx_ip_created (ip_address, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- If you already created the table with the v1 schema, run this migration
-- once to add the column the v2 handler uses for per-IP rate limiting:
--   ALTER TABLE contact_enquiries ADD COLUMN ip_address VARCHAR(45) DEFAULT NULL;
--   ALTER TABLE contact_enquiries ADD INDEX idx_ip_created (ip_address, created_at);

-- Optional: a convenience view for quick reporting.
CREATE OR REPLACE VIEW enquiry_summary AS
SELECT
    id,
    name,
    email,
    country,
    phone,
    subject,
    LEFT(message, 100) AS message_preview,
    created_at,
    status
FROM contact_enquiries
ORDER BY created_at DESC;
