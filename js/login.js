function login() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === "admin" && pass === "admin") {
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("message").textContent = "Username atau password salah!";
    }
}