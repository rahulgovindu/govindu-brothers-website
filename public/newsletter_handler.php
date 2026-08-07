<?php
/**
 * Newsletter signup handler — Govindu Brothers Enterprises
 * Accepts: POST application/json { email, website }  (website = honeypot)
 * Returns: JSON { success: bool, error?: string }
 * Stores subscribers in a protected JSONL file and notifies the business.
 */

declare(strict_types=1);

const RECIPIENT  = 'info@govindubrothers.com';
const FROM_EMAIL = 'noreply@govindubrothers.com';
const MAX_PER_IP_PER_HOUR = 10;

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

/** Flush the response to the client, then keep running (slow mail after). */
function respond_then_continue(array $body): void
{
    ignore_user_abort(true);
    $json = json_encode($body);
    http_response_code(200);
    header('Content-Length: ' . strlen($json));
    header('Connection: close');
    echo $json;
    if (function_exists('fastcgi_finish_request')) {
        fastcgi_finish_request();
    } else {
        while (ob_get_level() > 0) {
            ob_end_flush();
        }
        flush();
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['success' => false, 'error' => 'Method not allowed']);
}

$data = json_decode(file_get_contents('php://input') ?: '', true);
if (!is_array($data)) {
    respond(400, ['success' => false, 'error' => 'Invalid JSON']);
}

if (!empty($data['website'])) { // honeypot
    respond(200, ['success' => true]);
}

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/gb_newsletter_' . md5($ip);
$now = time();
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(
        array_map('intval', file($rateFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: []),
        fn (int $t): bool => $t > $now - 3600
    );
}
if (count($hits) >= MAX_PER_IP_PER_HOUR) {
    respond(429, ['success' => false, 'error' => 'Too many requests. Please try again later.']);
}
$hits[] = $now;
@file_put_contents($rateFile, implode("\n", $hits));

$email = is_string($data['email'] ?? null) ? trim($data['email']) : '';
$email = preg_replace('/[\r\n]+/', '', $email) ?? '';
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 200) {
    respond(422, ['success' => false, 'error' => 'Please enter a valid email address.']);
}

$dataDir = __DIR__ . '/data';
if (!is_dir($dataDir)) {
    @mkdir($dataDir, 0755, true);
    @file_put_contents($dataDir . '/.htaccess', "Require all denied\n");
    @file_put_contents($dataDir . '/index.html', '');
}

$file = $dataDir . '/subscribers.jsonl';
// dedupe: skip silently if already subscribed (still report success)
if (is_file($file) && str_contains(strtolower(file_get_contents($file) ?: ''), strtolower('"' . $email . '"'))) {
    respond(200, ['success' => true]);
}

$logged = @file_put_contents(
    $file,
    json_encode(['ts' => date('c'), 'ip' => $ip, 'email' => $email], JSON_UNESCAPED_UNICODE) . "\n",
    FILE_APPEND | LOCK_EX
) !== false;

if (!$logged) {
    respond(500, ['success' => false, 'error' => 'Could not save your subscription. Please email us instead.']);
}

// Subscriber is recorded — confirm now, notify by email after the response.
respond_then_continue(['success' => true]);
if (php_sapi_name() !== 'cli-server') @mail(
    RECIPIENT,
    '[Newsletter] New subscriber: ' . $email,
    "New newsletter subscriber on govindubrothers.com\n\nEmail: {$email}\nTime:  " . date('c') . "\nIP:    {$ip}",
    'From: Govindu Brothers Website <' . FROM_EMAIL . ">\r\nContent-Type: text/plain; charset=UTF-8\r\n"
);
