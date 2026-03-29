<?php
include_once 'connection.php';

$stmt = $connection->prepare("INSERT INTO tb_admin 
(fullname, username, password, position, email_address, contact_number, address)
VALUES (?,?,?,?,?,?,?)");

$stmt->execute([
   $_POST['fullname'],
   $_POST['username'],
   $_POST['password'],
   $_POST['position'],
   $_POST['email'],
   $_POST['contact'],
   $_POST['address']
]);

echo "Added Successfully!";
?>