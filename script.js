let startTime = 0;
let elapsedTime = 0;
let intervalId;
let running = false;

const display = document.getElementById("display");
const lapsContainer = document.getElementById("laps");

const formatTime = (time) => {
  const milliseconds = Math.floor((time % 1000) / 10);
  const seconds = Math.floor((time / 1000) % 60);
  const minutes = Math.floor((time / (1000 * 60)) % 60);
  const hours = Math.floor((time / (1000 * 60 * 60)) % 24);

  return (
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0") + "." +
    String(milliseconds).padStart(2, "0")
  );
};

const updateDisplay = () => {
  const currentTime = Date.now();
  elapsedTime = currentTime - startTime;
  display.textContent = formatTime(elapsedTime);
};

document.getElementById("startBtn").onclick = () => {
  if (!running) {
    running = true;
    startTime = Date.now() - elapsedTime;
    intervalId = setInterval(updateDisplay, 10);
  }
};

document.getElementById("pauseBtn").onclick = () => {
  if (running) {
    running = false;
    clearInterval(intervalId);
  }
};

document.getElementById("resetBtn").onclick = () => {
  running = false;
  clearInterval(intervalId);
  elapsedTime = 0;
  display.textContent = "00:00:00.00";
  lapsContainer.innerHTML = "";
};

document.getElementById("lapBtn").onclick = () => {
  if (running) {
    const lapTime = document.createElement("div");
    lapTime.className = "lap-item";
    lapTime.textContent = `Lap ${lapsContainer.childElementCount + 1}: ${formatTime(elapsedTime)}`;
    lapsContainer.prepend(lapTime);
  }
};
