function addResident(){
   $.post("add_resident.php", {
      firstname: $("#firstname").val(),
      middlename: $("#middlename").val(),
      lastname: $("#lastname").val(),
      birthdate: $("#birthdate").val(),
      age: $("#age").val(),
      gender: $("#gender").val(),
      civil_status: $("#civil_status").val(),
      place_of_birth: $("#place_of_birth").val(),
      nationality: $("#nationality").val(),
      religion: $("#religion").val(),
      blood_type: $("#blood_type").val(),
      occupation: $("#occupation").val(),
      contact_number: $("#contact_number").val(),
      email: $("#email").val(),
      username: $("#username").val(),
      password: $("#password").val(),
      household_no: $("#household_no").val()
   }, function(data){
      alert(data);
      get_residents();
   });
}

function get_residents(){
   $.get("get_residents.php", function(data){
      let residents = JSON.parse(data);
      let content = "";

      for(let i = 0; i < residents.length; i++){
         content += `<tr>
            <td>${residents[i].resident_no}</td>
            <td>${residents[i].firstname}</td>
            <td>${residents[i].middlename}</td>
            <td>${residents[i].lastname}</td>
            <td>${residents[i].birthdate}</td>
            <td>${residents[i].age}</td>
            <td>${residents[i].gender}</td>
            <td>${residents[i].civil_status}</td>
            <td>${residents[i].place_of_birth}</td>
            <td>${residents[i].nationality}</td>
            <td>${residents[i].religion}</td>
            <td>${residents[i].blood_type}</td>
            <td>${residents[i].occupation}</td>
            <td>${residents[i].contact_number}</td>
            <td>${residents[i].email}</td>
            <td>${residents[i].username}</td>
            <td>${residents[i].household_no}</td>
            <td>
               <button onclick="editResident(${residents[i].resident_no})" class="btn btn-primary btn-sm">Edit</button>
               <button onclick="deleteResident(${residents[i].resident_no})" class="btn btn-danger btn-sm">Delete</button>
            </td>
         </tr>`;
      }

      $("#tbl_resident").html(content);
   });
}

function deleteResident(id){
   $("#txt_deleteID").val(id);
   $("#mdl_delete").modal('show');
}

function delete_Resident(){
   $.post("delete_resident.php", {id: $("#txt_deleteID").val()}, function(data){
      alert(data);
      $("#mdl_delete").modal('hide');
      get_residents();
   });
}

function editResident(id){
   $.get("get_residents.php", function(data){
      let residents = JSON.parse(data);
      for(let i=0;i<residents.length;i++){
         if(residents[i].resident_no==id){
            $("#edit_id").val(id);
            $("#edit_firstname").val(residents[i].firstname);
            $("#edit_middlename").val(residents[i].middlename);
            $("#edit_lastname").val(residents[i].lastname);
            $("#edit_birthdate").val(residents[i].birthdate);
            $("#edit_age").val(residents[i].age);
            $("#edit_gender").val(residents[i].gender);
            $("#edit_civil_status").val(residents[i].civil_status);
            $("#edit_place_of_birth").val(residents[i].place_of_birth);
            $("#edit_nationality").val(residents[i].nationality);
            $("#edit_religion").val(residents[i].religion);
            $("#edit_blood_type").val(residents[i].blood_type);
            $("#edit_occupation").val(residents[i].occupation);
            $("#edit_contact").val(residents[i].contact_number);
            $("#edit_email").val(residents[i].email);
            $("#edit_username").val(residents[i].username);
            $("#edit_household_no").val(residents[i].household_no);
            $("#mdl_edit").modal('show');
         }
      }
   });
}

function updateResident(){
   $.post("update_resident.php", {
      id: $("#edit_id").val(),
      firstname: $("#edit_firstname").val(),
      middlename: $("#edit_middlename").val(),
      lastname: $("#edit_lastname").val(),
      birthdate: $("#edit_birthdate").val(),
      age: $("#edit_age").val(),
      gender: $("#edit_gender").val(),
      civil_status: $("#edit_civil_status").val(),
      place_of_birth: $("#edit_place_of_birth").val(),
      nationality: $("#edit_nationality").val(),
      religion: $("#edit_religion").val(),
      blood_type: $("#edit_blood_type").val(),
      occupation: $("#edit_occupation").val(),
      contact_number: $("#edit_contact").val(),
      email: $("#edit_email").val(),
      username: $("#edit_username").val(),
      household_no: $("#edit_household_no").val()
   }, function(data){
      alert(data);
      $("#mdl_edit").modal('hide');
      get_residents();
   });
}