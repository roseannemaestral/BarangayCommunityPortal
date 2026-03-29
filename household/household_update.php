<?php
include_once 'connection.php';

$stmt = $connection->prepare("UPDATE tb_household 
SET house_number=?, complete_address=?, date_registered=?, household_head=?
WHERE household_no=?");

$stmt->execute([
   $_POST['house_number'],
   $_POST['complete_address'],
   $_POST['date_registered'],
   $_POST['household_head'],
   $_POST['id']
]);

echo "Updated Successfully!";
?>