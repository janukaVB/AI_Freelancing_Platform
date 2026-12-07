<?php
class ApiError extends RuntimeException {
    public function __construct(string $message, public int $status = 400) { parent::__construct($message); }
}
function fail(string $message, int $status=400): never { throw new ApiError($message,$status); }
function send(mixed $data, int $status=200): never {
    http_response_code($status);
    echo json_encode(['ok'=>true,'data'=>$data], JSON_UNESCAPED_UNICODE|JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}
function input(): array {
    if (str_contains($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) {
        $data = json_decode(file_get_contents('php://input'),true);
        if (!is_array($data)) fail('Expected a JSON object.');
        return $data;
    }
    return $_POST;
}
function strval_field(array $d, string $key, int $max=500, bool $required=true): string {
    if (isset($d[$key]) && !is_string($d[$key])) fail("Invalid $key.");
    $v = trim($d[$key] ?? '');
    if (($required && $v === '') || strlen($v)>$max) fail("$key must be " . ($required?'1':'0') . "–$max bytes.");
    return $v;
}
function int_field(array $d,string $key,int $min=1,int $max=2147483647): int {
    $v=filter_var($d[$key] ?? null,FILTER_VALIDATE_INT);
    if ($v===false || $v<$min || $v>$max) fail("Invalid $key.");
    return $v;
}
function amount(array $d,string $key): string {
    $v=$d[$key] ?? '';
    if ((!is_string($v) && !is_int($v) && !is_float($v)) || !preg_match('/^\d{1,10}(\.\d{1,2})?$/D',(string)$v) || (float)$v<=0) fail("Invalid $key.");
    return (string)$v;
}
function choice(array $d,string $key,array $allowed): string {
    $v=$d[$key] ?? null;
    if (!in_array($v,$allowed,true)) fail("Invalid $key.");
    return $v;
}
function email_field(array $d): string {
    $v=strtolower(strval_field($d,'email',190));
    if (!filter_var($v,FILTER_VALIDATE_EMAIL)) fail('Invalid email address.');
    return $v;
}
function id_list(array $d,string $key): array {
    $list=$d[$key] ?? [];
    if (!is_array($list) || count($list)>100) fail("Invalid $key.");
    return array_values(array_unique(array_map(fn($x)=>int_field(['id'=>$x],'id'),$list)));
}
function token(): string { return $_SESSION['csrf'] ??= bin2hex(random_bytes(32)); }
function verify_csrf(): void {
    $t=$_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    if (!is_string($t) || !hash_equals(token(),$t)) fail('Missing or invalid CSRF token. Fetch action=session first.',403);
}
function current_user(): ?array {
    if (empty($_SESSION['user_id'])) return null;
    $u=row('SELECT user_id AS id,full_name AS name,email,CASE WHEN role=\'Administrator\' THEN \'admin\' ELSE LOWER(role) END AS role,account_status AS status,CASE WHEN account_status=\'Active\' THEN 1 ELSE 0 END AS active FROM dbo.Users WHERE user_id=?',[$_SESSION['user_id']]);
    if (!$u || !$u['active']) { unset($_SESSION['user_id']); return null; }
    return $u;
}
function require_user(array $roles=[]): array {
    $u=current_user();
    if (!$u) fail('Login required.',401);
    if ($roles && !in_array($u['role'],$roles,true)) fail('Access denied.',403);
    return $u;
}
function found(?array $r): array { if (!$r) fail('Record not found or not accessible.',404); return $r; }
