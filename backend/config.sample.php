<?php
/**
 * Backend configuration template.
 *
 * SETUP:
 *   1. Copy this file to `config.local.php` in the same directory.
 *   2. Fill in the real database credentials and admin password.
 *   3. `config.local.php` is git-ignored — never commit real secrets.
 *
 * On Hostinger, create the database + user from hPanel > Databases, then
 * paste those values below.
 */

return [
    // --- Database (MySQL / MariaDB) ---
    'db_host' => getenv('GB_DB_HOST') ?: 'localhost',
    'db_name' => getenv('GB_DB_NAME') ?: 'your_database_name',
    'db_user' => getenv('GB_DB_USER') ?: 'your_database_username',
    'db_pass' => getenv('GB_DB_PASS') ?: 'your_database_password',

    // --- Admin panel (view_enquiries.php) ---
    // Username for HTTP Basic auth on the enquiry viewer.
    'admin_user' => getenv('GB_ADMIN_USER') ?: 'admin',
    // Password hash — generate with: php -r "echo password_hash('YOUR_PASSWORD', PASSWORD_DEFAULT);"
    'admin_pass_hash' => getenv('GB_ADMIN_PASS_HASH') ?: '',

    // --- Email notifications ---
    'admin_email' => 'info@govindubrothers.com',
    'from_email'  => 'noreply@govindubrothers.com',

    // --- Security / CORS ---
    // Only this origin may POST to the contact handler. Use the live site origin.
    'allowed_origin' => 'https://www.govindubrothers.com',
    // Max enquiries accepted per IP per hour.
    'rate_limit_per_hour' => 5,
];
