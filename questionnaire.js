(function () {
	const categories = {
		Znajomość: {
			sections: [
				[
					"Pierwsze wrażenie",
					[
						"Czy pierwsze rozmowy z tą osobą sprawiły, że chciałeś lub chciałaś poznać ją bliżej?",
						"Czy czujesz się swobodnie, kiedy spotykasz tę osobę?",
						"Czy z czasem Twoje pierwsze wrażenie o niej okazało się trafne?",
						"Jak ważne jest dla Ciebie, żeby znajomość rozwijała się naturalnie, bez pośpiechu?",
						"Jak ważne jest dla Ciebie podobieństwo pierwszych wrażeń po obu stronach?",
					],
				],
				[
					"Rozmowa i ciekawość",
					[
						"Czy rozmowy między wami zwykle przebiegają naturalnie?",
						"Czy masz poczucie, że ta osoba naprawdę słucha, kiedy coś opowiadasz?",
						"Czy łatwo znajdujecie tematy, które interesują was oboje?",
						"Jak ważna jest dla Ciebie możliwość rozmawiania zarówno o drobiazgach, jak i poważniejszych sprawach?",
						"Jak ważne jest dla Ciebie, żeby obie osoby równie chętnie inicjowały rozmowę?",
					],
				],
				[
					"Charakter i temperament",
					[
						"Czy dobrze odnajdujesz się w sposobie bycia tej osoby?",
						"Czy jej temperament jest dla Ciebie zrozumiały?",
						"Czy różnice w waszych charakterach zwykle nie przeszkadzają wam w kontakcie?",
						"Jak ważne jest dla Ciebie podobne podejście do codziennych sytuacji?",
						"Jak ważne jest dla Ciebie, żeby druga osoba szanowała Twój sposób bycia?",
					],
				],
				[
					"Humor i lekkość",
					[
						"Czy często śmiejecie się z podobnych rzeczy?",
						"Czy możesz żartować przy tej osobie bez obawy, że zostaniesz źle zrozumiany lub zrozumiana?",
						"Czy wasze poczucie humoru pomaga wam przełamywać niezręczność?",
						"Jak ważne jest dla Ciebie, żeby w znajomości było dużo luzu i spontaniczności?",
						"Jak ważne jest dla Ciebie, żeby druga osoba wiedziała, kiedy żart jest nie na miejscu?",
					],
				],
				[
					"Zainteresowania i pasje",
					[
						"Czy interesuje Cię to, czym zajmuje się ta osoba poza waszym kontaktem?",
						"Czy chętnie opowiadasz jej o swoich pasjach?",
						"Czy zdarza wam się odkrywać nowe zainteresowania dzięki sobie nawzajem?",
						"Jak ważne jest dla Ciebie posiadanie wspólnych zainteresowań?",
						"Jak ważne jest dla Ciebie, żeby druga osoba miała również własne pasje?",
					],
				],
				[
					"Codzienny kontakt",
					[
						"Czy częstotliwość waszego kontaktu jest dla Ciebie odpowiednia?",
						"Czy dobrze się czujesz, kiedy przez jakiś czas nie rozmawiacie?",
						"Czy sposób, w jaki się ze sobą kontaktujecie, jest dla Ciebie wygodny?",
						"Jak często chciałbyś lub chciałabyś mieć kontakt z osobami, które lubisz?",
						"Jak ważne jest dla Ciebie szybkie odpowiadanie na wiadomości?",
					],
				],
				[
					"Szczerość i autentyczność",
					[
						"Czy możesz zachowywać się naturalnie w obecności tej osoby?",
						"Czy masz poczucie, że ta osoba pokazuje Ci prawdziwy charakter?",
						"Czy potraficie przyznać, że czegoś nie wiecie lub nie rozumiecie?",
						"Jak ważne jest dla Ciebie mówienie wprost o swoich opiniach?",
						"Jak ważne jest dla Ciebie, żeby druga osoba nie udawała kogoś innego?",
					],
				],
				[
					"Różnice i odmienne opinie",
					[
						"Czy potraficie rozmawiać mimo różnych poglądów?",
						"Czy czujesz, że Twoje zdanie jest traktowane poważnie?",
						"Czy różnice między wami bywają ciekawe zamiast prowadzić do napięcia?",
						"Jak ważne jest dla Ciebie posiadanie podobnych poglądów na ważne sprawy?",
						"Jak ważna jest dla Ciebie umiejętność spokojnego niezgadzania się?",
					],
				],
				[
					"Prywatność i granice",
					[
						"Czy ta osoba szanuje Twoją prywatność?",
						"Czy możesz odmówić czegoś bez obawy przed nieprzyjemną reakcją?",
						"Czy czujesz, że nie musisz opowiadać o wszystkim, jeśli nie masz na to ochoty?",
						"Jak ważne jest dla Ciebie zachowanie części życia tylko dla siebie?",
						"Jak ważne jest dla Ciebie jasne ustalanie granic w znajomości?",
					],
				],
				[
					"Wspólne chwile",
					[
						"Czy dobrze wspominasz czas spędzony z tą osobą?",
						"Czy nawet zwykłe spotkania potrafią być dla Ciebie przyjemne?",
						"Czy czujesz się dobrze zarówno podczas rozmowy, jak i wspólnego milczenia?",
						"Jak ważne jest dla Ciebie regularne spotykanie się na żywo?",
						"Jak ważne jest dla Ciebie spontaniczne podejmowanie wspólnych aktywności?",
					],
				],
				[
					"Zaufanie i wsparcie",
					[
						"Czy masz poczucie, że możesz liczyć na tę osobę w drobnych sprawach?",
						"Czy czujesz się bezpiecznie, opowiadając jej o swoich problemach?",
						"Czy ta osoba zwykle dotrzymuje ustaleń?",
						"Jak ważne jest dla Ciebie, żeby znajomi wspierali się w trudniejszych chwilach?",
						"Jak ważne jest dla Ciebie zachowanie poufności powierzonych informacji?",
					],
				],
				[
					"Dalszy rozwój znajomości",
					[
						"Czy masz ochotę kontynuować tę znajomość?",
						"Czy widzisz przestrzeń, żeby wasz kontakt stał się bliższy?",
						"Czy obie strony wykazują zainteresowanie utrzymywaniem kontaktu?",
						"Jak ważne jest dla Ciebie, żeby znajomość z czasem nabierała większego znaczenia?",
						"Jak ważne jest dla Ciebie, żeby relacja rozwijała się w podobnym tempie dla obu osób?",
					],
				],
			],
		},

		Randkowanie: {
			sections: [
				[
					"Intencje i oczekiwania",
					[
						"Czy masz poczucie, że oboje jesteście zainteresowani poznawaniem się?",
						"Czy rozumiesz, czego druga osoba obecnie szuka?",
						"Czy potraficie otwarcie rozmawiać o tym, czego oczekujecie od randkowania?",
						"Jak ważne jest dla Ciebie, żeby od początku jasno mówić o swoich intencjach?",
						"Jak ważne jest dla Ciebie, żeby nie wywierać presji na szybkie określenie relacji?",
					],
				],
				[
					"Zainteresowanie i przyciąganie",
					[
						"Czy czujesz przyjemne zainteresowanie podczas spotkań z tą osobą?",
						"Czy masz wrażenie, że zainteresowanie jest wzajemne?",
						"Czy sposób bycia tej osoby sprawia, że chcesz spędzać z nią więcej czasu?",
						"Jak ważne jest dla Ciebie podobne natężenie zainteresowania po obu stronach?",
						"Jak ważna jest dla Ciebie zgodność charakterów obok pierwszego zauroczenia?",
					],
				],
				[
					"Randki i wspólny czas",
					[
						"Czy spotkania z tą osobą są dla Ciebie przyjemne?",
						"Czy oboje angażujecie się w wymyślanie pomysłów na spotkania?",
						"Czy potraficie dobrze spędzać czas bez szczególnego planu?",
						"Jak ważne są dla Ciebie przemyślane i zaplanowane randki?",
						"Jak ważna jest dla Ciebie spontaniczność podczas wspólnego czasu?",
					],
				],
				[
					"Okazywanie sympatii",
					[
						"Czy sposób, w jaki ta osoba okazuje Ci sympatię, jest dla Ciebie zrozumiały?",
						"Czy czujesz się doceniany lub doceniana podczas waszych spotkań?",
						"Czy potrafisz pokazać tej osobie, że jest dla Ciebie ważna?",
						"Jak ważne są dla Ciebie miłe słowa i komplementy?",
						"Jak ważne są dla Ciebie drobne gesty i pamiętanie o szczegółach?",
					],
				],
				[
					"Tempo poznawania się",
					[
						"Czy tempo, w jakim rozwija się wasza znajomość, Ci odpowiada?",
						"Czy czujesz, że możesz mówić o swoich potrzebach bez pośpiechu?",
						"Czy druga osoba respektuje momenty, w których potrzebujesz więcej czasu?",
						"Jak ważne jest dla Ciebie stopniowe budowanie bliskości?",
						"Jak ważne jest dla Ciebie częste spędzanie czasu na początku znajomości?",
					],
				],
				[
					"Romantyczne oczekiwania",
					[
						"Czy wasze wyobrażenia o romantycznym spędzaniu czasu są podobne?",
						"Czy możesz swobodnie powiedzieć, jaki rodzaj czułości lubisz?",
						"Czy druga osoba reaguje z szacunkiem na Twoje potrzeby?",
						"Jak ważne są dla Ciebie romantyczne gesty?",
						"Jak ważne jest dla Ciebie, żeby bliskość rozwijała się bez porównywania jej z innymi parami?",
					],
				],
				[
					"Zazdrość i niezależność",
					[
						"Czy czujesz, że druga osoba ufa Ci w codziennych sytuacjach?",
						"Czy potraficie rozmawiać o zazdrości bez wzajemnego oskarżania?",
						"Czy oboje macie przestrzeń na własnych znajomych i zainteresowania?",
						"Jak ważne jest dla Ciebie posiadanie dużej niezależności podczas randkowania?",
						"Jak ważne jest dla Ciebie uzgadnianie zasad dotyczących kontaktów z innymi osobami?",
					],
				],
				[
					"Wartości i styl życia",
					[
						"Czy wasze podejście do codziennego życia jest dla Ciebie zrozumiałe?",
						"Czy szanujecie swoje różnice dotyczące sposobu spędzania wolnego czasu?",
						"Czy potraficie rozmawiać o wartościach, które są dla was ważne?",
						"Jak ważne jest dla Ciebie podobne podejście do pracy, nauki i odpoczynku?",
						"Jak ważna jest dla Ciebie zgodność w sprawach światopoglądowych?",
					],
				],
				[
					"Trudne rozmowy",
					[
						"Czy potraficie powiedzieć sobie, kiedy coś wam nie odpowiada?",
						"Czy druga osoba stara się zrozumieć Twój punkt widzenia podczas nieporozumień?",
						"Czy po trudniejszej rozmowie udaje wam się wrócić do spokojnego kontaktu?",
						"Jak ważne jest dla Ciebie rozwiązywanie nieporozumień od razu?",
						"Jak ważne jest dla Ciebie danie sobie czasu na ochłonięcie przed rozmową?",
					],
				],
				[
					"Granice i wzajemny szacunek",
					[
						"Czy czujesz, że Twoje granice są respektowane?",
						"Czy możesz powiedzieć „nie” bez poczucia winy?",
						"Czy druga osoba pyta o Twoją zgodę, zanim przekroczy granicę komfortu?",
						"Jak ważne jest dla Ciebie rozmawianie o granicach wprost?",
						"Jak ważne jest dla Ciebie, żeby każda osoba mogła zmienić zdanie?",
					],
				],
				[
					"Czułość i bliskość emocjonalna",
					[
						"Czy czujesz się swobodnie, okazując tej osobie ciepło i czułość?",
						"Czy potraficie rozmawiać o emocjach bez wyśmiewania lub zawstydzania?",
						"Czy czujesz, że druga osoba interesuje się również Twoim samopoczuciem?",
						"Jak ważna jest dla Ciebie bliskość emocjonalna podczas randkowania?",
						"Jak ważne jest dla Ciebie okazywanie czułości w sposób dopasowany do potrzeb obu osób?",
					],
				],
				[
					"Kierunek znajomości",
					[
						"Czy masz poczucie, że wasza znajomość zmierza w kierunku, który Ci odpowiada?",
						"Czy potraficie rozmawiać o tym, co może wydarzyć się dalej?",
						"Czy czujesz, że obie strony mają podobne oczekiwania co do dalszego kontaktu?",
						"Jak ważne jest dla Ciebie określenie charakteru relacji?",
						"Jak ważne jest dla Ciebie pozostawienie sobie czasu na podjęcie decyzji?",
					],
				],
			],
		},

		Związek: {
			sections: [
				[
					"Codzienna komunikacja",
					[
						"Czy możecie otwarcie rozmawiać o tym, co wydarzyło się w ciągu dnia?",
						"Czy czujesz, że partner lub partnerka słucha Cię z uwagą?",
						"Czy potraficie mówić o potrzebach, zanim pojawi się frustracja?",
						"Jak ważne są dla Ciebie codzienne rozmowy o samopoczuciu?",
						"Jak ważne jest dla Ciebie regularne omawianie spraw, które dotyczą was obojga?",
					],
				],
				[
					"Bliskość emocjonalna",
					[
						"Czy możesz pokazać partnerowi lub partnerce swoje emocje bez udawania?",
						"Czy czujesz, że druga osoba stara się zrozumieć Twoje przeżycia?",
						"Czy potraficie wspierać się, kiedy jedno z was ma gorszy dzień?",
						"Jak ważne jest dla Ciebie rozmawianie o uczuciach?",
						"Jak ważne jest dla Ciebie poczucie, że jesteście dla siebie emocjonalnym wsparciem?",
					],
				],
				[
					"Zaufanie i szczerość",
					[
						"Czy ufasz partnerowi lub partnerce w codziennych sprawach?",
						"Czy możecie przyznawać się do błędów bez ukrywania prawdy?",
						"Czy zachowania drugiej osoby są zwykle zgodne z jej słowami?",
						"Jak ważna jest dla Ciebie pełna szczerość nawet w niewygodnych sprawach?",
						"Jak ważne jest dla Ciebie wspólne ustalenie, co oznacza lojalność?",
					],
				],
				[
					"Konflikty i pojednanie",
					[
						"Czy potraficie rozwiązywać spory bez wzajemnego poniżania?",
						"Czy po kłótni obie osoby starają się naprawić sytuację?",
						"Czy umiecie przeprosić, kiedy któreś z was popełni błąd?",
						"Jak ważne jest dla Ciebie spokojne rozwiązywanie konfliktów?",
						"Jak ważne jest dla Ciebie wracanie do trudnych tematów po opadnięciu emocji?",
					],
				],
				[
					"Czułość i okazywanie uczuć",
					[
						"Czy sposób okazywania czułości w waszej relacji jest dla Ciebie komfortowy?",
						"Czy czujesz się zauważany lub zauważana przez drugą osobę?",
						"Czy potraficie mówić sobie, czego potrzebujecie, żeby czuć się blisko?",
						"Jak ważne są dla Ciebie czułe słowa?",
						"Jak ważne są dla Ciebie drobne gesty troski na co dzień?",
					],
				],
				[
					"Granice i zgoda",
					[
						"Czy partner lub partnerka szanuje Twoje granice?",
						"Czy możesz odmówić wspólnej aktywności bez obawy przed karą lub obrażaniem się?",
						"Czy potraficie rozmawiać o komforcie i zgodzie bez presji?",
						"Jak ważne jest dla Ciebie regularne sprawdzanie, czy obie osoby czują się komfortowo?",
						"Jak ważne jest dla Ciebie zachowanie prawa do zmiany zdania?",
					],
				],
				[
					"Niezależność i wspólnota",
					[
						"Czy macie przestrzeń na własne zainteresowania i znajomych?",
						"Czy potraficie podejmować wspólne decyzje bez rezygnowania z własnego zdania?",
						"Czy szanujecie czas, którego druga osoba potrzebuje dla siebie?",
						"Jak ważne jest dla Ciebie spędzanie części czasu osobno?",
						"Jak ważne jest dla Ciebie podejmowanie większości ważnych decyzji wspólnie?",
					],
				],
				[
					"Wartości i priorytety",
					[
						"Czy wasze najważniejsze wartości są ze sobą zgodne?",
						"Czy potraficie szanować różnice w poglądach?",
						"Czy podobnie rozumiecie wzajemny szacunek?",
						"Jak ważna jest dla Ciebie zgodność w kwestiach rodzinnych i społecznych?",
						"Jak ważne jest dla Ciebie podobne podejście do odpowiedzialności?",
					],
				],
				[
					"Pieniądze i codzienne decyzje",
					[
						"Czy potraficie spokojnie rozmawiać o wydatkach i oszczędzaniu?",
						"Czy rozumiecie wzajemnie swoje podejście do pieniędzy?",
						"Czy wspólne decyzje finansowe są podejmowane uczciwie?",
						"Jak ważne jest dla Ciebie oszczędzanie na wspólne cele?",
						"Jak ważne jest dla Ciebie zachowanie niezależności finansowej?",
					],
				],
				[
					"Rodzina i przeszłość",
					[
						"Czy możecie rozmawiać o doświadczeniach z rodzinnego domu z szacunkiem?",
						"Czy partner lub partnerka rozumie, że wasze rodzinne doświadczenia mogą być różne?",
						"Czy potraficie ustalać granice dotyczące ingerencji innych osób w waszą relację?",
						"Jak ważne jest dla Ciebie utrzymywanie dobrych kontaktów z rodzinami?",
						"Jak ważne jest dla Ciebie wspólne ustalanie, ile prywatnych spraw pozostaje między wami?",
					],
				],
				[
					"Wspólne plany",
					[
						"Czy potraficie rozmawiać o przyszłości bez wywierania na siebie presji?",
						"Czy wasze najbliższe plany są ze sobą możliwe do pogodzenia?",
						"Czy czujesz, że druga osoba bierze Twoje cele pod uwagę?",
						"Jak ważne jest dla Ciebie planowanie wspólnej przyszłości?",
						"Jak ważna jest dla Ciebie elastyczność, kiedy plany się zmieniają?",
					],
				],
				[
					"Rozwój i wzajemne wsparcie",
					[
						"Czy partner lub partnerka wspiera Cię w rozwijaniu własnych zainteresowań?",
						"Czy potraficie cieszyć się z sukcesów drugiej osoby?",
						"Czy wasza relacja daje wam przestrzeń do uczenia się i zmiany?",
						"Jak ważne jest dla Ciebie wspólne rozwijanie nowych umiejętności?",
						"Jak ważne jest dla Ciebie wspieranie indywidualnych celów drugiej osoby?",
					],
				],
			],
		},

		Przyjaźń: {
			sections: [
				[
					"Poczucie bliskości",
					[
						"Czy możesz być sobą w obecności przyjaciela lub przyjaciółki?",
						"Czy czujesz, że wasza przyjaźń jest ważna dla obu stron?",
						"Czy dobrze się czujesz nawet wtedy, gdy nie macie konkretnego planu?",
						"Jak ważne jest dla Ciebie poczucie wyjątkowej więzi w przyjaźni?",
						"Jak ważne jest dla Ciebie częste przypominanie sobie nawzajem o waszej przyjaźni?",
					],
				],
				[
					"Rozmowy bez udawania",
					[
						"Czy możecie rozmawiać o rzeczach, których nie mówicie każdemu?",
						"Czy czujesz, że druga osoba nie ocenia Cię pochopnie?",
						"Czy potraficie powiedzieć sobie, kiedy coś was martwi?",
						"Jak ważne jest dla Ciebie prowadzenie długich, szczerych rozmów?",
						"Jak ważne jest dla Ciebie, żeby przyjaciel lub przyjaciółka umiał też po prostu wysłuchać?",
					],
				],
				[
					"Lojalność i zaufanie",
					[
						"Czy możesz polegać na tej osobie w ważnych dla Ciebie sprawach?",
						"Czy masz pewność, że nie wykorzysta ona powierzonych jej informacji?",
						"Czy obie strony dotrzymują obietnic?",
						"Jak ważna jest dla Ciebie lojalność w przyjaźni?",
						"Jak ważne jest dla Ciebie jasne wyjaśnianie nieporozumień zamiast obgadywania się?",
					],
				],
				[
					"Humor i wspólna energia",
					[
						"Czy często rozumiecie swoje żarty bez dodatkowych wyjaśnień?",
						"Czy wspólnie potraficie poprawić sobie humor?",
						"Czy dobrze odnajdujecie się w swoim towarzystwie?",
						"Jak ważne jest dla Ciebie podobne poczucie humoru?",
						"Jak ważne jest dla Ciebie, żeby przyjaźń była pełna spontaniczności?",
					],
				],
				[
					"Wsparcie w trudnych chwilach",
					[
						"Czy możesz zwrócić się do tej osoby, kiedy masz problem?",
						"Czy czujesz, że Twoje trudności są traktowane poważnie?",
						"Czy potraficie wspierać się bez narzucania sobie rozwiązań?",
						"Jak ważne jest dla Ciebie praktyczne pomaganie sobie nawzajem?",
						"Jak ważne jest dla Ciebie samo wysłuchanie i obecność drugiej osoby?",
					],
				],
				[
					"Własne życie i przestrzeń",
					[
						"Czy nie masz problemu z tym, że przyjaciel lub przyjaciółka spędza czas z innymi?",
						"Czy możecie mieć odmienne zainteresowania bez poczucia oddalania się?",
						"Czy szanujecie wzajemnie potrzebę odpoczynku i samotności?",
						"Jak ważne jest dla Ciebie częste utrzymywanie kontaktu?",
						"Jak ważne jest dla Ciebie, żeby przyjaźń nie ograniczała innych znajomości?",
					],
				],
				[
					"Różnice i akceptacja",
					[
						"Czy potraficie akceptować swoje odmienne poglądy?",
						"Czy czujesz, że druga osoba szanuje Twoje wybory?",
						"Czy możecie otwarcie mówić, że czegoś nie lubicie?",
						"Jak ważne jest dla Ciebie posiadanie podobnego spojrzenia na świat?",
						"Jak ważne jest dla Ciebie poznawanie perspektywy odmiennej od własnej?",
					],
				],
				[
					"Wspólny czas i aktywności",
					[
						"Czy łatwo znajdujecie pomysły na wspólne spędzanie czasu?",
						"Czy oboje proponujecie spotkania i aktywności?",
						"Czy potraficie cieszyć się prostymi, niewymagającymi planowania chwilami?",
						"Jak ważne jest dla Ciebie regularne spotykanie się na żywo?",
						"Jak ważne jest dla Ciebie odkrywanie nowych miejsc i aktywności razem?",
					],
				],
				[
					"Szczerość i trudne tematy",
					[
						"Czy potrafisz powiedzieć przyjacielowi lub przyjaciółce, że coś Cię zabolało?",
						"Czy druga osoba umie przyjąć konstruktywną uwagę?",
						"Czy po nieporozumieniu potraficie wrócić do normalnego kontaktu?",
						"Jak ważne jest dla Ciebie mówienie sobie prawdy nawet wtedy, gdy jest niewygodna?",
						"Jak ważne jest dla Ciebie delikatne przekazywanie krytycznych uwag?",
					],
				],
				[
					"Pamięć i drobne gesty",
					[
						"Czy ta osoba pamięta o ważnych dla Ciebie wydarzeniach?",
						"Czy zauważasz, że interesuje się Twoim codziennym życiem?",
						"Czy drobne gesty z jej strony sprawiają Ci przyjemność?",
						"Jak ważne jest dla Ciebie pamiętanie o urodzinach i ważnych datach?",
						"Jak ważne jest dla Ciebie spontaniczne okazywanie wdzięczności?",
					],
				],
				[
					"Bliskość i komfort",
					[
						"Czy możesz okazać tej osobie sympatię w sposób, który jest dla was obojga naturalny?",
						"Czy potraficie rozmawiać o tym, co jest dla was komfortowe w kontakcie?",
						"Czy druga osoba szanuje Twoją potrzebę dystansu lub większej bliskości?",
						"Jak ważne jest dla Ciebie okazywanie ciepła w przyjaźni?",
						"Jak ważne jest dla Ciebie, żeby bliskość nie oznaczała obowiązku stałej dostępności?",
					],
				],
				[
					"Trwałość przyjaźni",
					[
						"Czy wierzysz, że wasza przyjaźń przetrwa okresy rzadszego kontaktu?",
						"Czy obie strony starają się utrzymywać tę relację?",
						"Czy potraficie odnaleźć się po dłuższej przerwie w rozmowach?",
						"Jak ważne jest dla Ciebie utrzymywanie przyjaźni przez wiele lat?",
						"Jak ważne jest dla Ciebie regularne rozmawianie o tym, jak układa się wasza przyjaźń?",
					],
				],
			],
		},

		Małżeństwo: {
			sections: [
				[
					"Partnerstwo na co dzień",
					[
						"Czy czujesz, że codzienne obowiązki są dzielone w uczciwy sposób?",
						"Czy możecie liczyć na siebie przy podejmowaniu zwykłych decyzji?",
						"Czy oboje macie wpływ na organizację wspólnego życia?",
						"Jak ważny jest dla Ciebie równy podział obowiązków?",
						"Jak ważne jest dla Ciebie wspólne ustalanie zasad prowadzenia domu?",
					],
				],
				[
					"Komunikacja i słuchanie",
					[
						"Czy rozmawiacie o sprawach, które mogą wpływać na wasze wspólne życie?",
						"Czy czujesz, że współmałżonek lub współmałżonka bierze Twoje zdanie pod uwagę?",
						"Czy potraficie mówić o niezadowoleniu bez wzajemnego atakowania?",
						"Jak ważne są dla Ciebie regularne rozmowy o stanie waszej relacji?",
						"Jak ważne jest dla Ciebie omawianie decyzji przed ich podjęciem?",
					],
				],
				[
					"Zaufanie i odpowiedzialność",
					[
						"Czy możesz ufać drugiej osobie w sprawach dotyczących wspólnego życia?",
						"Czy oboje bierzecie odpowiedzialność za własne decyzje?",
						"Czy potraficie przyznać się do błędu i naprawić jego skutki?",
						"Jak ważna jest dla Ciebie przewidywalność w codziennym życiu?",
						"Jak ważne jest dla Ciebie wspólne ustalanie zasad odpowiedzialności?",
					],
				],
				[
					"Konflikty i naprawianie relacji",
					[
						"Czy potraficie rozwiązywać konflikty bez obrażania się przez długi czas?",
						"Czy po sporze obie strony próbują zrozumieć, co poszło nie tak?",
						"Czy umiecie wrócić do trudnego tematu bez ponownego eskalowania konfliktu?",
						"Jak ważne jest dla Ciebie szybkie wyjaśnianie nieporozumień?",
						"Jak ważne jest dla Ciebie korzystanie z pomocy z zewnątrz, gdy sami nie możecie dojść do porozumienia?",
					],
				],
				[
					"Bliskość i czułość",
					[
						"Czy czujesz się emocjonalnie blisko współmałżonka lub współmałżonki?",
						"Czy potraficie okazywać sobie czułość w sposób komfortowy dla obu osób?",
						"Czy znajdujecie czas na bycie razem poza obowiązkami?",
						"Jak ważne jest dla Ciebie regularne okazywanie czułości?",
						"Jak ważne jest dla Ciebie pielęgnowanie bliskości mimo codziennych obowiązków?",
					],
				],
				[
					"Granice i wzajemny szacunek",
					[
						"Czy druga osoba respektuje Twoje granice i prywatność?",
						"Czy możecie różnić się zdaniem bez prób kontrolowania siebie nawzajem?",
						"Czy czujesz, że Twoje potrzeby są traktowane poważnie?",
						"Jak ważne jest dla Ciebie zachowanie indywidualnej przestrzeni w małżeństwie?",
						"Jak ważne jest dla Ciebie wspólne ustalanie granic wobec innych osób?",
					],
				],
				[
					"Finanse i bezpieczeństwo",
					[
						"Czy potraficie otwarcie rozmawiać o stanie wspólnych finansów?",
						"Czy wasze podejście do wydawania i oszczędzania pieniędzy jest możliwe do pogodzenia?",
						"Czy ważne decyzje finansowe podejmujecie w sposób przejrzysty?",
						"Jak ważne jest dla Ciebie posiadanie wspólnego planu finansowego?",
						"Jak ważne jest dla Ciebie zachowanie części pieniędzy do indywidualnej dyspozycji?",
					],
				],
				[
					"Rodzina i relacje z bliskimi",
					[
						"Czy potraficie wspólnie ustalać granice wobec rodzin i znajomych?",
						"Czy szanujecie różnice wynikające z wychowania w różnych domach?",
						"Czy wspieracie się w kontaktach z bliskimi, kiedy pojawiają się trudności?",
						"Jak ważne jest dla Ciebie utrzymywanie regularnych kontaktów z rodziną?",
						"Jak ważne jest dla Ciebie, żeby sprawy małżeńskie pozostawały prywatne?",
					],
				],
				[
					"Dom i obowiązki",
					[
						"Czy jesteś zadowolony lub zadowolona z organizacji codziennych obowiązków?",
						"Czy oboje zauważacie pracę wykonywaną przez drugą osobę?",
						"Czy potraficie zmieniać podział obowiązków, kiedy zmieniają się okoliczności?",
						"Jak ważna jest dla Ciebie stała rutyna domowa?",
						"Jak ważna jest dla Ciebie elastyczność w organizacji wspólnego domu?",
					],
				],
				[
					"Plany i wspólna przyszłość",
					[
						"Czy wasze najważniejsze plany na przyszłość są ze sobą zgodne?",
						"Czy potraficie rozmawiać o zmianach, których możecie potrzebować w kolejnych latach?",
						"Czy czujesz, że druga osoba uwzględnia Twoje cele w waszych planach?",
						"Jak ważne jest dla Ciebie planowanie długoterminowe?",
						"Jak ważna jest dla Ciebie gotowość do zmiany planów, gdy życie przynosi niespodzianki?",
					],
				],
				[
					"Wsparcie i rozwój osobisty",
					[
						"Czy współmałżonek lub współmałżonka wspiera Twoje osobiste ambicje?",
						"Czy potraficie cieszyć się z rozwoju drugiej osoby?",
						"Czy macie przestrzeń na naukę i rozwijanie własnych zainteresowań?",
						"Jak ważne jest dla Ciebie rozwijanie się razem jako para?",
						"Jak ważne jest dla Ciebie wspieranie odrębnych celów każdej osoby?",
					],
				],
				[
					"Satysfakcja i pielęgnowanie relacji",
					[
						"Czy czujesz, że wasze małżeństwo jest ważne dla obu stron?",
						"Czy oboje podejmujecie działania, żeby wasza relacja była dobra?",
						"Czy potraficie zauważać i doceniać to, co działa między wami?",
						"Jak ważne jest dla Ciebie regularne spędzanie czasu tylko we dwoje?",
						"Jak ważne jest dla Ciebie wspólne szukanie sposobów na poprawę relacji?",
					],
				],
			],
		},

		"Inna relacja": {
			sections: [
				[
					"Charakter waszej relacji",
					[
						"Czy oboje podobnie rozumiecie charakter waszej relacji?",
						"Czy obecny sposób kontaktu odpowiada Ci?",
						"Czy czujesz, że wasza relacja ma dla obu stron znaczenie?",
						"Jak ważne jest dla Ciebie jasne określenie charakteru relacji?",
						"Jak ważne jest dla Ciebie pozostawienie jej przestrzeni do naturalnego rozwoju?",
					],
				],
				[
					"Porozumienie",
					[
						"Czy potraficie jasno przekazywać sobie informacje?",
						"Czy masz poczucie, że druga osoba rozumie Twoje intencje?",
						"Czy zwykle udaje wam się wyjaśniać nieporozumienia?",
						"Jak ważne jest dla Ciebie bezpośrednie mówienie o problemach?",
						"Jak ważne jest dla Ciebie dopasowanie sposobu komunikacji do sytuacji?",
					],
				],
				[
					"Zaufanie i wiarygodność",
					[
						"Czy zachowanie drugiej osoby daje Ci poczucie zaufania?",
						"Czy możecie polegać na wzajemnych ustaleniach?",
						"Czy druga osoba jest wobec Ciebie szczera w ważnych sprawach?",
						"Jak ważna jest dla Ciebie konsekwencja w działaniu?",
						"Jak ważne jest dla Ciebie otwarte wyjaśnianie wątpliwości?",
					],
				],
				[
					"Emocje i wzajemne zrozumienie",
					[
						"Czy możesz mówić tej osobie o swoim samopoczuciu?",
						"Czy czujesz, że druga osoba próbuje zrozumieć Twoje emocje?",
						"Czy potraficie zachować spokój, kiedy jedno z was przeżywa trudniejszy moment?",
						"Jak ważne jest dla Ciebie emocjonalne wsparcie w tej relacji?",
						"Jak ważne jest dla Ciebie rozpoznawanie i szanowanie różnych sposobów przeżywania emocji?",
					],
				],
				[
					"Granice i komfort",
					[
						"Czy druga osoba respektuje Twoje granice?",
						"Czy możesz jasno powiedzieć, na co się nie zgadzasz?",
						"Czy czujesz, że nie musisz robić niczego wbrew sobie, żeby utrzymać tę relację?",
						"Jak ważne jest dla Ciebie omawianie granic na początku współpracy lub znajomości?",
						"Jak ważne jest dla Ciebie możliwość zmiany wcześniejszych ustaleń?",
					],
				],
				[
					"Współpraca i podział ról",
					[
						"Czy podział odpowiedzialności między wami jest zrozumiały?",
						"Czy obie osoby wywiązują się z ustaleń?",
						"Czy potraficie poprosić się nawzajem o pomoc?",
						"Jak ważne jest dla Ciebie precyzyjne określenie obowiązków?",
						"Jak ważna jest dla Ciebie możliwość elastycznego zmieniania ról?",
					],
				],
				[
					"Różnice i podejmowanie decyzji",
					[
						"Czy potraficie podejmować decyzje mimo różnych opinii?",
						"Czy druga osoba bierze pod uwagę Twoje argumenty?",
						"Czy znajdujecie rozwiązania, które uwzględniają potrzeby obu stron?",
						"Jak ważne jest dla Ciebie podejmowanie decyzji wspólnie?",
						"Jak ważne jest dla Ciebie szybkie podejmowanie decyzji zamiast długich dyskusji?",
					],
				],
				[
					"Czas i zaangażowanie",
					[
						"Czy ilość czasu poświęcanego tej relacji jest dla Ciebie odpowiednia?",
						"Czy obie strony wykazują podobne zaangażowanie?",
						"Czy potraficie ustalić termin lub sposób kontaktu, który odpowiada obu osobom?",
						"Jak ważna jest dla Ciebie regularność kontaktu?",
						"Jak ważna jest dla Ciebie możliwość spontanicznego kontaktu?",
					],
				],
				[
					"Wartości i zasady",
					[
						"Czy wasze podstawowe zasady postępowania są ze sobą zgodne?",
						"Czy szanujecie swoje różnice światopoglądowe?",
						"Czy potraficie rozmawiać o tym, co uważacie za uczciwe?",
						"Jak ważne jest dla Ciebie podobne podejście do odpowiedzialności?",
						"Jak ważne jest dla Ciebie, żeby druga osoba kierowała się podobnymi wartościami?",
					],
				],
				[
					"Trudności i napięcia",
					[
						"Czy potraficie rozmawiać o napięciach, zanim staną się większym problemem?",
						"Czy druga osoba stara się zrozumieć Twoje zastrzeżenia?",
						"Czy po trudnej sytuacji możecie wrócić do współpracy lub kontaktu?",
						"Jak ważne jest dla Ciebie szybkie reagowanie na problemy?",
						"Jak ważne jest dla Ciebie dokładne przeanalizowanie problemu przed podjęciem działania?",
					],
				],
				[
					"Wzajemne korzyści i wsparcie",
					[
						"Czy czujesz, że ta relacja wnosi coś wartościowego do Twojego życia?",
						"Czy obie strony mają możliwość wyrażania swoich potrzeb?",
						"Czy potraficie doceniać wzajemny wkład?",
						"Jak ważne jest dla Ciebie wzajemne motywowanie się?",
						"Jak ważne jest dla Ciebie praktyczne wsparcie w realizacji celów?",
					],
				],
				[
					"Dalsze funkcjonowanie relacji",
					[
						"Czy obecny kierunek rozwoju relacji Ci odpowiada?",
						"Czy widzisz możliwość utrzymania tej relacji w dłuższej perspektywie?",
						"Czy potraficie rozmawiać o zmianach, które mogą być potrzebne?",
						"Jak ważne jest dla Ciebie długoterminowe utrzymywanie tej relacji?",
						"Jak ważne jest dla Ciebie okresowe sprawdzanie, czy dotychczasowe zasady nadal wam odpowiadają?",
					],
				],
			],
		},
	};

	function createQuestionnaire(category) {
		const source = categories[category] || categories["Inna relacja"];

		const sections = source.sections.map((section, sectionIndex) => ({
			id: `section-${sectionIndex + 1}`,
			name: section[0],
			questions: section[1].map((text, questionIndex) => ({
				id: `q-${sectionIndex + 1}-${questionIndex + 1}`,
				text,
				type: questionIndex < 3 ? "experience" : "preference",
			})),
		}));

		const questions = sections.flatMap((section) => section.questions);

		if (questions.length !== 60) {
			throw new Error(
				`Kategoria "${category}" ma ${questions.length} pytań zamiast 60.`,
			);
		}

		return {
			id: `ai-relacje-${category.toLowerCase().replaceAll(" ", "-")}-v1`,
			title: `Kwestionariusz: ${category}`,
			relationship: category,
			totalQuestions: questions.length,
			minValue: 0,
			maxValue: 100,
			sections,
			questions,
		};
	}

	const sets = {};

	Object.keys(categories).forEach((category) => {
		sets[category] = createQuestionnaire(category);
	});

	window.AI_RELACJE_QUESTIONNAIRE = {
		...sets["Inna relacja"],
		sets,

		getForRelationship(relationship) {
			return sets[relationship] || sets["Inna relacja"];
		},
	};

	console.info(
		"AI RELACJE: załadowano zestawy pytań:",
		Object.keys(sets).map((category) => ({
			category,
			questions: sets[category].totalQuestions,
		})),
	);
})();
