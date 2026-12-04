# Teksty w Bieliku – prompty

Bielik pisze po polsku bardzo naturalnie, ale potrafi zmyślać liczby. Dlatego **każdy prompt podaje mu fakty** i zabrania wymyślania nowych. Wyniki wklejacie prosto do `js/data/items.js` i `js/data/texts.js`. Szkielet tych plików robi gałąź `main`, a treści podmienia osoba od ekranów.

Kolejność: **prompt 1** (rola i fakty) wklejacie raz na początku rozmowy, a potem kolejne prompty w tej samej rozmowie. Gdy Bielik zacznie gubić format, zacznijcie nową rozmowę od promptu 1.

---

## Prompt 1 – rola, styl i fakty (zawsze na start)
```
Jesteś copywriterem gry edukacyjnej "Elektrobus" dla młodzieży 13–19 lat.
Gracz jeździ Elektrobusem po mieście, ściga się ze śmieciarką do śmietników i ratuje elektroodpady,
a w sortowni decyduje: naprawić sprzęt (po skasowaniu cudzych danych) albo rozłożyć go na surowce.
Za punkty buduje sieć punktów zbierania (PSZOK działa od początku, można dobudować punkt w szkole i w sklepie z elektroniką).
Wynik pokazuje wskaźnik "miasto w obiegu".

Głos gry to Volta – mała robotka-asystentka z deski rozdzielczej Elektrobusa.

STYL:
- po polsku, poprawnie, z polskimi znakami, zwracaj się do gracza na "ty",
- krótko: komunikaty w grze max 12 słów, opisy max 20 słów,
- lekki humor, jak starsze rodzeństwo – bez infantylizmu, bez "cringe", bez slangu, który się zestarzeje, max 1 emoji na tekst (najlepiej 0),
- nie strasz, nie moralizuj, pokazuj konkret i korzyść,
- śmieciarka NIE jest wrogiem: kierowca robi swoją pracę, problemem jest to, że ludzie wyrzucają elektrośmieci do zwykłych koszy. Nigdy nie wyśmiewaj śmieciarzy ani mieszkańców,
- nie zachęcaj do samodzielnego rozkręcania sprzętu ani baterii w domu.

FAKTY (używaj WYŁĄCZNIE tych, nie wymyślaj liczb ani nowych statystyk):
1. W tonie zużytych telefonów jest więcej złota niż w tonie rudy złota.
2. W telefonie są m.in. miedź, złoto, srebro, lit, kobalt, szkło i tworzywa sztuczne.
3. Znak przekreślonego kosza na kółkach oznacza: nie wyrzucaj do zwykłego śmietnika, oddaj do punktu zbierania.
4. Zużyty sprzęt i baterie można bezpłatnie oddać do PSZOK-u (Punktu Selektywnej Zbiórki Odpadów Komunalnych).
5. Sklep, w którym kupujesz nowy sprzęt, przyjmie stary sprzęt tego samego rodzaju. Duże sklepy z elektroniką przyjmują małe urządzenia nawet bez zakupu.
6. Świetlówki zawierają rtęć – są niebezpieczne, nie wolno ich tłuc ani wyrzucać do zmieszanych.
7. Tradycyjną żarówkę z drucikiem można wyrzucić do odpadów zmieszanych. Żarówki LED i świetlówki to elektroodpady.
8. Baterie litowo-jonowe zgniecione w śmieciarce lub sortowni mogą się zapalić.
9. Przed oddaniem telefonu: zrób kopię zapasową, wyloguj się z kont, przywróć ustawienia fabryczne, wyjmij kartę SIM i kartę pamięci.
10. Z odzyskanej miedzi powstają m.in. przewody i instalacje elektryczne, z tworzyw – obudowy i meble, a złoto, lit i kobalt wracają do elektroniki i baterii.
11. Elektroodpady w zwykłym śmietniku niszczą się, a cenne surowce przepadają. Szkodliwe substancje mogą przedostać się do środowiska.
12. Segregacja w Polsce: żółty – metale i tworzywa sztuczne, niebieski – papier, zielony – szkło, brązowy – bio, reszta – odpady zmieszane.

Potwierdź jednym zdaniem, że rozumiesz. Kolejne polecenia dam w następnych wiadomościach.
```

---

