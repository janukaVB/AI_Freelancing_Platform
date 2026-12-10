# ProLancelk — AI Freelancing Platform

ProLancelk is a web-based freelancing marketplace that connects clients looking for Artificial Intelligence (AI) solutions with freelancers who offer AI-related skills and services. The platform supports project posting, service discovery, proposals, project assignments, payment tracking, reviews, administration and business reporting.

The application uses HTML, CSS and JavaScript for the frontend, PHP for the backend and Microsoft SQL Server for the database.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [Database](#database)
- [Installation and Setup](#installation-and-setup)
- [Running on macOS](#running-on-macos)
- [Running on Windows](#running-on-windows)
- [User Accounts](#user-accounts)
- [API Overview](#api-overview)
- [Application Workflow](#application-workflow)
- [Security](#security)
- [Troubleshooting](#troubleshooting)

## Features

| User role | Features |
| --- | --- |
| Public visitor | Browse AI services and available projects, view details, register and log in. |
| Freelancer | Manage profile, skills and AI service listings; browse projects; submit proposals; view assigned projects; update progress; view payments and submit reviews. |
| Client | Manage profile, post projects, request AI services, review and accept or reject proposals, manage assignments, update project progress, track payments and submit reviews. |
| Administrator | View platform activity, manage user account statuses, maintain AI categories and skills, monitor projects, proposals and payments, and handle complaints. |
| Manager | View dashboards and reports for projects, freelancers, clients, services, payments and revenue, with supported date and category filters. |

**Payment functionality:** Payments are simulated for demonstration purposes. The application does not process real financial transactions or connect to a live payment gateway.

## Technology Stack

| Component | Technology |
| --- | --- |
| Frontend | HTML5, CSS3, JavaScript |
| Backend | PHP 8.1 or later |
| Database | Microsoft SQL Server (T-SQL) |
| Database connectivity | PHP PDO, `pdo_sqlsrv`, Microsoft ODBC Driver for SQL Server |
| API | HTTP GET/POST with JSON responses |
| Authentication | PHP sessions and password hashing |
| Local development server | PHP built-in web server |
| Database management | SQL Server Management Studio (SSMS) or another SQL Server-compatible client |
| Version control | Git and GitHub |

Docker can be used to host SQL Server on macOS. Windows users can use a locally installed SQL Server instance without Docker. XAMPP can provide the PHP runtime on Windows; MySQL and phpMyAdmin are not required.

## System Architecture

```text
Web Browser
    |
    | HTTP requests / JSON responses
    v
Frontend (HTML, CSS, JavaScript)
    |
    v
PHP Router (router.php)
    |
    v
Backend API (Backend/api.php)
    |
    | Authentication, validation, business logic and PDO
    v
Microsoft SQL Server (ProLancelkDB)
```

The frontend communicates with a single PHP API entry point using JavaScript. The backend validates requests, checks user permissions, executes database operations and returns JSON responses. The router serves the public pages and assets and protects role-specific workspace pages.

## Project Structure

```text
ProLancelk/
├── Backend/
│   ├── admin.php
│   ├── api.php
│   ├── auth.php
│   ├── database.php
│   ├── helpers.php
│   ├── marketplace.php
│   ├── migration_dashboard.php
│   ├── migration_workspaces.php
│   ├── pages.php
│   └── workspace.php
├── Database/
│   ├── final table creating.sql
│   ├── final data insert.sql
│   ├── Triggers.sql
│   ├── UDF.sql
│   ├── views.sql
│   └── stored procedure.sql
├── Frontend/
│   ├── Public/             # Home, login, registration and marketplace pages
│   ├── Freelancer/         # Freelancer workspace
│   ├── Client/             # Client workspace
│   ├── Admin/              # Administration workspace
│   ├── Manager/            # Management reports and dashboard
│   └── assets/
│       ├── css/             # Page styles, theme and workspace layouts
│       └── js/              # Frontend logic, API calls and session handling
├── scripts/
│   └── set-password.php     # Set a password for an existing user account
├── router.php              # Application routing and workspace access control
├── .gitignore
└── README.md
```

### Main Backend Files

| File | Responsibility |
| --- | --- |
| `api.php` | Main API entry point; handles requests, responses and errors. |
| `database.php` | SQL Server connection, prepared queries and transactions. |
| `auth.php` | Account registration and login. |
| `helpers.php` | Input validation, authentication helpers and CSRF protection. |
| `pages.php` | Frontend route definitions and page mappings. |
| `migration_dashboard.php` | Dashboard logic for the current database. |
| `migration_workspaces.php` | Active marketplace, workspace, administration and reporting logic for `ProLancelkDB`. |
| `admin.php`, `marketplace.php`, `workspace.php` | Earlier backend modules retained in the repository; the current API uses the migration modules. |

## Database

The application uses the database **`ProLancelkDB`**. This exact name is required by the current PHP database configuration.

### Database Tables

The supplied schema defines 19 tables:

| Area | Tables |
| --- | --- |
| Users and roles | `Users`, `Freelancers`, `Clients`, `Administrators`, `Managers` |
| AI skills and services | `AI_Categories`, `AI_Skills`, `Freelancer_Skills`, `AI_Services`, `Service_Deliverables` |
| Projects and assignments | `Projects`, `Project_Skills`, `Proposals`, `Assignments`, `Project_Milestones` |
| Payments and reviews | `Payments`, `Reviews` |
| Management and support | `Reports`, `Complaints` |

### Database Objects

| Type | Name | Purpose |
| --- | --- | --- |
| Trigger | `trg_AutoUpdateProjectStatus` | Updates open projects to assigned when an assignment is created. |
| Trigger | `trg_UpdateOutstandingAmount` | Recalculates outstanding amounts when payment records change. |
| Trigger | `trg_UpdateFreelancerRating` | Updates freelancer ratings when reviews change. |
| Function | `fn_GetFreelancerAverageRating` | Calculates a freelancer's average rating. |
| Function | `fn_CalculateProjectFee` | Calculates the project fee defined by the SQL function. |
| View | `vw_FreelancerProjectSummary` | Summarizes freelancer assignments. |
| View | `vw_ProjectPaymentSummary` | Summarizes project payments. |
| View | `vw_ClientProjectSummary` | Summarizes client projects. |
| Stored procedure | `sp_CreateProject` | Creates a project record. |
| Stored procedure | `sp_GetFreelancersBySkill` | Retrieves freelancers matching a skill. |

These SQL objects are included with the database scripts. The active PHP API also performs operations through prepared SQL queries and transactions; it does not necessarily call every supplied view, function or stored procedure directly.

## Installation and Setup

### 1. Prerequisites

- Git (optional if using the supplied ZIP archive).
- PHP 8.1 or later.
- A running Microsoft SQL Server instance (SQL Server 2022 is a suitable local development option).
- Microsoft ODBC Driver for SQL Server and a compatible PHP `pdo_sqlsrv` extension.
- A SQL Server client to execute the database scripts.
- A web browser.

Verify PHP and the SQL Server PDO driver:

```bash
php -v
php --ini
php -r "print_r(PDO::getAvailableDrivers());"
```

The output must contain `sqlsrv`. Install the Microsoft driver and PHP extension that match your operating system, PHP version and architecture if it is missing.

### 2. Get the Project

Clone the repository if you have access:

```bash
git clone https://github.com/janukaVB/AI_Freelancing_Platform.git ProLancelk
cd ProLancelk
```

Alternatively, extract the ZIP file and open a terminal in the directory containing `Backend`, `Database`, `Frontend` and `router.php`.

### 3. Set Up SQL Server

Use an existing SQL Server instance or start one using Docker on macOS. On Windows, install and start SQL Server, enable TCP/IP and configure SQL Server authentication for the application login if necessary.

For example, a local SQL Server instance commonly uses port `1433`. A Docker instance may expose its internal port `1433` through host port `1434`. Use the actual host port for your setup.

### 4. Create the Database and Import Data

Connect to the SQL Server instance using SSMS or another SQL client. Open and execute each SQL file in the following recommended order:

| Order | SQL file |
| --- | --- |
| 1 | `Database/final table creating.sql` |
| 2 | `Database/Triggers.sql` |
| 3 | `Database/final data insert.sql` |
| 4 | `Database/UDF.sql` |
| 5 | `Database/views.sql` |
| 6 | `Database/stored procedure.sql` |

The first script creates `ProLancelkDB` and its tables. Installing the triggers before loading the sample data allows payment and review inserts to update their derived values. The final scripts contain SQL object definitions and sample queries.

> Run the creation and sample data scripts on a fresh database. They are not designed to be executed repeatedly against an existing populated database. Back up any existing database before making changes.

Verify the database and sample accounts:

```sql
USE ProLancelkDB;
GO

SELECT DB_NAME() AS database_name;
SELECT COUNT(*) AS table_count FROM sys.tables;
SELECT user_id, full_name, email, role, account_status
FROM dbo.Users;
```

### 5. Configure the Database Connection

The application reads environment variables in `Backend/database.php`. Set them before starting the PHP server or running the password setup script.

| Variable | Default | Description |
| --- | --- | --- |
| `DB_HOST` | `127.0.0.1` | SQL Server host. |
| `DB_PORT` | `1434` | SQL Server TCP port. Set `1433` for a local instance using that port. |
| `DB_NAME` | `ProLancelkDB` | Required database name. |
| `DB_USER` | `sa` | SQL Server login; a dedicated application login is preferable. |
| `DB_PASSWORD` | None | Required SQL Server login password. |
| `APP_DEMO_PAYMENTS` | Disabled | Set to `1` to enable simulated client payments. |

Use your actual SQL Server login and password, not the application's user account credentials. The database login must have permission to read and write the relevant tables in `ProLancelkDB`.

Do not commit passwords to Git or hard-code them into PHP files.

## Running on macOS

If SQL Server is hosted in Docker, ensure the container is running:

```bash
docker ps
```

From the project root, configure the database connection in Terminal. This example assumes SQL Server is exposed on port `1434`:

```bash
export DB_HOST=127.0.0.1
export DB_PORT=1434
export DB_NAME=ProLancelkDB
export DB_USER=sa
printf 'SQL Server password: '
read -rs DB_PASSWORD
printf '\n'
export DB_PASSWORD

# Optional: enable simulated payments for local testing.
export APP_DEMO_PAYMENTS=1
```

Replace the port and username as necessary.

Start the application from the same terminal:

```bash
php -S 127.0.0.1:8000 router.php
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) in a browser.

Press `Ctrl+C` in the terminal to stop the server.

## Running on Windows

### 1. Prepare SQL Server and PHP

- Start the local SQL Server instance and import the database using SSMS as described above.
- Install PHP or use the PHP executable supplied by XAMPP.
- Enable the matching Microsoft `pdo_sqlsrv` extension in the PHP configuration and install the Microsoft ODBC driver.

### 2. Configure the Environment

Open PowerShell and navigate to the project. The example below uses the standard XAMPP location and an SQL Server instance listening on port `1433`:

```powershell
cd C:\xampp\htdocs\ProLancelk

$env:DB_HOST = "127.0.0.1"
$env:DB_PORT = "1433"
$env:DB_NAME = "ProLancelkDB"
$env:DB_USER = "sa"
$credential = Get-Credential -UserName $env:DB_USER -Message "Enter the SQL Server password"
$env:DB_PASSWORD = $credential.GetNetworkCredential().Password

# Optional: enable simulated payments for local testing.
$env:APP_DEMO_PAYMENTS = "1"
```

Adjust the project path, SQL Server port and login to match your installation.

### 3. Start the Application

Using XAMPP's PHP executable:

```powershell
& "C:\xampp\php\php.exe" -r "print_r(PDO::getAvailableDrivers());"
& "C:\xampp\php\php.exe" -S 127.0.0.1:8000 router.php
```

If PHP is already available in your `PATH`, you can instead run:

```powershell
php -S 127.0.0.1:8000 router.php
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/).

**XAMPP Apache note:** The commands above use XAMPP's PHP runtime, not Apache or MySQL. Apache deployment requires a separate virtual host or equivalent configuration that routes requests through `router.php`, uses the application as the site root and passes the database environment variables to PHP. The repository does not include a complete Apache configuration. Opening the project as a normal `http://localhost/ProLancelk/` subdirectory is not sufficient because the frontend uses root-relative API paths. The built-in PHP server is the simplest local setup for this version.

## User Accounts

### Public Registration

New users can register as either a **Client** or a **Freelancer** from the registration page. Administrators and Managers cannot be created through public registration.

### Existing Sample Accounts

After importing the sample data, these active accounts are available in the database:

| Role | Email |
| --- | --- |
| Freelancer | `alex@prolance.lk` |
| Client | `sarah@novatech.lk` |
| Administrator | `admin1@prolance.lk` |
| Manager | `manager1@prolance.lk` |

The sample SQL data contains placeholder password hashes such as `hash_pw_101`, not usable login passwords. Set a valid password before logging in as a sample account.

With the database environment variables configured, run the following commands from the project root:

```bash
php scripts/set-password.php alex@prolance.lk
php scripts/set-password.php sarah@novatech.lk
php scripts/set-password.php admin1@prolance.lk
php scripts/set-password.php manager1@prolance.lk
```

For Windows using XAMPP, replace `php` with `& "C:\xampp\php\php.exe"` when PHP is not in your `PATH`.

For each account, type `YES` when prompted and enter a new password of 8–72 bytes (an ASCII password of 8–72 characters satisfies this requirement). Each command updates only the selected existing account. On Windows, the password input may be visible in the terminal.

On case-sensitive filesystems, the existing password script's `../backend/database.php` include must match the actual `../Backend/database.php` directory casing.

### Login and Role-Based Dashboards

All roles use the same [login page](http://127.0.0.1:8000/frontend/Public/login.html). Successful login redirects users to their respective dashboards:

| Role | Dashboard URL path |
| --- | --- |
| Freelancer | `/frontend/freelancer/dashboard.html` |
| Client | `/frontend/client/dashboard.html` |
| Administrator | `/frontend/admin/dashboard.html` |
| Manager | `/frontend/manager/dashboard.html` |

Only active accounts can log in. The router checks both the session and the account role before serving protected workspace pages.

## API Overview

All active API requests are routed through:

```text
/backend/api.php?action=<action>
```

The API uses `GET` for reading information and `POST` for operations that change data.

### Main API Actions

| Module | GET actions | POST actions |
| --- | --- | --- |
| System and pages | `health`, `frontend_routes`, `page_data` | — |
| Authentication | `session` | `register`, `login`, `logout` |
| Marketplace | `explore_projects`, `explore_services`, `project`, `service` | — |
| Profile and dashboard | `profile`, `dashboard` | `save_profile` |
| Skills and services | `skills`, `services`, `my_skills`, `my_services` | `add_skill`, `remove_skill`, `add_service`, `remove_service` |
| Projects and proposals | `my_projects`, `my_proposals`, `all_proposals`, `assignments` | `create_project`, `submit_proposal`, `accept_proposal`, `reject_proposal`, `save_progress` |
| Payments and reviews | `payments`, `reviews` | `demo_payment`, `submit_review` |
| Administration | `users`, `complaints` | `set_active`, `save_skill`, `save_service`, `resolve_complaint` |
| Reports | `report` | — |

Protected actions require an authenticated session with the appropriate role. POST requests also require a valid CSRF token obtained from the session endpoint.

### Check the Database Connection

After starting the server, open the health endpoint:

[http://127.0.0.1:8000/backend/api.php?action=health](http://127.0.0.1:8000/backend/api.php?action=health)

A successful response has the following structure (the PHP version depends on your installation):

```json
{
  "ok": true,
  "data": {
    "php": "8.4.0",
    "database": {
      "connected": 1,
      "database_name": "ProLancelkDB"
    }
  }
}
```

## Application Workflow

1. A client or freelancer registers and logs in.
2. The client posts an AI project or requests an available AI service.
3. Freelancers explore open projects and submit proposals.
4. The client reviews proposals and accepts a suitable freelancer.
5. The platform creates an assignment and a pending payment record.
6. The client and freelancer track project progress. The client can mark the assignment complete by setting progress to 100%.
7. The client can simulate payment when demo payments are enabled.
8. Both parties can submit reviews for completed assignments.
9. Administrators monitor platform activity and handle complaints, while Managers review reports and revenue information.

## Security

The application implements the following development-level security measures:

- Password hashing and verification using PHP's password functions.
- Session-based authentication and role-based access checks.
- HTTP-only session cookies, SameSite protection and session ID regeneration.
- CSRF token verification for POST requests.
- Prepared SQL statements and input validation.
- Transactions for related database operations.
- Restricted login attempts within a session and protection against unauthorized workspace access.
- Database credentials supplied through environment variables.

The development database connection uses `TrustServerCertificate=1`. A production deployment would require properly validated certificates, HTTPS, a restricted database login, stronger operational controls and additional security testing. Do not expose this local demonstration server or its sample accounts publicly.

## Troubleshooting

| Problem | Solution |
| --- | --- |
| `could not find driver` | Install and enable the matching `pdo_sqlsrv` extension. Verify with `PDO::getAvailableDrivers()`. |
| `DB_PASSWORD is not set` | Set the password in the same terminal or server environment before running PHP. |
| Database connection fails | Check the SQL Server service/container, TCP port, credentials and database permissions. |
| Database name error | Ensure the configured database is named `ProLancelkDB`. |
| `Address already in use` | Stop the existing PHP server or use another free port, such as `8001`, and open the corresponding URL. |
| HTTP 404 or missing CSS/JS | Start PHP with `router.php` from the project root. Use the correct directory names and URL paths. |
| Login fails for a seeded account | Set a valid password using `scripts/set-password.php` and verify the account is active. |
| Access denied | Log in with an account that has the required workspace role. |
| Demo payment is disabled | Set `APP_DEMO_PAYMENTS=1` before starting PHP and restart the server. |
| No projects appear in Explore Projects | Only open projects with active clients and deadlines on or after the current date are shown. Create a new project with a future deadline; older sample projects may have expired. |
| SQL objects or records already exist | Do not re-run the initial setup scripts on a populated database without reviewing the existing data. |

### Verify a Newly Registered User

Run the following query in SSMS or another SQL Server client:

```sql
USE ProLancelkDB;
GO

SELECT user_id, full_name, email, role, account_status, member_since
FROM dbo.Users
ORDER BY member_since DESC;
```

The matching profile is stored in `dbo.Clients` or `dbo.Freelancers`, depending on the selected role.

## Development Status

This repository is a local demonstration of an AI freelancing marketplace. AI services are marketplace listings rather than built-in AI model integrations, and payments are simulated. The setup and feature descriptions are based on the supplied application files. PHP syntax was checked successfully; a full live SQL Server import and end-to-end browser test were not performed during documentation preparation.
