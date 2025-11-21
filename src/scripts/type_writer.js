const typeWriterEl = document.getElementById("type-writer");
const phrases = [
	"Coder",
	"Problem Solver",
	"Front-end Web Developer",
	"Youtuber",
];

function typeWriterWrapper() {
	let start_delay = 0;
	let type_delay = 150;
	let remove_delay = 100;
	let track_delay = type_delay;
	let total_delay = 0;

	function typeWriter() {
		start_delay = 0;
		type_delay = 150;
		remove_delay = 100;
		track_delay = type_delay;
		total_delay = 0;
		for (const phrase of phrases) {
			for (const letter of phrase) {
				setTimeout(() => {
					typeWriterEl.textContent += letter;
				}, start_delay + track_delay);
				track_delay += type_delay;
			}

			let phrase_last_char = phrase.length - 1;
			for (let i = 0; i < phrase.length; i++) {
				setTimeout(() => {
					typeWriterEl.textContent = typeWriterEl.textContent.slice(0, phrase_last_char);
				}, start_delay + track_delay);
				phrase_last_char -= 1;
				track_delay += remove_delay;
			}
			total_delay = start_delay + track_delay;
		}
		setTimeout(typeWriter, total_delay);
	}

	typeWriter();
}

typeWriterWrapper();
