(() => {
	"use strict";

	const zodiacSigns = [
		{ name: "Koziorożec", from: [1, 1], to: [1, 19] },
		{ name: "Wodnik", from: [1, 20], to: [2, 18] },
		{ name: "Ryby", from: [2, 19], to: [3, 20] },
		{ name: "Baran", from: [3, 21], to: [4, 19] },
		{ name: "Byk", from: [4, 20], to: [5, 20] },
		{ name: "Bliźnięta", from: [5, 21], to: [6, 20] },
		{ name: "Rak", from: [6, 21], to: [7, 22] },
		{ name: "Lew", from: [7, 23], to: [8, 22] },
		{ name: "Panna", from: [8, 23], to: [9, 22] },
		{ name: "Waga", from: [9, 23], to: [10, 22] },
		{ name: "Skorpion", from: [10, 23], to: [11, 21] },
		{ name: "Strzelec", from: [11, 22], to: [12, 21] },
		{ name: "Koziorożec", from: [12, 22], to: [12, 31] },
	];

	function getZodiac(dateString) {
		if (!dateString) return "";

		const date = new Date(dateString + "T12:00:00");
		if (Number.isNaN(date.getTime())) return "";

		const month = date.getMonth() + 1;
		const day = date.getDate();

		const sign = zodiacSigns.find((item) => {
			const afterStart =
				month > item.from[0] || (month === item.from[0] && day >= item.from[1]);

			const beforeEnd =
				month < item.to[0] || (month === item.to[0] && day <= item.to[1]);

			return afterStart && beforeEnd;
		});

		return sign ? sign.name : "";
	}

	function read(prefix) {
		const genderElement = document.getElementById(prefix + "Gender");
		const birthDateElement = document.getElementById(prefix + "BirthDate");

		return {
			gender: genderElement ? genderElement.value : "",
			zodiac: getZodiac(birthDateElement ? birthDateElement.value : ""),
		};
	}

	function updateZodiac(prefix) {
		const birthDateElement = document.getElementById(prefix + "BirthDate");
		const zodiacElement = document.getElementById(prefix + "Zodiac");

		if (!birthDateElement || !zodiacElement) return;

		const zodiac = getZodiac(birthDateElement.value);
		zodiacElement.textContent = zodiac || "Nie podano";
	}

	function initialize(prefix) {
		const birthDateElement = document.getElementById(prefix + "BirthDate");

		if (birthDateElement) {
			birthDateElement.addEventListener("change", () => {
				updateZodiac(prefix);
			});

			updateZodiac(prefix);
		}
	}

	document.addEventListener("DOMContentLoaded", () => {
		initialize("personA");
		initialize("personB");
	});

	window.AI_RELACJE_PROFILE = {
		read,
		getZodiac,
		updateZodiac,
	};
})();
