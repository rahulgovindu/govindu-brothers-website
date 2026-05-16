<?php
// Enable CORS for cross-origin requests from React frontend
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only allow POST requests for form submission
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

// Database configuration - REPLACE THESE WITH YOUR HOSTINGER DATABASE DETAILS
$servername = "localhost";
$username = "your_database_username";
$password = "your_database_password";
$dbname = "your_database_name";

try {
    // Create connection
    $conn = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Get JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    // Validate required fields
    $required_fields = ['name', 'email', 'country', 'phone', 'subject', 'message'];
    foreach ($required_fields as $field) {
        if (empty($input[$field])) {
            http_response_code(400);
            echo json_encode(['error' => "Field '$field' is required"]);
            exit();
        }
    }
    
    // Sanitize input data
    $name = htmlspecialchars(trim($input['name']));
    $email = filter_var(trim($input['email']), FILTER_SANITIZE_EMAIL);
    $country = htmlspecialchars(trim($input['country']));
    $phone = htmlspecialchars(trim($input['phone']));
    $subject = htmlspecialchars(trim($input['subject']));
    $message = htmlspecialchars(trim($input['message']));
    
    // Validate email format
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid email format']);
        exit();
    }
    
    // Prepare SQL statement
    $sql = "INSERT INTO contact_enquiries (name, email, country, phone, subject, message, created_at) 
            VALUES (:name, :email, :country, :phone, :subject, :message, NOW())";
    
    $stmt = $conn->prepare($sql);
    
    // Bind parameters
    $stmt->bindParam(':name', $name);
    $stmt->bindParam(':email', $email);
    $stmt->bindParam(':country', $country);
    $stmt->bindParam(':phone', $phone);
    $stmt->bindParam(':subject', $subject);
    $stmt->bindParam(':message', $message);
    
    // Execute the statement
    if ($stmt->execute()) {
        // Optional: Send email notification to admin
        $admin_email = "info@govindubrothers.com"; // Replace with your email
        $email_subject = "New Contact Enquiry from " . $name;
        $email_body = "
        New contact enquiry received:
        
        Name: $name
        Email: $email
        Country: $country
        Phone: $phone
        Subject: $subject
        Message: $message
        
        Submitted on: " . date('Y-m-d H:i:s') . "
        ";
        
        $headers = "From: noreply@govindubrothers.com\r\n";
        $headers .= "Reply-To: $email\r\n";
        $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
        
        // Attempt to send email (may not work on all hosting environments)
        @mail($admin_email, $email_subject, $email_body, $headers);
        
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'Thank you for your enquiry! We will get back to you soon.'
        ]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to save enquiry']);
    }
    
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
} catch(Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Server error: ' . $e->getMessage()]);
}

// Close connection
$conn = null;
?>

