window.AI_RELACJE_SCORING = (() => {
	function valid(value) {
		return Number.isFinite(value) && value >= 0 && value <= 100;
	}

	function average(values) {
		const filtered = values.filter(valid);

		if (!filtered.length) return null;

		return filtered.reduce((sum, value) => sum + value, 0) / filtered.length;
	}

	function agreement(a, b) {
		if (!valid(a) || !valid(b)) return null;
		return 100 - Math.abs(a - b);
	}

	function interpret(score) {
		if (score === null) return "Za mało odpowiedzi do obliczenia wyniku.";
		if (score >= 85) return "Dużo wspólnych zasobów.";
		if (score >= 70) return "Dobry potencjał.";
		if (score >= 50) return "Mieszany obraz. Warto porozmawiać o różnicach.";
		if (score >= 30) return "Ważne różnice wymagające uwagi.";
		return "Wiele obszarów do spokojnego omówienia.";
	}

	function calculateSection(section, answersA, answersB) {
		const experience = section.questions.filter((q) => q.type === "experience");

		const preferences = section.questions.filter(
			(q) => q.type === "preference",
		);

		const quality = average(
			experience.flatMap((q) => [answersA[q.id], answersB[q.id]]),
		);

		const agreementValues = preferences
			.map((q) => agreement(answersA[q.id], answersB[q.id]))
			.filter((value) => value !== null);

		const compatibility = average(agreementValues);

		const overall =
			quality !== null && compatibility !== null
				? quality * 0.5 + compatibility * 0.5
				: null;

		return {
			id: section.id,
			name: section.name,
			quality,
			compatibility,
			overall,
			answeredA: section.questions.filter((q) => valid(answersA[q.id])).length,
			answeredB: section.questions.filter((q) => valid(answersB[q.id])).length,
		};
	}

	function calculate(questionnaire, answersA, answersB) {
		const sections = questionnaire.sections.map((section) =>
			calculateSection(section, answersA, answersB),
		);

		const quality = average(sections.map((section) => section.quality));

		const compatibility = average(
			sections.map((section) => section.compatibility),
		);

		const overall =
			quality !== null && compatibility !== null
				? quality * 0.6 + compatibility * 0.4
				: null;

		const total = questionnaire.questions.length;

		const answeredA = questionnaire.questions.filter((q) =>
			valid(answersA[q.id]),
		).length;

		const answeredB = questionnaire.questions.filter((q) =>
			valid(answersB[q.id]),
		).length;

		return {
			quality,
			compatibility,
			overall,
			interpretation: interpret(overall),
			sections,
			answeredA,
			answeredB,
			totalQuestions: total,
			complete: answeredA === total && answeredB === total,
		};
	}

	return {
		calculate,
		interpret,
		agreement,
	};
})();
