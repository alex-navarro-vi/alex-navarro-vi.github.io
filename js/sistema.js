document.addEventListener("DOMContentLoaded", () => {
	const sections = {
		inicio: {
			kicker: "RESUMEN DEL SISTEMA",
			title: "INICIO",
			summary: "Panel principal del portafolio. Aquí verás el estado actual, misiones activas y accesos directos."
		},
		logs: {
			kicker: "REGISTRO TÉCNICO",
			title: "LOGS",
			summary: "Notas de desarrollo, depuración, arquitectura y aprendizajes del día a día."
		},
		logros: {
			kicker: "PROGRESO DESBLOQUEADO",
			title: "LOGROS",
			summary: "Hitos académicos, proyectos completados y retos técnicos superados."
		},
		creaciones: {
			kicker: "INVENTARIO DE PROYECTOS",
			title: "CREACIONES",
			summary: "Aplicaciones web, herramientas propias y experimentos de código."
		},
		juegos: {
			kicker: "MÓDULO LÚDICO",
			title: "JUEGOS",
			summary: "Minijuegos, mecánicas interactivas y diseños inspirados en videojuegos."
		}
	};

	const clockEl = document.getElementById("localClock");
	const kickerEl = document.getElementById("stageKicker");
	const titleEl = document.getElementById("stageTitle");
	const summaryEl = document.getElementById("stageSummary");

	if (clockEl) {
		const updateClock = () => {
			const now = new Date();
			clockEl.textContent = now.toLocaleTimeString("es-ES", {
				hour: "2-digit",
				minute: "2-digit"
			});
		};
		updateClock();
		window.setInterval(updateClock, 1000);
	}

	document.querySelectorAll(".hud-tab").forEach((tab) => {
		tab.addEventListener("click", () => {
			document.querySelectorAll(".hud-tab").forEach((item) => item.classList.remove("is-active"));
			tab.classList.add("is-active");

			const data = sections[tab.dataset.section];
			if (!data) return;

			if (kickerEl) kickerEl.textContent = data.kicker;
			if (titleEl) titleEl.textContent = data.title;
			if (summaryEl) summaryEl.textContent = data.summary;
		});
	});

	const soundBtn = document.getElementById("toggleSound");
	let soundOn = false;
	if (soundBtn) {
		soundBtn.addEventListener("click", () => {
			soundOn = !soundOn;
			soundBtn.textContent = `SONIDO: ${soundOn ? "ON" : "OFF"}`;
		});
	}

	const crtBtn = document.getElementById("toggleScanlines");
	let crtOn = true;
	if (crtBtn) {
		crtBtn.addEventListener("click", () => {
			crtOn = !crtOn;
			document.body.classList.toggle("no-crt", !crtOn);
			crtBtn.textContent = `EFECTO CRT: ${crtOn ? "ON" : "OFF"}`;
		});
	}
});