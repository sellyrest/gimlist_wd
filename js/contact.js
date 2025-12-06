$(function () {
    const $form = $("#contactForm");
    const $name = $("#contactName");
    const $email = $("#contactEmail");
    const $message = $("#contactMessage");
  
    function isEmailValid(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
  
    $name.on("focus blur", function (e) {
      $(this).toggleClass("focused", e.type === "focus");
    });
  
    $email.on("keyup", function () {
      const val = $(this).val();
      $("#contactEmailErr").text(isEmailValid(val) ? "" : "Invalid email format");
    });
  
    $message.on("input", function () {
      const len = $(this).val().length;
      if (len < 10) {
        $("#contactMessageErr").text("Message must be at least 10 characters.");
      } else {
        $("#contactMessageErr").text("");
      }
    });
  
    $form.on("submit", function (e) {
      e.preventDefault();
      let valid = true;
  
      if (!$name.val().trim()) {
        $("#contactNameErr").text("Please enter your name");
        valid = false;
      } else $("#contactNameErr").text("");
  
      if (!isEmailValid($email.val().trim())) {
        $("#contactEmailErr").text("Please enter a valid email");
        valid = false;
      } else $("#contactEmailErr").text("");
  
      if ($message.val().trim().length < 10) {
        $("#contactMessageErr").text("Message must be at least 10 characters.");
        valid = false;
      } else $("#contactMessageErr").text("");
  
      if (!valid) return;
  
      // simulate sending
      alert("Thanks! Your message has been sent.");
      $form[0].reset();
    });
  });
  