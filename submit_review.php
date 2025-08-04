<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $first = trim($_POST['first_name'] ?? '');
    $last = trim($_POST['last_name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $phone = trim($_POST['phone'] ?? '');
    $review = trim($_POST['review'] ?? '');

    if (!$first || !$last || !$email || !$review) {
        echo json_encode(['success' => false, 'message' => 'Please fill all required fields.']);
        exit;
    }

    // Save to file (or database if you prefer)
    $entry = [
        'first_name' => $first,
        'last_name' => $last,
        'email' => $email,
        'phone' => $phone,
        'review' => $review,
        'date' => date('Y-m-d H:i:s')
    ];
    $file = __DIR__ . '/reviews.json';
    $reviews = [];
    if (file_exists($file)) {
        $reviews = json_decode(file_get_contents($file), true) ?: [];
    }
    $reviews[] = $entry;
    file_put_contents($file, json_encode($reviews, JSON_PRETTY_PRINT));

    echo json_encode(['success' => true, 'message' => 'Thank you for your review!']);
    exit;
}
echo json_encode(['success' => false, 'message' => 'Invalid request.']);
?>