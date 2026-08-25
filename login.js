const loginForm = document.getElementById("loginForm");
const formStatus = document.getElementById("formStatus");
const passwordInput = document.getElementById("password");
const showPassword = document.getElementById("showPassword");

showPassword.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    showPassword.textContent = "🙈";
  } else {
    passwordInput.type = "password";
    showPassword.textContent = "👁";
  }
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = passwordInput.value.trim();

  formStatus.textContent = "";
  formStatus.className = "form-status";

  if (!email || !password) {
    formStatus.textContent = "Please enter your email and password.";
    formStatus.classList.add("error");
    return;
  }

  if (password.length < 6) {
    formStatus.textContent = "Password must contain at least 6 characters.";
    formStatus.classList.add("error");
    return;
  }

  formStatus.textContent = "Login successful!";
  formStatus.classList.add("success");
  setTimeout(() => {
  window.location.href = "index.html";
}, 1000);
});

document.getElementById("forgotPassword").addEventListener("click", (event) => {
  event.preventDefault();

  formStatus.textContent = "Password reset functionality coming soon.";
  formStatus.className = "form-status success";
});

document.getElementById("googleLogin").addEventListener("click", () => {
  formStatus.textContent = "Google login will be available soon.";
  formStatus.className = "form-status success";
});