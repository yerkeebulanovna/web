$(document).ready(function() {

  $("#contactForm").on("submit", function(e){
      e.preventDefault();
      let name = $("#name").val().trim();
      let email = $("#email").val().trim();
      let message = $("#message").val().trim();

      if(name === "" || email === "" || message === ""){
        alert("Please fill out all fields before submitting!");
      } else {
        $("#formAlert").fadeIn();
        $(this).trigger("reset");
      }
    });
});




  $(".gallery-item").click(function(){
    let src = $(this).attr("src");
    $("#modalImage").attr("src", src); 
    $("#imageModal").modal("show"); 
  });
