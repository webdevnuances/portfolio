// it is important not to use window.addEventListener("load",...) because if youtube videos don't load your page won't show
const page_content = document.getElementById("page-content");
const page_loader = document.getElementById("page-loader");

document.addEventListener("DOMContentLoaded", handleContent);

function handleContent() {
	page_content.classList.replace("hide-content", "show-content");
	page_loader.classList.replace("show-content", "hide-content");
}
