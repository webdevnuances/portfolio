const menuContainerEl = document.getElementById("menu-container");
const menuListEl = document.getElementById("menu-list");
const menuButtonEl = document.getElementById("menu-icon");

// updateMobileMenuDimensions();

menuButtonEl.addEventListener("click", () => {
	menuListEl.classList.toggle("hidden");
});
// document.addEventListener("scroll", updateMobileMenuDimensions);

// function updateMobileMenuDimensions() {
// 	menuListEl.style.top = menuContainerEl.getBoundingClientRect().bottom + "px";
// 	menuListEl.style.height =
// 		window.innerHeight - menuContainerEl.getBoundingClientRect().bottom + "px";
// }
