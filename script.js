function nextPage() {
    window.location.href = "sorry.html";
}

function createHeart() {
    const heart = document.createElement("div");

    heart.innerHTML = "❤";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.color = "#ff4d88";
    heart.style.opacity = "0.7";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "9999";

    document.body.appendChild(heart);

    let pos = 100;

    const move = setInterval(() => {
        pos--;

        heart.style.top = pos + "vh";

        if (pos < -10) {
            clearInterval(move);
            heart.remove();
        }

    }, 50);
}

setInterval(createHeart, 400);