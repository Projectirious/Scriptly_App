// Select elements
const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');
const showLogin = document.getElementById('show-login');
const showRegister = document.getElementById('show-register');
const messageEl = document.getElementById('message');
const formTitle = document.getElementById('form-title');

// Form switching
showLogin.addEventListener('click', function(event) {
  event.preventDefault();
  registerForm.style.display = 'none';
  loginForm.style.display = 'flex';
  formTitle.innerText = "Login";
  messageEl.innerText = "";
});

showRegister.addEventListener('click', function(event) {
  event.preventDefault();
  loginForm.style.display = 'none';
  registerForm.style.display = 'flex';
  formTitle.innerText = "Register";
  messageEl.innerText = "";
});

// Handling Registration
registerForm.addEventListener('submit', function(event) {
  event.preventDefault();
  const username = document.getElementById('reg-username').value.trim();
  const password = document.getElementById('reg-password').value;

  if (username && password) {
    // Save to localStorage (as a simple object)
    localStorage.setItem('user', JSON.stringify({ username, password }));
    messageEl.style.color = "green";
    messageEl.innerText = "Registration successful! You may login now.";
    // Switch to login form
    registerForm.style.display = 'none';
    loginForm.style.display = 'flex';
    formTitle.innerText = "Login";
  } else {
    messageEl.style.color = "red";
    messageEl.innerText = "Please fill all fields.";
  }
});

// Handling Login
loginForm.addEventListener('submit', function(event) {
  event.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  
  // Fetch stored user
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && username === user.username && password === user.password) {
    messageEl.style.color = "green";
    messageEl.innerText = "Login successful! Welcome, " + username + "!";
    // Optionally, redirect to another page
  } else {
    messageEl.style.color = "red";
    messageEl.innerText = "Invalid username or password.";
  }
});

