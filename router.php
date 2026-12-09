<?php
// ProLancelk router: Windows XAMPP (Apache) and PHP development server.
// Keep this file at the project root, beside Backend and Frontend.

$uri = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$path = is_string($uri) ? rawurldecode($uri) : '';

function route_not_found(): void {
    http_response_code(404);
    echo 'Not found.';
}

// Reject traversal, Windows alternate data streams, and ambiguous path aliases.
if ($path === '' || !preg_match('#^/[A-Za-z0-9_./-]*$#D', $path)
    || str_contains($path, '//')
    || preg_match('#(?:^|/)[^/]*\.(?:/|$)#', $path)) {
    route_not_found();
    return;
}

if ($path === '/') {
    header('Location: /frontend/Public/index.html');
    return;
}

// Match the actual directory names in the supplied project.
$backend = is_dir(__DIR__ . '/Backend') ? __DIR__ . '/Backend' : __DIR__ . '/backend';
$frontend = is_dir(__DIR__ . '/Frontend') ? __DIR__ . '/Frontend' : __DIR__ . '/frontend';

if (strcasecmp($path, '/backend/api.php') === 0) {
    require $backend . '/api.php';
    return;
}

$role = null;
$target = null;
if (preg_match('#^/frontend/(client|freelancer|admin|manager|public)/([a-z0-9_-]+\.html)$#iD', $path, $m)) {
    $section = strtolower($m[1]);
    $filename = strtolower($m[2]);
    $canonical = '/frontend/' . ($section === 'public' ? 'Public' : $section) . '/' . $filename;
    // Workspace JavaScript expects the canonical lowercase role and page names.
    if ($path !== $canonical) {
        $query = $_SERVER['QUERY_STRING'] ?? '';
        header('Location: ' . $canonical . ($query !== '' ? '?' . $query : ''));
        return;
    }
    $folder = is_dir($frontend . '/' . ucfirst($section)) ? ucfirst($section) : $section;
    $target = $frontend . '/' . $folder . '/' . $filename;
    if ($section !== 'public') {
        $role = $section;
    }
} elseif (preg_match('#^/frontend/assets/((?:[a-z0-9_-]+/)*[a-z0-9_.-]+)$#iD', $path, $m)) {
    $target = $frontend . '/assets/' . $m[1];
} elseif ($path === '/page-directory.html') {
    $target = __DIR__ . '/page-directory.html';
}

$types = [
    'html' => 'text/html; charset=utf-8',
    'css' => 'text/css; charset=utf-8',
    'js' => 'application/javascript; charset=utf-8',
    'png' => 'image/png', 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg',
    'svg' => 'image/svg+xml', 'webp' => 'image/webp', 'ico' => 'image/x-icon',
    'woff' => 'font/woff', 'woff2' => 'font/woff2',
];

$real = $target !== null ? realpath($target) : false;
$front = realpath($frontend);
$extension = $real ? strtolower(pathinfo($real, PATHINFO_EXTENSION)) : '';
$inside = false;
if ($real !== false && $front !== false) {
    $prefix = $front . DIRECTORY_SEPARATOR;
    $inside = PHP_OS_FAMILY === 'Windows'
        ? str_starts_with(strtolower($real), strtolower($prefix))
        : str_starts_with($real, $prefix);
}
if (!$real || !is_file($real) || !isset($types[$extension])
    || (!$inside && !($path === '/page-directory.html' && $real === realpath(__DIR__ . '/page-directory.html')))) {
    route_not_found();
    return;
}

// Preserve the application's existing session and role checks.
if ($role !== null) {
    require $backend . '/database.php';
    require $backend . '/helpers.php';

    ini_set('session.use_strict_mode', '1');
    session_set_cookie_params([
        'httponly' => true,
        'samesite' => 'Lax',
        'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
        'path' => '/',
    ]);
    session_name('PROLANCELK_NEW');
    session_start();
    header('Cache-Control: no-store');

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
    if ($u['role'] !== $role) {
        http_response_code(403);
        echo 'Access denied.';
        return;
    }
    session_write_close();
}

// Serve the approved file directly. Unlike return false, this works in Apache.
header('Content-Type: ' . $types[$extension]);
header('X-Content-Type-Options: nosniff');
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'HEAD') {
    readfile($real);
}
