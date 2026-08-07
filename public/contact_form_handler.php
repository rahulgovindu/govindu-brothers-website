<?php
/**
 * Contact form handler — Govindu Brothers Enterprises
 * Lives in public/ so it ships inside dist/ and deploys with the site.
 *
 * Accepts: POST application/json
 *   { name, email, country, phone, subject, message, website }
 *   ("website" is a honeypot — humans never see it; bots fill it)
 * Returns: JSON { success: bool, error?: string }
 *
 * Every valid enquiry is (1) appended to a protected JSONL log and
 * (2) emailed to the business. Success = logged; email is best-effort.
 */

declare(strict_types=1);

const RECIPIENT   = 'info@govindubrothers.com';
const FROM_EMAIL  = 'noreply@govindubrothers.com'; // must be a domain mailbox on most shared hosts
const MAX_PER_IP_PER_HOUR = 5;

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

/**
 * Send the response to the client immediately, keep the script running.
 * Lets us do slow work (mail through a sluggish MTA) after the user
 * already has their confirmation.
 */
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

$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 20000) {
    respond(400, ['success' => false, 'error' => 'Invalid request']);
}
$data = json_decode($raw, true);
if (!is_array($data)) {
    respond(400, ['success' => false, 'error' => 'Invalid JSON']);
}

/* ---------- Honeypot: pretend success so bots learn nothing ---------- */
if (!empty($data['website'])) {
    respond(200, ['success' => true]);
}

/* ---------- Rate limiting (per IP, file-based) ---------- */
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/gb_contact_' . md5($ip);
$now = time();
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(
        array_map('intval', file($rateFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: []),
        fn (int $t): bool => $t > $now - 3600
    );
}
if (count($hits) >= MAX_PER_IP_PER_HOUR) {
    respond(429, ['success' => false, 'error' => 'Too many requests. Please try again later or email us directly.']);
}
$hits[] = $now;
@file_put_contents($rateFile, implode("\n", $hits));

/* ---------- Validation ---------- */
// mbstring is not guaranteed on every host — degrade gracefully to byte functions
function str_cut(string $v, int $max): string
{
    return function_exists('mb_substr') ? mb_substr($v, 0, $max) : substr($v, 0, $max);
}
function str_len(string $v): int
{
    return function_exists('mb_strlen') ? mb_strlen($v) : strlen($v);
}

function clean(mixed $v, int $max): string
{
    if (!is_string($v)) {
        return '';
    }
    $v = trim($v);
    // strip CR/LF to block header injection, collapse other control chars
    $v = preg_replace('/[\r\n\t]+/', ' ', $v) ?? '';
    return str_cut($v, $max);
}

$name    = clean($data['name'] ?? '', 100);
$email   = clean($data['email'] ?? '', 200);
$country = clean($data['country'] ?? '', 60);
$phone   = clean($data['phone'] ?? '', 40);
$subject = clean($data['subject'] ?? '', 100);
// message keeps its newlines, but cap length and strip nulls
$message = is_string($data['message'] ?? null)
    ? str_cut(str_replace("\0", '', trim($data['message'])), 5000)
    : '';

$errors = [];
if ($name === '')                                        $errors[] = 'name';
if (!filter_var($email, FILTER_VALIDATE_EMAIL))          $errors[] = 'email';
if ($country === '')                                     $errors[] = 'country';
if ($phone === '' || !preg_match('/^[0-9+\-() .]{5,40}$/', $phone)) $errors[] = 'phone';
if ($subject === '')                                     $errors[] = 'subject';
if (str_len($message) < 10)                              $errors[] = 'message';

if ($errors !== []) {
    respond(422, ['success' => false, 'error' => 'Invalid fields: ' . implode(', ', $errors)]);
}

/* ---------- Persist to protected log (the source of truth) ---------- */
$dataDir = __DIR__ . '/data';
if (!is_dir($dataDir)) {
    @mkdir($dataDir, 0755, true);
    // belt-and-braces: block direct web access to the data dir
    @file_put_contents($dataDir . '/.htaccess', "Require all denied\n");
    @file_put_contents($dataDir . '/index.html', '');
}
$record = [
    'ts'      => date('c'),
    'ip'      => $ip,
    'name'    => $name,
    'email'   => $email,
    'country' => $country,
    'phone'   => $phone,
    'subject' => $subject,
    'message' => $message,
];
$logged = @file_put_contents(
    $dataDir . '/enquiries.jsonl',
    json_encode($record, JSON_UNESCAPED_UNICODE) . "\n",
    FILE_APPEND | LOCK_EX
) !== false;

/* ---------- Email (best-effort) ---------- */
$mailBody = "New enquiry from govindubrothers.com\n\n"
    . "Name:    {$name}\n"
    . "Email:   {$email}\n"
    . "Country: {$country}\n"
    . "Phone:   {$phone}\n"
    . "Subject: {$subject}\n\n"
    . "Message:\n{$message}\n\n"
    . "---\nReceived {$record['ts']} from {$ip}";

$headers = 'From: Govindu Brothers Website <' . FROM_EMAIL . ">\r\n"
    . 'Reply-To: ' . $name . ' <' . $email . ">\r\n"
    . "X-Mailer: gb-contact-handler\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\n";

if ($logged) {
    // Enquiry is safely recorded — confirm to the user now, email after.
    respond_then_continue(['success' => true]);
    if (php_sapi_name() !== 'cli-server') @mail(RECIPIENT, '[Enquiry] ' . $subject . ' — ' . $name . ' (' . $country . ')', $mailBody, $headers);
    exit;
}

// Log failed (read-only filesystem?) — email is the only channel left, do it inline.
$mailed = (php_sapi_name() === 'cli-server') ? true : @mail(RECIPIENT, '[Enquiry] ' . $subject . ' — ' . $name . ' (' . $country . ')', $mailBody, $headers);
if ($mailed) {
    respond(200, ['success' => true]);
}
respond(500, ['success' => false, 'error' => 'Could not record your enquiry. Please email us directly.']);
