import { break_points } from "./breakpoints.js";

const menuContainerEl = document.getElementById("menu-container");
const menuListEl = document.getElementById("menu-list");
const menuButtonEl = document.getElementById("menu-icon");

updateMenuContainer();

menuButtonEl.addEventListener("click", () => {
  menuListEl.classList.toggle("hidden");
});

window.addEventListener("resize", updateMenuContainer);

function updateMenuContainer() {
  if (window.innerWidth < break_points.small) {
    menuListEl.style.top =
      menuContainerEl.getBoundingClientRect().bottom + "px";
    menuListEl.style.height =
      window.innerHeight -
      menuContainerEl.getBoundingClientRect().bottom +
      "px";
  } else {
    menuListEl.style.height = "auto";
  }
}
