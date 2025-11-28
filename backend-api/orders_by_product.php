<?php
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    send_json([
        'status'  => 'error',
        'message' => 'Method not allowed. Use GET.',
    ], 405);
}

$productId = isset($_GET['product_id']) ? (int) $_GET['product_id'] : 0;

if ($productId <= 0) {
    send_json([
        'status'  => 'error',
        'message' => 'Missing or invalid "product_id" parameter.',
    ], 400);
}

$db = get_db_connection();

try {
    $stmt = $db->prepare("
        SELECT id, product_id, quantity, customer_name, created_at
        FROM orders
        WHERE product_id = ?
        ORDER BY created_at DESC, id DESC
        LIMIT 10
    ");
    $stmt->execute([$productId]);
    $orders = $stmt->fetchAll();

    send_json([
        'status' => 'success',
        'orders' => $orders,
    ]);
} catch (PDOException $e) {
    send_json([
        'status'  => 'error',
        'message' => 'Failed to fetch orders.',
    ], 500);
}
