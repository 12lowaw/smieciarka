# Zadanie 06 – Poprawki po testach (runda 2)

Zgłoszone problemy i kto je robi:

| # | Problem | Kto | Czas |
|---|---|---|---|
| 1 | Śmieciarka się nie obraca, jedzie za szybko i zbyt przewidywalnie (od świeżo napełnionego kosza do następnego) | Osoba 1 | 40 min |
| 2 | „Zebrane surowce” w podsumowaniu sortowni zawsze pokazują „–” | Osoba 2 | 20 min |
| 3 | Więcej przedmiotów, obrazki z AI jako pliki `.svg` | Osoba 3 | 30 min kodu + grafiki |
| 4 | Miasto wygląda zbyt „ikonowo” | Osoba 1 | 45 min |

Każdy prompt wklejacie do Claude Code **na swojej gałęzi**. Najpierw zawsze `git pull`. Prompty mówią Claude'owi, żeby najpierw przeczytał kod i dopasował się do tego, jak jest faktycznie napisany, nawet jeśli różni się od `CLAUDE.md`.

---

## 1. Śmieciarka: obrót, prędkość, losowa trasa (Osoba 1)

**Co ma się zmienić:**
- obrazek śmieciarki obraca się zgodnie z kierunkiem jazdy (i bus też, jeśli jeszcze nie),
- śmieciarka jest wolniejsza na początku gry i przyspiesza z każdym dniem,
- nie jeździ już w stałej pętli ani prosto do świeżo napełnionego kosza: losuje cel, czasem robi objazd, zatrzymuje się przy opróżnianiu,
- dymek z sekundami ma tylko kosz, do którego śmieciarka **właśnie jedzie**. Gracz nie zna całej trasy, więc jest napięcie.

```
Przeczytaj CLAUDE.md, potem js/scenes/miasto.js, js/data/map.js i js/data/config.js.
Najpierw opisz mi w 5 punktach, jak TERAZ działa ruch śmieciarki (wybór celu, prędkość, obrót obrazka). Potem pokaż plan zmian i poczekaj na OK.

ZMIANY:
A) Obrót pojazdów
- Obrazek śmieciarki (i busa, jeśli też się nie obraca) obraca się w kierunku jazdy: prawo 0°, dół 90°, lewo 180°, góra -90°.
- Trzymaj kąt narastająco i obracaj zawsze najkrótszą drogą (z 180° na -90° to +90°, nie -270°), żeby pojazd nie kręcił się w kółko.
- transition: transform 0.2s. Pozycja i obrót w jednym transform: translate(...) rotate(...).
- Jeśli obrazek jest widokiem Z BOKU (np. emoji 🚛), zamiast obrotu dla lewo/prawo użyj odbicia scaleX(-1), a dla góra/dół tylko lekkiego przechylenia (±10°). Dla obrazka z góry (top-down) – pełny obrót. Wybór zrób stałą TRUCK_SPRITE_VIEW = 'top' | 'side' na górze miasto.js.

B) Prędkość (dodaj do CONFIG, jeśli nie ma)
- TRUCK_TILE_SECONDS_BY_DAY: [0.85, 0.75, 0.65] – dzień 1 wyraźnie wolniej niż teraz, dzień 3 szybciej.
- TRUCK_EMPTY_SECONDS: [1.5, 2.5] – losowy postój przy opróżnianiu kosza (animacja: śmieciarka lekko podskakuje, kosz miga).

C) Losowa trasa – zamiast stałej pętli maszyna stanów: WYBIERZ_CEL → JEDŹ → OPRÓŻNIJ → (czasem OBJAZD) → WYBIERZ_CEL
- WYBIERZ_CEL: losowanie ważone spośród koszy, które mają zawartość.
  Waga = 1 + liczba przedmiotów w koszu. WYKLUCZ: kosz właśnie opróżniony oraz kosze napełnione mniej niż CONFIG.TRUCK_IGNORE_FRESH_SECONDS (12 s) temu.
  Gdy żaden kosz się nie kwalifikuje – jedź na losowe pole drogi (patrol).
- OBJAZD: z szansą CONFIG.TRUCK_DETOUR_CHANCE (0.3) przed kolejnym celem jedź najpierw na losowe skrzyżowanie.
- Na skrzyżowaniu z szansą 10% zatrzymaj się na 0.6 s ("przepuszcza pieszych").
- Trasę do celu licz BFS-em po drogach przy każdym wyborze celu.
- Napełnianie koszy: BIN_REFILL_SECONDS jako przedział [18, 35] zamiast stałej liczby.
- Emituj on/emit 'truck:target' {binId, eta} przy każdym nowym celu.

D) Dymki nad koszami
- Kosz-cel: pomarańczowy znacznik "🚛 jedzie tu" + sekundy do przyjazdu (czerwony i pulsujący < 6 s).
- Pozostałe kosze: tylko liczba elektroodpadów i pasek stanu, bez sekund.
- Opcjonalnie: przerywana pomarańczowa linia (kilka kropek) od śmieciarki do celu.

E) Volta: gdy śmieciarka wybierze kosz z 3+ elektroodpadami → emit('say', {text: 'Śmieciarka jedzie do kosza z dużą ilością sprzętu!', mood:'worried'}) – max raz na 20 s.

Nie zmieniaj innych plików niż miasto.js, map.js i config.js. Po zmianie podaj, jak przetestować (?scena=miasto&szybko=1) i na co patrzeć.
```

