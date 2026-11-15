const display = document.getElementById("display");
const keys = document.getElementById("keys");

let current = "0";
let stored = null;
let pendingOperator = null;
let shouldResetDisplay = false;
let lastExpression = "";

function render() {
  display.value = current;
}

function formatNumber(value) {
  if (!Number.isFinite(value)) return "Error";
  const rounded = Number.parseFloat(value.toPrecision(11));
  return String(rounded);
}

function inputDigit(digit) {
  if (current === "Error" || shouldResetDisplay) {
    current = digit;
    shouldResetDisplay = false;
  } else {
    current = current === "0" ? digit : current + digit;
  }
  render();
}

function inputDecimal() {
  if (current === "Error" || shouldResetDisplay) {
    current = "0.";
    shouldResetDisplay = false;
  } else if (!current.includes(".")) {
    current += ".";
  }
  render();
}

function clearAll() {
  current = "0";
  stored = null;
  pendingOperator = null;
  shouldResetDisplay = false;
  lastExpression = "";
  render();
}

function backspace() {
  if (shouldResetDisplay || current === "Error") {
    current = "0";
    shouldResetDisplay = false;
  } else {
    current = current.length > 1 ? current.slice(0, -1) : "0";
    if (current === "-") current = "0";
  }
  render();
}

function toggleSign() {
  if (current !== "0" && current !== "Error") {
    current = current.startsWith("-") ? current.slice(1) : "-" + current;
  }
  render();
}

function percent() {
  const value = Number(current);
  current = formatNumber(value / 100);
  shouldResetDisplay = false;
  render();
}

function calculate(a, b, operator) {
  switch (operator) {
    case "+": return a + b;
    case "−": return a - b;
    case "×": return a * b;
    case "÷": return b === 0 ? NaN : a / b;
    default: return b;
  }
}

function chooseOperator(operator) {
  const value = Number(current);
  if (pendingOperator && !shouldResetDisplay) {
    const result = calculate(stored, value, pendingOperator);
    current = formatNumber(result);
    stored = result;
  } else {
    stored = value;
  }
  pendingOperator = operator;
  shouldResetDisplay = true;
  lastExpression = "";
  render();
}

function equals() {
  if (!pendingOperator || stored === null) return;
  const a = stored;
  const b = Number(current);
  const result = calculate(a, b, pendingOperator);
  lastExpression = `${a} ${pendingOperator} ${b}`;
  current = formatNumber(result);
  stored = null;
  pendingOperator = null;
  shouldResetDisplay = true;
  render();
}

function handleAction(action) {
  switch (action) {
    case "clear": clearAll(); break;
    case "backspace": backspace(); break;
    case "decimal": inputDecimal(); break;
    case "percent": percent(); break;
    case "sign": toggleSign(); break;
    case "equals": equals(); break;
  }
}

keys.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.number !== undefined) inputDigit(button.dataset.number);
  else if (button.dataset.operator) chooseOperator(button.dataset.operator);
  else if (button.dataset.action) handleAction(button.dataset.action);

  button.classList.add("pressed");
  window.setTimeout(() => button.classList.remove("pressed"), 120);
});

document.addEventListener("keydown", event => {
  if (/^[0-9]$/.test(event.key)) inputDigit(event.key);
  else if (event.key === ".") inputDecimal();
  else if (event.key === "Enter" || event.key === "=") { event.preventDefault(); equals(); }
  else if (event.key === "Backspace") backspace();
  else if (event.key === "Escape") clearAll();
  else if (event.key === "+") chooseOperator("+");
  else if (event.key === "-") chooseOperator("−");
  else if (event.key === "*") chooseOperator("×");
  else if (event.key === "/") { event.preventDefault(); chooseOperator("÷"); }
  else if (event.key === "%") percent();
});

render();
