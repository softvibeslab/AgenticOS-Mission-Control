<?php
// Media Hub de AgenticOS · librería común (sesión, seguridad, almacenamiento y metadatos).
declare(strict_types=1);
require_once __DIR__ . '/config.php';

// Los avisos de PHP van al log, nunca a la respuesta (romperían el JSON del panel).
ini_set('display_errors', '0');
ini_set('log_errors', '1');

// ---------- Cabeceras de seguridad ----------
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header('X-Frame-Options: DENY');

// ---------- Sesión ----------
function iniciar_sesion(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) return;
    $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    session_name('aos_hub');
    session_set_cookie_params(['lifetime' => 0, 'path' => '/branding/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']);
    ini_set('session.use_strict_mode', '1');
    session_start();
}

function sesion_activa(): bool
{
    iniciar_sesion();
    if (empty($_SESSION['hub_ok'])) return false;
    if (time() - ($_SESSION['hub_t'] ?? 0) > HUB_SESION_SEG) { $_SESSION = []; return false; }
    $_SESSION['hub_t'] = time();
    return true;
}

function csrf_token(): string
{
    iniciar_sesion();
    if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
    return $_SESSION['csrf'];
}

function csrf_ok(?string $t): bool
{
    iniciar_sesion();
    return is_string($t) && !empty($_SESSION['csrf']) && hash_equals($_SESSION['csrf'], $t);
}

function e(string $s): string { return htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }

function json_salida(array $d, int $codigo = 200): never
{
    http_response_code($codigo);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

// ---------- Almacenamiento ----------
// La media vive FUERA de public_html para que un redespliegue del sitio no la borre.
function dir_datos(): array
{
    static $r = null;
    if ($r) return $r;
    $doc = rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? ''), '/');
    if ($doc === '') $doc = dirname(__DIR__, 2);
    $fuera = dirname($doc) . '/' . HUB_CARPETA_DATOS;
    if ((is_dir($fuera) || @mkdir($fuera, 0750, true)) && is_writable($fuera)) {
        $r = ['ruta' => $fuera, 'persistente' => true];
    } else {
        // Respaldo: dentro del sitio, bloqueado por .htaccess. Se borra al redesplegar.
        $dentro = __DIR__ . '/_datos';
        @mkdir($dentro, 0750, true);
        if (!is_file($dentro . '/.htaccess')) @file_put_contents($dentro . '/.htaccess', "Require all denied\n");
        $r = ['ruta' => $dentro, 'persistente' => false];
    }
    foreach (['archivos', 'miniaturas'] as $sub) if (!is_dir($r['ruta'] . "/$sub")) @mkdir($r['ruta'] . "/$sub", 0750, true);
    return $r;
}

function ruta_archivo(array $m): string { return dir_datos()['ruta'] . '/archivos/' . $m['id'] . '.' . $m['ext']; }
function ruta_miniatura(array $m): string { return dir_datos()['ruta'] . '/miniaturas/' . $m['id'] . '.' . ($m['mini_ext'] ?? 'jpg'); }

// ---------- Metadatos (media.json con bloqueo) ----------
function con_media(callable $fn)
{
    $d = dir_datos()['ruta'];
    $lock = fopen($d . '/.lock', 'c');
    flock($lock, LOCK_EX);
    try {
        $f = $d . '/media.json';
        $lista = is_file($f) ? (json_decode((string)file_get_contents($f), true) ?: []) : [];
        [$lista, $res] = $fn($lista);
        if ($lista !== null) {
            $tmp = $f . '.tmp';
            file_put_contents($tmp, json_encode(array_values($lista), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT));
            rename($tmp, $f);
        }
        return $res;
    } finally {
        flock($lock, LOCK_UN);
        fclose($lock);
    }
}

function leer_media(): array { return con_media(fn($l) => [null, $l]); }

function buscar_item(string $id): ?array
{
    if (!preg_match('/^[a-f0-9]{16}$/', $id)) return null;
    foreach (leer_media() as $m) if ($m['id'] === $id) return $m;
    return null;
}