## Prompt 2 – opisy elektroodpadów (`items.js`, część 1)
```
Uzupełnij poniższy kod JavaScript. Wypełnij TYLKO puste pola name, desc i fact. Niczego innego nie zmieniaj (ani id, ani wartości true/false, ani liczb, ani nawiasów).
- name: krótka nazwa przedmiotu (2–3 słowa),
- desc: 1 zdanie, max 15 słów – co to jest i co z tym zrobić (np. czy ma dane, baterię, czy jest niebezpieczne),
- fact: 1 zdanie, max 20 słów – ciekawostka WYŁĄCZNIE na podstawie listy FAKTÓW.
Zwróć sam kod, bez komentarza.

export const ITEMS_EWASTE = [
 { id:'smartfon', emoji:'📱', ewaste:true, hazardous:false, repairable:true, hasData:true, containsBattery:true, weightKg:0.2, materials:['copper','gold','lithium','cobalt','glass','plastic'], products:['electronics','wiring','casings'], name:'', desc:'', fact:'' },
 { id:'laptop', emoji:'💻', ewaste:true, hazardous:false, repairable:true, hasData:true, containsBattery:true, weightKg:2.0, materials:['copper','gold','lithium','cobalt','glass','plastic'], products:['electronics','casings','furniture'], name:'', desc:'', fact:'' },
 { id:'tablet', emoji:'📲', ewaste:true, hazardous:false, repairable:true, hasData:true, containsBattery:true, weightKg:0.5, materials:['copper','gold','lithium','cobalt','glass','plastic'], products:['electronics','casings'], name:'', desc:'', fact:'' },
 { id:'smartwatch', emoji:'⌚', ewaste:true, hazardous:false, repairable:true, hasData:true, containsBattery:true, weightKg:0.05, materials:['copper','gold','lithium','glass','plastic'], products:['electronics'], name:'', desc:'', fact:'' },
 { id:'konsola', emoji:'🎮', ewaste:true, hazardous:false, repairable:true, hasData:true, containsBattery:true, weightKg:0.4, materials:['copper','gold','lithium','plastic'], products:['electronics','casings'], name:'', desc:'', fact:'' },
 { id:'sluchawki', emoji:'🎧', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:true, weightKg:0.05, materials:['copper','lithium','plastic'], products:['electronics','casings'], name:'', desc:'', fact:'' },
 { id:'pilot', emoji:'📺', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:true, weightKg:0.15, materials:['copper','plastic'], products:['casings','wiring'], name:'', desc:'', fact:'' },
 { id:'zabawka', emoji:'🤖', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:true, weightKg:0.3, materials:['copper','plastic'], products:['casings','furniture'], name:'', desc:'', fact:'' },
 { id:'myszka', emoji:'🖱️', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:false, weightKg:0.1, materials:['copper','plastic'], products:['wiring','casings'], name:'', desc:'', fact:'' },
 { id:'suszarka', emoji:'💨', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:false, weightKg:0.5, materials:['copper','plastic'], products:['wiring','casings'], name:'', desc:'', fact:'' },
 { id:'czajnik', emoji:'☕', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:false, weightKg:1.0, materials:['copper','plastic'], products:['wiring','casings'], name:'', desc:'', fact:'' },
 { id:'toster', emoji:'🍞', ewaste:true, hazardous:false, repairable:false, hasData:false, containsBattery:false, weightKg:1.5, materials:['copper','plastic'], products:['wiring','casings'], name:'', desc:'', fact:'' },
 { id:'ladowarka', emoji:'🔌', ewaste:true, hazardous:false, repairable:false, hasData:false, containsBattery:false, weightKg:0.1, materials:['copper','plastic'], products:['wiring'], name:'', desc:'', fact:'' },
 { id:'kable', emoji:'🧵', ewaste:true, hazardous:false, repairable:false, hasData:false, containsBattery:false, weightKg:0.3, materials:['copper','plastic'], products:['wiring','furniture'], name:'', desc:'', fact:'' },
 { id:'zarowka_led', emoji:'💡', ewaste:true, hazardous:false, repairable:false, hasData:false, containsBattery:false, weightKg:0.05, materials:['copper','glass','plastic'], products:['electronics','casings'], name:'', desc:'', fact:'' },
 { id:'bateria', emoji:'🔋', ewaste:true, hazardous:true, repairable:false, hasData:false, containsBattery:false, weightKg:0.05, materials:[], products:[], name:'', desc:'', fact:'' },
 { id:'powerbank', emoji:'🔋', ewaste:true, hazardous:true, repairable:false, hasData:false, containsBattery:false, weightKg:0.25, materials:[], products:[], name:'', desc:'', fact:'' },
 { id:'swietlowka', emoji:'🌀', ewaste:true, hazardous:true, repairable:false, hasData:false, containsBattery:false, weightKg:0.1, materials:[], products:[], name:'', desc:'', fact:'' },
];
```

