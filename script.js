const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let player = {
  x: 370,
  y: 540,
  width: 60,
  height: 20,
  color: "lime",
  speed: 20
};

let bullet = {
  x: 0,
  y: 0,
  width: 5,
  height: 10,
  color: "red",
  speed: 10,
  active: false
};

let enemy = {
  x: 370,
  y: 50,
  width: 50,
  height: 20,
  color: "cyan",
  speed: 2
};

function drawPlayer() {
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawBullet() {
  if (bullet.active) {
    ctx.fillStyle = bullet.color;
    ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
  }
}

function drawEnemy() {
  ctx.fillStyle = enemy.color;
  ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
}

function moveBullet() {
  if (bullet.active) {
    bullet.y -= bullet.speed;
    if (bullet.y < 0) {
      bullet.active = false;
    }
  }
}

function moveEnemy() {
  enemy.y += enemy.speed;
  if (enemy.y > canvas.height) {
    enemy.y = 50;
    enemy.x = Math.random() * (canvas.width - enemy.width);
  }
}

function detectCollision() {
  if (
    bullet.active &&
    bullet.x < enemy.x + enemy.width &&
    bullet.x + bullet.width > enemy.x &&
    bullet.y < enemy.y + enemy.height &&
    bullet.y + bullet.height > enemy.y
  ) {
    bullet.active = false;
    enemy.y = 50;
    enemy.x = Math.random() * (canvas.width - enemy.width);
  }
}

document.addEventListener("keydown", function(event) {
  if (event.key === "ArrowLeft" && player.x > 0) {
    player.x -= player.speed;
  }
  if (event.key === "ArrowRight" && player.x + player.width < canvas.width) {
    player.x += player.speed;
  }
  if (event.key === " " && !bullet.active) {
    bullet.x = player.x + player.width / 2 - bullet.width / 2;
    bullet.y = player.y;
    bullet.active = true;
  }
});

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPlayer();
  drawBullet();
  drawEnemy();
  moveBullet();
  moveEnemy();
  detectCollision();
  requestAnimationFrame(gameLoop);
}

gameLoop();