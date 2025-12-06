$(function () {
    const $form = $("#forgotForm");
    const $email = $("#forgotEmail");
  
    function isEmailValid(e) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
    }
  
    $email.on("keyup blur", function () {
      const val = $(this).val().trim();
      if (!isEmailValid(val)) {
        $("#forgotErr").text("Please enter a valid email.");
      } else {
        $("#forgotErr").text("");
      }
    });
  
    $form.on("submit", function (e) {
      e.preventDefault();
      const val = $email.val().trim();
      if (!isEmailValid(val)) {
        $("#forgotErr").text("Please enter a valid email.");
        return;
      }
  
      const users = JSON.parse(localStorage.getItem("gimlist_users") || "[]");
      const found = users.find(u => u.email === val);
  
      if (!found) {
        $("#forgotErr").text("Email not registered.");
        return;
      }

      alert("Password reset link sent to " + val);
      $form[0].reset();
      window.location.href = "/components/signin.html";
    });
  });
  