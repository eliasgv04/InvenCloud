document.addEventListener("DOMContentLoaded", () => {
    const loginContainer = document.getElementById("login-container");
    const registerContainer = document.getElementById("register-container");
    const showRegisterLink = document.getElementById("show-register");
    const showLoginLink = document.getElementById("show-login");
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
  
    let users = {}; // Almacenamiento temporal de usuarios
  
    // Mostrar el formulario de registro
    showRegisterLink.addEventListener("click", (e) => {
      e.preventDefault();
      loginContainer.style.display = "none";
      registerContainer.style.display = "block";
    });
  
    // Mostrar el formulario de inicio de sesión
    showLoginLink.addEventListener("click", (e) => {
      e.preventDefault();
      registerContainer.style.display = "none";
      loginContainer.style.display = "block";
    });
  
    // Manejar el inicio de sesión
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value;
  
      if (users[username] && users[username] === password) {
        alert("Inicio de sesión exitoso");
  
        // Guardar datos en sessionStorage
        sessionStorage.setItem("loggedIn", true);
        sessionStorage.setItem("nombre", username);
        sessionStorage.setItem("correo", `${username.toLowerCase().replace(/\s+/g, "")}@invencloud.com`);
  
        window.location.href = "inicio.html";
      } else {
        alert("Usuario o contraseña incorrectos. Regístrate si no tienes cuenta.");
      }
    });
  
    // Manejar el registro
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const newUsername = document.getElementById("new-username").value.trim();
      const newPassword = document.getElementById("new-password").value;
      const confirmPassword = document.getElementById("confirm-password").value;
  
      if (newPassword !== confirmPassword) {
        alert("Las contraseñas no coinciden.");
        return;
      }
  
      if (users[newUsername]) {
        alert("El usuario ya existe. Por favor, elige otro nombre de usuario.");
        return;
      }
  
      users[newUsername] = newPassword;
      alert("Registro exitoso. Ahora puedes iniciar sesión.");
      registerContainer.style.display = "none";
      loginContainer.style.display = "block";
    });
  });
  