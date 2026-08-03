let users = [];
let currentUser = null;

function validatePassword(password) {
  const minLength = /.{8,}/;
  const upperCase = /[A-Z]/;
  const number = /[0-9]/;
  const specialChar = /[!@#$%^&*(),.?":{}|<>]/;

  if (!minLength.test(password)) return "Password must be at least 8 characters.";
  if (!upperCase.test(password)) return "Password must include an uppercase letter.";
  if (!number.test(password)) return "Password must include a number.";
  if (!specialChar.test(password)) return "Password must include a special character.";
  return null;
}

function checkStrength() {
  const password = document.getElementById("regPassword").value;
  const error = validatePassword(password);
  const errorDiv = document.getElementById("passwordError");

  if (error) {
    errorDiv.textContent = error;
  } else {
    errorDiv.textContent = "✅ Strong password";
    errorDiv.style.color = "green";
  }
}

function register() {
  const username = document.getElementById("regUsername").value;
  const password = document.getElementById("regPassword").value;

  if (!username || !password) {
    alert("Please fill all fields");
    return;
  }

  const error = validatePassword(password);
  if (error) {
    document.getElementById("passwordError").textContent = error;
    document.getElementById("passwordError").style.color = "red";
    return;
  }

  const exists = users.find(u => u.username === username);
  if (exists) {
    alert("Username already taken");
    return;
  }

  users.push({ username, password });
  alert("Registration successful! You can now log in.");
  showLogin();
}

function login() {
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;

  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    currentUser = user;
    document.getElementById("dashboard").style.display = "block";
    document.getElementById("userDisplay").textContent = currentUser.username;
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("loginForm").style.display = "none";
  } else {
    alert("Invalid credentials");
  }
}

function logout() {
  currentUser = null;
  document.getElementById("dashboard").style.display = "none";
  showRegister();
}

function showLogin() {
  document.getElementById("registerForm").style.display = "none";
  document.getElementById("loginForm").style.display = "block";
}

function showRegister() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("registerForm").style.display = "block";
}
