/* global document */

const passengerCountEl = document.getElementById("passengerCount");
const btnIn = document.getElementById("btnIn");
const btnOut = document.getElementById("btnOut");
const hintEl = document.getElementById("hint");

let passengerCount = 0;

function updateUI() {
  passengerCountEl.textContent = String(passengerCount);
}

function popCounter() {
  passengerCountEl.classList.remove("pop");
  // Force reflow so the animation reliably restarts.
  void passengerCountEl.offsetHeight;
  passengerCountEl.classList.add("pop");
}

function setHint(text) {
  hintEl.textContent = text;
}

function shake(el) {
  el.classList.remove("shake");
  void el.offsetHeight;
  el.classList.add("shake");
}

btnIn.addEventListener("click", () => {
  passengerCount += 1;
  updateUI();
  popCounter();
  setHint("Someone just walked in.");
});

btnOut.addEventListener("click", () => {
  if (passengerCount === 0) {
    setHint("Can't go below 0.");
    shake(btnOut);
    return;
  }

  passengerCount -= 1;
  updateUI();
  popCounter();
  setHint("Someone just walked out.");
});

// Keyboard support (optional but handy): I = in, O = out.
document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "i") btnIn.click();
  if (e.key.toLowerCase() === "o") btnOut.click();
});

updateUI();
