<?php
// Cierra la sesión del Media Hub (solo por POST con token, para que un enlace ajeno no pueda sacarte).
declare(strict_types=1);
require_once __DIR__ . '/lib.php';
iniciar_sesion();
if ($_SERVER['REQUEST_METHOD'] === 'POST' && csrf_ok($_POST['csrf'] ?? null)) {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $p = session_get_cookie_params();
        setcookie(session_name(), '', ['expires' => time() - 3600, 'path' => $p['path'], 'secure' => $p['secure'], 'httponly' => true, 'samesite' => 'Strict']);
    }
    session_destroy();
}
header('Location: index.php');
