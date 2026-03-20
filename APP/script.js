const form = document.getElementById("form");
const message = document.getElementById("message");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email.includes("@")) {
    message.textContent = "Invalid email";
    return;
  }

  if (password.length < 6) {
    message.textContent = "Password too short";
    return;
  }

  message.textContent = "Registration successful!";
});