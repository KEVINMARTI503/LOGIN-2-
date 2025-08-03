document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const msg = document.getElementById("message");

    if (user === "admin" && pass === "1234") {
        msg.style.color = "green";
        msg.textContent = "¡Bienvenido, administrador!";
    } else {
        msg.style.color = "red";
        msg.textContent = "Usuario o contraseña incorrectos";
    }
});

function togglePassword() {
    const passwordField = document.getElementById("password");
    const icon = document.querySelector(".toggle-password i");
    if (passwordField.type === "password") {
        passwordField.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        passwordField.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}
