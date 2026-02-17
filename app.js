// ===============================
// ORIGINAL DATA (DO NOT MODIFY)
// ===============================

const recipes = [
  { id: 1, name: "Pasta Alfredo", difficulty: "Easy", time: 25 },
  { id: 2, name: "Chicken Biryani", difficulty: "Hard", time: 60 },
  { id: 3, name: "Grilled Sandwich", difficulty: "Easy", time: 10 },
  { id: 4, name: "Paneer Butter Masala", difficulty: "Medium", time: 40 },
  { id: 5, name: "Omelette", difficulty: "Easy", time: 5 },
  { id: 6, name: "Pizza", difficulty: "Medium", time: 30 },
  { id: 7, name: "Fried Rice", difficulty: "Medium", time: 20 },
  { id: 8, name: "Chocolate Cake", difficulty: "Hard", time: 90 }
];


// ===============================
// STATE
// ===============================

let currentFilter = "ALL";
let currentSort = null;


// ===============================
// PURE FILTER FUNCTION
// ===============================

function filterRecipes(data, filterType) {
  if (filterType === "ALL") {
    return data;
  }

  if (filterType === "QUICK") {
    return data.filter(recipe => recipe.time < 30);
  }

  return data.filter(recipe => recipe.difficulty === filterType);
}


// ===============================
// PURE SORT FUNCTION
// ===============================

function sortRecipes(data, sortType) {
  const copiedData = [...data]; // avoid mutation

  if (sortType === "NAME") {
    return copiedData.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (sortType === "TIME") {
    return copiedData.sort((a, b) =>
      a.time - b.time
    );
  }

  return copiedData;
}


// ===============================
// CENTRAL UPDATE FUNCTION
// ===============================

function updateDisplay() {
  const filtered = filterRecipes(recipes, currentFilter);
  const sorted = sortRecipes(filtered, currentSort);
  renderRecipes(sorted);
}


// ===============================
// BUTTON HANDLERS
// ===============================

function setFilter(filterType) {
  currentFilter = filterType;
  updateDisplay();
}

function setSort(sortType) {
  currentSort = sortType;
  updateDisplay();
}


// ===============================
// RENDER FUNCTION
// ===============================

function renderRecipes(data) {
  const container = document.getElementById("recipeContainer");
  container.innerHTML = "";

  if (data.length === 0) {
    container.innerHTML = "<p>No recipes found.</p>";
    return;
  }

  data.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";

    card.innerHTML = `
      <h3>${recipe.name}</h3>
      <p><strong>Difficulty:</strong> ${recipe.difficulty}</p>
      <p><strong>Time:</strong> ${recipe.time} mins</p>
    `;

    container.appendChild(card);
  });
}


// ===============================
// INITIAL LOAD
// ===============================

document.addEventListener("DOMContentLoaded", updateDisplay);
