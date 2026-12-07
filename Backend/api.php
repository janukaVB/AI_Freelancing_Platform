<?php
// Single entry point: backend/api.php?action=...
require __DIR__.'/database.php';
require __DIR__.'/helpers.php';
require __DIR__.'/auth.php';
require __DIR__.'/pages.php';
require __DIR__.'/migration_dashboard.php';
require __DIR__.'/migration_workspaces.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
ini_set('display_errors','0');
ini_set('session.use_strict_mode','1');
session_set_cookie_params(['httponly'=>true,'samesite'=>'Lax','secure'=>!empty($_SERVER['HTTPS'])&&$_SERVER['HTTPS']!=='off','path'=>'/']);
session_name('PROLANCELK_NEW');session_start();
date_default_timezone_set('Asia/Colombo');
try {
    $action=$_GET['action']??'';
    $method=$_SERVER['REQUEST_METHOD']??'GET';
    if($method==='GET') {
        $result=match($action){
            'frontend_routes'=>frontend_routes(),
            'page_data'=>v2_page_data($_GET),
            'health'=>['php'=>PHP_VERSION,'database'=>row('SELECT 1 AS connected, DB_NAME() AS database_name')],
            'session'=>['user'=>current_user(),'csrf'=>token()],
            'skills'=>v2_catalog('skill'),
            'services'=>v2_catalog('category'),
            'explore_projects'=>v2_projects(null,true),
            'explore_services'=>v2_services(),
            'project'=>v2_project(v2_id($_GET,'id'),current_user()),
            'service'=>v2_service(v2_id($_GET,'id')),
            'profile'=>v2_profile(require_user(['client','freelancer'])),
            'dashboard'=>v2_dashboard(require_user()),
            'my_skills'=>v2_skills(require_user(['freelancer'])),
            'my_services'=>v2_services(require_user(['freelancer'])),
            'my_projects'=>v2_projects(require_user(['client'])),
            'my_proposals'=>v2_proposals(require_user(['client','freelancer'])),
            'assignments'=>v2_assignments(require_user(['client','freelancer'])),
            'payments'=>v2_payments(require_user()),
            'reviews'=>v2_reviews(require_user(['client','freelancer'])),
            'users'=> (function(){require_user(['admin']);return v2_users();})(),
            'all_proposals'=>v2_proposals(require_user(['admin'])),
            'complaints'=>(function(){require_user(['admin']);return v2_complaints();})(),
            'report'=>v2_report(require_user(['admin','manager']),choice($_GET,'type',['projects','freelancers','clients','services','payments','revenue'])),
            default=>fail('Unknown GET action.',404)
        };
        send($result);
    }
    if($method!=='POST') fail('Use GET or POST.',405);
    verify_csrf();$d=input();
    $result=match($action){
        'register'=>register_user($d),
        'login'=>login_user($d),
        'logout'=>logout_user(),
        'save_profile'=>v2_save_profile(require_user(['freelancer','client']),$d),
        'add_skill'=>v2_save_skill(require_user(['freelancer']),$d,false),
        'remove_skill'=>v2_save_skill(require_user(['freelancer']),$d,true),
        'add_service'=>v2_save_service(require_user(['freelancer']),$d,false),
        'remove_service'=>v2_save_service(require_user(['freelancer']),$d,true),
        'create_project'=>v2_create_project(require_user(['client']),$d),
        'submit_proposal'=>v2_submit_proposal(require_user(['freelancer']),$d),
        'accept_proposal'=>v2_decide_proposal(require_user(['client']),$d,true),
        'reject_proposal'=>v2_decide_proposal(require_user(['client']),$d,false),
        'save_progress'=>v2_progress(require_user(['client','freelancer']),$d),
        'submit_review'=>v2_submit_review(require_user(['client','freelancer']),$d),
        'set_active'=>v2_set_active(require_user(['admin']),$d),
        'save_skill'=>(function()use($d){require_user(['admin']);return v2_save_catalog($d,true);})(),
        'save_service'=>(function()use($d){require_user(['admin']);return v2_save_catalog($d,false);})(),
        'demo_payment'=>v2_demo_payment(require_user(['client']),$d),
        'resolve_complaint'=>v2_resolve(require_user(['admin']),$d),
        default=>fail('Unknown POST action.',404)
    };
    send($result,in_array($action,['register','create_project','submit_proposal','submit_review','create_complaint'],true)?201:200);
} catch(ApiError $e){http_response_code($e->status);echo json_encode(['ok'=>false,'error'=>$e->getMessage()]);}
catch(PDOException $e){error_log($e->getMessage());$conflict=(string)$e->getCode()==='23000'||(int)($e->errorInfo[1]??0)===50001;http_response_code($conflict?409:500);echo json_encode(['ok'=>false,'error'=>$conflict?'Record conflicts with an existing record or database constraint.':'Database operation failed. Check the PHP server log and connection settings.']);}
catch(Throwable $e){error_log($e->getMessage());http_response_code(500);echo json_encode(['ok'=>false,'error'=>'Unexpected server error.']);}
function logout_user(): array { $_SESSION=[]; session_regenerate_id(true); return ['csrf'=>token()]; }
