<?php
include_once 'connection.php';
$stmt = $connection->prepare("DELETE FROM tb_residents WHERE resident_no=?");
$stmt->execute([$_POST['id']]);
echo "Resident Deleted Successfully!";
?>