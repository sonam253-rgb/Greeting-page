const form = document.querySelector("form");
const nameInput = document.getElementById("name");
const greeting = document.querySelector(".title h4");

form.addEventListener("submit", function (e) {
  e.preventDefault(); 

  const name = nameInput.value.trim();
  if (name) {
    greeting.textContent = `Hello, ${name}`; 
  } else {
    greeting.textContent = "Hello"; 
  }

  nameInput.value = ""; 
});

// for box color
const boxes = document.querySelectorAll(".box");
    boxes.forEach(box => {
      box.addEventListener("click", () => {
        const color = box.textContent.trim().toLowerCase();
        box.style.backgroundColor = color;
        box.style.color = "#fff";
      });
    });