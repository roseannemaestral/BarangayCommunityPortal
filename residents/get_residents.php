<?php
include_once 'connection.php';
$stmt = $connection->prepare("SELECT * FROM tb_residents");
$stmt->execute();
echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
?>