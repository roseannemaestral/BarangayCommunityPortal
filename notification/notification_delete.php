<?php
include_once 'connection.php';

$stmt = $connection->prepare("DELETE FROM tb_notification WHERE notification_id=?");
$stmt->execute([$_POST['id']]);

echo "Notification Deleted Successfully!";
?>