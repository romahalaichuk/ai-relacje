window.AI_RELACJE_QUESTIONNAIRE = {
	id: "partner-relations-v2",
	title: "Kwestionariusz relacji partnerskiej",
	totalQuestions: 60,
	minValue: 0,
	maxValue: 100,

	sections: [
		{
			id: "communication",
			name: "Komunikacja",
			questions: [
				[
					"Czy potrafisz otwarcie powiedzieć drugiej osobie, co naprawdę myślisz?",
					"experience",
				],
				[
					"Czy czujesz, że druga osoba uważnie Cię słucha, kiedy opowiadasz o swoich problemach?",
					"experience",
				],
				[
					"Czy potrafisz powiedzieć wprost, że coś Cię zabolało lub zdenerwowało?",
					"experience",
				],
				[
					"Jak ważne jest dla Ciebie codzienne rozmawianie o tym, co wydarzyło się w Waszym życiu?",
					"preference",
				],
				[
					"Jak ważne jest dla Ciebie omawianie trudnych tematów zamiast unikania rozmowy?",
					"preference",
				],
			],
		},
		{
			id: "emotions",
			name: "Emocje i bezpieczeństwo",
			questions: [
				[
					"Czy możesz pokazać drugiej osobie swoje prawdziwe emocje bez udawania, że wszystko jest dobrze?",
					"experience",
				],
				[
					"Czy czujesz, że druga osoba stara się zrozumieć Twoje uczucia, nawet jeśli ich nie podziela?",
					"experience",
				],
				[
					"Czy potrafisz poprosić drugą osobę o wsparcie, kiedy masz trudniejszy okres?",
					"experience",
				],
				[
					"Jak ważne jest dla Ciebie poczucie spokoju i bezpieczeństwa w relacji?",
					"preference",
				],
				[
					"Jak ważne jest dla Ciebie, aby obie osoby mogły przyznać się do słabości?",
					"preference",
				],
			],
		},
		{
			id: "trust",
			name: "Zaufanie i szczerość",
			questions: [
				[
					"Czy ufasz drugiej osobie w sprawach, które są dla Ciebie naprawdę ważne?",
					"experience",
				],
				[
					"Czy masz poczucie, że druga osoba jest wobec Ciebie szczera?",
					"experience",
				],
				[
					"Czy potrafisz przyznać się do błędu, nawet jeśli obawiasz się reakcji drugiej osoby?",
					"experience",
				],
				[
					"Jak ważne jest dla Ciebie szanowanie prywatności każdej osoby?",
					"preference",
				],
				[
					"Jak ważne jest dla Ciebie dotrzymywanie obietnic i wspólnych ustaleń?",
					"preference",
				],
			],
		},
		{
			id: "conflicts",
			name: "Konflikty i nieporozumienia",
			questions: [
				[
					"Czy podczas kłótni potrafisz zachować szacunek wobec drugiej osoby?",
					"experience",
				],
				[
					"Czy starasz się zrozumieć jej punkt widzenia, nawet kiedy się z nim nie zgadzasz?",
					"experience",
				],
				[
					"Czy po nieporozumieniu potrafisz wrócić do rozmowy i wspólnie szukać rozwiązania?",
					"experience",
				],
				[
					"Jak ważne jest dla Ciebie przepraszanie, kiedy popełni się błąd?",
					"preference",
				],
				[
					"Jak ważne jest dla Ciebie szukanie rozwiązania zamiast udowadniania, kto ma rację?",
					"preference",
				],
			],
		},
		{
			id: "values",
			name: "Wartości i podejście do życia",
			questions: [
				[
					"Czy masz poczucie, że podzielacie najważniejsze wartości życiowe?",
					"experience",
				],
				[
					"Czy szanujesz przekonania drugiej osoby, nawet jeśli są inne niż Twoje?",
					"experience",
				],
				[
					"Czy potrafisz rozmawiać z drugą osobą o tym, co uważasz za ważne w życiu?",
					"experience",
				],
				[
					"Jak ważna jest dla Ciebie uczciwość w codziennym postępowaniu?",
					"preference",
				],
				[
					"Jak ważne jest dla Ciebie podobne podejście do odpowiedzialności?",
					"preference",
				],
			],
		},
		{
			id: "boundaries",
			name: "Granice i niezależność",
			questions: [
				[
					"Czy potrafisz jasno powiedzieć drugiej osobie, czego nie akceptujesz?",
					"experience",
				],
				[
					"Czy czujesz, że możesz mieć własne zainteresowania i znajomych bez poczucia winy?",
					"experience",
				],
				[
					"Czy szanujesz potrzebę samotności i prywatności drugiej osoby?",
					"experience",
				],
				[
					"Jak ważna jest dla Ciebie niezależność każdej osoby w relacji?",
					"preference",
				],
				[
					"Jak ważne jest dla Ciebie prawo do odmowy bez wywierania presji?",
					"preference",
				],
			],
		},
		{
			id: "daily-life",
			name: "Codzienność i obowiązki",
			questions: [
				[
					"Czy potrafisz rozmawiać o codziennych sprawach, które wymagają wspólnych decyzji?",
					"experience",
				],
				["Czy uważasz, że obowiązki są dzielone sprawiedliwie?", "experience"],
				[
					"Czy potrafisz dostosować swoje plany, kiedy pojawia się nieprzewidziana sytuacja?",
					"experience",
				],
				["Jak ważne jest dla Ciebie planowanie wspólnych spraw?", "preference"],
				[
					"Jak ważna jest dla Ciebie elastyczność w codziennym życiu?",
					"preference",
				],
			],
		},
		{
			id: "finances",
			name: "Finanse i podejście do pieniędzy",
			questions: [
				[
					"Czy potrafisz otwarcie rozmawiać o pieniądzach i wydatkach?",
					"experience",
				],
				[
					"Czy potrafisz zaakceptować, że druga osoba może mieć inne możliwości finansowe niż Ty?",
					"experience",
				],
				[
					"Czy potraficie spokojnie rozmawiać o różnicach w podejściu do wydawania pieniędzy?",
					"experience",
				],
				[
					"Jak ważne jest dla Ciebie oszczędzanie i planowanie przyszłych wydatków?",
					"preference",
				],
				[
					"Jak ważne jest dla Ciebie wspólne podejmowanie decyzji dotyczących pieniędzy?",
					"preference",
				],
			],
		},
		{
			id: "family",
			name: "Rodzina i doświadczenia z domu",
			questions: [
				[
					"Czy potrafisz rozmawiać o wartościach wyniesionych z domu rodzinnego?",
					"experience",
				],
				[
					"Czy czujesz, że Twoje doświadczenia rodzinne są traktowane z szacunkiem?",
					"experience",
				],
				[
					"Czy potraficie rozmawiać o różnicach w rodzinnych zwyczajach i tradycjach?",
					"experience",
				],
				[
					"Jak ważne jest dla Ciebie utrzymywanie dobrych relacji z bliskimi?",
					"preference",
				],
				[
					"Jak ważne jest dla Ciebie samodzielne ustalanie granic wobec rodziny?",
					"preference",
				],
			],
		},
		{
			id: "future",
			name: "Plany i oczekiwania",
			questions: [
				[
					"Czy potraficie otwarcie rozmawiać o swoich planach na przyszłość?",
					"experience",
				],
				["Czy czujesz, że Twoje ambicje są traktowane poważnie?", "experience"],
				[
					"Czy potraficie rozmawiać, kiedy Wasze plany lub oczekiwania się różnią?",
					"experience",
				],
				[
					"Jak ważne jest dla Ciebie wspólne ustalanie priorytetów?",
					"preference",
				],
				[
					"Jak ważne jest dla Ciebie wzajemne wspieranie swoich ambicji?",
					"preference",
				],
			],
		},
		{
			id: "support",
			name: "Wsparcie i rozwój",
			questions: [
				[
					"Czy czujesz, że druga osoba wspiera Twoje zainteresowania?",
					"experience",
				],
				["Czy potrafisz cieszyć się z sukcesów drugiej osoby?", "experience"],
				["Czy potrafisz poprosić o pomoc bez poczucia wstydu?", "experience"],
				[
					"Jak ważne jest dla Ciebie wzajemne motywowanie się do rozwoju?",
					"preference",
				],
				[
					"Jak ważne jest dla Ciebie docenianie nawet małych postępów?",
					"preference",
				],
			],
		},
		{
			id: "time-together",
			name: "Wspólny czas i zainteresowania",
			questions: [
				[
					"Czy potraficie znaleźć aktywności, które sprawiają przyjemność Wam obojgu?",
					"experience",
				],
				["Czy druga osoba interesuje się tym, co lubisz robić?", "experience"],
				[
					"Czy potraficie dobrze spędzać czas bez organizowania czegoś wyjątkowego?",
					"experience",
				],
				[
					"Jak ważne jest dla Ciebie regularne spędzanie wspólnego czasu?",
					"preference",
				],
				[
					"Jak ważna jest dla Ciebie równowaga między wspólnym czasem a czasem dla siebie?",
					"preference",
				],
			],
		},
	].map((section) => ({
		...section,
		questions: section.questions.map(([text, type], index) => ({
			id: section.id + "-" + (index + 1),
			text,
			type,
		})),
	})),
};

window.AI_RELACJE_QUESTIONNAIRE.questions =
	window.AI_RELACJE_QUESTIONNAIRE.sections.flatMap(
		(section) => section.questions,
	);
