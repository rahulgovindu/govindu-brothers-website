<?php
/**
 * Read-only product catalogue API.
 *
 * Serves the same data the website renders, so other channels (a mobile app,
 * a marketplace feed, a partner integration) can consume the catalogue.
 *
 * Endpoints:
 *   GET products_api.php                     -> full catalogue
 *   GET products_api.php?category=spices     -> one category
 *   GET products_api.php?id=alphonso-mango   -> one product
 *
 * The catalogue lives in data/products.json (deployed from the site's
 * public/ folder). Keep that file as the single source of truth.
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Cache-Control: public, max-age=3600');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

// Locate products.json across likely deployment layouts.
$candidates = [
    __DIR__ . '/data/products.json',
    __DIR__ . '/../data/products.json',
    __DIR__ . '/../public/data/products.json',
    $_SERVER['DOCUMENT_ROOT'] . '/data/products.json',
];
$path = null;
foreach ($candidates as $candidate) {
    if (is_file($candidate)) { $path = $candidate; break; }
}
if ($path === null) {
    http_response_code(500);
    echo json_encode(['error' => 'Catalogue data not found']);
    exit();
}

$catalogue = json_decode(file_get_contents($path), true);
if (!is_array($catalogue) || !isset($catalogue['categories'])) {
    http_response_code(500);
    echo json_encode(['error' => 'Catalogue data is invalid']);
    exit();
}

$categories = $catalogue['categories'];

// ?id= : return a single product
if (!empty($_GET['id'])) {
    foreach ($categories as $category) {
        foreach ($category['products'] as $product) {
            if ($product['id'] === $_GET['id']) {
                echo json_encode(['product' => $product]);
                exit();
            }
        }
    }
    http_response_code(404);
    echo json_encode(['error' => 'Product not found']);
    exit();
}

// ?category= : return one category
if (!empty($_GET['category'])) {
    foreach ($categories as $category) {
        if ($category['id'] === $_GET['category']) {
            echo json_encode(['category' => $category]);
            exit();
        }
    }
    http_response_code(404);
    echo json_encode(['error' => 'Category not found']);
    exit();
}

// Default : full catalogue with a small summary
$total = 0;
foreach ($categories as $category) {
    $total += count($category['products']);
}
echo json_encode([
    'updated' => date('c'),
    'categoryCount' => count($categories),
    'productCount' => $total,
    'categories' => $categories,
]);
