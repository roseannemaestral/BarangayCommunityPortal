function addHousehold(){
   $.post("household_add.php", {
      house_number: $("#house_number").val(),
      complete_address: $("#complete_address").val(),
      date_registered: $("#date_registered").val(),
      household_head: $("#household_head").val()
   }, function(data){
      alert(data);
      get_household();
   });
}

function get_household(){
   $.get("household_get.php", function(data){
      let households = JSON.parse(data);
      let content = "";

      for(let i=0; i<households.length; i++){
         content += `<tr>
            <td>${households[i].household_no}</td>
            <td>${households[i].house_number}</td>
            <td>${households[i].complete_address}</td>
            <td>${households[i].date_registered}</td>
            <td>${households[i].household_head}</td>
            <td>
               <button onclick="editHousehold(${households[i].household_no})" class="btn btn-primary btn-sm">Edit</button>
               <button onclick="deleteHousehold(${households[i].household_no})" class="btn btn-danger btn-sm">Delete</button>
            </td>
         </tr>`;
      }

      $("#tbl_household").html(content);
   });
}

function deleteHousehold(id){
   $("#txt_deleteID").val(id);
   $("#mdl_delete").modal('show');
}

function delete_Household(){
   $.post("household_delete.php", {
      id: $("#txt_deleteID").val()
   }, function(data){
      alert(data);
      $("#mdl_delete").modal('hide');
      get_household();
   });
}

function editHousehold(id){
   $.get("household_get.php", function(data){
      let households = JSON.parse(data);
      for(let i=0; i<households.length; i++){
         if(households[i].household_no == id){
            $("#edit_id").val(id);
            $("#edit_house_number").val(households[i].house_number);
            $("#edit_complete_address").val(households[i].complete_address);
            $("#edit_date_registered").val(households[i].date_registered);
            $("#edit_household_head").val(households[i].household_head);

            $("#mdl_edit").modal('show');
         }
      }
   });
}

function updateHousehold(){
   $.post("household_update.php", {
      id: $("#edit_id").val(),
      house_number: $("#edit_house_number").val(),
      complete_address: $("#edit_complete_address").val(),
      date_registered: $("#edit_date_registered").val(),
      household_head: $("#edit_household_head").val()
   }, function(data){
      alert(data);
      $("#mdl_edit").modal('hide');
      get_household();
   });
}