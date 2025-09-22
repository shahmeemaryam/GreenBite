// ===== Hamburger Menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});


const workouts = {
  arms: ["Push-ups", "Bicep Curls", "Tricep Dips"],
  legs: ["Squats", "Lunges", "Calf Raises"],
  fullbody: ["Burpees", "Jumping Jacks", "Mountain Climbers"]
};

const workoutGifs = {
  "Push-ups": "images/pushup.gif",
  "Bicep Curls": "images/bicep_curls.gif",
  "Tricep Dips": "images/tricep_dip.gif",
  "Squats": "images/squat.gif",
  "Lunges": "images/lunges.gif",
  "Calf Raises": "images/Calf-Raises.gif",
  "Burpees": "images/burpees.gif",
  "Jumping Jacks": "images/jumping_jacks.gif",
  "Mountain Climbers": "images/mountain_climbers.gif"
};

document.getElementById("workout-form")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const part = document.getElementById("body-part").value;
  const list = workouts[part];
  const choice = list[Math.floor(Math.random() * list.length)];

  document.getElementById("workout-result").textContent = "Do: " + choice;

  const gifEl = document.getElementById("workout-gif");
  gifEl.src = workoutGifs[choice];
  gifEl.style.display = "block";

  let countdown = 30;
  const timerEl = document.getElementById("timer");
  timerEl.textContent = countdown + "s";

  const timer = setInterval(() => {
    countdown--;
    timerEl.textContent = countdown + "s";
    if (countdown < 0) {
      clearInterval(timer);
      timerEl.textContent = "Time's up!";
      gifEl.style.display = "none";
    }
  }, 1000);
});
