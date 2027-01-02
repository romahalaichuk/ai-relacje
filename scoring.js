window.AI_RELACJE_SCORING = (() => {
	function valid(value) {
		return (
			typeof value === "number" &&
			Number.isFinite(value) &&
			value >= 0 &&
			value <= 100
		);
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

	function countAnswers(answers, questions) {
		return questions.filter((q) => valid(answers[q.id])).length;
	}

	function interpret(score) {
		if (score === null) {
			return "Za mało odpowiedzi, aby przygotować ocenę.";
		}

		if (score >= 85) {
			return "Bardzo pozytywny wynik w tym obszarze.";
		}

		if (score >= 70) {
			return "Dobry wynik. Warto pielęgnować to, co już działa.";
		}

		if (score >= 56) {
			return "Raczej pozytywny wynik, choć są tematy do rozmowy.";
		}

		if (score >= 45) {
			return "Wynik neutralny. Wasze odpowiedzi nie wskazują wyraźnie ani na problem, ani na szczególnie mocną stronę.";
		}

		if (score >= 30) {
			return "Ten obszar może wymagać większej uwagi i wzajemnego zrozumienia.";
		}

		return "To może być trudny obszar. Warto spokojnie porozmawiać o potrzebach obu osób.";
	}

	function adviceFor(quality, alignment) {
		if (quality === null || alignment === null) {
			return "Brakuje odpowiedzi. Uzupełnijcie tę część kwestionariusza.";
		}

		if (quality >= 75 && alignment >= 75) {
			return "To jedna z waszych mocniejszych stron. Porozmawiajcie o tym, co pomaga wam utrzymywać taki poziom.";
		}

		if (quality >= 60 && alignment < 60) {
			return "Możecie mieć różne doświadczenia lub inaczej rozumieć ten obszar. Porównajcie odpowiedzi i wyjaśnijcie swoje perspektywy.";
		}

		if (quality >= 45 && quality <= 55) {
			return "Wasze odpowiedzi są bliskie neutralnym. Nie trzeba traktować tego jako problemu. Możecie porozmawiać o tym, czego każda osoba oczekuje.";
		}

		if (quality < 45 && alignment >= 70) {
			return "Podobnie oceniacie ten obszar, ale obie osoby wskazują, że może być lepiej. Wybierzcie jedną niewielką zmianę, którą chcecie wypróbować.";
		}

		if (quality < 45 && alignment < 60) {
			return "Warto spokojnie porównać swoje perspektywy. Spróbujcie najpierw wysłuchać siebie nawzajem, bez oceniania i szukania winnego.";
		}

		return "Porozmawiajcie o tym, czego każda osoba potrzebuje. Ustalcie jeden konkretny krok, który możecie wspólnie wypróbować.";
	}

	function calculateSection(section, answersA, answersB) {
		const experience = section.questions.filter((q) => q.type === "experience");

		const preferences = section.questions.filter(
			(q) => q.type === "preference",
		);

		const quality = average(
			experience.flatMap((q) => [answersA[q.id], answersB[q.id]]),
		);

		const experienceAgreement = average(
			experience.map((q) => agreement(answersA[q.id], answersB[q.id])),
		);

		const preferenceAgreement = average(
			preferences.map((q) => agreement(answersA[q.id], answersB[q.id])),
		);

		const alignment = average([experienceAgreement, preferenceAgreement]);

		const overall =
			quality !== null && alignment !== null
				? quality * 0.6 + alignment * 0.4
				: null;

		return {
			id: section.id,
			name: section.name,
			questions: section.questions,

			quality,
			experienceAgreement,
			preferenceAgreement,

			alignment,
			compatibility: alignment,
			overall,

			answeredA: countAnswers(answersA, section.questions),
			answeredB: countAnswers(answersB, section.questions),
			totalQuestions: section.questions.length,

			interpretation: interpret(quality),
			advice: adviceFor(quality, alignment),
		};
	}

	function calculate(questionnaire, answersA, answersB) {
		const sections = questionnaire.sections.map((section) =>
			calculateSection(section, answersA, answersB),
		);

		const quality = average(sections.map((s) => s.quality));
		const alignment = average(sections.map((s) => s.alignment));

		const overall =
			quality !== null && alignment !== null
				? quality * 0.6 + alignment * 0.4
				: null;

		const answeredA = countAnswers(answersA, questionnaire.questions);

		const answeredB = countAnswers(answersB, questionnaire.questions);

		return {
			quality,
			alignment,
			compatibility: alignment,
			overall,

			interpretation: interpret(quality),

			sections,

			answeredA,
			answeredB,
			totalQuestions: questionnaire.totalQuestions,

			complete:
				answeredA === questionnaire.totalQuestions &&
				answeredB === questionnaire.totalQuestions,
		};
	}

	return {
		calculate,
		interpret,
		agreement,
	};
})();