// ---------- Tipos permitidos ----------
// extensión => [tipo, MIME que enviamos, MIME aceptados al detectar con finfo]
const HUB_TIPOS = [
    'jpg'  => ['imagen', 'image/jpeg', ['image/jpeg']],
    'jpeg' => ['imagen', 'image/jpeg', ['image/jpeg']],
    'png'  => ['imagen', 'image/png', ['image/png']],
    'webp' => ['imagen', 'image/webp', ['image/webp']],
    'gif'  => ['imagen', 'image/gif', ['image/gif']],
    'svg'  => ['imagen', 'image/svg+xml', ['image/svg+xml', 'text/xml', 'application/xml', 'text/plain', 'text/html']],
    'mp4'  => ['video', 'video/mp4', ['video/mp4', 'application/mp4']],
    'm4v'  => ['video', 'video/mp4', ['video/mp4', 'video/x-m4v']],
    'mov'  => ['video', 'video/quicktime', ['video/quicktime', 'video/mp4']],
    'webm' => ['video', 'video/webm', ['video/webm', 'audio/webm']],
    'mp3'  => ['audio', 'audio/mpeg', ['audio/mpeg', 'audio/mp3']],
    'm4a'  => ['audio', 'audio/mp4', ['audio/mp4', 'audio/x-m4a', 'video/mp4']],
    'wav'  => ['audio', 'audio/wav', ['audio/wav', 'audio/x-wav', 'audio/wave']],
    'pdf'  => ['documento', 'application/pdf', ['application/pdf']],
    'ai'   => ['documento', 'application/postscript', ['application/pdf', 'application/postscript']],
    'eps'  => ['documento', 'application/postscript', ['application/postscript', 'image/x-eps']],
    'psd'  => ['documento', 'image/vnd.adobe.photoshop', ['image/vnd.adobe.photoshop', 'application/octet-stream']],
    'zip'  => ['documento', 'application/zip', ['application/zip', 'application/x-zip-compressed']],
];

const HUB_CATEGORIAS = ['Logos', 'Fotos', 'Video', 'Audio', 'Redes', 'Documentos', 'Otros'];

function categoria_sugerida(string $tipo): string
{
    return ['imagen' => 'Fotos', 'video' => 'Video', 'audio' => 'Audio', 'documento' => 'Documentos'][$tipo] ?? 'Otros';
}

function limite_subida(): int
{
    $a = fn(string $v) => (int)$v * (['g' => 1 << 30, 'm' => 1 << 20, 'k' => 1 << 10][strtolower(substr(trim($v), -1))] ?? 1);
    $vals = array_filter([$a((string)ini_get('upload_max_filesize')), $a((string)ini_get('post_max_size')), HUB_MAX_BYTES]);
    return (int)min($vals);
}

// ---------- Miniaturas (GD) ----------
function crear_miniatura(array &$m): void
{
    if ($m['tipo'] !== 'imagen' || $m['ext'] === 'svg' || !function_exists('imagecreatetruecolor')) return;
    $src = ruta_archivo($m);
    $info = @getimagesize($src);
    if (!$info) return;
    [$w, $h] = $info;
    $m['ancho'] = $w; $m['alto'] = $h;
    if ($w * $h > 60_000_000) return; // evita agotar memoria con imágenes gigantes
    $img = match ($info[2]) {
        IMAGETYPE_JPEG => @imagecreatefromjpeg($src),
        IMAGETYPE_PNG => @imagecreatefrompng($src),
        IMAGETYPE_WEBP => function_exists('imagecreatefromwebp') ? @imagecreatefromwebp($src) : false,
        IMAGETYPE_GIF => @imagecreatefromgif($src),
        default => false,
    };
    if (!$img) return;
    guardar_miniatura($m, $img);
    // (imagedestroy() ya no hace falta desde PHP 8 y está obsoleta en 8.5: GD libera la memoria solo)
}

