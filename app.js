const API = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
let chosenMeal = null;

async function findMeals() {
  const query = document.getElementById("foodInput").value.trim();
  if (!query) return alert("Type a dish name!");

  const res = await fetch(API + query);
  const data = await res.json();

  const grid = document.getElementById("mealGrid");
  grid.innerHTML = "";

  if (!data.meals) {
    grid.innerHTML = "<p>No dishes found.</p>";
    return;
  }

  data.meals.forEach(meal => {
    const tile = document.createElement("div");
    tile.className = "meal-card";
    tile.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <div class="meal-info">
        <h3>${meal.strMeal}</h3>
        <button onclick="showDetails(${meal.idMeal})">View</button>
      </div>
    `;
    grid.appendChild(tile);
  });
}

async function showDetails(id) {
  const res = await fetch("https://www.themealdb.com/api/json/v1/1/lookup.php?i=" + id);
  const data = await res.json();
  const meal = data.meals[0];
  chosenMeal = meal;

  document.getElementById("mealName").innerText = meal.strMeal;
  document.getElementById("mealImg").src = meal.strMealThumb;

  const list = document.getElementById("mealIngredients");
  list.innerHTML = "";
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      let li = document.createElement("li");
      li.innerText = `${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`;
      list.appendChild(li);
    }
  }

  document.getElementById("mealSteps").innerText = meal.strInstructions;
  document.getElementById("mealPopup").style.display = "flex";
}

function hidePopup() {
  document.getElementById("mealPopup").style.display = "none";
}

function addFavorite() {
  let favs = JSON.parse(localStorage.getItem("savedMeals")) || [];
  favs.push(chosenMeal);
  localStorage.setItem("savedMeals", JSON.stringify(favs));
  alert("Added to favorites!");
}
