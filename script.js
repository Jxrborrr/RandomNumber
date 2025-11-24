let numbers = [];

function generate() {
  const n = parseInt(document.getElementById("countInput").value, 10);
  if (isNaN(n) || n <= 0) {
    alert("Please enter a number greater than 0.");
    return;
  }

  numbers = [];
  for (let i = 0; i < n; i++) {
    numbers.push(Math.floor(Math.random() * 101)); // 0–100
  }

  document.getElementById("numbersBox").textContent = numbers.join(", ");
  document.getElementById("statsBox").textContent = "-";
  document.getElementById("searchBox").textContent = "-";
}

function analyze() {
  if (numbers.length === 0) {
    alert("Please generate numbers first.");
    return;
  }

  let min = numbers[0],
      max = numbers[0],
      sum = 0,
      even = 0,
      odd = 0;

  for (const x of numbers) {
    if (x < min) min = x;
    if (x > max) max = x;
    sum += x;
    if (x % 2 === 0) even++;
    else odd++;
  }

  const avg = sum / numbers.length;

  document.getElementById("statsBox").textContent =
    "Min: " + min +
    "\nMax: " + max +
    "\nSum: " + sum +
    "\nAverage: " + avg.toFixed(2) +
    "\nEven count: " + even +
    "\nOdd count: " + odd;
}

function searchValue() {
  if (numbers.length === 0) {
    alert("Please generate numbers first.");
    return;
  }

  const target = parseInt(document.getElementById("searchInput").value, 10);
  if (isNaN(target)) {
    alert("Please enter a value to search.");
    return;
  }

  let index = -1;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === target) {
      index = i;
      break;
    }
  }

  if (index === -1) {
    document.getElementById("searchBox").textContent =
      "Value " + target + " not found.";
  } else {
    document.getElementById("searchBox").textContent =
      "Value " + target + " found at index " + index + ".";
  }
}
