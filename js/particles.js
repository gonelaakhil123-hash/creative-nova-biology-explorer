const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Use fewer particles on smaller screens
const particleCount = window.innerWidth <= 768 ? 30 : 120;

let particles = [];

for (let i = 0; i < particleCount; i++) {

    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 1,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4
    });

}

let animationId;
let animationPaused = false;

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(120,170,255,.8)";
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

    });

    if (!animationPaused) {
    animationId = requestAnimationFrame(animate);
}

}

animate();

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        cancelAnimationFrame(animationId);

    } else {

        animate();

    }

});