---

## 2. „Zebrane surowce” nie działa (Osoba 2)

Na zrzucie ekranu było 3 naprawione, 0 rozłożonych i 3 w strefie niebezpiecznej. **W tym akurat przypadku „–” jest poprawne**, bo surowce powstają tylko z rozbiórki. Jeśli jednak po rozłożeniu sprzętu dalej jest „–”, to jest błąd. Prompt każe Claude'owi znaleźć przyczynę, a przy okazji poprawić komunikat, żeby gracz rozumiał, co się stało.

```
Przeczytaj CLAUDE.md i js/scenes/sortownia.js. Problem: w podsumowaniu sortowni "Zebrane surowce" zawsze pokazuje "–".

1. ZNAJDŹ PRZYCZYNĘ, zanim cokolwiek zmienisz. Sprawdź po kolei i napisz mi, co znalazłeś:
   - czy przy wrzuceniu żetonu do DOBREGO pojemnika zwiększa się licznik surowców tej sesji sortowni (lokalny) i state.materials,
   - czy klucze się zgadzają (np. 'copper' vs 'miedz' vs nazwa wyświetlana),
   - czy podsumowanie nie jest budowane PRZED zapisaniem ostatniego żetonu albo z kopii stanu z początku sesji,
   - czy filtr "pokaż tylko > 0" nie odrzuca wszystkiego (np. porównanie stringa z liczbą).
2. Popraw przyczynę. Podsumowanie ma pokazywać surowce zebrane W TEJ wizycie w sortowni: chip z ikoną (materialImg) + nazwa + liczba, np. "Miedź ×2".
3. Gdy nic nie rozłożono: zamiast "–" pokaż zdanie "Nic nie rozłożono – surowce odzyskasz, rozkładając zepsuty sprzęt."
   oraz osobny wiersz "♻️ 3 urządzenia wracają do użytku" (liczba naprawionych), żeby naprawa też była nagrodzona.
4. Baterie wyjęte przy rozbiórce wliczaj do "do strefy niebezpiecznej".
5. Sprawdź, że te same liczby trafiają do dayStats i do ekranu końca dnia.

Test (?scena=sortownia): rozłóż smartfon → w podsumowaniu musi być Miedź, Złoto, Lit, Kobalt, Szkło, Plastik po ×1 i +1 do strefy niebezpiecznej (bateria).
Pokaż mi diff i opisz przyczynę jednym zdaniem.
```

---

## 3. Więcej przedmiotów + obrazki jako pliki (Osoba 3)

Pełna lista nowych przedmiotów z nazwami plików, gotowym kodem do `items.js` i promptami do Gemini i Bielika jest na osobnej stronie: **„Nowe przedmioty i nazwy plików”** (`prompty/nowe-przedmioty.md`).

Zasada nazw: **`assets/img/items/<id>.svg`**, czyli małe litery, bez polskich znaków, podkreślnik zamiast spacji. Przykłady: `pendrive.svg`, `lampki_choinkowe.svg`, `karton_po_mleku.svg`.

Ważne: generatory obrazków (Gemini) dają **PNG**, a nie SVG. Macie dwie drogi:
- zostać przy PNG (szybciej): w `config.js` ustawiacie `IMG_EXT: 'png'`,
- zamienić PNG na SVG (wektoryzacja, np. vectorizer.ai, albo Inkscape → *Ścieżka → Wektoryzuj bitmapę*): `IMG_EXT: 'svg'`.

