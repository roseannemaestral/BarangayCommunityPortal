function addNotification(){
   $.post("notification_add.php", {
      notification_title: $("#notification_title").val(),
      notification_message: $("#notification_message").val(),
      notification_type: $("#notification_type").val(),
      date_created: $("#date_created").val(),
      time_created: $("#time_created").val(),
      posted_by: $("#posted_by").val(),
      admin_id: $("#admin_id").val(),
      resident_no: $("#resident_no").val()
   }, function(data){
      alert(data);
      get_notifications();
      $("#form-notification")[0].reset(); // clear form
   });
}

function get_notifications(){
   $.get("notification_get.php", function(data){
      let notifications = JSON.parse(data);
      let content = "";
      for(let i=0; i<notifications.length; i++){
         content += `<tr>
            <td>${notifications[i].notification_id}</td>
            <td>${notifications[i].notification_title}</td>
            <td>${notifications[i].notification_message}</td>
            <td>${notifications[i].notification_type}</td>
            <td>${notifications[i].date_created}</td>
            <td>${notifications[i].time_created}</td>
            <td>${notifications[i].posted_by}</td>
            <td>${notifications[i].admin_id}</td>
            <td>${notifications[i].resident_no}</td>
            <td>
               <button onclick="editNotification(${notifications[i].notification_id})" class="btn btn-primary btn-sm">Edit</button>
               <button onclick="deleteNotification(${notifications[i].notification_id})" class="btn btn-danger btn-sm">Delete</button>
            </td>
         </tr>`;
      }
      $("#tbl_notification").html(content);
   });
}

function deleteNotification(id){
   $("#txt_deleteID").val(id);
   $("#mdl_delete").modal('show');
}

function delete_Notification(){
   $.post("notification_delete.php", {id: $("#txt_deleteID").val()}, function(data){
      alert(data);
      $("#mdl_delete").modal('hide');
      get_notifications();
   });
}

function editNotification(id){
   $.get("notification_get.php", function(data){
      let notifications = JSON.parse(data);
      for(let i=0; i<notifications.length; i++){
         if(notifications[i].notification_id == id){
            $("#edit_id").val(id);
            $("#edit_notification_title").val(notifications[i].notification_title);
            $("#edit_notification_message").val(notifications[i].notification_message);
            $("#edit_notification_type").val(notifications[i].notification_type);
            $("#edit_date_created").val(notifications[i].date_created);
            $("#edit_time_created").val(notifications[i].time_created);
            $("#edit_posted_by").val(notifications[i].posted_by);
            $("#edit_admin_id").val(notifications[i].admin_id);
            $("#edit_resident_no").val(notifications[i].resident_no);
            $("#mdl_edit").modal('show');
         }
      }
   });
}

function updateNotification(){
   $.post("notification_update.php", {
      id: $("#edit_id").val(),
      notification_title: $("#edit_notification_title").val(),
      notification_message: $("#edit_notification_message").val(),
      notification_type: $("#edit_notification_type").val(),
      date_created: $("#edit_date_created").val(),
      time_created: $("#edit_time_created").val(),
      posted_by: $("#edit_posted_by").val(),
      admin_id: $("#edit_admin_id").val(),
      resident_no: $("#edit_resident_no").val()
   }, function(data){
      alert(data);
      $("#mdl_edit").modal('hide');
      get_notifications();
   });
}