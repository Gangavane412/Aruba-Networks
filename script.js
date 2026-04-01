

/* Form Validation */
document.getElementById("signupForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let valid = true;

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("passwordError").innerText = "";
    document.getElementById("successMsg").innerText = "";

    if (name === "") {
        document.getElementById("nameError").innerText = "Name required";
        valid = false;
    }

    if (!email.includes("@")) {
        document.getElementById("emailError").innerText = "Invalid email";
        valid = false;
    }

    if (password.length < 6) {
        document.getElementById("passwordError").innerText = "Min 6 characters";
        valid = false;
    }

    if (valid) {
        document.getElementById("successMsg").innerText = "Signup Successful!";
        this.reset();
    }
});

/* Snowfall Effect */
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let snowflakes = [];

for (let i = 0; i < 100; i++) {
    snowflakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 4,
        speed: Math.random() * 2
    });
}

function drawSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    ctx.beginPath();

    for (let i = 0; i < snowflakes.length; i++) {
        let s = snowflakes[i];
        ctx.moveTo(s.x, s.y);
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2, true);
    }

    ctx.fill();
    moveSnow();
}

function moveSnow() {
    for (let i = 0; i < snowflakes.length; i++) {
        let s = snowflakes[i];
        s.y += s.speed;

        if (s.y > canvas.height) {
            s.y = 0;
            s.x = Math.random() * canvas.width;
        }
    }
}

setInterval(drawSnow, 30);