Gra obsłuży oba formaty, bo prompt niżej dodaje próbę `.svg`, potem `.png`, a na końcu emoji.

```
Przeczytaj CLAUDE.md, js/core/assets.js i js/data/items.js.
1. W CONFIG dodaj IMG_EXT: 'svg'. W assets.js zmień itemImg/materialImg/productImg tak, żeby próbowały kolejno:
   ścieżki z pola def.img (jeśli jest) → assets/img/items/<id>.<IMG_EXT> → ta sama nazwa z drugim rozszerzeniem (svg↔png) → emoji. Bez błędów w konsoli przy braku pliku.
2. Dopisz do ITEMS nowe przedmioty z pliku prompty/nowe-przedmioty.md (sekcja "Kod do items.js") – wklejam go niżej.
   Sprawdź, że id są unikalne, a materials i products używają tylko istniejących kluczy.
3. Dodaj do js/data/items.js funkcję listMissingImages() (tylko do testów): w konsoli wypisuje, których plików brakuje.
4. Losowanie koszy: zwykłe śmieci i elektroodpady losuj z CAŁEJ listy, ale z wagą "rarity" (common 3, rare 1), jeśli pole istnieje.

[WKLEJ TU KOD Z prompty/nowe-przedmioty.md]
```

---

## 4. Ładniejsze miasto, mniej „ikonowe” (Osoba 1)

Cel: mapa ma wyglądać jak kawałek prawdziwego osiedla widziany z drona, a nie jak plansza z ikon. Wszystko da się zrobić w samym CSS, bez nowych bibliotek.

```
Przeczytaj CLAUDE.md, js/scenes/miasto.js i css/miasto.css. Użyj skilla frontend-design, jeśli jest.
Zadanie: rozbuduj WYGLĄD miasta. NIE zmieniaj logiki ruchu, kolizji ani kontraktu. Zrób to w krokach, po każdym pokaż efekt:

KROK A – drogi
- chodniki: jasnoszary pas (ok. 6–8 px) wzdłuż każdej krawędzi drogi, z ciemniejszą linią krawężnika,
- przejścia dla pieszych (białe pasy) przy skrzyżowaniach przy szkole i sklepie,
- przerywana linia środkowa tylko na prostych odcinkach, skrzyżowania bez linii,
- delikatna faktura asfaltu (repeating-linear-gradient z bardzo małym kontrastem).

KROK B – zieleń i detale
- trawa z subtelną fakturą (repeating-radial-gradient drobnych kropek),
- drzewa: dwa odcienie korony + miękki cień pod spodem (box-shadow przesunięty w prawo-dół),
- mały park: staw (niebieska elipsa z jaśniejszym brzegiem), 2 ławki, alejka,
- latarnie przy drogach (mała kropka + cień), kilka zaparkowanych samochodów (prostokąty w różnych kolorach z szybą).

KROK C – budynki
- różne rozmiary i kolory dachów; na dachach detale: kalenica (linia przez środek), komin, klimatyzator, panele fotowoltaiczne na niektórych,
- każdy budynek ma cień (przesunięty o kilka px), żeby był "wyższy" od ulicy,
- PSZOK: ogrodzony plac z kolorowymi kontenerami (żółty, niebieski, zielony, szary) i bramą wjazdową,
- szkoła: boisko obok (zielony prostokąt z białymi liniami), punkt zbierania jako zielona skrzynka przy wejściu,
- sklep RTV: markiza w paski nad wejściem.
- Zablokowane punkty (szkoła, sklep przed zakupem): szare z kłódką, ale nadal jako budynki, nie jako puste pola.

KROK D – życie i pora dnia
- pojazdy mają miękki cień pod spodem,
- nakładka pory dnia: w ostatnich 30% czasu dnia miasto lekko ciemnieje (pomarańczowo-granatowy overlay z rosnącą opacity), latarnie zaczynają świecić (żółta poświata),
- opcjonalnie: 2–3 ludziki (kropki) spacerujące po chodniku tam i z powrotem.

Wydajność: max ~300 elementów na mapie, animacje tylko transform/opacity. Po każdym kroku: ?scena=miasto i zrzut ekranu (Playwright, jeśli jest).
```

**Alternatywa:** gotowe kafelki miejskie Kenney *RPG Urban Kit* (CC0) zamiast rysowania w CSS. Wygląda bardziej jak gra, ale zmienia styl na pixel art i zajmuje więcej czasu. Polecam wersję CSS.
