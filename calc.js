"use strict";
const numberButtons = document.querySelectorAll(".button-number");
const display = document.querySelector(".displays");

numberButtons.forEach((button) => {
  button.addEventListener("click", function () {
    appendValue(button.value);
    // console.log(button);
  });
});

function appendValue(value) {
  display.value += value;
}

// console.log(numberButtons);
// console.log(display);
const acBtn = document.querySelector(".ac-btn");
const deBtn = document.querySelector(".de-btn");
const dotBtn = document.querySelector(".dot-btn");
const divideBtn = document.querySelector(".divide-btn");

// Add event listeners
acBtn.addEventListener("click", () => {
  display.value = "";
});

deBtn.addEventListener("click", () => {
  display.value = display.value.slice(0, -1);
});

dotBtn.addEventListener("click", () => {
  display.value += ".";
});

divideBtn.addEventListener("click", () => {
  display.value += "/";
});

const equalBtn = document.querySelector(".equal");

// Add event listener
equalBtn.addEventListener("click", () => {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
});

/*

"use strict";
const numberButtons = document.querySelectorAll(".button-number");
const display = document.querySelector(".displays");
let calculationPerformed = false;

numberButtons.forEach((button) => {
  button.addEventListener("click", function () {
    if (calculationPerformed) {
      display.value = "";
      calculationPerformed = false;
    }
    appendValue(button.value);
  });
});

function appendValue(value) {
  display.value += value;
}

const acBtn = document.querySelector(".ac-btn");
const deBtn = document.querySelector(".de-btn");
const dotBtn = document.querySelector(".dot-btn");
const divideBtn = document.querySelector(".divide-btn");
const multiplyBtn = document.querySelector(".multiply-btn");
const subtractBtn = document.querySelector(".subtract-btn");
const addBtn = document.querySelector(".add-btn");

// Add event listeners
acBtn.addEventListener("click", () => {
  display.value = "";
  calculationPerformed = false;
});

deBtn.addEventListener("click", () => {
  display.value = display.value.slice(0, -1);
});

function handleOperatorClick(operator) {
  if (
    ["+", "-", "*", "/"].includes(display.value.slice(-1)) &&
    ["+", "-", "*", "/"].includes(operator)
  ) {
    display.value = display.value.slice(0, -1) + operator;
  } else if (display.value.includes(".") && operator === ".") {
    // do nothing
  } else {
    display.value += operator;
  }
}

divideBtn.addEventListener("click", () => handleOperatorClick("/"));
multiplyBtn.addEventListener("click", () => handleOperatorClick("*"));
subtractBtn.addEventListener("click", () => handleOperatorClick("-"));
addBtn.addEventListener("click", () => handleOperatorClick("+"));
dotBtn.addEventListener("click", () => handleOperatorClick("."));

const equalBtn = document.querySelector(".equal");

// Add event listener
equalBtn.addEventListener("click", () => {
  try {
    display.value = eval(display.value);
    calculationPerformed = true;
  } catch (error) {
    display.value = "Error";
  }
});
*/
