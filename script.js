const ctx = document.getElementById("gameArea").getContext("2d");

ctx.fillStyle = "yellow";
ctx.font = "80px Arial";
ctx.fillText("Ball Game", 70, 130);
ctx.font = "20px Arial";
ctx.fillText("Press ⬅️ and ➡️ to move the paddle.", 75, 170);

document.getElementById("startBtn").addEventListener("click", function () {
  startGame();
});
document.getElementById("restartBtn").addEventListener("click", function () {
  document.getElementById("restartBtnContainer").style.display = "none";
  startGame();
});
function startGame() {
  if (document.getElementById("startBtn")) {
    document.getElementById("startBtn").remove();
  }
  let x = 50;
  let y = 50;
  let dx = 1;
  let dy = 1;
  let paddle = 200;
  let score = 0;
  document.addEventListener("keydown", function (e) {
    if (e.key == "ArrowLeft") {
      if (!(paddle <= 10)) {
        paddle = paddle - 16;
      }
    } else if (e.key == "ArrowRight") {
      if (!(paddle >= 360)) {
        paddle = paddle + 16;
      }
    }
  });
  let loop = setInterval(function () {
    ctx.clearRect(0, 0, 500, 500);

    ctx.fillStyle = "yellow";
    ctx.beginPath();
    ctx.arc(x, y, 15, 0, 360);
    ctx.fill();
    x = x + dx;
    y = y + dy;

    ctx.fillStyle = "lightyellow";
    ctx.fillRect(0, 0, 10, 500);
    ctx.fillRect(490, 0, 10, 500);
    ctx.fillRect(0, 0, 500, 30);

    ctx.fillStyle = "lightgray";
    ctx.fillRect(paddle, 470, 130, 20);

    ctx.fillStyle = "Black";
    ctx.font = "15px Arial";
    ctx.fillText("Score: " + score, 10, 20);

    if (x >= 477.5 || x <= 17.5) {
      dx = -dx;
    }
    if (y <= 43.5) {
      dy = -dy;
    }
    if (y >= 460) {
      if (x >= paddle && x <= paddle + 130) {
        y = 459;
        dy = -dy;
        score = score + 1;
      }
    }
    if (paddle <= 10) {
      paddle = 10;
    }
    if (paddle >= 360) {
      paddle = 360;
    }
    if (y >= 500) {
      clearInterval(loop);
      ctx.clearRect(0, 0, 500, 500);
      ctx.fillStyle = "blue";
      ctx.fillRect(0, 0, 500, 500);
      ctx.fillStyle = "yellow";
      ctx.font = "60px Arial";
      ctx.fillText("Game Over", 95, 200);
      ctx.fillStyle = "yellow";
      ctx.font = "20px Arial";
      ctx.fillText("Your score: " + score, 185, 255);
      document.getElementById("restartBtnContainer").style.display = "flex";
    }
  }, 3);
}