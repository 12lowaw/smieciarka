// Wszystkie teksty i dialogi
export const TEXTS = {
  start: {
    title: 'Elektrobus',
    tagline: 'miasto w obiegu',
    fullName: 'Elektrobus: miasto w obiegu',
    binSign: 'Znak przekreślonego kosza: nie wyrzucaj do zwykłych śmieci',
    subtitle: 'Oddaj do punktu zbierania. Odzyskaj surowce. Zamknij obieg.',
    howTo: [
      '🚚 Prowadź śmieciarkę: klawisze W, A, S, D albo strzałki.',
      '♻️ Zbieraj stary sprzęt z PSZOK-ów i specjalnych pojemników.',
      '🏭 Gdy paka jest pełna, jedź na zakład.',
      '🪛 W zakładzie wyjmij ważne części i wyślij je w dobre miejsce.',
      '⚙️ Resztę zmieli rozdrabniarka. Wyjdą z niej surowce.',
      '🔋 Baterie jadą na specjalny zakład.',
      '🏗️ W fabryce zbuduj coś nowego z surowców.',
      '⚠️ W domu niczego nie rozkręcaj. Robią to specjaliści.',
    ],
    classMode: 'Zagrajcie całą klasą i porównajcie wyniki. Potem zróbcie w szkole prawdziwą zbiórkę starego sprzętu.',
  },
  intro: [
    'Cześć! Jestem Volta i jadę z tobą.',
    'Zbieramy stary sprzęt z PSZOK-ów i pojemników.',
    'Prowadź klawiszami WASD.',
    'Pełną pakę zawieź na zakład.',
  ],
  hints: {
    bin: 'Klikaj sprzęt, żeby załadować go na pakę.',
    network: 'Więcej punktów zbierania to mniej sprzętu w zwykłych koszach.',
  },
  brand: {
    note: 'Prototyp konkursowy – V ElektroEkologiczny Hackathon',
  },
  // scenariusze dni; tytuły nawiązują do tematów warsztatów Centrum ElektroEkologii
  scenario: {
    heading: 'Zadanie dnia', start: 'Przyjmuję zadanie', goal: 'Cel:', done: '✅ Cel osiągnięty', missed: '❌ Cel nieosiągnięty',
    days: [
      { title: 'Nie wyrzucaj – oddaj do recyklingu', story: 'Ludzie zaczęli oddawać stary sprzęt. Zbierz go, zanim punkty się przepełnią.', goal: 'Odzyskaj co najmniej 8 sztuk sprzętu i baterii.' },
      { title: 'Co kryje smartfon?', story: 'W środku sprzętu są cenne metale. Zobacz to w zakładzie.', goal: 'Rozłóż w zakładzie co najmniej 3 urządzenia.' },
      { title: 'Znikające pierwiastki', story: 'Surowce na Ziemi kiedyś się skończą. Użyj ich jeszcze raz.', goal: 'Zbuduj w fabryce co najmniej jedną rzecz.' },
    ],
  },
  badges: {
    title: '🏅 Odznaki', locked: 'do zdobycia',
    list: {
      noLoss: ['Zero strat', 'Nic nie przepadło'],
      metals: ['Łowca metali', 'Odzyskaj 15 razy stal, aluminium lub miedź'],
      battery: ['Łowca baterii', 'Wyślij 10 baterii na specjalny zakład'],
      maker: ['Budowniczy obiegu', 'Zbuduj 4 różne rzeczy'],
      goals: ['Wszystkie zadania', 'Osiągnij cel każdego dnia'],
      catalog: ['Znawca sprzętu', 'Odkryj 20 pozycji w katalogu'],
    },
  },
  sound: { music: 'Muzyka', effects: 'Efekty dźwiękowe' },
  demo: {
    step: 'Krok', run: '▶ Pokaż ten krok', auto: '⏩ Cały pokaz', stop: '⏸ Zatrzymaj', again: '↺ Od nowa', exit: '✕ Wyjdź',
    hint: 'Możesz też klikać samodzielnie.',
    stages: {
      start: ['Start', 'Stary sprzęt często leży w szufladzie albo trafia do zwykłego kosza. Pokażemy, gdzie powinien trafić.'],
      miasto: ['Miasto', 'Śmieciarka objeżdża PSZOK-i i pojemniki, a potem jedzie na zakład.'],
      zbieranie: ['Zbiórka', 'Ładujemy sprzęt na pakę. Baterie od razu trafiają do osobnej skrzynki.'],
      zaklad: ['Zakład', 'Wyjmujemy ważne części, a resztę mieli rozdrabniarka.'],
      baterie: ['Baterie', 'Baterie jadą na specjalny zakład, który odzyskuje z nich metale.'],
      fabryka: ['Fabryka', 'Z odzyskanych surowców budujemy nowe rzeczy.'],
      dzien: ['Koniec dnia', 'Patrzymy, ile sprzętu udało się uratować. Za punkty budujemy nowy punkt zbierania.'],
      final: ['Finał', 'Wynik, odznaki i quiz. Demo pokazuje jeden dzień z trzech.'],
    },
  },
  facts: {
    title: '💡 Czy wiesz, że…', source: 'Źródło: centrumelektroekologii.pl',
    list: [
      'Na jednego mieszkańca UE przypada 16 kg elektrośmieci rocznie, a zbiera się i przetwarza tylko 7 kg.',
      'W europejskich elektrośmieciach z 2022 r. było około 1 mln ton bardzo ważnych (krytycznych) surowców.',
    ],
    next: 'Chcesz wiedzieć więcej? Centrum ElektroEkologii prowadzi warsztaty dla szkół: centrumelektroekologii.pl/warsztaty',
  },
  safety: {
    noDiy: '⚠️ W domu niczego nie rozkręcaj. Robią to specjaliści w zakładzie.',
  },
  law: {
    title: '⚖️ Przepisy – rozwiń',
    rule: 'Starego sprzętu nie wolno wyrzucać razem z innymi śmieciami. Oddaj go do PSZOK-u (punktu zbiórki w gminie), do punktu zbierania albo do sklepu. Zużyte baterie wrzucaj do pojemników na baterie.',
  },
  city: {
    helpTitle: '📖 Instrukcja – rozwiń',
    help: ['⌨️ Trzymaj W, A, S, D albo strzałki, żeby jechać.', '♻️ Wjedź na PSZOK lub pojemnik, żeby go otworzyć.', '🔢 Liczba nad punktem to ilość sprzętu. Gdy się przepełni, sprzęt przepada.', '🔋 Baterie mają osobną skrzynkę.', '🏭 Pełna paka? Jedź na zakład.', '⏸ Esc – przerwa.'],
    finish: 'Zakończ zbiórkę ➜', pause: '⏸ Pauza', paused: 'Pauza', resume: 'Wracam do zbiórki',
  },
  spots: { ebin: 'Pojemnik na zużyty sprzęt', battery: 'Pojemnik na zużyte baterie', pszok: 'PSZOK', school: 'Punkt zbierania w szkole', shop: 'Punkt zbierania w sklepie' },
  transport: {
    plant: { title: 'Jedziemy na zakład', desc: 'Śmieciarka wiezie stary sprzęt do rozłożenia.', from: 'PSZOK i pojemniki', to: 'Zakład przetwarzania' },
    battery: { title: 'Baterie jadą na specjalny zakład', desc: 'Tam specjaliści bezpiecznie się nimi zajmą i odzyskają metale.', recovered: 'Zakład odzyska:', from: 'Zakład przetwarzania', to: 'Specjalny zakład baterii' },
    factory: { title: 'Surowce jadą do fabryki', desc: 'Zrobimy z nich nowe rzeczy.', from: 'Zakłady', to: 'Fabryka' },
    skip: 'Dalej ➜',
  },
  plant: {
    title: 'Zakład przetwarzania', send: 'Dalej ➜', ready: 'Gotowe!',
    done: '🪛 Rozłożone urządzenia', removed: '🔋 Wyjęte baterie', materials: 'Odzyskane surowce', empty: 'Tu pojawią się odzyskane surowce.',
    hint: 'Najpierw wyjmij ważne części. Resztę zmieli maszyna.',
  },
  // uproszczony opis tego, co dzieje się w zakładzie
  process: {
    phases: ['1. Wyjmij części', '2. Rozdrabniarka'],
    pickFirst: 'Najpierw kliknij część, potem miejsce.', howTo: 'Kliknij część, a potem miejsce, do którego ma trafić.',
    parts: {
      battery: { label: 'Bateria', icon: '🔋' }, pcb: { label: 'Płytka z elektroniką', icon: '🟩' }, lcd: { label: 'Ekran', icon: '🖥️' },
      cable: { label: 'Kabel', icon: '🔌' }, capacitor: { label: 'Kondensator', icon: '🛢️' },
    },
    targets: {
      batteryPlant: { label: 'Zakład od baterii', icon: '🔋', why: 'Baterię trzeba wyjąć, bo zgnieciona może się zapalić.' },
      smelter: { label: 'Huta metali', icon: '🔥', why: 'W płytce jest miedź, a czasem srebro i złoto. Huta je odzyska.' },
      screenLine: { label: 'Zakład od ekranów', icon: '🖥️', why: 'Ekrany rozkłada się osobno.' },
      cableLine: { label: 'Przeróbka kabli', icon: '🧵', why: 'Z kabli odzyskuje się miedź i plastik.' },
      capacitorPlant: { label: 'Zakład od kondensatorów', icon: '🏭', why: 'Kondensator magazynuje prąd i może mieć szkodliwe substancje.' },
    },
    shred: '⚙️ Włącz rozdrabniarkę', shredInfo: 'Maszyna zmieli resztę i rozdzieli materiały.',
    lamp: {
      title: 'Świetlówka', info: 'W świetlówce jest trująca rtęć. Zajmuje się nią specjalna, szczelna maszyna.', button: '💡 Włącz maszynę do świetlówek',
    },
  },
  factory: {
    title: 'Nocna zmiana w fabryce',
    desc: 'Wybierz recepturę, potem klikaj surowce, aż wszystkie pola się wypełnią.',
    helpTitle: '📖 Jak budować – rozwiń', bench: 'Stół roboczy:', cancel: 'Odłóż', wrong: 'Ta receptura tego nie potrzebuje.',
    build: 'Zbuduj', done: '✔ Zbudowane', missing: 'Brakuje surowców', next: 'Koniec zmiany ➜',
    built: 'gotowe! Z odpadu powstał produkt.',
  },
  knowledge: {
    catalog: '📚 Katalog sprzętu', glossary: '📖 Słownik pojęć', close: 'Zamknij',
    found: 'Odkryte', unknown: 'Jeszcze nie znaleziono',
    terms: [
      ['Elektroodpady', 'Stary lub zepsuty sprzęt na prąd albo baterie.'],
      ['PSZOK', 'Miejsce w gminie, gdzie oddasz stary sprzęt i inne trudne odpady.'],
      ['Zakład przetwarzania', 'Miejsce, w którym specjaliści rozkładają stary sprzęt.'],
      ['Rozdrabniarka', 'Duża maszyna, która mieli sprzęt na małe kawałki.'],
      ['Surowce', 'Materiały, z których robi się rzeczy: np. miedź, stal, plastik.'],
      ['Recykling', 'Zrobienie czegoś nowego z odpadów.'],
      ['Przekreślony kosz', 'Znak: nie wyrzucaj do zwykłego kosza.'],
    ],
  },
  quiz: {
    title: '🧠 Sprawdź się', good: '✅ Dobrze!', bad: '❌ Nie tym razem.', points: 'pkt', count: 3,
    questions: [
      { q: 'Gdzie oddasz stary telefon?', a: ['Do PSZOK-u lub punktu zbierania', 'Do zwykłego kosza', 'Do pojemnika na szkło'], why: 'Telefon to elektroodpad.' },
      { q: 'Co oznacza przekreślony kosz na urządzeniu?', a: ['Nie wyrzucaj do zwykłego kosza', 'Urządzenie jest zepsute', 'Wyrzuć po wyjęciu kabla'], why: 'Taki sprzęt zbiera się osobno.' },
      { q: 'Co zrobić ze spuchniętą baterią?', a: ['Nie ściskać i poprosić dorosłego o pomoc', 'Przebić ją', 'Wrzucić do zwykłego kosza'], why: 'Taka bateria może się zapalić.' },
      { q: 'Kto powinien rozkręcać stary sprzęt?', a: ['Specjaliści w zakładzie', 'Ja w domu', 'Nikt, trzeba go zakopać'], why: 'W środku mogą być niebezpieczne części.' },
      { q: 'Dlaczego baterię wyjmuje się przed mieleniem?', a: ['Zgnieciona może się zapalić', 'Żeby było ciszej', 'Bo jest za twarda'], why: 'Uszkodzona bateria to ryzyko pożaru.' },
      { q: 'Co zrobić przed oddaniem laptopa?', a: ['Wylogować się i usunąć swoje pliki', 'Nic', 'Tylko zamknąć klapę'], why: 'Inaczej ktoś może zobaczyć twoje dane.' },
      { q: 'Ile z 16 kg elektrośmieci na mieszkańca UE zbiera się i przetwarza?', a: ['Około 7 kg', 'Całe 16 kg', 'Około 1 kg'], why: 'Tak podaje Centrum ElektroEkologii.' },
    ],
  },
  reactions: {
    deposited: ['Rozładowane! Wieczorem bierzemy się za rozkładanie.'],
    goodPick: ['Załadowane!', 'Mamy go. Surowce uratowane.', 'Świetnie, ląduje na pace.'],
    overflow: ['Punkt się przepełnił! Sprzęt przepadł.', 'Za późno, jeden punkt już nie mieści sprzętu.'],
    wrongPick: ['To zwykły śmieć, zostaw go.', 'Bez znaku kosza zostaje tutaj.', 'Nie tym razem, to nie elektroodpad.'],
    cargoFull: ['Paka pełna! Jedź na zakład.'],
    emptyCargo: ['Paka pusta. Objedź PSZOK-i i pojemniki.'],
    materialOk: ['Pasuje!', 'Dobrze.', 'Tak jest, wraca do obiegu.'],
    materialWrong: ['To nie tam.', 'Spróbuj inne miejsce.', 'Prawie! Pomyśl jeszcze raz.'],
    streak: ['Seria! Punkty liczą się mocniej.'],
  },
  dayEnd: {
    lostTitle: '⚠️ Stracone (przepełnione punkty)', lostSome: 'Ten sprzęt nie wrócił do obiegu.', lostNone: 'Dziś nic nie przepadło!',
    good: ['Świetny dzień! Miasto naprawdę krąży w obiegu.', 'Większość sprzętu uratowana. Tak trzymaj!', 'Punkty zbiórki są pod kontrolą.'],
    ok: ['Niezły wynik. Sieć punktów pomoże jeszcze bardziej.', 'Jesteśmy na dobrej drodze.', 'Sporo uratowane, ale jest o co walczyć.'],
    bad: ['Jutro będzie lepiej. Zbuduj punkt zbierania.', 'Każdy uratowany sprzęt się liczy. Rozbudujmy sieć.', 'Nie zrażaj się. Więcej punktów to więcej uratowanego sprzętu.'],
  },
  network: {
    pszok: { title: 'PSZOK', desc: 'Punkt Selektywnego Zbierania Odpadów Komunalnych. Prowadzi go gmina.' },
    school: { title: 'Punkt w szkole', desc: 'Uczniowie przynoszą stary sprzęt, zamiast wyrzucać go do kosza.' },
    shop: { title: 'Punkt w sklepie', desc: 'Duży sklep z elektroniką przyjmie małe urządzenia nawet bez zakupu.' },
  },
  missions: [
    { id: 'm1', title: 'Znajdź przekreślony kosz', desc: 'Znajdź w domu urządzenie z tym znakiem i pokaż je domownikom.' },
    { id: 'm2', title: 'Gdzie jest PSZOK?', desc: 'Sprawdź z domownikami, gdzie jest najbliższy PSZOK lub punkt zbierania.' },
    { id: 'm3', title: 'Policz stare ładowarki', desc: 'Policz nieużywane ładowarki w szufladzie. Zapytaj, które można oddać.' },
    { id: 'm4', title: 'Czysty stary telefon', desc: 'Z rodzicem: wylogowanie, przywrócenie ustawień fabrycznych i wyjęcie kart.' },
    { id: 'm5', title: 'Zapytaj w sklepie', desc: 'Przy okazji zakupów z dorosłym zapytaj, czy sklep przyjmie stary sprzęt.' },
    { id: 'm6', title: 'Lista na zbiórkę', desc: 'Zróbcie w klasie listę sprzętu, który można przynieść na szkolną zbiórkę.' },
    { id: 'm7', title: 'Żarówkowy detektyw', desc: 'Bez wykręcania sprawdź na opakowaniach w domu, które żarówki to LED.' },
    { id: 'm8', title: 'Pudełko na baterie', desc: 'Ustalcie w domu osobne pudełko na zużyte baterie do oddania.' },
  ],
  final: {
    tiers: [
      { min: 85, title: 'Mistrz obiegu', text: 'Prawie nic nie przepadło. To miasto może brać z ciebie przykład.' },
      { min: 70, title: 'Strażnik surowców', text: 'Świetna robota! Większość surowców wróciła do obiegu.' },
      { min: 40, title: 'Obieg się rozkręca', text: 'Dobry początek. Rozbuduj sieć i spróbuj uratować więcej.' },
      { min: 0, title: 'Czas na rewanż', text: 'Teraz znasz znak kosza. Zagraj jeszcze raz!' },
    ],
    credits: 'V ElektroEkologiczny Hackathon · Muzyka i efekty generowane w grze',
  },
};
