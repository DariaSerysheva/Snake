const canvas = document.getElementById("snakeCanvas");
const ctx = canvas.getContext("2d");

const box = 15;
let snake = [{ x: 10 * box, y: 10 * box }];
let direction = "RIGHT";
let food = { x: 5 * box, y: 5 * box };

let score = 0;
let level = 1;
let speed = 150;
let game;

const scoreEl = document.getElementById("score");
const levelEl = document.getElementById("level");

document.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
  if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
});

function draw() {
  ctx.fillStyle = "lightgreen";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // snake
  snake.forEach((s, i) => {
    ctx.fillStyle = i === 0 ? "darkgreen" : "green";
    ctx.fillRect(s.x, s.y, box, box);
  });

  // food
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (direction === "LEFT") snakeX -= box;
  if (direction === "UP") snakeY -= box;
  if (direction === "RIGHT") snakeX += box;
  if (direction === "DOWN") snakeY += box;

  if (snakeX === food.x && snakeY === food.y) {
    score++;
    scoreEl.textContent = score;
    if (score % 5 === 0) {
      level++;
      levelEl.textContent = level;
      speed = Math.max(50, speed - 20);
      clearInterval(game);
      game = setInterval(draw, speed);
    }
    food = {
      x: Math.floor(Math.random() * (canvas.width / box)) * box,
      y: Math.floor(Math.random() * (canvas.height / box)) * box
    };
  } else {
    snake.pop();
  }

  const newHead = { x: snakeX, y: snakeY };

  if (
    snakeX < 0 || snakeY < 0 ||
    snakeX >= canvas.width || snakeY >= canvas.height ||
    snake.some(s => s.x === newHead.x && s.y === newHead.y)
  ) {
    clearInterval(game);
    alert("Koniec gry! Wynik: " + score);
  }

  snake.unshift(newHead);
}

game = setInterval(draw, speed);
const restartBtn = document.getElementById("restartBtn");

function resetGame() {
  snake = [{
    x: Math.floor(canvas.width / (2 * box)) * box,
    y: Math.floor(canvas.height / (2 * box)) * box
  }];
  direction = "RIGHT";
  score = 0;
  level = 1;
  speed = 150;
  scoreEl.textContent = score;
  levelEl.textContent = level;
  food = {
    x: Math.floor(Math.random() * (canvas.width / box)) * box,
    y: Math.floor(Math.random() * (canvas.height / box)) * box
  };
  clearInterval(game);
  game = setInterval(draw, speed);
}

restartBtn.addEventListener("click", resetGame);