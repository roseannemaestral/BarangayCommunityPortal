<?php
include_once 'connection.php';

$stmt = $connection->prepare("UPDATE tb_admin 
SET fullname=?, username=?, position=?, email_address=?, contact_number=?, address=?
WHERE admin_id=?");

$stmt->execute([
   $_POST['fullname'],
   $_POST['username'],
   $_POST['position'],
   $_POST['email'],
   $_POST['contact'],
   $_POST['address'],
   $_POST['id']
]);

echo "Updated Successfully!";
?>