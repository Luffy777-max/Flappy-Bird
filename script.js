const bird = document.querySelector('.bird');
const gameContainer = document.querySelector('.game-container');
const scoreDisplay = document.getElementById('score');
const scoreText = document.querySelector('.score');
const gameOverScreen = document.getElementById('game-over');
const finalScore = document.getElementById('final-score');
const startBtn = document.getElementById('start-btn');

let birdTop = 200;
let velocity = 0;
const gravity = 0.5;
let isGameOver = false;
let score = 0;
let gameInterval;
let pipeInterval;

function gameLoop() {
  if (isGameOver) return;

  velocity += gravity;
  birdTop += velocity;
  bird.style.top = birdTop + 'px';

  if (birdTop > 470 || birdTop < 0) {
    endGame();
  }
}

document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !isGameOver) {
    velocity = -8;
  }
});

function createPipe() {
  if (isGameOver) return;

  const pipeTop = document.createElement('img');
  const pipeBottom = document.createElement('img');
  const pipeGap = 120;
  const pipeHeight = Math.random() * 200 + 50;

  pipeTop.src = 'images/pipe-top.png';
  pipeBottom.src = 'images/pipe-bottom.png';

  pipeTop.classList.add('pipe', 'top');
  pipeBottom.classList.add('pipe', 'bottom');

  pipeTop.style.height = pipeHeight + 'px';
  pipeTop.style.left = '400px';

  pipeBottom.style.height = (500 - pipeHeight - pipeGap) + 'px';
  pipeBottom.style.left = '400px';

  gameContainer.appendChild(pipeTop);
  gameContainer.appendChild(pipeBottom);

  let pipeLeft = 400;

  let movePipe = setInterval(() => {
    if (isGameOver) {
      clearInterval(movePipe);
      return;
    }

    pipeLeft -= 2;
    pipeTop.style.left = pipeLeft + 'px';
    pipeBottom.style.left = pipeLeft + 'px';

    if (pipeLeft < -60) {
      clearInterval(movePipe);
      gameContainer.removeChild(pipeTop);
      gameContainer.removeChild(pipeBottom);
      score++;
      scoreDisplay.textContent = score;
    }

    if (
      pipeLeft < 130 &&
      pipeLeft + 60 > 100 &&
      (birdTop < pipeHeight || birdTop > pipeHeight + pipeGap)
    ) {
      endGame();
    }
  }, 20);
}

function startGame() {
  startBtn.classList.add('hidden');
  scoreText.classList.remove('hidden');
  gameInterval = setInterval(gameLoop, 20);
  pipeInterval = setInterval(createPipe, 2000);
}

function endGame() {
  isGameOver = true;
  clearInterval(gameInterval);
  clearInterval(pipeInterval);
  finalScore.textContent = score;
  gameOverScreen.classList.remove('hidden');
}

startBtn.addEventListener('click', startGame);