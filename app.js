const hamBtn = document.getElementById("hamburger");
const menu = document.getElementById("menu");
const closeBtn = document.getElementById("close-btn");
const cartButtons = document.querySelectorAll(".add-to-cart");
const modal = document.getElementById("modal");
const continueShoppingBtn = document.getElementById("continue-shopping");
const closeModalBtn = document.getElementById("close-modal");
const body = document.getElementById("body");

hamBtn.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});
closeBtn.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});

cartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modal.classList.remove("hidden");
    body.style.overflow  = "hidden"
  });
});

closeModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
  body.style.overflow = "auto"
});
continueShoppingBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
  body.style.overflow = "auto"
});
