<?php
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    send_json([
        'status'  => 'error',
        'message' => 'Method not allowed. Use POST.',
    ], 405);
}

$db = get_db_connection();


$input = get_json_input();
if (empty($input)) {
    $input = $_POST;
}


require_fields($input, ['product_id', 'quantity']);

$productId    = (int) $input['product_id'];
$quantity     = (int) $input['quantity'];
$customerName = $input['customer_name'] ?? null;

if ($productId <= 0 || $quantity <= 0) {
    send_json([
        'status'  => 'error',
        'message' => 'product_id and quantity must be positive numbers.',
    ], 400);
}

try {
    
    $checkStmt = $db->prepare("SELECT id FROM products WHERE id = ?");
    $checkStmt->execute([$productId]);
    $product = $checkStmt->fetch();

    if (!$product) {
        send_json([
            'status'  => 'error',
            'message' => 'Product does not exist.',
        ], 404);
    }

    
    $insertStmt = $db->prepare("
        INSERT INTO orders (product_id, quantity, customer_name)
        VALUES (?, ?, ?)
    ");
    $insertStmt->execute([$productId, $quantity, $customerName]);

    $orderId = $db->lastInsertId();

    
    $orderStmt = $db->prepare("
        SELECT id, product_id, quantity, customer_name, created_at
        FROM orders
        WHERE id = ?
    ");
    $orderStmt->execute([$orderId]);
    $newOrder = $orderStmt->fetch();

    send_json([
        'status' => 'success',
        'order'  => $newOrder,
    ], 201);
} catch (PDOException $e) {
    

    send_json([
        'status'  => 'error',
        'message' => 'Failed to create order.',
    ], 500);
}
