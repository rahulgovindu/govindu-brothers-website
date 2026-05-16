-- SQL script to create the contact_enquiries table
-- Run this in your Hostinger MySQL database

CREATE TABLE IF NOT EXISTS contact_enquiries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    country VARCHAR(100) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('new', 'in_progress', 'completed') DEFAULT 'new',
    admin_notes TEXT,
    INDEX idx_email (email),
    INDEX idx_created_at (created_at),
    INDEX idx_status (status)
);

-- Optional: Create a view for easier data retrieval
CREATE VIEW enquiry_summary AS
SELECT 
    id,
    name,
    email,
    country,
    phone,
    subject,
    LEFT(message, 100) as message_preview,
    created_at,
    status
FROM contact_enquiries
ORDER BY created_at DESC;

