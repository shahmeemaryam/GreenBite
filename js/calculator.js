// ===== Hamburger Menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});


document.getElementById("calc-form")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const age = +document.getElementById("age").value;
  const gender = document.getElementById("gender").value;
  const height = +document.getElementById("height").value;
  const weight = +document.getElementById("weight").value;
  const activity = +document.getElementById("activity").value;

  // BMR calculation
  let bmr = 0;
  if (gender === "male") {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // TDEE and macros
  const tdee = bmr * activity;
  const carbs = (tdee * 0.5) / 4;
  const protein = (tdee * 0.2) / 4;
  const fat = (tdee * 0.3) / 9;

  // Function to animate counters
  function animateCounter(elementId, target) {
    let count = 0;
    const increment = Math.ceil(target / 100); // controls speed
    const interval = setInterval(() => {
      count += increment;
      if (count >= target) {
        count = target; // stop at exact value
        clearInterval(interval);
      }
      document.getElementById(elementId).innerText = count;
    }, 10); // updates every 10ms
  }

  // Display the structure first
  document.getElementById("result").innerHTML = `
    <p><strong>BMR:</strong> <span id="bmr-counter">0</span> kcal</p>
    <p><strong>TDEE:</strong> <span id="tdee-counter">0</span> kcal</p>
    <p><strong>Macros:</strong><br>
    Carbs: <span id="carbs-counter">0</span> g | 
    Protein: <span id="protein-counter">0</span> g | 
    Fat: <span id="fat-counter">0</span> g
    </p>
  `;

  // Animate each counter
  animateCounter("bmr-counter", Math.round(bmr));
  animateCounter("tdee-counter", Math.round(tdee));
  animateCounter("carbs-counter", Math.round(carbs));
  animateCounter("protein-counter", Math.round(protein));
  animateCounter("fat-counter", Math.round(fat));
});
