<?php
// Stage 1: account authentication for ProLancelkDB. No schema changes.
function register_user(array $d): array {
    $name=strval_field($d,'name',100); $email=email_field($d);
    if(strlen($email)>120) fail('Email too long.');
    $role=choice($d,'role',['freelancer','client']); $pw=$d['password']??'';
    if(!is_string($pw)||strlen($pw)<8||strlen($pw)>72) fail('Password must contain 8–72 bytes.');
    if($pw!==($d['confirm']??null)) fail('Passwords do not match.');
    if(!in_array($d['terms']??false,[true,'on','1',1],true)) fail('Accept the terms first.');
    return transaction(function()use($name,$email,$role,$pw){
        if(row('SELECT user_id FROM dbo.Users WHERE email=?',[$email])) fail('Email already registered.',409);
        do { $id='U-'.strtoupper(bin2hex(random_bytes(4))); }
        while(row('SELECT user_id FROM dbo.Users WHERE user_id=?',[$id]));
        query('INSERT INTO dbo.Users (user_id,full_name,email,password_hash,role) VALUES (?,?,?,?,?)',[$id,$name,$email,password_hash($pw,PASSWORD_DEFAULT),ucfirst($role)]);
        if($role==='client') {
            query('INSERT INTO dbo.Clients (client_id,organization_name) VALUES (?,?)',[$id,$name]);
        } else {
            query('INSERT INTO dbo.Freelancers (freelancer_id,professional_title) VALUES (?,?)',[$id,'Not specified']);
        }
        return ['id'=>$id,'role'=>$role,'message'=>'Account created successfully!'];
    });
}
function login_user(array $d): array {
    $email=email_field($d);$pw=$d['password']??'';
    if(!is_string($pw)||strlen($pw)>72) fail('Invalid credentials.',401);
    $now=time();$tries=array_filter($_SESSION['login_attempts']??[],fn($t)=>$t>$now-60);
    if(count($tries)>=8) fail('Too many attempts. Try again in a minute.',429);
    $tries[]=$now;$_SESSION['login_attempts']=$tries;
    $u=row("SELECT user_id AS id,full_name AS name,email,CASE WHEN role='Administrator' THEN 'admin' ELSE LOWER(role) END AS role,account_status AS status,password_hash FROM dbo.Users WHERE email=?",[$email]);
    if(!$u||$u['status']!=='Active'||!password_verify($pw,$u['password_hash'])) fail('Invalid email, password or inactive account.',401);
    session_regenerate_id(true);$_SESSION=['user_id'=>(string)$u['id']];unset($u['password_hash']);$u['active']=true;
    return ['user'=>$u,'dashboard'=>'frontend/'.$u['role'].'/dashboard.html','csrf'=>token()];
}
