// ===== Hamburger Menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});


// Sample recipe data (you can add more)
const recipes = [
   {
    id: 1,
    name: "Kiribath (Milk Rice)",
    category: "breakfast",
    img: "images/Kiribath.jpg",
    description: "Traditional Sri Lankan milk rice cooked with coconut milk.",
    ingredients: ["1 cup white/red rice", "1 cup thick coconut milk", "2 cups water", "1/2 tsp salt"],
    steps: ["Wash and boil rice until soft", "Add coconut milk and salt", "Cook until creamy", "Flatten and cut into diamond shapes"],
    nutrition: { calories: 320, protein: "5g", carbs: "55g", fat: "12g" }
  },
  {
    id: 2,
    name: "Avocado Toast",
    category: "breakfast",
    img: "images/avacado_toast.jpg",
    description: "A quick and healthy breakfast.",
    ingredients: ["2 slices bread", "1 avocado", "Salt", "Pepper"],
    steps: ["Toast bread", "Mash avocado", "Spread avocado on toast", "Season with salt and pepper"],
    nutrition: { calories: 250, protein: "6g", carbs: "22g", fat: "15g" }
  },
  {
    id: 3,
    name: "Grilled Chicken Salad",
    category: "lunch",
    img: "images/Grilled chicken salad.jpg",
    description: "A protein-packed light meal.",
    ingredients: ["1 chicken breast", "Lettuce", "Tomatoes", "Cucumber", "Olive oil"],
    steps: ["Grill chicken", "Chop veggies", "Mix all together", "Drizzle olive oil"],
    nutrition: { calories: 350, protein: "30g", carbs: "10g", fat: "18g" }
  },
  {
    id: 4,
    name: "Sweet Potato Fries",
    category: "snack",
    img: "images/sweet_potato_fries.jpg",
    description: "Crispy oven-baked fries with spices.",
    ingredients: ["2 sweet potatoes", "Olive oil", "Paprika", "Salt", "Pepper"],
    steps: ["Cut sweet potatoes into fries", "Toss with oil and spices", "Bake at 220°C for 25 mins"],
    nutrition: { calories: 220, protein: "3g", carbs: "45g", fat: "6g" }
  },
  {
    id: 5,
    name: "Berry Smoothie Bowl",
    category: "snack",
    img: "images/berry_smoothie_bowl.jpg",
    description: "A colorful smoothie bowl with fresh toppings.",
    ingredients: ["1 cup frozen berries", "1 banana", "1/2 cup yogurt", "Granola", "Coconut flakes"],
    steps: ["Blend berries, banana, and yogurt", "Pour into a bowl", "Top with granola and coconut"],
    nutrition: { calories: 300, protein: "10g", carbs: "50g", fat: "7g" }
  },
  {
    id: 6,
    name: "Chia Pudding",
    category: "breakfast",
    img: "images/chia_pudding.jpg",
    description: "A creamy pudding made with chia seeds and almond milk.",
    ingredients: ["3 tbsp chia seeds", "1 cup almond milk", "1 tsp honey", "Berries for topping"],
    steps: ["Mix chia, milk, and honey", "Refrigerate overnight", "Top with berries before serving"],
    nutrition: { calories: 200, protein: "6g", carbs: "20g", fat: "10g" }
  },
   {
    id: 7,
    name: "Mediterranean Wrap",
    category: "lunch",
    img: "images/M_Wrap.jpg",
    description: "A whole-grain wrap stuffed with hummus and veggies.",
    ingredients: ["1 whole wheat wrap", "Hummus", "Cucumber", "Tomatoes", "Olives", "Spinach"],
    steps: ["Spread hummus on wrap", "Add veggies", "Roll tightly and slice"],
    nutrition: { calories: 320, protein: "9g", carbs: "45g", fat: "12g" }
  },
    {
    id: 8,
    name: "Sri Lankan Gotu Kola Sambol",
    category: "salad",
    img: "images/Gotukola_sambol.jpg",
    description: "A refreshing herbal sambol with gotu kola leaves, coconut, and lime.",
    ingredients: ["1 bunch gotu kola (pennywort)", "2 tbsp grated coconut", "1 onion (finely sliced)", "1 green chili", "Juice of 1 lime", "Salt"],
    steps: ["Wash and finely chop gotu kola", "Mix with coconut, onion, chili, and salt", "Squeeze lime juice before serving"],
    nutrition: { calories: 120, protein: "4g", carbs: "8g", fat: "6g" }
  },
    {
    id: 9,
    name: "Zucchini Noodles with Pesto",
    category: "dinner",
    img: "images/Z_noodle.jpg",
    description: "A low-carb alternative to pasta with fresh pesto.",
    ingredients: ["2 zucchinis", "1/4 cup pesto", "Cherry tomatoes", "Parmesan (optional)"],
    steps: ["Spiralize zucchini", "Sauté noodles for 2 mins", "Mix with pesto and tomatoes"],
    nutrition: { calories: 260, protein: "9g", carbs: "18g", fat: "18g" }
  },
  {
  id: 35,
  name: "Tandoori Chicken",
  category: "dinner",
  img: "images/tandoori-chicken.jpg",
  description: "A healthier oven-baked version of the classic Indian tandoori chicken.",
  ingredients: [
    "500g chicken (with or without bone)",
    "1/2 cup yogurt",
    "1 tbsp lemon juice",
    "1 tsp ginger-garlic paste",
    "1 tsp turmeric",
    "1 tsp chili powder",
    "1 tsp garam masala",
    "1 tsp cumin powder",
    "Salt to taste"
  ],
  steps: [
    "Marinate chicken in yogurt, lemon juice, and spices for 2+ hours",
    "Preheat oven to 200°C",
    "Place chicken on baking tray and bake 25–30 mins",
    "Broil for 5 mins for smoky effect",
    "Serve hot with lemon wedges and salad"
  ],
  nutrition: { calories: 360, protein: "40g", carbs: "6g", fat: "18g" }
}




];

