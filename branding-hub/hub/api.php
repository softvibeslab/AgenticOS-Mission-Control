<?php
// API del Media Hub (solo equipo con sesión). Todas las acciones por POST con token CSRF en X-CSRF.
declare(strict_types=1);
require_once __DIR__ . '/lib.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') json_salida(['ok' => false, 'error' => 'Método no permitido'], 405);
if (!sesion_activa()) json_salida(['ok' => false, 'error' => 'Tu sesión terminó. Vuelve a entrar.'], 401);
if (!csrf_ok($_SERVER['HTTP_X_CSRF'] ?? null)) json_salida(['ok' => false, 'error' => 'Token de seguridad inválido. Recarga la página.'], 403);

$accion = (string)($_POST['accion'] ?? '');

function texto(string $k, int $max): string
{
    $v = trim(preg_replace('/[\x00-\x1F\x7F]/u', ' ', (string)($_POST[$k] ?? '')) ?? '');
    return mb_substr($v, 0, $max);
}

switch ($accion) {
    case 'estado':
        $d = dir_datos();
        json_salida(['ok' => true, 'persistente' => $d['persistente'], 'limite' => limite_subida(),
            'categorias' => HUB_CATEGORIAS, 'tipos' => array_keys(HUB_TIPOS), 'gd' => function_exists('imagecreatetruecolor')]);

    case 'listar':
        $l = array_map(fn($m) => item_publico($m, true), leer_media());
        usort($l, fn($a, $b) => strcmp($b['fecha'], $a['fecha']));
        json_salida(['ok' => true, 'items' => $l]);

    case 'subir':
        $f = $_FILES['archivo'] ?? null;
        if (!$f || !is_array($f) || is_array($f['error'])) json_salida(['ok' => false, 'error' => 'No llegó ningún archivo.'], 400);
        if ($f['error'] === UPLOAD_ERR_INI_SIZE || $f['error'] === UPLOAD_ERR_FORM_SIZE)
            json_salida(['ok' => false, 'error' => 'El archivo supera el límite de ' . round(limite_subida() / 1048576) . ' MB.'], 413);
        if ($f['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($f['tmp_name'])) json_salida(['ok' => false, 'error' => 'La subida falló (código ' . $f['error'] . ').'], 400);
        if ($f['size'] > limite_subida()) json_salida(['ok' => false, 'error' => 'El archivo supera el límite de ' . round(limite_subida() / 1048576) . ' MB.'], 413);
        $original = mb_substr(basename((string)$f['name']), 0, 160);
        $ext = strtolower(pathinfo($original, PATHINFO_EXTENSION));
        if (!isset(HUB_TIPOS[$ext])) json_salida(['ok' => false, 'error' => "Tipo .$ext no permitido. Acepto: " . implode(', ', array_keys(HUB_TIPOS)) . '.'], 415);
        [$tipo, $mimeOut, $aceptados] = HUB_TIPOS[$ext];
        $detectado = (new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']) ?: '';
        if (!in_array($detectado, $aceptados, true)) json_salida(['ok' => false, 'error' => "El contenido no corresponde a un .$ext (se detectó $detectado)."], 415);
        if ($ext === 'svg') {
            $svg = (string)file_get_contents($f['tmp_name'], false, null, 0, 4096);
            if (stripos($svg, '<svg') === false) json_salida(['ok' => false, 'error' => 'El SVG no es válido.'], 415);
        }
        $id = bin2hex(random_bytes(8));
        $m = ['id' => $id, 'ext' => $ext, 'tipo' => $tipo, 'mime' => $mimeOut, 'bytes' => (int)$f['size'], 'original' => $original,
            'titulo' => texto('titulo', 120) ?: pathinfo($original, PATHINFO_FILENAME),
            'categoria' => in_array($_POST['categoria'] ?? '', HUB_CATEGORIAS, true) ? $_POST['categoria'] : categoria_sugerida($tipo),
            'etiquetas' => texto('etiquetas', 200), 'visible' => ($_POST['visible'] ?? '1') !== '0',
            'fecha' => gmdate('c')];
        if (!move_uploaded_file($f['tmp_name'], ruta_archivo($m))) json_salida(['ok' => false, 'error' => 'No se pudo guardar el archivo en el servidor.'], 500);
        @chmod(ruta_archivo($m), 0640);
        crear_miniatura($m);
        con_media(function ($l) use ($m) { $l[] = $m; return [$l, null]; });
        json_salida(['ok' => true, 'item' => item_publico($m, true)]);

    case 'editar':
        $id = (string)($_POST['id'] ?? '');
        $res = con_media(function ($l) use ($id) {
            foreach ($l as &$m) {
                if ($m['id'] !== $id) continue;
                if (isset($_POST['titulo'])) $m['titulo'] = texto('titulo', 120) ?: $m['titulo'];
                if (isset($_POST['categoria']) && in_array($_POST['categoria'], HUB_CATEGORIAS, true)) $m['categoria'] = $_POST['categoria'];
                if (isset($_POST['etiquetas'])) $m['etiquetas'] = texto('etiquetas', 200);
                if (isset($_POST['visible'])) $m['visible'] = $_POST['visible'] === '1';
                return [$l, item_publico($m, true)];
            }
            return [null, null];
        });
        $res ? json_salida(['ok' => true, 'item' => $res]) : json_salida(['ok' => false, 'error' => 'No encontré ese archivo.'], 404);

    case 'miniatura':
        // Portada de un PDF/AI (1.ª página, con pdf.js) o de un video (un fotograma) generada en el navegador.
        // No se guarda tal cual: GD la decodifica y la vuelve a codificar, así solo queda una imagen limpia.
        $id = (string)($_POST['id'] ?? '');
        $m = buscar_item($id);
        if (!$m) json_salida(['ok' => false, 'error' => 'No encontré ese archivo.'], 404);
        if (!portada_desde_navegador($m)) json_salida(['ok' => false, 'error' => 'Este tipo genera su miniatura en el servidor.'], 400);
        if (!function_exists('imagecreatefromstring')) json_salida(['ok' => false, 'error' => 'El servidor no tiene GD.'], 501);
        $f = $_FILES['mini'] ?? null;
        if (!$f || !is_array($f) || is_array($f['error']) || $f['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($f['tmp_name']) || $f['size'] > 4 << 20)
            json_salida(['ok' => false, 'error' => 'Miniatura inválida.'], 400);
        $info = @getimagesize($f['tmp_name']);
        if (!$info || !in_array($info[2], [IMAGETYPE_PNG, IMAGETYPE_JPEG, IMAGETYPE_WEBP], true) || $info[0] > 4000 || $info[1] > 4000)
            json_salida(['ok' => false, 'error' => 'Miniatura inválida.'], 415);
        $img = @imagecreatefromstring((string)file_get_contents($f['tmp_name']));
        if (!$img) json_salida(['ok' => false, 'error' => 'Miniatura inválida.'], 415);
        $nuevo = $m;
        if (!guardar_miniatura($nuevo, $img)) json_salida(['ok' => false, 'error' => 'No se pudo guardar la miniatura.'], 500);
        $paginas = (int)($_POST['paginas'] ?? 0);
        $ancho = (int)($_POST['ancho'] ?? 0); $alto = (int)($_POST['alto'] ?? 0);
        $res = con_media(function ($l) use ($id, $nuevo, $paginas, $ancho, $alto) {
            foreach ($l as &$x) {
                if ($x['id'] !== $id) continue;
                $x['mini'] = true; $x['mini_ext'] = $nuevo['mini_ext']; $x['mini_v'] = time();
                if ($paginas > 0 && $paginas < 100000) $x['paginas'] = $paginas;
                if ($x['tipo'] === 'video' && $ancho > 0 && $ancho <= 16384 && $alto > 0 && $alto <= 16384) { $x['ancho'] = $ancho; $x['alto'] = $alto; }
                return [$l, item_publico($x, true)];
            }
            return [null, null];
        });
        if (!$res) { @unlink(ruta_miniatura($nuevo)); json_salida(['ok' => false, 'error' => 'No encontré ese archivo.'], 404); }
        json_salida(['ok' => true, 'item' => $res]);

    case 'eliminar':
        $id = (string)($_POST['id'] ?? '');
        $borrado = con_media(function ($l) use ($id) {
            foreach ($l as $i => $m) {
                if ($m['id'] !== $id) continue;
                @unlink(ruta_archivo($m));
                if (!empty($m['mini'])) @unlink(ruta_miniatura($m));
                unset($l[$i]);
                return [$l, true];
            }
            return [null, false];
        });
        $borrado ? json_salida(['ok' => true]) : json_salida(['ok' => false, 'error' => 'No encontré ese archivo.'], 404);

    default:
        json_salida(['ok' => false, 'error' => 'Acción desconocida.'], 400);
}
