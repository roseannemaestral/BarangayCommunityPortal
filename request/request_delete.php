<?php
include_once 'connection.php';
$stmt = $connection->prepare("DELETE FROM tb_request WHERE request_id=?");
$stmt->execute([$_POST['id']]);
echo "Request Deleted Successfully!";
?>