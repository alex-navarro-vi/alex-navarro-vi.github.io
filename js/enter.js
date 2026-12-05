document.addEventListener("DOMContentLoaded", () => {
	const enterButton = document.getElementById("enterSystemBtn");
	if (!enterButton) return;

	enterButton.addEventListener("click", () => {
		const targetPage = enterButton.dataset.target || "sistema.html";
		enterButton.disabled = true;
		document.body.classList.add("is-leaving");

		window.setTimeout(() => {
			window.location.href = targetPage;
		}, 350);
	});
});