<?php
/**
 * Admin panel to view and manage contact enquiries.
 *
 * v2: protected with HTTP Basic auth and config-file credentials.
 * Generate the password hash with:
 *   php -r "echo password_hash('YOUR_PASSWORD', PASSWORD_DEFAULT);"
 * and put it in config.local.php as `admin_pass_hash`.
 */

$configFile = __DIR__ . '/config.local.php';
if (!file_exists($configFile)) {
    $configFile = __DIR__ . '/config.sample.php';
}
$config = require $configFile;

// --- Authentication (HTTP Basic) -----------------------------------------
function require_auth() {
    header('WWW-Authenticate: Basic realm="Govindu Brothers Admin"');
    http_response_code(401);
    echo 'Authentication required.';
    exit();
}

if (empty($config['admin_pass_hash'])) {
    http_response_code(500);
    echo 'Admin password not configured. Set `admin_pass_hash` in backend/config.local.php.';
    exit();
}

$user = $_SERVER['PHP_AUTH_USER'] ?? '';
$pass = $_SERVER['PHP_AUTH_PW'] ?? '';
if (!hash_equals($config['admin_user'], $user) || !password_verify($pass, $config['admin_pass_hash'])) {
    require_auth();
}

/** Escape helper. */
function e($v) { return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8'); }

// --- Database -------------------------------------------------------------
try {
    $conn = new PDO(
        "mysql:host={$config['db_host']};dbname={$config['db_name']};charset=utf8mb4",
        $config['db_user'],
        $config['db_pass'],
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $notice = '';
    if (isset($_POST['update_status'])) {
        $allowed = ['new', 'in_progress', 'completed'];
        $status = in_array($_POST['status'] ?? '', $allowed, true) ? $_POST['status'] : 'new';
        $update = $conn->prepare(
            'UPDATE contact_enquiries SET status = :status, admin_notes = :notes WHERE id = :id'
        );
        $update->execute([
            ':status' => $status,
            ':notes' => trim($_POST['admin_notes'] ?? ''),
            ':id' => (int)($_POST['enquiry_id'] ?? 0),
        ]);
        $notice = 'Enquiry updated successfully.';
    }

    $statusFilter = $_GET['status'] ?? '';
    $search = $_GET['search'] ?? '';

    $sql = 'SELECT * FROM contact_enquiries WHERE 1=1';
    $params = [];
    if ($statusFilter !== '' && in_array($statusFilter, ['new', 'in_progress', 'completed'], true)) {
        $sql .= ' AND status = :status';
        $params[':status'] = $statusFilter;
    }
    if ($search !== '') {
        $sql .= ' AND (name LIKE :search OR email LIKE :search OR subject LIKE :search)';
        $params[':search'] = '%' . $search . '%';
    }
    $sql .= ' ORDER BY created_at DESC';
    $stmt = $conn->prepare($sql);
    $stmt->execute($params);
    $enquiries = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $stats = $conn->query(
        "SELECT COUNT(*) total,
                SUM(status='new') new_count,
                SUM(status='in_progress') in_progress_count,
                SUM(status='completed') completed_count
         FROM contact_enquiries"
    )->fetch(PDO::FETCH_ASSOC);
} catch (PDOException $ex) {
    error_log('GB view_enquiries DB error: ' . $ex->getMessage());
    die('Database error. Check backend/config.local.php credentials.');
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow">
    <title>Contact Enquiries - Govindu Brothers Enterprises</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background: #f5f5f5; }
        .header { background: #028900; color: white; padding: 20px; margin: -20px -20px 20px -20px; }
        .header h1 { margin: 0; font-size: 20px; }
        .filters { background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
        .filters form { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
        .filters input, .filters select { padding: 8px; border: 1px solid #ddd; border-radius: 4px; }
        .filters button { background: #028900; color: white; padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; }
        .enquiry-card { background: white; margin-bottom: 20px; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .enquiry-header { background: #f8f9fa; padding: 15px; border-bottom: 1px solid #eee; }
        .enquiry-body { padding: 15px; }
        .status { padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: bold; }
        .status.new { background: #ffeaa7; color: #d63031; }
        .status.in_progress { background: #74b9ff; color: white; }
        .status.completed { background: #00b894; color: white; }
        .update-form { margin-top: 15px; padding-top: 15px; border-top: 1px solid #eee; }
        .update-form select, .update-form textarea { width: 100%; padding: 8px; margin: 5px 0; border: 1px solid #ddd; border-radius: 4px; }
        .update-form button { background: #028900; color: white; padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; }
        .success { background: #d4edda; color: #155724; padding: 10px; border-radius: 4px; margin-bottom: 20px; }
        .stats { display: flex; gap: 20px; margin-bottom: 20px; flex-wrap: wrap; }
        .stat-card { background: white; padding: 20px; border-radius: 8px; text-align: center; flex: 1; min-width: 120px; }
        .stat-number { font-size: 24px; font-weight: bold; color: #028900; }
        .no-enquiries { background: white; padding: 40px; text-align: center; border-radius: 8px; }
        .meta { color: #666; font-size: 13px; }
    </style>
</head>
<body>
    <div class="header"><h1>Contact Enquiries Management</h1></div>

    <?php if (!empty($notice)): ?><div class="success"><?php echo e($notice); ?></div><?php endif; ?>

    <div class="stats">
        <div class="stat-card"><div class="stat-number"><?php echo (int)$stats['total']; ?></div><div>Total</div></div>
        <div class="stat-card"><div class="stat-number"><?php echo (int)$stats['new_count']; ?></div><div>New</div></div>
        <div class="stat-card"><div class="stat-number"><?php echo (int)$stats['in_progress_count']; ?></div><div>In Progress</div></div>
        <div class="stat-card"><div class="stat-number"><?php echo (int)$stats['completed_count']; ?></div><div>Completed</div></div>
    </div>

    <div class="filters">
        <form method="GET">
            <input type="text" name="search" placeholder="Search name, email or subject" value="<?php echo e($search); ?>">
            <select name="status">
                <option value="">All Status</option>
                <option value="new" <?php echo $statusFilter === 'new' ? 'selected' : ''; ?>>New</option>
                <option value="in_progress" <?php echo $statusFilter === 'in_progress' ? 'selected' : ''; ?>>In Progress</option>
                <option value="completed" <?php echo $statusFilter === 'completed' ? 'selected' : ''; ?>>Completed</option>
            </select>
            <button type="submit">Filter</button>
            <a href="view_enquiries.php" style="margin-left:10px;">Clear</a>
        </form>
    </div>

    <?php if (empty($enquiries)): ?>
        <div class="no-enquiries"><h3>No enquiries found</h3><p>No enquiries match your current filters.</p></div>
    <?php else: foreach ($enquiries as $enquiry): ?>
        <div class="enquiry-card">
            <div class="enquiry-header">
                <strong><?php echo e($enquiry['name']); ?></strong>
                <span class="status <?php echo e($enquiry['status']); ?>"><?php echo e(ucfirst($enquiry['status'])); ?></span>
                <span class="meta" style="float:right;"><?php echo e(date('M j, Y g:i A', strtotime($enquiry['created_at']))); ?></span>
            </div>
            <div class="enquiry-body">
                <p><strong>Email:</strong> <a href="mailto:<?php echo e($enquiry['email']); ?>"><?php echo e($enquiry['email']); ?></a></p>
                <p><strong>Country:</strong> <?php echo e($enquiry['country']); ?></p>
                <p><strong>Phone:</strong> <a href="tel:<?php echo e($enquiry['phone']); ?>"><?php echo e($enquiry['phone']); ?></a></p>
                <p><strong>Subject:</strong> <?php echo e($enquiry['subject']); ?></p>
                <?php if (!empty($enquiry['ip_address'])): ?>
                    <p class="meta"><strong>IP:</strong> <?php echo e($enquiry['ip_address']); ?></p>
                <?php endif; ?>
                <p><strong>Message:</strong></p>
                <div style="background:#f8f9fa;padding:10px;border-radius:4px;white-space:pre-wrap;"><?php echo e($enquiry['message']); ?></div>
                <?php if (!empty($enquiry['admin_notes'])): ?>
                    <p><strong>Admin Notes:</strong></p>
                    <div style="background:#fff3cd;padding:10px;border-radius:4px;white-space:pre-wrap;"><?php echo e($enquiry['admin_notes']); ?></div>
                <?php endif; ?>
                <div class="update-form">
                    <form method="POST">
                        <input type="hidden" name="enquiry_id" value="<?php echo (int)$enquiry['id']; ?>">
                        <select name="status">
                            <option value="new" <?php echo $enquiry['status'] === 'new' ? 'selected' : ''; ?>>New</option>
                            <option value="in_progress" <?php echo $enquiry['status'] === 'in_progress' ? 'selected' : ''; ?>>In Progress</option>
                            <option value="completed" <?php echo $enquiry['status'] === 'completed' ? 'selected' : ''; ?>>Completed</option>
                        </select>
                        <textarea name="admin_notes" placeholder="Add admin notes..." rows="3"><?php echo e($enquiry['admin_notes']); ?></textarea>
                        <button type="submit" name="update_status">Update Enquiry</button>
                    </form>
                </div>
            </div>
        </div>
    <?php endforeach; endif; ?>
</body>
</html>
