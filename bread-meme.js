/* Isabela Teck's page 2 bread theme*/
// Set current year
document.getElementById("year").textContent = new Date().getFullYear();
// Recipe Popup 
function showBreadRecipe(type) {
  const card = document.getElementById("breadRecipeCard");
  const title = document.getElementById("breadRecipeTitle");
  const content = document.getElementById("breadRecipeContent");

  if (type === "conchas") {
    title.innerText = "Conchas";
    content.innerHTML = `
      <p>Conchas are a sweet bread topped with a crunchy sugar crust. Perfect with coffee!</p>
      <ul>
        <li>4 cups flour</li>
        <li>1/2 cup sugar</li>
        <li>2 tsp yeast</li>
        <li>1/2 cup butter</li>
        <li>1 egg</li>
      </ul>
    `;
  } else if (type === "bolillos") {
    title.innerText = "Bolillos";
    content.innerHTML = `
      <p>Bolillos are crusty Mexican rolls, great for sandwiches or molletes!</p>
      <ul>
        <li>3 cups flour</li>
        <li>2 tsp yeast</li>
        <li>1 tsp salt</li>
        <li>1 cup warm water</li>
      </ul>
    `;
  } else if (type === "tortillas") {
    title.innerText = "tortillas";
    content.innerHTML = `
      <p>Tortillas - an spoon for evry bite</p>
      <ul>
        <li>4 cups flour</li>
        <li>2 cup warm water</li>
        <li>2 tsp salt</li>
        <li>1/2 cup lard</li>
      </ul>
    `;
  }else if (type === "pan de los muertos") {
    title.innerText = "pan de los muertos";
    content.innerHTML = `
      <p>Pan de los muertos - the bread for the dead</p>
      <ul>
        <li>4 cups flour</li>
        <li>2 cup warm water</li>
        <li>2 tsp salt</li>
        <li>1/2 cup butter</li>
      </ul>
    `;
  }

  card.style.display = "block";
}

function closeBreadRecipe() {
  document.getElementById("breadRecipeCard").style.display = "none";
}
// Meme Movement
let moving = false;
let memeInterval;
const meme = document.getElementById("meme");

document.getElementById("startBtn").onclick = function () {
  if (!moving) {
    moving = true;
    memeInterval = setInterval(() => {
      let left = parseInt(window.getComputedStyle(meme).left) || 0;
      meme.style.left = (left + 5) + "px";

      // Reset when off-screen
      if (left > window.innerWidth - 150) {
        meme.style.left = "0px";
      }
    }, 50);
  }
};

document.getElementById("stopBtn").onclick = function () {
  moving = false;
  clearInterval(memeInterval);
};

