<?php
// Guarda el registro FUERA de public_html y lleva a la página de gracias (enlace al grupo de WhatsApp).
// Escribe en _datos/registros.csv, bloqueado por _datos/.htaccess (Require all denied). Si falla, registra el error y sigue.
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: /taller/'); exit; }
if (!empty($_POST['sitio'])) { header('Location: /taller/gracias/'); exit; } // honeypot anti-bots
$f = fn($k, $n) => mb_substr(trim(str_replace(["\r", "\n"], ' ', $_POST[$k] ?? '')), 0, $n);
$nombre = $f('nombre', 80); $wa = preg_replace('/[^0-9+]/', '', $f('whatsapp', 20));
$email = filter_var($f('email', 120), FILTER_VALIDATE_EMAIL); $ded = $f('dedicacion', 60); $utm = $f('utm', 300);
if ($nombre === '' || strlen($wa) < 10 || !$email || empty($_POST['ok'])) { header('Location: /taller/?error=1#registro'); exit; }
$dir = __DIR__ . '/_datos';
if (!is_dir($dir)) { @mkdir($dir, 0700, true); }
$csv = $dir . '/registros.csv'; $nuevo = !file_exists($csv);
$fh = fopen($csv, 'a');
if ($fh && flock($fh, LOCK_EX)) {
  if ($nuevo) { fputcsv($fh, ['fecha_utc', 'nombre', 'whatsapp', 'email', 'dedicacion', 'utm']); }
  // Evita inyección de fórmulas al abrir en Excel/Sheets
  $safe = fn($v) => preg_match('/^[=+\-@]/', $v) ? "'" . $v : $v;
  fputcsv($fh, array_map($safe, [gmdate('c'), $nombre, $wa, $email, $ded, $utm]));
  flock($fh, LOCK_UN); fclose($fh);
} else { error_log('agenticos registro: no se pudo escribir ' . $csv); }
// Respaldo: cada registro también llega por correo (un redespliegue borra _datos/registros.csv).
$cuerpo = "Nuevo registro al taller AgenticOS\n\nNombre: $nombre\nWhatsApp: $wa\nCorreo: $email\nDedicación: $ded\nUTM: $utm\nFecha (UTC): " . gmdate('c') . "\n";
@mail('agenticosvibes@gmail.com', '=?UTF-8?B?' . base64_encode('Nuevo registro taller: ' . $nombre) . '?=', $cuerpo,
  "From: AgenticOS <no-reply@agenticos.softvibes.art>\r\nContent-Type: text/plain; charset=UTF-8\r\n");
header('Location: /taller/gracias/'); exit;
