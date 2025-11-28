<?php
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    send_json([
        'status'  => 'error',
        'message' => 'Method not allowed. Use GET.',
    ], 405);
}

$db = get_db_connection();

try {
    $stmt = $db->query("
        SELECT id, name, description, price, created_at
        FROM products
        ORDER BY id ASC
    ");

    $products = $stmt->fetchAll();

    send_json([
        'status'   => 'success',
        'products' => $products,
    ]);
} catch (PDOException $e) {
    send_json([
        'status'  => 'error',
        'message' => 'Failed to fetch products.',
    ], 500);
}
