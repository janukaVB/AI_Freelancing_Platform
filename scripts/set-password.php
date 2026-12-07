<?php
// Optional, explicit local operation: update one existing account's password hash.
if(PHP_SAPI!=='cli')exit;
require __DIR__.'/../backend/database.php';
$email=$argv[1]??'';if(!filter_var($email,FILTER_VALIDATE_EMAIL)){fwrite(STDERR,"Usage: php scripts/set-password.php existing-email\n");exit(1);}
$u=row('SELECT user_id,full_name,role FROM dbo.Users WHERE email=?',[$email]);if(!$u){fwrite(STDERR,"Account not found.\n");exit(1);}
echo "Set a new password for {$u['full_name']} ({$u['role']})? Type YES: ";if(trim(fgets(STDIN))!=='YES')exit(1);
if(PHP_OS_FAMILY!=='Windows'){system('stty -echo');}echo 'New password: ';try{$pw=rtrim(fgets(STDIN),"\r\n");}finally{if(PHP_OS_FAMILY!=='Windows')system('stty echo');echo PHP_EOL;}
if(strlen($pw)<8||strlen($pw)>72){fwrite(STDERR,"Password must be 8–72 bytes.\n");exit(1);}query('UPDATE dbo.Users SET password_hash=? WHERE user_id=?',[password_hash($pw,PASSWORD_DEFAULT),$u['user_id']]);echo "Password updated for this account only.\n";
