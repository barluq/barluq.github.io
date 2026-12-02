document.documentElement.classList.add('js');

// Fail-safe: never leave content hidden if the reveal module fails to load.
window.addEventListener('load', () => {
	window.setTimeout(() => {
		if (!document.documentElement.classList.contains('reveal-ready')) {
			document
				.querySelectorAll('[data-reveal]')
				.forEach((element) => element.classList.add('is-visible'));
		}
	}, 1200);
});
