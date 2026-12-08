<?php
$path = rawurldecode(
    parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?? '/',
);

if (
    str_contains($path, '\\')
    || preg_match('#(?:^|/)\.\.?(?:/|$)#', $path)
    || str_contains($path, '//')
) {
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

if (
    preg_match(
        '#^/frontend/(client|freelancer|admin|manager)/[^/]+\.html$#',
        $path,
        $m,
    )
) {
    require __DIR__ . '/backend/database.php';
    require __DIR__ . '/backend/helpers.php';

    ini_set('session.use_strict_mode', '1');
    session_set_cookie_params([
        'httponly' => true,
        'samesite' => 'Lax',
        'path' => '/',
    ]);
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

if (
    $real
    && is_file($real)
    && (
        $path === '/page-directory.html'
        || str_starts_with($real, $front . DIRECTORY_SEPARATOR)
    )
    && in_array(
        strtolower(pathinfo($real, PATHINFO_EXTENSION)),
        ['html', 'css', 'js', 'png', 'jpg', 'jpeg', 'svg', 'webp', 'ico', 'woff', 'woff2'],
        true,
    )
) {
    return false;
}

http_response_code(404);
echo 'Not found.';
