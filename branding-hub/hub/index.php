<?php
// Acceso del equipo al Media Hub.
declare(strict_types=1);
require_once __DIR__ . '/lib.php';

if (sesion_activa()) { header('Location: panel.php'); exit; }

$error = '';
$espera = login_bloqueado();
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!csrf_ok($_POST['csrf'] ?? null)) {
        $error = 'La página expiró. Intenta de nuevo.';
    } elseif ($espera > 0) {
        $error = 'Demasiados intentos. Espera ' . ceil($espera / 60) . ' min.';
    } elseif (login_valido((string)($_POST['usuario'] ?? ''), (string)($_POST['clave'] ?? ''))) {
        registrar_intento(true);
        session_regenerate_id(true);
        $_SESSION['hub_ok'] = true;
        $_SESSION['hub_t'] = time();
        unset($_SESSION['csrf']);
        header('Location: panel.php');
        exit;
    } else {
        registrar_intento(false);
        usleep(400000);
        $error = login_bloqueado() > 0 ? 'Demasiados intentos. Espera 15 min.' : 'Usuario o contraseña incorrectos.';
    }
}
?>
<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#070B0B">
<title>Acceso · Media Hub · AgenticOS</title>
<link rel="icon" href="../web/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="hub.css?v=<?= filemtime(__DIR__ . '/hub.css') ?>">
</head>
<body class="login">
<form class="caja" method="post" autocomplete="off">
  <a class="marca" href="../"><img src="../logos/svg/agenticos-horizontal-color-sobre-oscuro.svg" alt="AgenticOS" width="190" height="53"></a>
  <h1>Media Hub</h1>
  <p class="sub">Acceso del equipo para subir y administrar la media de la marca.</p>
  <?php if ($error): ?><div class="error" role="alert"><?= e($error) ?></div><?php endif; ?>
  <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
  <label for="usuario">Usuario</label>
  <input id="usuario" name="usuario" required autocomplete="username" autocapitalize="none" spellcheck="false" autofocus>
  <label for="clave">Contraseña</label>
  <input id="clave" name="clave" type="password" required autocomplete="current-password">
  <button type="submit">Entrar</button>
  <a class="volver" href="../">← Volver al kit de marca</a>
</form>
</body>
</html>
