(function () {

  // ==========================
  // DATA
  // ==========================

  const recipes = [
    {
      id: 1,
      title: "Pancakes",
      difficulty: "easy",
      time: 20,
      description: "Fluffy breakfast pancakes.",
      ingredients: ["Flour", "Milk", "Eggs"],
    },
    {
      id: 2,
      title: "Spaghetti",
      difficulty: "medium",
      time: 40,
      description: "Classic Italian pasta.",
      ingredients: ["Pasta", "Tomato", "Garlic"],
    },
    {
      id: 3,
      title: "Salad",
      difficulty: "easy",
      time: 10,
      description: "Healthy vegetable salad.",
      ingredients: ["Lettuce", "Tomato", "Cucumber"],
    }
  ];

  // ==========================
  // STATE
  // ==========================

  let currentFilter = "all";
  let currentSort = null;
  let searchQuery = "";
  let favorites = JSON.parse(localStorage.getItem("recipeFavorites")) || [];
  let debounceTimer;

  // ==========================
  // DOM
  // ==========================

  const container = document.getElementById("recipe-container");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const sortButtons = document.querySelectorAll("[data-sort]");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  const counter = document.getElementById("recipe-counter");

  // ==========================
  // RENDER
  // ==========================

  const createCard = (recipe) => {
    const isFav = favorites.includes(recipe.id);

    return `
      <div class="recipe-card">
        <span class="favorite-btn ${isFav ? "favorite" : ""}" 
              data-id="${recipe.id}">
          ❤
        </span>
        <h3>${recipe.title}</h3>
        <p>${recipe.description}</p>
        <p><strong>Time:</strong> ${recipe.time} mins</p>
        <p><strong>Difficulty:</strong> ${recipe.difficulty}</p>
      </div>
    `;
  };

  const render = (data) => {
    container.innerHTML = data.map(createCard).join("");
  };

  // ==========================
  // FILTERS
  // ==========================

  const applySearch = (data) => {
    const query = searchQuery.toLowerCase().trim();

    return data.filter(recipe => {
      const titleMatch = recipe.title.toLowerCase().includes(query);
      const ingredientMatch = recipe.ingredients.some(ing =>
        ing.toLowerCase().includes(query)
      );
      const descriptionMatch = recipe.description.toLowerCase().includes(query);

      return titleMatch || ingredientMatch || descriptionMatch;
    });
  };

  const applyFilter = (data) => {
    if (currentFilter === "favorites") {
      return data.filter(r => favorites.includes(r.id));
    }
    if (currentFilter === "all") return data;
    return data.filter(r => r.difficulty === currentFilter);
  };

  const applySort = (data) => {
    if (!currentSort) return data;

    const sorted = [...data];

    if (currentSort === "time") {
      sorted.sort((a, b) => a.time - b.time);
    }

    if (currentSort === "name") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }

    return sorted;
  };

  const updateCounter = (visible) => {
    counter.textContent = `Showing ${visible} of ${recipes.length} recipes`;
  };

  const updateDisplay = () => {
    let updated = applySearch(recipes);
    updated = applyFilter(updated);
    updated = applySort(updated);

    updateCounter(updated.length);
    render(updated);
  };

  // ==========================
  // FAVORITES
  // ==========================

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      favorites = favorites.filter(f => f !== id);
    } else {
      favorites.push(id);
    }

    localStorage.setItem("recipeFavorites", JSON.stringify(favorites));
    updateDisplay();
  };

  // ==========================
  // EVENTS
  // ==========================

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      document.querySelector(".active")?.classList.remove("active");
      btn.classList.add("active");
      updateDisplay();
    });
  });

  sortButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      currentSort = btn.dataset.sort;
      updateDisplay();
    });
  });

  searchInput.addEventListener("input", () => {
    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
      searchQuery = searchInput.value;
      clearSearchBtn.classList.toggle("hidden", !searchQuery);
      updateDisplay();
    }, 300);
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.classList.add("hidden");
    updateDisplay();
  });

  container.addEventListener("click", (e) => {
    if (e.target.classList.contains("favorite-btn")) {
      const id = Number(e.target.dataset.id);
      toggleFavorite(id);
    }
  });

  // ==========================
  // INIT
  // ==========================

  const init = () => {
    console.log("RecipeJS Part 4 Initialized 🚀");
    updateDisplay();
  };

  init();

})();
