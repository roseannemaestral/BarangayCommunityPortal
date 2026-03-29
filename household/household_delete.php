<?php
include_once 'connection.php';

$stmt = $connection->prepare("DELETE FROM tb_household WHERE household_no=?");
$stmt->execute([$_POST['id']]);

echo "Deleted Successfully!";
?>