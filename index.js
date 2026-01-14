let counter = 0;

const valueEl = document.getElementById("value");
const plusBtn = document.getElementById("plus");
const minusBtn = document.getElementById("minus");
const resetBtn = document.getElementById("reset");

function updateCounter() {
  valueEl.textContent = counter;

  if (counter === 0) {
    valueEl.style.color = "#9e9e9e";
  } else if (counter > 0) {
    valueEl.style.color = "#7CFF00";
  } else {
    valueEl.style.color = "#FF3B3B";
  }
}

plusBtn.addEventListener("click", () => {
  counter++;
  updateCounter();
});

minusBtn.addEventListener("click", () => {
  counter--;
  updateCounter();
});

resetBtn.addEventListener("click", () => {
  counter = 0;
  updateCounter();
});