// DOM elements
const recipeContainer = document.getElementById("recipe-container");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category-filter");
const modal = document.getElementById("recipe-modal");
const closeBtn = document.querySelector(".close");

// Render recipes
function renderRecipes(filterText = "", filterCategory = "all") {
  recipeContainer.innerHTML = "";
  const filtered = recipes.filter(r => {
    const matchesText = r.name.toLowerCase().includes(filterText.toLowerCase());
    const matchesCategory = filterCategory === "all" || r.category === filterCategory;
    return matchesText && matchesCategory;
  });

  filtered.forEach(r => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${r.img}" alt="${r.name}">
      <div class="card-body">
        <h3>${r.name}</h3>
        <p>${r.description}</p>
        <button onclick="openModal(${r.id})">View Recipe</button>
      </div>
    `;
    recipeContainer.appendChild(card);
  });
}

// Open modal
function openModal(id) {
  const recipe = recipes.find(r => r.id === id);
  document.getElementById("modal-title").textContent = recipe.name;
  document.getElementById("modal-img").src = recipe.img;

  const ingredientsList = document.getElementById("modal-ingredients");
  ingredientsList.innerHTML = recipe.ingredients.map(i => `<li>${i}</li>`).join("");

  const stepsList = document.getElementById("modal-steps");
  stepsList.innerHTML = recipe.steps.map(s => `<li>${s}</li>`).join("");

  const nutritionTable = document.getElementById("modal-nutrition");
  nutritionTable.innerHTML = `
    <tr><th>Calories</th><th>Protein</th><th>Carbs</th><th>Fat</th></tr>
    <tr>
      <td>${recipe.nutrition.calories}</td>
      <td>${recipe.nutrition.protein}</td>
      <td>${recipe.nutrition.carbs}</td>
      <td>${recipe.nutrition.fat}</td>
    </tr>
  `;

  modal.style.display = "block";
  document.body.classList.add('model-open')
}

// Close modal
closeBtn.onclick = () => modal.style.display = "none";
document.body.classList.remove('model-open');
window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };

// Search & filter events
searchInput.addEventListener("input", () => renderRecipes(searchInput.value, categoryFilter.value));
categoryFilter.addEventListener("change", () => renderRecipes(searchInput.value, categoryFilter.value));

// Initial load
renderRecipes();
