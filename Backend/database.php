<?php
// Local SQL Server connection. Set environment variables before starting PHP.
function db(): PDO {
    static $pdo;
    if (!$pdo) {
        $host = getenv('DB_HOST') ?: '127.0.0.1';
        $port = getenv('DB_PORT') ?: '1434';
        $name = getenv('DB_NAME') ?: 'ProLancelkDB';
        if (strcasecmp($name, 'ProLancelkDB') !== 0) throw new RuntimeException('This migration test must use ProLancelkDB.');
        $user = getenv('DB_USER') ?: 'sa';
        $pass = getenv('DB_PASSWORD');
        if ($pass === false || $pass === '') throw new RuntimeException('DB_PASSWORD is not set.');
        $pdo = new PDO("sqlsrv:Server=$host,$port;Database=$name;TrustServerCertificate=1", $user, $pass === false ? '' : $pass, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        ]);
    }
    return $pdo;
}
function query(string $sql, array $params = []): PDOStatement {
    $stmt = db()->prepare($sql);
    $stmt->execute($params);
    return $stmt;
}
function rows(string $sql, array $params = []): array { return query($sql,$params)->fetchAll(); }
function row(string $sql, array $params = []): ?array { return query($sql,$params)->fetch() ?: null; }
function transaction(callable $work): mixed {
    db()->beginTransaction();
    try { $result = $work(); db()->commit(); return $result; }
    catch (Throwable $e) { if (db()->inTransaction()) db()->rollBack(); throw $e; }
}
