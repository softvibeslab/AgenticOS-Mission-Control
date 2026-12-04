<?php
// Sirve un archivo del Media Hub. Públicos para todos; privados solo con sesión.
// ?t=1 miniatura · ?dl=1 descarga · soporta Range (para adelantar videos).
declare(strict_types=1);
require_once __DIR__ . '/lib.php';

$m = buscar_item((string)($_GET['id'] ?? ''));
if (!$m) { http_response_code(404); exit('No encontrado'); }
$privado = empty($m['visible']);
if ($privado && !sesion_activa()) { http_response_code(404); exit('No encontrado'); }

$mini = !empty($_GET['t']) && !empty($m['mini']);
$ruta = $mini ? ruta_miniatura($m) : ruta_archivo($m);
if (!is_file($ruta)) { http_response_code(404); exit('No encontrado'); }
$mime = $mini ? ($m['mini_ext'] === 'webp' ? 'image/webp' : 'image/jpeg') : $m['mime'];
$tam = filesize($ruta);
$mtime = filemtime($ruta);
$etag = '"' . $m['id'] . ($mini ? 't' : '') . '-' . $tam . '-' . $mtime . '"';

header('Content-Type: ' . $mime);
header('Accept-Ranges: bytes');
header('ETag: ' . $etag);
header('Last-Modified: ' . gmdate('D, d M Y H:i:s', $mtime) . ' GMT');
// «private»: el CDN de Hostinger no guarda copia, así borrar u ocultar un archivo surte efecto al instante.
header('Cache-Control: ' . ($privado ? 'private, no-store' : 'private, max-age=3600'));
// Un SVG puede llevar scripts: se sirve aislado para que no pueda ejecutar nada en este dominio.
if ($m['ext'] === 'svg') header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; sandbox");
if (!empty($_GET['dl'])) {
    $nombre = preg_replace('/[^\w.\- ]+/u', '_', $m['titulo']) . '.' . $m['ext'];
    header("Content-Disposition: attachment; filename=\"" . preg_replace('/[^\x20-\x7E]/', '_', $nombre) . "\"; filename*=UTF-8''" . rawurlencode($nombre));
}
if (($_SERVER['HTTP_IF_NONE_MATCH'] ?? '') === $etag) { http_response_code(304); exit; }

$ini = 0; $fin = $tam - 1;
if (preg_match('/^bytes=(\d*)-(\d*)$/', (string)($_SERVER['HTTP_RANGE'] ?? ''), $r) && ($r[1] !== '' || $r[2] !== '')) {
    if ($r[1] === '') { $ini = max(0, $tam - (int)$r[2]); }
    else { $ini = (int)$r[1]; if ($r[2] !== '') $fin = min($fin, (int)$r[2]); }
    if ($ini > $fin || $ini >= $tam) { http_response_code(416); header("Content-Range: bytes */$tam"); exit; }
    http_response_code(206);
    header("Content-Range: bytes $ini-$fin/$tam");
}
header('Content-Length: ' . ($fin - $ini + 1));
if ($_SERVER['REQUEST_METHOD'] === 'HEAD') exit;

session_write_close();
while (ob_get_level()) ob_end_clean();
$fh = fopen($ruta, 'rb');
fseek($fh, $ini);
$restante = $fin - $ini + 1;
while ($restante > 0 && !feof($fh) && !connection_aborted()) {
    $trozo = fread($fh, (int)min(1 << 16, $restante));
    if ($trozo === false) break;
    echo $trozo;
    flush();
    $restante -= strlen($trozo);
}
fclose($fh);
