// Simple login form validation
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Stop form refresh

  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();
  let message = document.getElementById("loginMessage");

  if (username === "admin" && password === "1234") {
    message.style.color = "green";
    message.textContent = "✅ Login Successful!";
  } else {
    message.style.color = "red";
    message.textContent = "❌ Invalid username or password!";
  }
});
