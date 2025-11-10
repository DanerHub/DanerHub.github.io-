let poteter = 0;
let clickPower = 1;
let potetPlanter = 0;
let planterKostnad = 100;
let upgradeKostnad = 50;

const potatoButton = document.getElementById("potato");
const scoreDisplay = document.getElementById("score");
const upgradeButton = document.getElementById("upgrade");
const planterButton = document.getElementById("planter");

function oppdaterDisplay() {
  scoreDisplay.textContent = poteter;
  upgradeButton.textContent = `💪 Oppgradering (koster ${upgradeKostnad} poteter)`;
  planterButton.textContent = `🌱 Potetplanter: ${potetPlanter} (koster ${planterKostnad} poteter)`;
}

// Klikk på poteten for å samle
potatoButton.addEventListener("click", () => {
  poteter += clickPower;
  oppdaterDisplay();
});

// Oppgradering
upgradeButton.addEventListener("click", () => {
  if (poteter >= upgradeKostnad) {
    poteter -= upgradeKostnad;
    clickPower++;
    upgradeKostnad = Math.floor(upgradeKostnad * 1.5);
    oppdaterDisplay();
  } else {
    alert("Du trenger flere poteter!");
  }
});

// Kjøp potetplante
planterButton.addEventListener("click", () => {
  if (poteter >= planterKostnad) {
    poteter -= planterKostnad;
    potetPlanter++;
    planterKostnad = Math.floor(planterKostnad * 1.3);
    oppdaterDisplay();
  } else {
    alert("Ikke nok poteter!");
  }
});

// Auto-inntekt fra potetplanter
setInterval(() => {
  poteter += potetPlanter;
  oppdaterDisplay();
}, 1000);

// Startvisning
oppdaterDisplay();
