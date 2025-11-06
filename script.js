const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game variables
let birdX = 50;
let birdY = 150;
let birdVelocity = 0;
const gravity = 0.5;

let pipeX = canvas.width;
let pipeGap = 100;
let pipeWidth = 50;
let topPipeHeight = Math.random() * (canvas.height - pipeGap);

let score = 0;
let gameOver = false;

// Bird properties
const birdWidth = 20;
const birdHeight = 20;

// Flap
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        birdVelocity = -8;
    }
});

function gameLoop() {
    if (gameOver) {
        ctx.fillStyle = 'black';
        ctx.font = '30px Arial';
        ctx.fillText('Game Over', canvas.width / 2 - 80, canvas.height / 2);
        ctx.font = '20px Arial';
        ctx.fillText(`Score: ${score}`, canvas.width / 2 - 40, canvas.height / 2 + 30);
        ctx.fillText('Press F5 to restart', canvas.width / 2 - 80, canvas.height / 2 + 60);
        return;
    }

    // Update game state
    birdVelocity += gravity;
    birdY += birdVelocity;

    // Draw everything
    // Background
    ctx.fillStyle = '#70c5ce';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Bird
    ctx.fillStyle = '#f0f040';
    ctx.fillRect(birdX, birdY, birdWidth, birdHeight);

    // Pipes
    ctx.fillStyle = '#008000';
    ctx.fillRect(pipeX, 0, pipeWidth, topPipeHeight);
    ctx.fillRect(pipeX, topPipeHeight + pipeGap, pipeWidth, canvas.height - topPipeHeight - pipeGap);

    pipeX -= 2;

    if (pipeX + pipeWidth < 0) {
        pipeX = canvas.width;
        topPipeHeight = Math.random() * (canvas.height - pipeGap - 40) + 20;
        score++;
    }

    // Collision detection
    if (birdY > canvas.height - birdHeight || birdY < 0 ||
        (birdX + birdWidth > pipeX && birdX < pipeX + pipeWidth &&
        (birdY < topPipeHeight || birdY + birdHeight > topPipeHeight + pipeGap))) {
        gameOver = true;
    }

    // Score
    ctx.fillStyle = 'black';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${score}`, 10, 20);

    requestAnimationFrame(gameLoop);
}

gameLoop();
