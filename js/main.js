// ===== Hamburger Menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// ===== Hero Quotes Rotation =====
const quotes = [
    "Eat Well, Live Well 🌱",
    "Healthy Mind, Healthy Body 🧘‍♂️",
    "Balance is Key ⚖️",
    "Nourish Your Body, Fuel Your Life 💪"
];

let quoteIndex = 0;
function rotateQuotes() {
    const quoteElement = document.getElementById('quote');
    quoteElement.textContent = quotes[quoteIndex];
    quoteIndex = (quoteIndex + 1) % quotes.length;
}
setInterval(rotateQuotes, 4000); // Change every 4 seconds

// ===== Daily Health Tip =====
const tips = [
    "Drink at least 8 glasses of water today.",
    "Take a 30-minute walk to boost energy.",
    "Include more greens in your meals.",
    "Practice deep breathing for 5 minutes.",
    "Avoid processed sugar today for better health."
];

function showDailyTip() {
    const tipElement = document.getElementById('dailyTip');
    const today = new Date();
    const tipIndex = today.getDate() % tips.length;
    tipElement.textContent = tips[tipIndex];
}
showDailyTip();

// ===== Newsletter Subscription =====
const subscribeBtn = document.getElementById('subscribeBtn');
subscribeBtn.addEventListener('click', () => {
    const emailInput = document.getElementById('emailInput');
    const message = document.getElementById('message');
    const email = emailInput.value.trim();

    if(email) {
        localStorage.setItem('subscriberEmail', email);
        message.textContent = "Thanks for subscribing!";
        message.style.color = "lightgreen";
        emailInput.value = '';
    } else {
        message.textContent = "Please enter a valid email.";
        message.style.color = "red";
    }
});
