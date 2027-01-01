window.AI_RELACJE_UI = (() => {
	let answers = {};
	let current = 0;
	let root = null;
	let sliderTouched = false;

	const questionnaire = window.AI_RELACJE_QUESTIONNAIRE;

	function getQuestions() {
		return questionnaire.questions;
	}

	function getSection(questionId) {
		return questionnaire.sections.find((section) =>
			section.questions.some((q) => q.id === questionId),
		);
	}

	function saveAnswer(question, value) {
		answers[question.id] = value;

		if (typeof window.AI_RELACJE_SAVE_ANSWER === "function") {
			window.AI_RELACJE_SAVE_ANSWER(question.id, value);
		}
	}

	function render() {
		const questions = getQuestions();
		const question = questions[current];
		const section = getSection(question.id);
		const value = answers[question.id];
		const percentage = value === undefined ? 50 : value;

		const progress = ((current + 1) / questions.length) * 100;

		root.innerHTML = `
      <div class="ar-card">
        <div class="ar-topline">
          <span>AI RELACJE</span>
          <span>${current + 1} / ${questions.length}</span>
        </div>

        <div class="ar-progress">
          <div class="ar-progress-fill"
               style="width:${progress}%"></div>
        </div>

        <div class="ar-section">${section.name}</div>

        <h2 class="ar-question">${question.text}</h2>

        <p class="ar-help">
          Przesuń suwak w kierunku odpowiedzi, która najlepiej
          opisuje Twoje odczucia.
        </p>

        <div class="ar-labels">
          <span>Nie</span>
          <strong id="ar-value">${value === undefined ? "—" : value + "%"}</strong>
          <span>Tak</span>
        </div>

        <input
          class="ar-slider"
          id="ar-slider"
          type="range"
          min="0"
          max="100"
          step="1"
          value="${percentage}"
        >

        <div class="ar-scale">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>

        <div class="ar-feeling" id="ar-feeling">
          ${value === undefined ? "Wybierz swoje odczucie" : getFeeling(value)}
        </div>

        <div class="ar-buttons">
          <button id="ar-back" ${current === 0 ? "disabled" : ""}>
            Wstecz
          </button>

          <button id="ar-next" ${value === undefined ? "disabled" : ""}>
            ${current === questions.length - 1 ? "Zakończ" : "Dalej"}
          </button>
        </div>
      </div>
    `;

		const slider = root.querySelector("#ar-slider");
		const valueLabel = root.querySelector("#ar-value");
		const feeling = root.querySelector("#ar-feeling");
		const next = root.querySelector("#ar-next");

		slider.addEventListener("input", (event) => {
			const newValue = Number(event.target.value);

			sliderTouched = true;
			saveAnswer(question, newValue);

			valueLabel.textContent = newValue + "%";
			feeling.textContent = getFeeling(newValue);
			next.disabled = false;
		});

		root.querySelector("#ar-back").addEventListener("click", () => {
			if (current > 0) {
				current--;
				render();
			}
		});

		next.addEventListener("click", () => {
			if (answers[question.id] === undefined) return;

			if (current < questions.length - 1) {
				current++;
				render();
			} else {
				finish();
			}
		});
	}

	function getFeeling(value) {
		if (value <= 10) return "Zdecydowanie nie";
		if (value <= 30) return "Raczej nie";
		if (value <= 45) return "Bliżej nie";
		if (value <= 55) return "Trudno określić";
		if (value <= 70) return "Bliżej tak";
		if (value <= 90) return "Raczej tak";
		return "Zdecydowanie tak";
	}

	function finish() {
		if (Object.keys(answers).length !== getQuestions().length) {
			alert("Odpowiedz na wszystkie pytania.");
			return;
		}

		root.innerHTML = `
      <div class="ar-card ar-finished">
        <div class="ar-finished-icon">✓</div>
        <h2>Dziękujemy za odpowiedzi!</h2>
        <p>Twoje 60 odpowiedzi zostało zebranych.</p>
        <p class="ar-help">
          Raport będzie dostępny, kiedy obie osoby zakończą
          swój kwestionariusz.
        </p>
      </div>
    `;

		if (typeof window.AI_RELACJE_ON_COMPLETE === "function") {
			window.AI_RELACJE_ON_COMPLETE({ ...answers });
		}
	}

	function start(containerId) {
		root = document.getElementById(containerId);

		if (!root) {
			console.error("Nie znaleziono kontenera kwestionariusza.");
			return;
		}

		answers = {};
		current = 0;
		sliderTouched = false;

		render();
	}

	function getAnswers() {
		return { ...answers };
	}

	return {
		start,
		getAnswers,
	};
})();
