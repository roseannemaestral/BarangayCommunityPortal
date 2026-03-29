<?php
include_once 'connection.php';

try {
    $stmt = $connection->prepare("INSERT INTO tb_notification 
    (notification_title, notification_message, notification_type, date_created, time_created, posted_by, admin_id, resident_no)
    VALUES (?,?,?,?,?,?,?,?)");

    $stmt->execute([
        $_POST['notification_title'],
        $_POST['notification_message'],
        $_POST['notification_type'],
        $_POST['date_created'],
        $_POST['time_created'],
        $_POST['posted_by'],
        $_POST['admin_id'],
        $_POST['resident_no']
    ]);

    echo "Notification Added Successfully!";
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>