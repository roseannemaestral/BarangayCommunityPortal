<?php
include_once 'connection.php';

$stmt = $connection->prepare("SELECT * FROM tb_notification ORDER BY notification_id DESC");
$stmt->execute();

echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
?>