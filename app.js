const RecipeApp = (function () {

  let recipes = [
    {
      id: 1,
      title: "Pasta",
      category: "Italian",
      rating: 4.5,
      ingredients: ["200g Pasta", "2 Tomatoes", "Salt", "Olive Oil"],
      steps: [
        "Boil water",
        {
          step: "Cook pasta",
          substeps: [
            "Add pasta to boiling water",
            "Cook for 8-10 minutes",
            "Drain water"
          ]
        },
        "Prepare sauce",
        "Mix pasta with sauce"
      ]
    },
    {
      id: 2,
      title: "Sandwich",
      category: "Snack",
      rating: 4.2,
      ingredients: ["Bread", "Butter", "Vegetables", "Cheese"],
      steps: [
        "Take two bread slices",
        {
          step: "Add fillings",
          substeps: [
            "Spread butter",
            "Add vegetables",
            {
              step: "Add cheese layer",
              substeps: [
                "Place cheese slice",
                "Sprinkle herbs"
              ]
            }
          ]
        },
        "Close sandwich and serve"
      ]
    },
    {
      id: 3,
      title: "Salad",
      category: "Healthy",
      rating: 4.0,
      ingredients: ["Lettuce", "Tomatoes", "Cucumber", "Dressing"],
      steps: [
        "Chop vegetables",
        "Mix all vegetables in a bowl",
        "Add dressing and toss"
      ]
    }
  ];

  // Recursive function to render nested steps
  function renderSteps(steps) {
    const ul = document.createElement("ul");
    steps.forEach(step => {
      const li = document.createElement("li");
      if (typeof step === "string") {
        li.textContent = step;
      } else {
        li.textContent = step.step;
        if (step.substeps) {
          li.appendChild(renderSteps(step.substeps)); // recursion
        }
      }
      ul.appendChild(li);
    });
    return ul;
  }

  function renderIngredients(ingredients) {
    const ul = document.createElement("ul");
    ingredients.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });
    return ul;
  }

  function renderRecipes(data) {
    const container = document.getElementById("recipe-container");
    container.innerHTML = "";

    data.forEach(recipe => {
      const card = document.createElement("div");
      card.classList.add("recipe-card");

      card.innerHTML = `
        <h3>${recipe.title}</h3>
        <button class="toggle-steps" data-id="${recipe.id}">Show Steps</button>
        <button class="toggle-ingredients" data-id="${recipe.id}">Show Ingredients</button>
        <div class="steps hidden" id="steps-${recipe.id}"></div>
        <div class="ingredients hidden" id="ingredients-${recipe.id}"></div>
      `;

      container.appendChild(card);
    });
  }

  function addEventListeners() {
    document.getElementById("recipe-container")
      .addEventListener("click", function (e) {
        const id = e.target.dataset.id;
        if (!id) return;

        const recipe = recipes.find(r => r.id == id);

        if (e.target.classList.contains("toggle-steps")) {
          const stepsDiv = document.getElementById(`steps-${id}`);
          stepsDiv.innerHTML = "";
          stepsDiv.appendChild(renderSteps(recipe.steps));
          stepsDiv.classList.toggle("hidden");
          e.target.textContent = stepsDiv.classList.contains("hidden") ? "Show Steps" : "Hide Steps";
        }

        if (e.target.classList.contains("toggle-ingredients")) {
          const ingDiv = document.getElementById(`ingredients-${id}`);
          ingDiv.innerHTML = "";
          ingDiv.appendChild(renderIngredients(recipe.ingredients));
          ingDiv.classList.toggle("hidden");
          e.target.textContent = ingDiv.classList.contains("hidden") ? "Show Ingredients" : "Hide Ingredients";
        }
      });
  }

  function init(data) {
    recipes = data;
    renderRecipes(recipes);
    addEventListeners();
  }

  return {
    init
  };

})();

// Initialize app
RecipeApp.init([
  {
    id: 1,
    title: "Pasta",
    category: "Italian",
    rating: 4.5,
    ingredients: ["200g Pasta", "2 Tomatoes", "Salt", "Olive Oil"],
    steps: [
      "Boil water",
      {
        step: "Cook pasta",
        substeps: [
          "Add pasta to boiling water",
          "Cook for 8-10 minutes",
          "Drain water"
        ]
      },
      "Prepare sauce",
      "Mix pasta with sauce"
    ]
  },
  {
    id: 2,
    title: "Sandwich",
    category: "Snack",
    rating: 4.2,
    ingredients: ["Bread", "Butter", "Vegetables", "Cheese"],
    steps: [
      "Take two bread slices",
      {
        step: "Add fillings",
        substeps: [
          "Spread butter",
          "Add vegetables",
          {
            step: "Add cheese layer",
            substeps: [
              "Place cheese slice",
              "Sprinkle herbs"
            ]
          }
        ]
      },
      "Close sandwich and serve"
    ]
  },
  {
    id: 3,
    title: "Salad",
    category: "Healthy",
    rating: 4.0,
    ingredients: ["Lettuce", "Tomatoes", "Cucumber", "Dressing"],
    steps: [
      "Chop vegetables",
      "Mix all vegetables in a bowl",
      "Add dressing and toss"
    ]
  }
]);

