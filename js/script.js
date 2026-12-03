// 1. DOM ELEMENTS
const colorList = document.querySelector("#color-list");

// 2. DATA
const colors = ["Red", "Green", "Blue"];

// 4. STARTUP
for (const color of colors) {
  const li = document.createElement("li");
  li.textContent = color;
  colorList.append(li);
}