## Prompt 3 – zwykłe śmieci (`items.js`, część 2)
```
Tak samo uzupełnij name, desc i fact. Tu są zwykłe śmieci, które gracz ma ZOSTAWIĆ w śmietniku.
desc: 1 zdanie, max 15 słów, które wyjaśnia, że to nie elektroodpad i do którego pojemnika trafia (fakt 12).
Dla zarowka_tradycyjna wyjaśnij różnicę: tradycyjna żarówka może do zmieszanych, ale LED i świetlówki nie (fakt 7).
fact: krótka praktyczna wskazówka o segregacji. Zwróć sam kod.

export const ITEMS_TRASH = [
 { id:'butelka', emoji:'🧴', ewaste:false, name:'', desc:'', fact:'' },
 { id:'karton', emoji:'📦', ewaste:false, name:'', desc:'', fact:'' },
 { id:'puszka', emoji:'🥫', ewaste:false, name:'', desc:'', fact:'' },
 { id:'skorka_banana', emoji:'🍌', ewaste:false, name:'', desc:'', fact:'' },
 { id:'ogryzek', emoji:'🍎', ewaste:false, name:'', desc:'', fact:'' },
 { id:'sloik', emoji:'🫙', ewaste:false, name:'', desc:'', fact:'' },
 { id:'gazeta', emoji:'📰', ewaste:false, name:'', desc:'', fact:'' },
 { id:'zarowka_tradycyjna', emoji:'💡', ewaste:false, name:'', desc:'', fact:'' },
];
```
Wklejając do `items.js`, połączcie listy: `export const ITEMS = [...ITEMS_EWASTE, ...ITEMS_TRASH];`. Albo po prostu napiszcie to Claude Code.

---

## Prompt 4 – dialogi Volty (`texts.js`, część 1)
```
Napisz teksty Volty. Każda tablica ma 3 RÓŻNE warianty (żeby się nie powtarzały), każdy max 12 słów.
Zwróć sam kod JavaScript w tym formacie, bez komentarza:

export const VOLTA = {
  intro: [ /* 4 kolejne zdania na start dnia 1: kim jest Volta, cel (ratujemy elektrośmieci przed śmieciarką), sterowanie strzałkami, wracaj do PSZOK z pełnym busem */ ],
  hints: {
    bin: '',          // 1 zdanie: klikaj tylko rzeczy ze znakiem przekreślonego kosza
    sortRepair: '',   // 1 zdanie: sprawny sprzęt naprawiamy, ale najpierw kasujemy cudze dane
    sortDismantle: '',// 1 zdanie: zniszczony sprzęt rozkładamy, surowce do właściwych pojemników
    hazard: '',       // 1 zdanie: baterie i świetlówki w całości do strefy niebezpiecznej
    network: ''       // 1 zdanie: punkty zbierania sprawiają, że ludzie oddają sprzęt zamiast wyrzucać
  },
  reactions: {
    goodPick: [],      // zabrał elektroodpad
    wrongPick: [],     // kliknął zwykły śmieć
    cargoFull: [],     // bus pełny – jedź do PSZOK
    emptyCargo: [],    // przyjechał do PSZOK bez ładunku
    truckFirst: [],    // śmieciarka była pierwsza i elektroodpady przepadły (bez obwiniania kierowcy!)
    repairOk: [],      // naprawa się udała
    tooDamaged: [],    // sprzęt zbyt zniszczony po leżeniu w śmietniku – trzeba rozłożyć
    dataNotWiped: [],  // chciał wydać sprzęt bez kasowania danych (cudze zdjęcia, konta!)
    dataWiped: [],     // dane skasowane
    materialOk: [],    // surowiec we właściwym pojemniku
    materialWrong: [], // zły pojemnik
    hazardOk: [],      // bateria/świetlówka trafiła do strefy niebezpiecznej
    hazardWrong: []    // próbował naprawiać/rozkręcać baterię albo wrzucił zwykły sprzęt do strefy
  },
  dayEnd: {
    good: [],  // wskaźnik >= 70%
    ok: [],    // 40–69%
    bad: []    // < 40% – zachęta, nie krytyka, wskazówka: buduj sieć punktów
  }
};
```

