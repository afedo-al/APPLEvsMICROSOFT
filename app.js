const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const startButton = document.getElementById("start-button");
const player = document.getElementById("player");
const apple = document.getElementById("apple");
const gameArea = document.getElementById("game-area");
const playerSpeedControl = document.getElementById("playerSpeedControl");
const appleSpeedControl = document.getElementById("appleSpeedControl");
const backgroundColorControl = document.getElementById("backgroundColorControl");
const gameControlButton = document.getElementById("gameControlButton");

let playerX = 100;
let playerY = 100;
let appleX = 300;
let appleY = 300;

let playerSpeed = 20;
let appleSpeed = 1;
let playing = false;

startButton.addEventListener("click", function() {
    startScreen.style.display = "none";
    gameScreen.style.display = "block";
    updatePositions();
});

window.addEventListener("keydown", function(e) {
    if (!playing) return;

    if (e.key === "ArrowUp") playerY -= playerSpeed;
    if (e.key === "ArrowDown") playerY += playerSpeed;
    if (e.key === "ArrowLeft") playerX -= playerSpeed;
    if (e.key === "ArrowRight") playerX += playerSpeed;

    if (playerX < 0) playerX = 0;
    if (playerY < 0) playerY = 0;
    if (playerX > 350) playerX = 350;
    if (playerY > 350) playerY = 350;

    updatePositions();
});

function moveApple() {
    if (!playing) return;

    if (appleX < playerX) appleX += appleSpeed;
    if (appleX > playerX) appleX -= appleSpeed;
    if (appleY < playerY) appleY += appleSpeed;
    if (appleY > playerY) appleY -= appleSpeed;

    updatePositions();
    checkCollision();
}

function updatePositions() {
    player.style.left = playerX + "px";
    player.style.top = playerY + "px";
    apple.style.left = appleX + "px";
    apple.style.top = appleY + "px";
}

function checkCollision() {
    if (Math.abs(playerX - appleX) < 40 && Math.abs(playerY - appleY) < 40) {
        alert("¡Apple te atrapó! Microsoft necesita reiniciarse 😅");
        resetGame();
    }
}

function resetGame() {
    playerX = 100;
    playerY = 100;
    appleX = 300;
    appleY = 300;
    playing = false;
    gameControlButton.textContent = "Iniciar";
    updatePositions();
}

playerSpeedControl.addEventListener("input", function() {
    playerSpeed = parseInt(playerSpeedControl.value);
});

appleSpeedControl.addEventListener("input", function() {
    appleSpeed = parseFloat(appleSpeedControl.value);
});

backgroundColorControl.addEventListener("input", function() {
    gameArea.style.backgroundColor = backgroundColorControl.value;
});

gameControlButton.addEventListener("click", function() {
    playing = !playing;
    if (playing) {
        gameControlButton.textContent = "Pausar";
    } else {
        gameControlButton.textContent = "Iniciar";
    }
});

setInterval(moveApple, 30);
