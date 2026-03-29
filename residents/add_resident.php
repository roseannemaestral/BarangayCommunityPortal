<?php
include_once 'connection.php';
$stmt = $connection->prepare("INSERT INTO tb_residents 
(firstname,middlename,lastname,birthdate,age,gender,civil_status,place_of_birth,nationality,religion,blood_type,occupation,contact_number,email,username,password,household_no)
VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)");
$stmt->execute([
   $_POST['firstname'],$_POST['middlename'],$_POST['lastname'],$_POST['birthdate'],$_POST['age'],$_POST['gender'],$_POST['civil_status'],
   $_POST['place_of_birth'],$_POST['nationality'],$_POST['religion'],$_POST['blood_type'],$_POST['occupation'],$_POST['contact_number'],
   $_POST['email'],$_POST['username'],$_POST['password'],$_POST['household_no']
]);
echo "Resident Added Successfully!";
?>