<?php
include_once 'connection.php';

$stmt = $connection->prepare("DELETE FROM tb_admin WHERE admin_id=?");
$stmt->execute([$_POST['id']]);

echo "Deleted Successfully!";
?>