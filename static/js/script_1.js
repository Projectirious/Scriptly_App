document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registrationForm");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");
  const terms = document.getElementById("terms");
  const message = document.getElementById("message");

  form.addEventListener("submit", function (e) {
    // client-side checks
    if (password.value !== confirmPassword.value) {
      e.preventDefault(); // stop submission
      message.style.color = "red";
      message.textContent = "Passwords do not match.";
      return;
    }

    if (!terms.checked) {
      e.preventDefault(); // stop submission
      message.style.color = "red";
      message.textContent = "You must agree to the terms to continue.";
      return;
    }

    // If validation passes → allow Django to handle the form
    // message will come from Django backend after redirect
    message.textContent = "";
  });
});
