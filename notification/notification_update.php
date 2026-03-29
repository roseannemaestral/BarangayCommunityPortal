<?php
include_once 'connection.php';

$stmt = $connection->prepare("UPDATE tb_notification SET 
notification_title=?, notification_message=?, notification_type=?, date_created=?, time_created=?, posted_by=?, admin_id=?, resident_no=?
WHERE notification_id=?");

$stmt->execute([
    $_POST['notification_title'],
    $_POST['notification_message'],
    $_POST['notification_type'],
    $_POST['date_created'],
    $_POST['time_created'],
    $_POST['posted_by'],
    $_POST['admin_id'],
    $_POST['resident_no'],
    $_POST['id']
]);

echo "Notification Updated Successfully!";
?>