<?php
// Stage 3: new-schema dashboards and profiles. All IDs remain strings.
function v2_profile(array $u): array {
    $base='SELECT u.user_id AS id,u.full_name AS name,u.email,u.phone,u.location, u.account_status AS status,CONVERT(varchar(10),u.member_since,23) AS created,';
    if($u['role']==='client') return found(row($base.'c.organization_name AS organization,c.organization_description FROM dbo.Users u JOIN dbo.Clients c ON c.client_id=u.user_id WHERE u.user_id=?',[$u['id']]));
    if($u['role']==='freelancer') return found(row($base.'f.professional_title AS title,f.bio,CASE WHEN EXISTS(SELECT 1 FROM dbo.Reviews r WHERE r.reviewee_id=u.user_id) THEN dbo.fn_GetFreelancerAverageRating(u.user_id) ELSE NULL END AS rating FROM dbo.Users u JOIN dbo.Freelancers f ON f.freelancer_id=u.user_id WHERE u.user_id=?',[$u['id']]));
    fail('Access denied.',403);
}
function v2_save_profile(array $u,array $d):array {
    $name=strval_field($d,'name',100); $email=email_field($d);
    if(strlen($email)>120) fail('Email too long.');
    $phone=strval_field($d,'phone',25,false);$location=strval_field($d,'location',100,false);
    return transaction(function() use($u,$d,$name,$email,$phone,$location){
        if(row('SELECT user_id FROM dbo.Users WHERE email=? AND user_id<>?',[$email,$u['id']])) fail('Email already registered.',409);
        query('UPDATE dbo.Users SET full_name=?,email=?,phone=?,location=? WHERE user_id=?',[$name,$email,$phone?:null,$location?:null,$u['id']]);
        if($u['role']==='client') query('UPDATE dbo.Clients SET organization_name=?,organization_description=? WHERE client_id=?',[strval_field($d,'organization',120),strval_field($d,'organization_description',500,false),$u['id']]);
        elseif($u['role']==='freelancer') query('UPDATE dbo.Freelancers SET professional_title=?,bio=? WHERE freelancer_id=?',[strval_field($d,'title',100),strval_field($d,'bio',500,false),$u['id']]);
        else fail('Access denied.',403);
        return ['message'=>'Profile saved successfully.'];
    });
}
function v2_dashboard(array $u):array {
    $projects='SELECT p.project_id AS id,p.title,u.full_name AS client,p.status,p.max_budget AS budget,CONVERT(varchar(10),p.deadline,23) AS deadline FROM dbo.Projects p JOIN dbo.Users u ON u.user_id=p.client_id';
    $assignments='SELECT a.assignment_id AS id,a.freelancer_id,p.project_id,p.title,u.full_name AS client,a.status,a.agreed_fee AS amount,CONVERT(varchar(10),a.due_date,23) AS deadline FROM dbo.Assignments a JOIN dbo.Projects p ON p.project_id=a.project_id JOIN dbo.Users u ON u.user_id=p.client_id';
    $proposals='SELECT x.proposal_id AS id,p.title,x.status, u.full_name AS freelancer FROM dbo.Proposals x JOIN dbo.Projects p ON p.project_id=x.project_id JOIN dbo.Users u ON u.user_id=x.freelancer_id';
    $payments="SELECT pay.payment_id AS id,pay.amount,CASE WHEN pay.status='Paid' THEN 'Completed' ELSE pay.status END AS status,CONVERT(varchar(10),pay.payment_date,23) AS date FROM dbo.Payments pay JOIN dbo.Assignments a ON a.assignment_id=pay.assignment_id JOIN dbo.Projects p ON p.project_id=a.project_id";
    if(in_array($u['role'],['client','freelancer'],true)) {
        $client=$u['role']==='client';$where=$client?'p.client_id':'a.freelancer_id';
        $d=['assignments'=>rows($assignments.' WHERE '.$where.'=? ORDER BY a.assigned_date DESC,a.assignment_id',[$u['id']]),'proposals'=>rows($proposals.' WHERE '.($client?'p.client_id':'x.freelancer_id').'=? ORDER BY x.submitted_date DESC,x.proposal_id',[$u['id']]),'payments'=>rows($payments.' WHERE '.$where.'=? ORDER BY pay.payment_date DESC',[$u['id']])];
        if($client) $d['projects']=rows($projects.' WHERE p.client_id=? ORDER BY p.posted_date DESC,p.project_id',[$u['id']]);
        else $d['rating']=v2_profile($u)['rating'];
        return $d;
    }
    if(!in_array($u['role'],['admin','manager'],true)) fail('Access denied.',403);
    return [
        'recent_projects'=>rows(str_replace('SELECT ','SELECT TOP (5) ',$projects).' ORDER BY p.posted_date DESC,p.project_id'),
        'users'=>rows('SELECT role,COUNT(*) AS total FROM dbo.Users GROUP BY role'),
        'active_freelancers'=>row("SELECT COUNT(*) AS total FROM dbo.Users WHERE role='Freelancer' AND account_status='Active'")['total'],
        'projects'=>rows('SELECT status,COUNT(*) AS total FROM dbo.Projects GROUP BY status'),
        'payments'=>rows($payments.' ORDER BY pay.payment_date DESC'),
        'open_complaints'=>row("SELECT COUNT(*) AS total FROM dbo.Complaints WHERE status IN ('Open','Under Review')")['total'],
        'pending_users'=>row("SELECT COUNT(*) AS total FROM dbo.Users WHERE account_status='Pending'")['total'],
        'categories'=>rows('SELECT TOP (3) c.category_name AS name,COUNT(p.project_id) AS total FROM dbo.AI_Categories c LEFT JOIN dbo.Projects p ON p.category_id=c.category_id GROUP BY c.category_name ORDER BY COUNT(p.project_id) DESC,c.category_name')
    ];
}
function v2_page_data(array $d):array {
    $path=strval_field($d,'page',150);$route=frontend_routes()[$path]??null;
    if(!$route) fail('Unknown page.',404);
    if($route['role']==='public') fail('This page is not migrated yet.',501);
    $u=require_user([$route['role']]);
    $data=v2_workspace_data($u,$route['read'],$d);
    return ['user'=>$u,'csrf'=>token(),'data'=>$data];
}
