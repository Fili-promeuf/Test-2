const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

let t = 0;

// Resize
function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

function draw() {
    t += 0.01; // vitesse de l'animation — tu peux ajuster

    // Variation du rayon du gradient = effet d'ondulation doux
    const radius =
        canvas.width * (1 + 0.50 * Math.sin(t)); // +15% d'oscillation

    const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        radius
    );
    gradient.addColorStop(0, "#1d0000");
    gradient.addColorStop(0, "#1a0000");  
    gradient.addColorStop(1, "#000000");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    requestAnimationFrame(draw);
}

draw();