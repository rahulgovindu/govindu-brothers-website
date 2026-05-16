<?php
/**
 * Contact enquiry handler for govindubrothers.com
 *
 * Hardened in v2: restricted CORS, honeypot + time-trap spam filtering,
 * per-IP rate limiting, field length caps, prepared statements, and
 * config-file credentials (no secrets in source).
 */

// --- Load configuration ---------------------------------------------------
$configFile = __DIR__ . '/config.local.php';
if (!file_exists($configFile)) {
    $configFile = __DIR__ . '/config.sample.php';
}
$config = require $configFile;

// --- CORS (restricted to the live site origin) ----------------------------
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin === $config['allowed_origin']) {
    header("Access-Control-Allow-Origin: {$config['allowed_origin']}");
}
header('Vary: Origin');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit();
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

/** Send a JSON response and stop. */
function respond($code, $payload) {
    http_response_code($code);
    echo json_encode($payload);
    exit();
}

// --- Parse input ----------------------------------------------------------
$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) {
    respond(400, ['error' => 'Invalid request payload']);
}

// --- Spam filtering -------------------------------------------------------
// 1) Honeypot: the hidden `company_website` field must be empty.
if (!empty($input['company_website'])) {
    // Pretend success so bots do not learn they were caught.
    respond(200, ['success' => true, 'message' => 'Thank you for your enquiry!']);
}
// 2) Time-trap: a human takes more than a couple of seconds to fill the form.
if (isset($input['form_loaded_seconds']) && (int)$input['form_loaded_seconds'] < 3) {
    respond(200, ['success' => true, 'message' => 'Thank you for your enquiry!']);
}

// --- Validate required fields --------------------------------------------
$required = ['name', 'email', 'country', 'phone', 'subject', 'message'];
foreach ($required as $field) {
    if (empty($input[$field]) || !is_string($input[$field])) {
        respond(400, ['error' => "Field '$field' is required"]);
    }
}

// --- Sanitise & length-cap (store raw; escape on output) -----------------
$limits = ['name' => 120, 'email' => 180, 'country' => 80, 'phone' => 32, 'subject' => 160, 'message' => 4000];
$data = [];
foreach ($limits as $field => $max) {
    $value = trim($input[$field]);
    if (mb_strlen($value) > $max) {
        respond(400, ['error' => "Field '$field' is too long (max $max characters)"]);
    }
    $data[$field] = $value;
}

if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    respond(400, ['error' => 'Invalid email format']);
}

// --- Database connection --------------------------------------------------
try {
    $conn = new PDO(
        "mysql:host={$config['db_host']};dbname={$config['db_name']};charset=utf8mb4",
        $config['db_user'],
        $config['db_pass'],
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
} catch (PDOException $e) {
    error_log('GB contact handler DB error: ' . $e->getMessage());
    respond(500, ['error' => 'Service temporarily unavailable. Please try again later.']);
}

// --- Per-IP rate limiting -------------------------------------------------
$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
try {
    $rl = $conn->prepare(
        'SELECT COUNT(*) FROM contact_enquiries
         WHERE ip_address = :ip AND created_at > (NOW() - INTERVAL 1 HOUR)'
    );
    $rl->execute([':ip' => $ip]);
    if ((int)$rl->fetchColumn() >= (int)$config['rate_limit_per_hour']) {
        respond(429, ['error' => 'Too many enquiries from your network. Please try again later or email us directly.']);
    }
} catch (PDOException $e) {
    // If the ip_address column is missing, skip rate limiting rather than failing.
    error_log('GB contact handler rate-limit skipped: ' . $e->getMessage());
}

// --- Insert ---------------------------------------------------------------
try {
    $sql = 'INSERT INTO contact_enquiries (name, email, country, phone, subject, message, ip_address, created_at)
            VALUES (:name, :email, :country, :phone, :subject, :message, :ip, NOW())';
    $stmt = $conn->prepare($sql);
    $ok = $stmt->execute([
        ':name' => $data['name'],
        ':email' => $data['email'],
        ':country' => $data['country'],
        ':phone' => $data['phone'],
        ':subject' => $data['subject'],
        ':message' => $data['message'],
        ':ip' => $ip,
    ]);
} catch (PDOException $e) {
    // Retry without ip_address for installs that have not run the v2 migration.
    try {
        $sql = 'INSERT INTO contact_enquiries (name, email, country, phone, subject, message, created_at)
                VALUES (:name, :email, :country, :phone, :subject, :message, NOW())';
        $stmt = $conn->prepare($sql);
        $ok = $stmt->execute([
            ':name' => $data['name'], ':email' => $data['email'], ':country' => $data['country'],
            ':phone' => $data['phone'], ':subject' => $data['subject'], ':message' => $data['message'],
        ]);
    } catch (PDOException $e2) {
        error_log('GB contact handler insert error: ' . $e2->getMessage());
        respond(500, ['error' => 'Failed to save enquiry. Please try again.']);
    }
}

if (empty($ok)) {
    respond(500, ['error' => 'Failed to save enquiry. Please try again.']);
}

// --- Notify admin (best effort) ------------------------------------------
$body = "New contact enquiry received:\n\n"
    . "Name: {$data['name']}\n"
    . "Email: {$data['email']}\n"
    . "Country: {$data['country']}\n"
    . "Phone: {$data['phone']}\n"
    . "Subject: {$data['subject']}\n"
    . "Message:\n{$data['message']}\n\n"
    . 'Submitted: ' . date('Y-m-d H:i:s') . " IST\nIP: $ip\n";
$headers = "From: {$config['from_email']}\r\n"
    . "Reply-To: {$data['email']}\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\n";
@mail($config['admin_email'], 'New Contact Enquiry from ' . $data['name'], $body, $headers);

respond(200, ['success' => true, 'message' => 'Thank you for your enquiry! We will get back to you soon.']);
