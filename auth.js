// Store users in localStorage
let users = JSON.parse(localStorage.getItem("users")) || [];

function signup() {
  const username = document.getElementById("signup-username").value;
  const password = document.getElementById("signup-password").value;

  if (!username || !password) {
    alert("Please fill in both fields.");
    return;
  }

  if (users.find(u => u.username === username)) {
    alert("Username already exists!");
    return;
  }

  users.push({ username, password, completedCourses: [] });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Signup successful! Please login.");
}

function login() {
  const username = document.getElementById("login-username").value;
  const password = document.getElementById("login-password").value;

  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "home.html";
  } else {
    alert("Invalid credentials.");
  }
}
