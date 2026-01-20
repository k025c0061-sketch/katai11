let time = 10;
let count = 0;
let timer;

function startGame() {
  time = 10;
  count = 0;
  document.getElementById("time").innerHTML = time;
  document.getElementById("count").innerHTML = count;

  clearInterval(timer);

  timer = setInterval(function () {
    time--;
    document.getElementById("time").innerHTML = time;

    if (time === 0) {
      clearInterval(timer);
      alert("終了！クリック数は " + count + " 回です");
    }
  }, 1000);
}

function clickButton() {
  if (time > 0) {
    count++;
    document.getElementById("count").innerHTML = count;
  }
}
