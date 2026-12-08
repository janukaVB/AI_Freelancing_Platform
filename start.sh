
set -e
cd "$(dirname "$0")"
export DB_HOST=127.0.0.1 DB_PORT=1434 DB_NAME=ProLancelkDB DB_USER=sa
export APP_DEMO_PAYMENTS=1
if ! command -v php >/dev/null; then echo 'PHP is required.'; exit 1; fi
if ! php -r 'exit(in_array("sqlsrv",PDO::getAvailableDrivers(),true)?0:1);'; then echo 'PDO SQLSRV is missing.'; exit 1; fi


if [ -z "${DB_PASSWORD:-}" ]; then read -rs -p 'SQL Server password: ' DB_PASSWORD; echo; export DB_PASSWORD; fi
php -r 'require "backend/database.php"; echo "Database connected: ".row("SELECT DB_NAME() AS name")["name"].PHP_EOL;'
PORT="${1:-8001}"
echo "Open http://127.0.0.1:$PORT/"
exec php -S "127.0.0.1:$PORT" router.php
