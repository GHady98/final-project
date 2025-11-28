<?php
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    send_json([
        'status'  => 'error',
        'message' => 'Method not allowed. Use GET.',
    ], 405);
}

$id = isset($_GET['id']) ? (int) $_GET['id'] : 0;

if ($id <= 0) {
    send_json([
        'status'  => 'error',
        'message' => 'Missing or invalid "id" parameter.',
    ], 400);
}

$db = get_db_connection();

try {
    $stmt = $db->prepare("
        SELECT id, name, description, price, created_at
        FROM products
        WHERE id = ?
    ");
    $stmt->execute([$id]);

    $product = $stmt->fetch();

    if (!$product) {
        send_json([
            'status'  => 'error',
            'message' => 'Product not found.',
        ], 404);
    }

    send_json([
        'status'  => 'success',
        'product' => $product,
    ]);
} catch (PDOException $e) {
    send_json([
        'status'  => 'error',
        'message' => 'Failed to fetch product.',
    ], 500);
}
