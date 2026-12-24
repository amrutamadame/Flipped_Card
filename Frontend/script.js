const grid = document.querySelector(".grid");

/*let score = 0;
const winMessage = document.querySelector(".win-message");
const timerDisplay = document.querySelector(".timer");*/

const items = ["🍎", "🍌", "🍇", "🍉", "🍓", "🍒", "🍍", "🥝"];

const cardDeck = [...items, ...items]; //twice the card

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [array[i], array[randomIndex]] = [array[randomIndex], array[i]];
  }
  return array;
}

function displayGrid() {
  const gridContainer = document.getElementById("cardGrid");
  const shuffleCards = shuffle(cardDeck);

  shuffleCards.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const cardInner = document.createElement("div");
    cardInner.classList.add("card-inner");

    const cardFront = document.createElement("div");
    cardFront.classList.add("card-front");
    cardFront.textContent = "?";

    const cardBack = document.createElement("div");
    cardBack.classList.add("card-back");
    cardBack.textContent = item;

    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);
    card.appendChild(cardInner);

    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
    });

    gridContainer.appendChild(card);
  });
}

displayGrid();
