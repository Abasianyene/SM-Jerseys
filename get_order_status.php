<?php
// Lookup order by reference in your database
$ref = $_GET['ref'] ?? '';
// ...fetch order from DB...
// Example response:
echo json_encode([
    'success' => true,
    'status' => 'Shipped',
    'estimated_delivery' => '2025-07-20'
]);
?>