// Escala una imagen GD a 720 px máx. y la guarda como miniatura del ítem (webp, o jpg si no hay webp).
function guardar_miniatura(array &$m, GdImage $img): bool
{
    $w = imagesx($img); $h = imagesy($img);
    $k = min(1, 720 / max($w, $h));
    $nw = max(1, (int)round($w * $k)); $nh = max(1, (int)round($h * $k));
    $dst = imagecreatetruecolor($nw, $nh);
    $webp = function_exists('imagewebp');
    if ($webp) { imagealphablending($dst, false); imagesavealpha($dst, true); imagefill($dst, 0, 0, imagecolorallocatealpha($dst, 0, 0, 0, 127)); }
    else { imagefill($dst, 0, 0, imagecolorallocate($dst, 17, 24, 23)); }
    imagecopyresampled($dst, $img, 0, 0, 0, 0, $nw, $nh, $w, $h);
    $ext = $webp ? 'webp' : 'jpg';
    $tmp = ruta_miniatura(['id' => $m['id'], 'mini_ext' => $ext]) . '.tmp';
    $ok = $webp ? imagewebp($dst, $tmp, 82) : imagejpeg($dst, $tmp, 82);
    if (!$ok || !rename($tmp, ruta_miniatura(['id' => $m['id'], 'mini_ext' => $ext]))) { @unlink($tmp); return false; }
    $m['mini_ext'] = $ext; $m['mini'] = true;
    return true;
}

// Tipos cuya portada la genera el navegador (pdf.js / fotograma del video) y se guarda con la acción «miniatura».
function portada_desde_navegador(array $m): bool
{
    return $m['tipo'] === 'video' || in_array($m['ext'], ['pdf', 'ai'], true);
}

// ---------- Login con freno por IP (persistente) ----------
function ip_cliente(): string { return (string)($_SERVER['REMOTE_ADDR'] ?? '0'); }

function login_bloqueado(): int
{
    $f = dir_datos()['ruta'] . '/intentos.json';
    $d = is_file($f) ? (json_decode((string)file_get_contents($f), true) ?: []) : [];
    $k = hash('sha256', ip_cliente());
    $r = $d[$k] ?? ['n' => 0, 't' => 0];
    if ($r['n'] >= HUB_INTENTOS && time() - $r['t'] < HUB_BLOQUEO_SEG) return HUB_BLOQUEO_SEG - (time() - $r['t']);
    return 0;
}

function registrar_intento(bool $ok): void
{
    $f = dir_datos()['ruta'] . '/intentos.json';
    $d = is_file($f) ? (json_decode((string)file_get_contents($f), true) ?: []) : [];
    $k = hash('sha256', ip_cliente());
    if ($ok) unset($d[$k]);
    else {
        $r = $d[$k] ?? ['n' => 0, 't' => 0];
        if (time() - $r['t'] > HUB_BLOQUEO_SEG) $r = ['n' => 0, 't' => 0];
        $d[$k] = ['n' => $r['n'] + 1, 't' => time()];
    }
    foreach ($d as $kk => $r) if (time() - $r['t'] > 86400) unset($d[$kk]);
    file_put_contents($f, json_encode($d), LOCK_EX);
}

function login_valido(string $u, string $p): bool
{
    // Se evalúan ambas comprobaciones siempre (sin cortocircuito) para no filtrar por tiempo si el usuario existe.
    $usuarioOk = hash_equals(HUB_USUARIO, $u);
    $claveOk = password_verify($p, HUB_HASH);
    return $usuarioOk && $claveOk;
}

// ---------- Vista pública de un ítem ----------
function item_publico(array $m, bool $admin = false): array
{
    $base = HUB_URL . 'm.php?id=' . $m['id'];
    $o = [
        'id' => $m['id'], 'titulo' => $m['titulo'], 'categoria' => $m['categoria'], 'tipo' => $m['tipo'],
        'ext' => $m['ext'], 'kb' => (int)ceil($m['bytes'] / 1024), 'ancho' => $m['ancho'] ?? null, 'alto' => $m['alto'] ?? null,
        'url' => $base, 'mini' => !empty($m['mini']) ? $base . '&t=1&v=' . ($m['mini_v'] ?? 0) : null, 'paginas' => $m['paginas'] ?? null, 'descargar' => $base . '&dl=1', 'fecha' => $m['fecha'],
    ];
    if ($admin) { $o += ['visible' => $m['visible'], 'original' => $m['original'], 'etiquetas' => $m['etiquetas'] ?? '']; }
    return $o;
}
