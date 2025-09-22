// ===== Hamburger Menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});


// ===== Contact Form Submission =====
document.getElementById("contact-form")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("message").value.trim();
  const confirmation = document.getElementById("confirmation");

  // Basic validation
  if (!name || !email || !msg) {
    confirmation.textContent = "Please fill in all fields.";
    confirmation.style.color = "red";
    return;
  }

  // Store multiple feedbacks
  const feedbacks = JSON.parse(localStorage.getItem("feedbacks") || "[]");
  feedbacks.push({
    name,
    email,
    msg,
    date: new Date().toLocaleString()
  });
  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

  // Show confirmation message
  confirmation.textContent = "Thank you for your feedback!";
  confirmation.style.color = "#2e7d32";

  // Clear the form
  this.reset();
});

// ===== FAQ Accordion =====
document.querySelectorAll(".faq-question").forEach(question => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling;
    answer.classList.toggle("active");

    // Optional: close other answers for accordion effect
    document.querySelectorAll(".faq-answer").forEach(ans => {
      if (ans !== answer) ans.classList.remove("active");
    });
  });
});
