const clouds = document.querySelectorAll(".hole");
const scoreBoard = document.querySelector(".score");
const head = document.querySelectorAll(".head");
const levels = document.querySelectorAll("#demo1, #demo2, #demo3");
const menuButton = document.getElementById("menu");
let lastcloud;

let timeUp = true;
let score = 0;
let headTimer; // apparition en cours
let gameTimer; // durée de la partie

function randomTime(min, max) {
  return Math.round(Math.random() * (max - min) + min);
}

function randomCloud(clouds) {
  const selectcloud = clouds[Math.floor(Math.random() * clouds.length)];
  if (selectcloud === lastcloud) return randomCloud(clouds);
  lastcloud = selectcloud;
  return selectcloud;
}

// Une tête apparaît pendant un temps compris entre min et max (en millisecondes)
function showHead(min, max) {
  const cloud = randomCloud(clouds);
  cloud.classList.add("up");
  cloud.dataset.touchable = "oui"; // cette tête peut rapporter un point
  headTimer = setTimeout(() => {
    cloud.classList.remove("up");
    if (!timeUp) showHead(min, max);
  }, randomTime(min, max));
}

function playerscore(event) {
  const cloud = this.parentNode;
  // vrais clics seulement, un point par apparition (même si la tête redescend)
  if (!event.isTrusted || timeUp || cloud.dataset.touchable !== "oui") return;
  cloud.dataset.touchable = "non";
  score++;
  cloud.classList.remove("up");
  scoreBoard.textContent = score;
}
head.forEach(head => head.addEventListener("pointerdown", playerscore));

function showLevels(visible) {
  levels.forEach(level => level.style.display = visible ? "" : "none");
  menuButton.style.display = visible ? "none" : "";
}

function stopGame() {
  timeUp = true;
  clearTimeout(headTimer);
  clearTimeout(gameTimer);
  clouds.forEach(cloud => cloud.classList.remove("up"));
}

function startGame(min, max) {
  stopGame();
  showLevels(false);
  timeUp = false;
  score = 0;
  scoreBoard.textContent = 0;
  showHead(min, max);

  gameTimer = setTimeout(() => {
    stopGame();
    scoreBoard.textContent = `End ! Score : ${score}`;
    showLevels(true); // on peut rejouer ou changer de niveau
  }, 10000);
}

function startGame1() { startGame(600, 1000); }
function startGame2() { startGame(400, 800); }
function startGame3() { startGame(200, 400); }

// Bouton "Menu" : arrête la partie et revient au choix du niveau
menuButton.addEventListener("click", () => {
  stopGame();
  scoreBoard.textContent = 0;
  showLevels(true);
});

// Effet machine à écrire sur les noms des niveaux
const speed = 80; // millisecondes entre deux lettres

function typeWriter(id, text, position = 0) {
  if (position < text.length) {
    document.getElementById(id).textContent += text.charAt(position);
    setTimeout(typeWriter, speed, id, text, position + 1);
  }
}

// Un clic sur Morty affiche les niveaux (une seule fois)
document.getElementById("morty-play").addEventListener("click", function() {
  typeWriter("demo1", "novice");
  typeWriter("demo2", "intermediate");
  typeWriter("demo3", "expert");
}, { once: true });
