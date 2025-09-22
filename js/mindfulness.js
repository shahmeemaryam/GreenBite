// ===== Hamburger Menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});


// ===== Guided Breathing =====
const breathText = document.getElementById("breath");
if (breathText) {
  let state = "Inhale";
  setInterval(() => {
    breathText.textContent = state;
    state = state === "Inhale" ? "Exhale" : "Inhale";
  }, 4000);
}

// ===== Ambient Sound =====
const audio = new Audio("audio/flowers-looping-tune-225542.mp3");
const soundBtn = document.getElementById("sound-btn");
soundBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
});

// ===== Timer Tool =====
const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("start-btn");
const sessionDisplay = document.getElementById("sessions");

// Load completed sessions from localStorage
let sessionsCompleted = parseInt(localStorage.getItem("sessionsCompleted")) || 0;
sessionDisplay.textContent = `Completed Sessions: ${sessionsCompleted}`;

startBtn.addEventListener("click", () => {
  let duration = 5 * 60; // 5 minutes meditation
  startBtn.disabled = true;

  const countdown = setInterval(() => {
    const minutes = Math.floor(duration / 60).toString().padStart(2, "0");
    const seconds = (duration % 60).toString().padStart(2, "0");
    timerDisplay.textContent = `${minutes}:${seconds}`;
    duration--;

    if (duration < 0) {
      clearInterval(countdown);
      timerDisplay.textContent = "00:00";
      startBtn.disabled = false;

      // Update completed sessions
      sessionsCompleted++;
      localStorage.setItem("sessionsCompleted", sessionsCompleted);
      sessionDisplay.textContent = `Completed Sessions: ${sessionsCompleted}`;
      alert("Meditation session completed! Well done.");
    }
  }, 1000);
});
