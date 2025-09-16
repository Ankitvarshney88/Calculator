const display = document.getElementById("display");

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

// Optional: Keyboard support
document.addEventListener("keydown", (event) => {
  const allowedKeys = "0123456789+-*/.=EnterBackspaceEscape";

  if (!allowedKeys.includes(event.key)) return;

  if (event.key === "Enter") {
    calculate();
  } else if (event.key === "Escape") {
    clearDisplay();
  } else if (event.key === "Backspace") {
    deleteLast();
  } else if (event.key === "=") {
    calculate();
  } else {
    append(event.key);
  }
});
