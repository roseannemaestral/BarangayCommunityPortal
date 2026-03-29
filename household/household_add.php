<?php
include_once 'connection.php';

$stmt = $connection->prepare("INSERT INTO tb_household 
(house_number, complete_address, date_registered, household_head)
VALUES (?,?,?,?)");

$stmt->execute([
   $_POST['house_number'],
   $_POST['complete_address'],
   $_POST['date_registered'],
   $_POST['household_head']
]);

echo "Added Successfully!";
?>