function signUp(){

   $.post("sign_up.php", {
      fullname: $("#fullname").val(),
      username: $("#username").val(),
      password: $("#password").val(),
      position: $("#position").val(),
      email: $("#email-address").val(),
      contact: $("#contact-number").val(),
      address: $("#address").val()
   }, function(data){
      alert(data);
      get_admin();
   });
}

function get_admin(){

   $.get("get_admin.php", function(data){

      let admins = JSON.parse(data);
      let content = "";

      for(let i = 0; i < admins.length; i++){

         content += `<tr>
            <td>${admins[i].admin_id}</td>
            <td>${admins[i].fullname}</td>
            <td>${admins[i].username}</td>
            <td>${admins[i].position}</td>
            <td>${admins[i].email_address}</td>
            <td>${admins[i].contact_number}</td>
            <td>${admins[i].address}</td>
            <td>
               <button onclick="editAdmin(${admins[i].admin_id})" class="btn btn-primary btn-sm">Edit</button>
               <button onclick="deleteAdmin(${admins[i].admin_id})" class="btn btn-danger btn-sm">Delete</button>
            </td>
         </tr>`;
      }

      $("#tbl_admin").html(content);
   });
}

function deleteAdmin(id){
   $("#txt_deleteID").val(id);
   $("#mdl_delete").modal('show');
}

function delete_Admin(){
   $.post("delete.php", {id: $("#txt_deleteID").val()}, function(data){
      alert(data);
      $("#mdl_delete").modal('hide');
      get_admin();
   });
}

function editAdmin(id){

   $.get("get_admin.php", function(data){

      let admins = JSON.parse(data);

      for(let i = 0; i < admins.length; i++){
         if(admins[i].admin_id == id){

            $("#edit_id").val(id);
            $("#edit_fullname").val(admins[i].fullname);
            $("#edit_username").val(admins[i].username);
            $("#edit_position").val(admins[i].position);
            $("#edit_email").val(admins[i].email_address);
            $("#edit_contact").val(admins[i].contact_number);
            $("#edit_address").val(admins[i].address);

            $("#mdl_edit").modal('show');
         }
      }
   });
}


function updateAdmin(){

   $.post("update.php", {
      id: $("#edit_id").val(),
      fullname: $("#edit_fullname").val(),
      username: $("#edit_username").val(),
      position: $("#edit_position").val(),
      email: $("#edit_email").val(),
      contact: $("#edit_contact").val(),
      address: $("#edit_address").val()
   }, function(data){
      alert(data);
      $("#mdl_edit").modal('hide');
      get_admin();
   });
}