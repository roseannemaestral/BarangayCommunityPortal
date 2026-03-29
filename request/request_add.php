<?php
include_once 'connection.php';
$stmt = $connection->prepare("INSERT INTO tb_request (request_date, request_by, release_code, resident_no, document_type_no, admin_id) VALUES (?,?,?,?,?,?)");
$stmt->execute([
   $_POST['request_date'],
   $_POST['request_by'],
   $_POST['release_code'],
   $_POST['resident_no'],
   $_POST['document_type_no'],
   $_POST['admin_id']
]);
echo "Request Added Successfully!";
?>