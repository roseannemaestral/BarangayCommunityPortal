<?php
include_once 'connection.php';
$stmt = $connection->prepare("SELECT * FROM tb_request");
$stmt->execute();
echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
?>