// Public website: beansnseeds/www/index.html
(function () {
	const items = document.querySelectorAll("[data-reveal]");
	if ("IntersectionObserver" in window) {
		const observer = new IntersectionObserver(
			(entries) => {
				entries
					.filter((entry) => entry.isIntersecting)
					.forEach((entry, i) => {
						entry.target.style.setProperty("--delay", `${i * 70}ms`);
						entry.target.classList.add("in");
						observer.unobserve(entry.target);
					});
			},
			{ threshold: 0.1 }
		);
		items.forEach((item) => observer.observe(item));
	} else {
		items.forEach((item) => item.classList.add("in"));
	}

	const map = document.querySelector(".map");
	const answer = document.querySelector(".town-answer");
	const buttons = document.querySelectorAll(".towns button");
	buttons.forEach((button) => {
		button.addEventListener("click", () => {
			const chosen = button.getAttribute("aria-pressed") !== "true";
			const town = button.dataset.town;
			buttons.forEach((b) => b.setAttribute("aria-pressed", String(chosen && b === button)));
			map.classList.toggle("has-choice", chosen);
			map.querySelectorAll(".town").forEach((dot) => {
				dot.classList.toggle("on", chosen && dot.dataset.town === town);
			});
			answer.textContent = chosen ? `Yes, ${town} is on our network.` : "";
		});
	});
})();
