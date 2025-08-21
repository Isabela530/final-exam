/*Isabela Teck 
Shared JS for Drinks, Tacos, Hispanic Meals */

/* Current Year */
document.getElementById("year").textContent = new Date().getFullYear();
/* Music Controls */
const music = document.getElementById("backgroundMusic");
const playBtn = document.getElementById("playMusic");
const pauseBtn = document.getElementById("pauseMusic");

playBtn.addEventListener("click", () => {
    music.play();
});

pauseBtn.addEventListener("click", () => {
    music.pause();
});

/* Drinks Page: Age Validation */
document.getElementById("ageForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const ageInput = document.getElementById("drinkAge").value;
  const messageDiv = document.getElementById("drinkMessage");
  const card = document.getElementById("drinkRecipeCard");
  const title = document.getElementById("drinkRecipeTitle");
  const content = document.getElementById("drinkRecipeContent");
/*What if they are older then 21*/
  if (ageInput >= 21) {
    messageDiv.innerHTML = "Cheers! A perfect beverage for you🍸";
    title.innerText = "Margarita";
    content.innerHTML = `
      <img src="Margarita.jpg" alt="Margarita" style="width:30%;border-radius:10px;">
      <p>A refreshing tequila-based cocktail with lime and triple sec.</p>
      <ul>
        <li>2 oz tequila</li>
        <li>1 oz lime juice</li>
        <li>1 oz triple sec</li>
        <li>Salt for rim</li>
      </ul>
    `;
    /*If they are younger*/
    card.style.display = "block";
  } else {
    messageDiv.innerHTML = " Agua Fresca  for those who need an drink🥤";
    title.innerText = "Agua Fresca";
    content.innerHTML = `
      <img src="Agua Fresca-min.jpg" alt="Agua Fresca" style="width:20S%;border-radius:10px;">
      <p>A fruity Mexican drink made with blended fruit, water, and a touch of sugar.</p>
      <ul>
        <li>2 cups fruit (mango, watermelon, or cucumber)</li>
        <li>4 cups water</li>
        <li>2 tbsp sugar (optional)</li>
      </ul>
    `;
    card.style.display = "block";
  }
});

/* Close Recipe */
function closeDrinkRecipe() {
  document.getElementById("drinkRecipeCard").style.display = "none";
}

/*Tacos Page: Palindrome Checker */
function checkPalindrome(event) {
    event.preventDefault();
    const input = document.getElementById("palindromeInput").value;
    const messageDiv = document.getElementById("palindromeMessage");
    const cleaned = input.replace(/[^A-Za-z0-9]/g, "").toLowerCase();
    const reversed = cleaned.split("").reverse().join("");

    if (cleaned === reversed) {
        messageDiv.innerHTML = `You have crunch it! "${input}" is a palindrome!`;
    } else {
        messageDiv.innerHTML = `Oh no! The Taco Cat has won this round. "${input}" is not a palindrome.`;
    }
}

/* Hispanic Meals: Recipe Popups*/
function showMealRecipe(meal) {
    const card = document.getElementById("mealRecipeCard");
    const title = document.getElementById("mealRecipeTitle");
    const content = document.getElementById("mealRecipeContent");

    if (meal === "paella") {
        title.innerText = "Paella";
        content.innerHTML = `
            <p>A Spanish rice dish with saffron, seafood, and vegetables.</p>
            <ul>
                <li>1 1/2 cups rice</li>
                <li>2 cups chicken broth</li>
                <li>Seafood mix (shrimp, mussels, clams)</li>
                <li>Saffron threads</li>
            </ul>`;
    } else if (meal === "arepas") {
        title.innerText = "Arepas";
        content.innerHTML = `
            <p>Colombian and Venezuelan cornmeal cakes.</p>
            <ul>
                <li>2 cups cornmeal</li>
                <li>2 1/2 cups water</li>
                <li>1 tsp salt</li>
            </ul>`;
    } else if (meal === "ceviche") {
        title.innerText = "Ceviche";
        content.innerHTML = `
            <p>Fresh fish cured in lime juice with onions and cilantro.</p>
            <ul>
                <li>1 lb fresh fish</li>
                <li>Juice of 6 limes</li>
                <li>1 red onion, sliced</li>
                <li>Cilantro, chopped</li>
            </ul>`;
    } else if (meal === "arroz") {
        title.innerText = "Arroz con Pollo";
        content.innerHTML = `
            <p>Classic Latin rice with chicken, spices, and vegetables.</p>
            <ul>
                <li>2 cups rice</li>
                <li>1 lb chicken</li>
                <li>Vegetables and spices</li>
            </ul>`;
    } else if (meal === "tamales") {
        title.innerText = "Tamales";
        content.innerHTML = `
            <p>Masa dough filled with meats or vegetables, wrapped in corn husks and steamed.</p>
            <ul>
                <li>2 cups masa harina</li>
                <li>1 cup broth</li>
                <li>Filling (meat, veggies, or cheese)</li>
                <li>Corn husks</li>
            </ul>`;
    }

    card.style.display = "block";
}

function closeMealRecipe() {
    document.getElementById("mealRecipeCard").style.display = "none";
}

