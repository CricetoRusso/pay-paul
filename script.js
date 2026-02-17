// Screens
const screens = {
  1: document.getElementById("screen-1"),
  2: document.getElementById("screen-2"),
  3: document.getElementById("screen-3"),
  4: document.getElementById("screen-4"),
};

function showScreen(n) {
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screens[n].classList.add("active");
}

// State
let selectedCard = null;
let amountValue = 0;

// SCREEN 1
document.getElementById("startBtn").addEventListener("click", () => {
  showScreen(2);
});

// SCREEN 2
const cardsContainer = document.getElementById("cards");

cardsContainer.addEventListener("click", (e) => {
  const card = e.target.closest(".pp-card-item");
  if (!card) return;

  document
    .querySelectorAll(".pp-card-item")
    .forEach((c) => c.classList.remove("selected"));

  card.classList.add("selected");
  selectedCard = card.getAttribute("data-name");
});

document.getElementById("toAmountBtn").addEventListener("click", () => {
  if (!selectedCard) {
    alert("Please select a card to continue.");
    return;
  }
  showScreen(3);
});

// SCREEN 3
document.getElementById("payBtn").addEventListener("click", () => {
  const raw = document.getElementById("amount").value.replace(",", ".");
  const val = parseFloat(raw);

  if (isNaN(val) || val < 0) {
    alert("Please enter a valid amount.");
    return;
  }

  amountValue = val;
  updateSummary();
  showScreen(4);
});

// SCREEN 4
function updateSummary() {
  const summary = document.getElementById("summaryText");

  if (amountValue === 0) {
    summary.textContent = `You selected the "${selectedCard}" card.`;
  } else {
    summary.textContent = `You used the "${selectedCard}" card and sent €${amountValue.toFixed(
      2
    )}.`;
  }
}

document.getElementById("restartBtn").addEventListener("click", () => {
  selectedCard = null;
  amountValue = 0;
  document
    .querySelectorAll(".pp-card-item")
    .forEach((c) => c.classList.remove("selected"));
  document.getElementById("amount").value = "";
  showScreen(1);
});

// Start
showScreen(1);