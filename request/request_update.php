<?php
include_once 'connection.php';
$stmt = $connection->prepare("UPDATE tb_request SET request_date=?, request_by=?, release_code=?, resident_no=?, document_type_no=?, admin_id=? WHERE request_id=?");
$stmt->execute([
   $_POST['request_date'],
   $_POST['request_by'],
   $_POST['release_code'],
   $_POST['resident_no'],
   $_POST['document_type_no'],
   $_POST['admin_id'],
   $_POST['id']
]);
echo "Request Updated Successfully!";
?>