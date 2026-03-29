function addRequest(){
   $.post("request_add.php", {
      request_date: $("#request_date").val(),
      request_by: $("#request_by").val(),
      release_code: $("#release_code").val(),
      resident_no: $("#resident_no").val(),
      document_type_no: $("#document_type_no").val(),
      admin_id: $("#admin_id").val()
   }, function(data){
      alert(data);
      get_requests();
   });
}

function get_requests(){
   $.get("request_get.php", function(data){
      let requests = JSON.parse(data);
      let content = "";
      for(let i=0; i<requests.length; i++){
         content += `<tr>
            <td>${requests[i].request_id}</td>
            <td>${requests[i].request_date}</td>
            <td>${requests[i].request_by}</td>
            <td>${requests[i].release_code}</td>
            <td>${requests[i].resident_no}</td>
            <td>${requests[i].document_type_no}</td>
            <td>${requests[i].admin_id}</td>
            <td>
               <button onclick="editRequest(${requests[i].request_id})" class="btn btn-primary btn-sm">Edit</button>
               <button onclick="deleteRequest(${requests[i].request_id})" class="btn btn-danger btn-sm">Delete</button>
            </td>
         </tr>`;
      }
      $("#tbl_request").html(content);
   });
}

function deleteRequest(id){
   $("#txt_deleteID").val(id);
   $("#mdl_delete").modal('show');
}

function delete_Request(){
   $.post("request_delete.php", {id: $("#txt_deleteID").val()}, function(data){
      alert(data);
      $("#mdl_delete").modal('hide');
      get_requests();
   });
}

function editRequest(id){
   $.get("request_get.php", function(data){
      let requests = JSON.parse(data);
      for(let i=0;i<requests.length;i++){
         if(requests[i].request_id==id){
            $("#edit_id").val(id);
            $("#edit_request_date").val(requests[i].request_date);
            $("#edit_request_by").val(requests[i].request_by);
            $("#edit_release_code").val(requests[i].release_code);
            $("#edit_resident_no").val(requests[i].resident_no);
            $("#edit_document_type_no").val(requests[i].document_type_no);
            $("#edit_admin_id").val(requests[i].admin_id);
            $("#mdl_edit").modal('show');
         }
      }
   });
}

function updateRequest(){
   $.post("request_update.php", {
      id: $("#edit_id").val(),
      request_date: $("#edit_request_date").val(),
      request_by: $("#edit_request_by").val(),
      release_code: $("#edit_release_code").val(),
      resident_no: $("#edit_resident_no").val(),
      document_type_no: $("#edit_document_type_no").val(),
      admin_id: $("#edit_admin_id").val()
   }, function(data){
      alert(data);
      $("#mdl_edit").modal('hide');
      get_requests();
   });
}