## Prompt 5 – ekrany, sieć, misje, finał (`texts.js`, część 2)
```
Teraz teksty ekranów. Zwróć sam kod JavaScript:

export const SCREENS = {
  start: {
    title: 'Elektrobus',
    subtitle: '',          // 1 zdanie-haczyk na bazie faktu 1, max 15 słów
    howTo: [],             // 5 kroków "jak grać", każdy max 10 słów: jazda, śmietnik i znak kosza, PSZOK, sortownia, sieć punktów
    classMode: ''          // 3 zdania: tryb klasowy łączy grę ze szkolną zbiórką elektroodpadów – klasa gra, zbiera sprzęt w prawdziwym punkcie w szkole, uczy odpowiedzialności, współpracy i szacunku dla cudzych danych
  },
  network: {
    pszok:  { title:'', desc:'' },  // PSZOK – działa od początku, desc max 15 słów
    school: { title:'', desc:'' },  // punkt zbierania w szkole
    shop:   { title:'', desc:'' }   // punkt w sklepie z elektroniką (fakt 5)
  },
  missions: [ /* 8 obiektów {id:'m1', title:'', desc:''}:
     dobrowolne, bezpieczne zadania do zrobienia w domu w 10 minut, np. znajdź w domu urządzenie ze znakiem przekreślonego kosza,
     sprawdź, gdzie jest najbliższy PSZOK lub punkt zbierania, policz stare ładowarki w szufladzie, skasuj dane ze starego telefonu Z RODZICEM (fakt 9),
     zapytaj w sklepie, czy przyjmuje stary sprzęt (fakt 5), zrób w klasie listę sprzętu do szkolnej zbiórki.
     NIE: rozkręcanie sprzętu, wyjmowanie baterii z urządzeń, chodzenie samemu w nieznane miejsca, wyrzucanie czegokolwiek bez pytania domowników.
     title max 6 słów, desc max 20 słów. */ ],
  final: {
    tiers: [
      { min:85, title:'', text:'' },  // mistrz obiegu
      { min:70, title:'', text:'' },
      { min:40, title:'', text:'' },
      { min:0,  title:'', text:'' }   // zachęta do ponownej gry
    ],   // title max 4 słowa, text max 20 słów
    credits: 'Gra: [nazwa drużyny]. Grafiki: Gemini. Teksty: Bielik. Kod: zespół + Claude Code. Ikony: OpenMoji (CC BY-SA 4.0).'
  }
};
```
Wklejając do `texts.js`, złóżcie całość w obiekt `TEXTS` z kontraktu:
`export const TEXTS = { ...SCREENS, intro: VOLTA.intro, hints: VOLTA.hints, reactions: VOLTA.reactions, dayEnd: VOLTA.dayEnd };`.
Najprościej poprosić o to Claude Code.

---

## Prompt 6 – kontrola jakości (najlepiej w Claude, nie w Bieliku)
```
Sprawdź poniższe teksty gry edukacyjnej dla młodzieży:
1. błędy językowe i literówki,
2. czy jakiekolwiek zdanie podaje liczbę lub fakt spoza tej listy: [WKLEJ LISTĘ FAKTÓW Z PROMPTU 1],
3. czy coś wyśmiewa śmieciarzy/mieszkańców albo zachęca do rozkręcania sprzętu lub baterii,
4. czy komunikaty mieszczą się w 12 słowach.
Wypisz problemy w tabeli (klucz – problem – poprawka). Nie przepisuj całości.

[WKLEJ items.js i texts.js]
```

> Fakty 1–12 są poprawne w ogólnym ujęciu. Jeśli jury dopyta o szczegóły (np. dokładne zasady przyjmowania sprzętu w sklepach), odsyłajcie do ustawy o zużytym sprzęcie elektrycznym i elektronicznym albo do strony swojej gminy o PSZOK-u.
