const treasureChest = document.getElementById("treasureChest");

const totalFrames = 62;
const frameDuration = 50;

let currentFrame = 1;
let animationInterval;
let isAnimating = false;

// Preparar los fotogramas
const frames = [];

for (let i = 1; i <= totalFrames; i++) {
    const frame = new Image();

    const number = String(i).padStart(3, "0");

    frame.src = `../assets/imagenes/cofre/frame-${number}.png`;

    frames.push(frame);
}

// Iniciar animación al hacer clic
treasureChest.addEventListener("click", () => {

    if (isAnimating) return;

    isAnimating = true;
    currentFrame = 1;

    animationInterval = setInterval(() => {

        currentFrame++;

        if (currentFrame > totalFrames) {

            clearInterval(animationInterval);

            treasureChest.classList.add("disappear");

            return;
        }

        treasureChest.src = frames[currentFrame - 1].src;

    }, frameDuration);

});