<?php
$path = rawurldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?? '/');

if (str_contains($path, '\\') || preg_match('#(?:^|/)\.\.?(?:/|$)#', $path) || str_contains($path, '//')) {
    http_response_code(404);
    return;
}

if ($path === '/') {
    header('Location: /frontend/Public/index.html');
    return;
}

if ($path === '/backend/api.php') {
    require __DIR__ . '/backend/api.php';
    return;
}

if (preg_match('#^/frontend/(client|freelancer|admin|manager)/[^/]+\.html$#', $path, $m)) {
    require __DIR__ . '/backend/database.php';
    require __DIR__ . '/backend/helpers.php';
    ini_set('session.use_strict_mode', '1');
    session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax', 'path' => '/']);
    session_name('PROLANCELK_NEW');
    session_start();
    try {
        $u = current_user();
    } catch (Throwable $e) {
        http_response_code(503);
        echo 'Database unavailable. Check the server log.';
        error_log($e->getMessage());
        return;
    }
    if (!$u) {
        header('Location: /frontend/Public/login.html');
        return;
    }
    if ($u['role'] !== $m[1]) {
        http_response_code(403);
        echo 'Access denied.';
        return;
    }
    session_write_close();
}

$real = realpath(__DIR__ . $path);
$front = realpath(__DIR__ . '/frontend');
$ext = $real ? strtolower(pathinfo($real, PATHINFO_EXTENSION)) : '';

$mimeTypes = [
    'html'  => 'text/html; charset=utf-8',
    'css'   => 'text/css; charset=utf-8',
    'js'    => 'application/javascript; charset=utf-8',
    'png'   => 'image/png',
    'jpg'   => 'image/jpeg',
    'jpeg'  => 'image/jpeg',
    'svg'   => 'image/svg+xml',
    'webp'  => 'image/webp',
    'ico'   => 'image/x-icon',
    'woff'  => 'font/woff',
    'woff2' => 'font/woff2',
];

if ($real && is_file($real) && ($path === '/page-directory.html' || ($front && str_starts_with($real, $front . DIRECTORY_SEPARATOR))) && isset($mimeTypes[$ext])) {
    if (PHP_SAPI === 'cli-server') {
        return false;
    }

    header('Content-Type: ' . $mimeTypes[$ext]);
    readfile($real);
    return;
}

http_response_code(404);
echo 'Not found.';