<?php
// Simple admin panel to view contact enquiries
// IMPORTANT: Add authentication/password protection before using in production

// Database configuration - REPLACE THESE WITH YOUR HOSTINGER DATABASE DETAILS
$servername = "localhost";
$username = "your_database_username";
$password = "your_database_password";
$dbname = "your_database_name";

// Simple password protection (CHANGE THIS PASSWORD!)
$admin_password = "admin123"; // CHANGE THIS TO A SECURE PASSWORD

session_start();

// Check if user is logged in
if (!isset($_SESSION['admin_logged_in'])) {
    if (isset($_POST['password']) && $_POST['password'] === $admin_password) {
        $_SESSION['admin_logged_in'] = true;
    } else {
        // Show login form
        ?>
        <!DOCTYPE html>
        <html>
        <head>
            <title>Admin Login - Contact Enquiries</title>
            <style>
                body { font-family: Arial, sans-serif; max-width: 400px; margin: 100px auto; padding: 20px; }
                .login-form { background: #f5f5f5; padding: 30px; border-radius: 8px; }
                input[type="password"] { width: 100%; padding: 10px; margin: 10px 0; border: 1px solid #ddd; border-radius: 4px; }
                button { background: #028900; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; }
                button:hover { background: #026700; }
                .error { color: red; margin: 10px 0; }
            </style>
        </head>
        <body>
            <div class="login-form">
                <h2>Admin Login</h2>
                <?php if (isset($_POST['password'])): ?>
                    <div class="error">Invalid password</div>
                <?php endif; ?>
                <form method="POST">
                    <input type="password" name="password" placeholder="Enter admin password" required>
                    <button type="submit">Login</button>
                </form>
            </div>
        </body>
        </html>
        <?php
        exit();
    }
}

// Handle logout
if (isset($_GET['logout'])) {
    session_destroy();
    header('Location: ' . $_SERVER['PHP_SELF']);
    exit();
}

try {
    // Create connection
    $conn = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Handle status update
    if (isset($_POST['update_status'])) {
        $enquiry_id = $_POST['enquiry_id'];
        $new_status = $_POST['status'];
        $admin_notes = $_POST['admin_notes'];
        
        $update_sql = "UPDATE contact_enquiries SET status = :status, admin_notes = :admin_notes WHERE id = :id";
        $update_stmt = $conn->prepare($update_sql);
        $update_stmt->bindParam(':status', $new_status);
        $update_stmt->bindParam(':admin_notes', $admin_notes);
        $update_stmt->bindParam(':id', $enquiry_id);
        $update_stmt->execute();
        
        echo "<div class='success'>Enquiry updated successfully!</div>";
    }
    
    // Get filter parameters
    $status_filter = isset($_GET['status']) ? $_GET['status'] : '';
    $search = isset($_GET['search']) ? $_GET['search'] : '';
    
    // Build query
    $sql = "SELECT * FROM contact_enquiries WHERE 1=1";
    $params = [];
    
    if ($status_filter) {
        $sql .= " AND status = :status";
        $params[':status'] = $status_filter;
    }
    
    if ($search) {
        $sql .= " AND (name LIKE :search OR email LIKE :search OR subject LIKE :search)";
        $params[':search'] = "%$search%";
    }
    
    $sql .= " ORDER BY created_at DESC";
    
    $stmt = $conn->prepare($sql);
    $stmt->execute($params);
    $enquiries = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
} catch(PDOException $e) {
    die("Database error: " . $e->getMessage());
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Contact Enquiries - Govindu Brothers Enterprises</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background: #f5f5f5; }
        .header { background: #028900; color: white; padding: 20px; margin: -20px -20px 20px -20px; }
        .header h1 { margin: 0; }
        .logout { float: right; color: white; text-decoration: none; }
        .logout:hover { text-decoration: underline; }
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
        .stats { display: flex; gap: 20px; margin-bottom: 20px; }
        .stat-card { background: white; padding: 20px; border-radius: 8px; text-align: center; flex: 1; }
        .stat-number { font-size: 24px; font-weight: bold; color: #028900; }
        .no-enquiries { background: white; padding: 40px; text-align: center; border-radius: 8px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Contact Enquiries Management</h1>
        <a href="?logout=1" class="logout">Logout</a>
    </div>
    
    <?php
    // Get statistics
    $stats_sql = "SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) as new_count,
        SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) as in_progress_count,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_count
        FROM contact_enquiries";
    $stats_stmt = $conn->prepare($stats_sql);
    $stats_stmt->execute();
    $stats = $stats_stmt->fetch(PDO::FETCH_ASSOC);
    ?>
    
    <div class="stats">
        <div class="stat-card">
            <div class="stat-number"><?php echo $stats['total']; ?></div>
            <div>Total Enquiries</div>
        </div>
        <div class="stat-card">
            <div class="stat-number"><?php echo $stats['new_count']; ?></div>
            <div>New</div>
        </div>
        <div class="stat-card">
            <div class="stat-number"><?php echo $stats['in_progress_count']; ?></div>
            <div>In Progress</div>
        </div>
        <div class="stat-card">
            <div class="stat-number"><?php echo $stats['completed_count']; ?></div>
            <div>Completed</div>
        </div>
    </div>
    
    <div class="filters">
        <form method="GET">
            <input type="text" name="search" placeholder="Search by name, email, or subject" value="<?php echo htmlspecialchars($search); ?>">
            <select name="status">
                <option value="">All Status</option>
                <option value="new" <?php echo $status_filter === 'new' ? 'selected' : ''; ?>>New</option>
                <option value="in_progress" <?php echo $status_filter === 'in_progress' ? 'selected' : ''; ?>>In Progress</option>
                <option value="completed" <?php echo $status_filter === 'completed' ? 'selected' : ''; ?>>Completed</option>
            </select>
            <button type="submit">Filter</button>
            <a href="<?php echo $_SERVER['PHP_SELF']; ?>" style="margin-left: 10px;">Clear Filters</a>
        </form>
    </div>
    
    <?php if (empty($enquiries)): ?>
        <div class="no-enquiries">
            <h3>No enquiries found</h3>
            <p>No contact enquiries match your current filters.</p>
        </div>
    <?php else: ?>
        <?php foreach ($enquiries as $enquiry): ?>
            <div class="enquiry-card">
                <div class="enquiry-header">
                    <strong><?php echo htmlspecialchars($enquiry['name']); ?></strong>
                    <span class="status <?php echo $enquiry['status']; ?>"><?php echo ucfirst($enquiry['status']); ?></span>
                    <span style="float: right; color: #666;"><?php echo date('M j, Y g:i A', strtotime($enquiry['created_at'])); ?></span>
                </div>
                <div class="enquiry-body">
                    <p><strong>Email:</strong> <a href="mailto:<?php echo $enquiry['email']; ?>"><?php echo htmlspecialchars($enquiry['email']); ?></a></p>
                    <p><strong>Country:</strong> <?php echo htmlspecialchars($enquiry['country']); ?></p>
                    <p><strong>Phone:</strong> <a href="tel:<?php echo $enquiry['phone']; ?>"><?php echo htmlspecialchars($enquiry['phone']); ?></a></p>
                    <p><strong>Subject:</strong> <?php echo htmlspecialchars($enquiry['subject']); ?></p>
                    <p><strong>Message:</strong></p>
                    <div style="background: #f8f9fa; padding: 10px; border-radius: 4px; white-space: pre-wrap;"><?php echo htmlspecialchars($enquiry['message']); ?></div>
                    
                    <?php if ($enquiry['admin_notes']): ?>
                        <p><strong>Admin Notes:</strong></p>
                        <div style="background: #fff3cd; padding: 10px; border-radius: 4px; white-space: pre-wrap;"><?php echo htmlspecialchars($enquiry['admin_notes']); ?></div>
                    <?php endif; ?>
                    
                    <div class="update-form">
                        <form method="POST">
                            <input type="hidden" name="enquiry_id" value="<?php echo $enquiry['id']; ?>">
                            <select name="status">
                                <option value="new" <?php echo $enquiry['status'] === 'new' ? 'selected' : ''; ?>>New</option>
                                <option value="in_progress" <?php echo $enquiry['status'] === 'in_progress' ? 'selected' : ''; ?>>In Progress</option>
                                <option value="completed" <?php echo $enquiry['status'] === 'completed' ? 'selected' : ''; ?>>Completed</option>
                            </select>
                            <textarea name="admin_notes" placeholder="Add admin notes..." rows="3"><?php echo htmlspecialchars($enquiry['admin_notes']); ?></textarea>
                            <button type="submit" name="update_status">Update Enquiry</button>
                        </form>
                    </div>
                </div>
            </div>
        <?php endforeach; ?>
    <?php endif; ?>
</body>
</html>

