function lightMode() {
    document.body.className = "light";
    document.getElementById("titel").textContent = "Good morning ☀️";
    document.getElementById("emoji").textContent = "☀️";
}

function darkMode() {
    document.body.className = "dark";
    document.getElementById("titel").textContent = "Good night 🌙";
    document.getElementById("emoji").textContent = "🌙";
}