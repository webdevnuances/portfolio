const menu_contianer = document.getElementById("menu-container");
const scroll_sections = document.querySelectorAll("[data-active-scroll]");
const scroll_links = document.querySelectorAll("[data-scroll-link]");

spyScroll();

document.addEventListener("scroll", () => {
	spyScroll();
});
document.addEventListener("resize", () => {
	spyScroll();
});

function spyScroll() {
	/*
	 * Order of sections in the page and nav links must be same
	 */
	let menu_bottom = menu_contianer.getBoundingClientRect().bottom;

	scroll_sections.forEach((section, index) => {
		let section_top = section.getBoundingClientRect().top;

		if (index === 0) {
			activeLink(index);
		}

		if (section_top - menu_bottom <= 0) {
			deactiveLinks(index);
			activeLink(index);
		}
	});
}

function activeLink(_index) {
	scroll_links[_index].classList.add("active-scroll");
}

function deactiveLinks(_index) {
	scroll_links.forEach((link) => {
		link.classList.remove("active-scroll");
	});
}
