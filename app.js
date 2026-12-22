let progressBar = document.querySelector(".progress-bar");
let currTime = document.querySelector(".curr-time");

let totalDuration = 213;

progressBar.addEventListener("input", () => {
  let currSec = Math.floor((progressBar.value / 100) * totalDuration);
  let minutes = Math.floor(currSec / 60);
  let seconds = currSec % 60;

  currTime.innerText = minutes + ":" + String(seconds).padStart(2, "0");
});
