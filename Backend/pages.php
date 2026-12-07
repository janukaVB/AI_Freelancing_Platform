<?php
// File names verified against ProLancelk-Frontend 3.zip.
function frontend_routes(): array {
    return [
        'frontend/Public/about.html' => ['role'=>'public', 'read'=>'about', 'write'=>''],
        'frontend/Public/index.html' => ['role'=>'public', 'read'=>'home', 'write'=>''],
        'frontend/Public/login.html' => ['role'=>'public', 'read'=>'session', 'write'=>'login'],
        'frontend/Public/project-details.html' => ['role'=>'public', 'read'=>'project', 'write'=>''],
        'frontend/Public/projects.html' => ['role'=>'public', 'read'=>'explore_projects', 'write'=>''],
        'frontend/Public/register.html' => ['role'=>'public', 'read'=>'session', 'write'=>'register'],
        'frontend/Public/service_details.html' => ['role'=>'public', 'read'=>'service', 'write'=>''],
        'frontend/Public/services.html' => ['role'=>'public', 'read'=>'explore_services', 'write'=>''],
        'frontend/admin/-services.html' => ['role'=>'admin', 'read'=>'services', 'write'=>'save_service'],
        'frontend/admin/-skills.html' => ['role'=>'admin', 'read'=>'skills', 'write'=>'save_skill'],
        'frontend/admin/-users.html' => ['role'=>'admin', 'read'=>'users', 'write'=>'set_active'],
        'frontend/admin/complaints.html' => ['role'=>'admin', 'read'=>'complaints', 'write'=>'resolve_complaint'],
        'frontend/admin/dashboard.html' => ['role'=>'admin', 'read'=>'dashboard', 'write'=>''],
        'frontend/admin/payments.html' => ['role'=>'admin', 'read'=>'payments', 'write'=>'record_payment'],
        'frontend/admin/projects.html' => ['role'=>'admin', 'read'=>'all_projects', 'write'=>''],
        'frontend/admin/proposals.html' => ['role'=>'admin', 'read'=>'all_proposals', 'write'=>''],
        'frontend/client/assignments.html' => ['role'=>'client', 'read'=>'assignment_form', 'write'=>'accept_proposal'],
        'frontend/client/dashboard.html' => ['role'=>'client', 'read'=>'dashboard', 'write'=>''],
        'frontend/client/my-project.html' => ['role'=>'client', 'read'=>'my_projects', 'write'=>''],
        'frontend/client/payments.html' => ['role'=>'client', 'read'=>'payments', 'write'=>'demo_payment'],
        'frontend/client/post-project.html' => ['role'=>'client', 'read'=>'project_form', 'write'=>'create_project'],
        'frontend/client/profile.html' => ['role'=>'client', 'read'=>'profile', 'write'=>'save_profile'],
        'frontend/client/project-details.html' => ['role'=>'client', 'read'=>'assignment_detail', 'write'=>'complete_project'],
        'frontend/client/proposals.html' => ['role'=>'client', 'read'=>'my_proposals', 'write'=>'accept_proposal, reject_proposal'],
        'frontend/client/reviews.html' => ['role'=>'client', 'read'=>'review_form', 'write'=>'submit_review'],
        'frontend/freelancer/dashboard.html' => ['role'=>'freelancer', 'read'=>'dashboard', 'write'=>''],
        'frontend/freelancer/my-projects.html' => ['role'=>'freelancer', 'read'=>'assignments', 'write'=>''],
        'frontend/freelancer/payments.html' => ['role'=>'freelancer', 'read'=>'payments', 'write'=>''],
        'frontend/freelancer/profile.html' => ['role'=>'freelancer', 'read'=>'profile', 'write'=>'save_profile'],
        'frontend/freelancer/project-workpace.html' => ['role'=>'freelancer', 'read'=>'assignment_detail', 'write'=>''],
        'frontend/freelancer/proposals.html' => ['role'=>'freelancer', 'read'=>'my_proposals', 'write'=>''],
        'frontend/freelancer/reviews.html' => ['role'=>'freelancer', 'read'=>'review_form', 'write'=>'submit_review'],
        'frontend/freelancer/services.html' => ['role'=>'freelancer', 'read'=>'my_services', 'write'=>'add_service, remove_service'],
        'frontend/freelancer/skills.html' => ['role'=>'freelancer', 'read'=>'my_skills', 'write'=>'add_skill, remove_skill'],
        'frontend/freelancer/submit-proposal.html' => ['role'=>'freelancer', 'read'=>'proposal_form', 'write'=>'submit_proposal'],
        'frontend/manager/client-reports.html' => ['role'=>'manager', 'read'=>'report:clients', 'write'=>''],
        'frontend/manager/dashboard.html' => ['role'=>'manager', 'read'=>'dashboard', 'write'=>''],
        'frontend/manager/freelancer-reports.html' => ['role'=>'manager', 'read'=>'report:freelancers', 'write'=>''],
        'frontend/manager/payment-reports.html' => ['role'=>'manager', 'read'=>'report:payments', 'write'=>''],
        'frontend/manager/project-reports.html' => ['role'=>'manager', 'read'=>'report:projects', 'write'=>''],
        'frontend/manager/revenue-analysis.html' => ['role'=>'manager', 'read'=>'report:revenue', 'write'=>''],
        'frontend/manager/service-report.html' => ['role'=>'manager', 'read'=>'report:services', 'write'=>''],
    ];
}
function page_data(array $d):array {
 $path=strval_field($d,'page',150);$route=frontend_routes()[$path]??null;if(!$route)fail('Unknown page.',404);$u=$route['role']==='public'?current_user():require_user([$route['role']]);$action=$route['read'];
 $data=match($action){
 'home'=>['projects'=>public_projects([]),'services'=>public_services([])],'about'=>[], 'session'=>['user'=>$u,'csrf'=>token()],
 'explore_services'=>['items'=>public_services($d),'categories'=>services()], 'explore_projects'=>['items'=>public_projects($d),'categories'=>services(),'skills'=>skills()],
 'service'=>service_detail(int_field($d,'id')), 'project'=>project_details(int_field($d,'id'),$u),
 'dashboard'=>dashboard($u), 'profile'=>profile($u), 'my_skills'=>['items'=>my_skills($u),'catalog'=>skills()], 'my_services'=>['items'=>my_services($u),'catalog'=>services()],
 'my_proposals'=>my_proposals($u),'assignments'=>my_assignments($u),'my_projects'=>my_projects($u), 'proposal_form'=>['projects'=>public_projects([])], 'assignment_detail'=>assignment_detail($u,$d),
 'payments'=>['items'=>payments_list($u),'demo_enabled'=>getenv('APP_DEMO_PAYMENTS')==='1'], 'review_form'=>['reviews'=>my_reviews($u),'completed_assignments'=>array_values(array_filter(my_assignments($u),fn($a)=>$a['status']==='Completed'))],
 'project_form'=>['services'=>services(),'skills'=>skills()], 'assignment_form'=>['assignments'=>my_assignments($u),'proposals'=>my_proposals($u)],
 'users'=>admin_users(),'skills'=>skills(),'services'=>services(),'all_projects'=>report('projects'),'all_proposals'=>admin_proposals(),'complaints'=>complaints_list($u),
 default=>str_starts_with($action,'report:')?report(substr($action,7)):fail('Page mapping missing.',500)};
 return ['page'=>$path,'user'=>$u,'data'=>$data,'csrf'=>token()];
}
