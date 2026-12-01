const dParagraflar = document.querySelectorAll(".d p");
const eParagraflar = document.querySelectorAll(".e p:not(#renkKodu)");
const eBaslik = document.querySelector(".e h1");
const renkKodu = document.getElementById("renkKodu");
const rastgeleRenkler = [
	"#ff0000", "#00ff00", "#0000ff", "#ffff00",
	"#ff00ff", "#00ffff", "#110090", "#c0c0c0"
];
	let renkDegeri = 0;
		setInterval(function () {
			const rastgeleRenk = rastgeleRenkler[Math.floor(Math.random() * rastgeleRenkler.length)];
			dParagraflar.forEach(function (paragraf) {
			paragraf.style.color = rastgeleRenk;
		});
	}, 10000);
	setInterval(function () {
		if (renkDegeri > 0xffffff) {
			return;
		}
	const renk = "#" + renkDegeri.toString(16).padStart(6, "0");
	eBaslik.style.color = renk;
	renkKodu.textContent = "Renk: " + renk;
	eParagraflar.forEach(function (paragraf) {
	paragraf.style.color = renk;
});

	renkDegeri++;
}, 1);