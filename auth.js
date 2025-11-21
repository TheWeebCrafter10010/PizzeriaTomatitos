

function showMessage(text) {
  const msg = document.getElementById("msg");
  if (msg) {
    msg.innerText = text;
    setTimeout(() => msg.innerText = "", 4000);
  }
}

document.addEventListener("DOMContentLoaded", () => {

  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const username = document.getElementById("loginUser").value.trim();
      const password = document.getElementById("loginPass").value;

      const raw = localStorage.getItem("user_" + username);

      if (!raw) {
        showMessage("Usuario no encontrado.");
        return;
      }

      const user = JSON.parse(raw);

      if (user.password !== password) {
        showMessage("Contraseña incorrecta.");
        return;
      }

      showMessage("Inicio de sesión exitoso.");
      localStorage.setItem("session_user", username);

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    });
  }

  const registerForm = document.getElementById("registerForm");

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const phone = document.getElementById("regPhone").value.trim();
      const username = document.getElementById("regUser").value.trim();
      const pass = document.getElementById("regPass").value;
      const pass2 = document.getElementById("regPass2").value;
      const address = document.getElementById("regAddress").value.trim();
      const terms = document.getElementById("regTerms").checked;

      if (pass !== pass2) {
        showMessage("Las contraseñas no coinciden.");
        return;
      }

      if (!terms) {
        showMessage("Debes aceptar los términos.");
        return;
      }

      const exists = localStorage.getItem("user_" + username);
      if (exists) {
        showMessage("Ese usuario ya existe.");
        return;
      }

      const userData = {
        name,
        email,
        phone,
        username,
        password: pass,
        address,
        terms
      };

      localStorage.setItem("user_" + username, JSON.stringify(userData));
      console.log(JSON.stringify(userData))
      showMessage("Registro exitoso. Redirigiendo...");

      setTimeout(() => {
        window.location.href = "login.html";
      }, 1200);
    });
  }
});
