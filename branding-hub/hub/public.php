<?php
// Lista pública del Media Hub (solo los archivos marcados como visibles). La usa la galería /branding/.
declare(strict_types=1);
require_once __DIR__ . '/lib.php';

$items = array_values(array_map('item_publico', array_filter(leer_media(), fn($m) => !empty($m['visible']))));
usort($items, fn($a, $b) => strcmp($b['fecha'], $a['fecha']));
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store'); // siempre fresca (el CDN no la guarda)
echo json_encode(['ok' => true, 'items' => $items], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
