// Set current year
document.getElementById("year").textContent = new Date().getFullYear();

// Show recipe card
function showRecipe(type) {
    const recipeCard = document.getElementById("recipeCard");
    const titleElem = document.getElementById("recipeTitle");
    const contentElem = document.getElementById("recipeContent");
// the recipe for dessert
    const recipes = {
        flan: {
            title: "Caramel Flan",
            text: `<ul>
                    <li>1 cup sugar</li>
                    <li>3 eggs</li>
                    <li>1 can sweetened condensed milk</li>
                    <li>1 can evaporated milk</li>
                    <li>1 tbsp vanilla</li>
                   </ul>
                   <ol>
                    <li>Caramelize sugar in pan.</li>
                    <li>Blend eggs and milks.</li>
                    <li>Pour over caramel, bake 50min at 350°F.</li>
                   </ol>`
        },
        churros: {
            title: "Classic Churros",
            text: `<ul>
                    <li>1 cup water</li>
                    <li>2 ½ tbsp sugar</li>
                    <li>½ tsp salt</li>
                    <li>2 tbsp vegetable oil</li>
                    <li>1 cup flour</li>
                    <li>Oil for frying</li>
                    <li>Cinnamon sugar</li>
                   </ul>
                   <ol>
                    <li>Boil water, sugar, salt, oil.</li>
                    <li>Stir in flour.</li>
                    <li>Pipe dough into hot oil.</li>
                    <li>Roll in cinnamon sugar.</li>
                   </ol>`
        },
        tres: {
            title: "Tres Leches Cake",
            text: `<ul>
                    <li>1 cup flour</li>
                    <li>1 ½ tsp baking powder</li>
                    <li>5 eggs</li>
                    <li>1 cup sugar</li>
                    <li>Milk mixture</li>
                   </ul>
                   <ol>
                    <li>Bake sponge cake.</li>
                    <li>Poke holes and soak with milk mixture.</li>
                    <li>Top with whipped cream.</li>
                   </ol>`
        }
    };

    titleElem.textContent = recipes[type].title;
    contentElem.innerHTML = recipes[type].text;
    recipeCard.style.display = "block";
}

// Close recipe card
function closeRecipe() {
    document.getElementById("recipeCard").style.display = "none";
}

// Churros guessing game
function handleGuessSubmit(event) {
    event.preventDefault();
    const guess = parseInt(document.getElementById("guess").value);
    const randomNumber = Math.floor(Math.random() * 10) + 1;
    const message = document.getElementById("guessMessage");

    if (guess === randomNumber) {
        message.innerHTML = `<span style="color:green;">🎉 Congraugation you bet the wolf! You win a churro!</span>`;
    } else {
        message.innerHTML = `<span style="color:red;">❌ Oh, No! The wolf had ${randomNumber} churros.Better luck next time</span>`;
    }
}

