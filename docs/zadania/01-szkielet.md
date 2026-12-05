# Zadanie 01 – Szkielet (gałąź `main`, pierwsze 30 minut)

**Kto:** Osoba 1 (ta z cięższą częścią: szkielet, miasto, scalanie).
**Kiedy:** 10:30–11:00. Osoba 2 czyta `03-sortowanie.md` i sprawdza Live Server, a Osoba 3 wkleja teksty z Bielika i porządkuje grafiki.
**Cel:** gra przechodzi pełną pętlę (start → miasto → śmietnik → sortownia → koniec dnia → finał) na **zaślepkach**. Każda osoba potem podmienia tylko swoją zaślepkę, więc łączenie jest proste.

---

## Prompt do Claude Code (skopiuj całość)

```
Przeczytaj CLAUDE.md. To jest kontrakt projektu – trzymaj się go dokładnie (nazwy plików, scen, zdarzeń, pól stanu).

Zadanie: zbuduj SZKIELET gry, na którym trzy osoby będą równolegle pracować na osobnych gałęziach.
Najpierw pokaż mi krótki plan (lista plików), potem twórz.

1. index.html
   - <link> do css/base.css, css/miasto.css, css/smietnik.css, css/sortownia.css, css/ekrany.css (pliki modułów mogą być na start puste z komentarzem kto jest właścicielem).
   - trzy warstwy: <div id="hud">, <main id="screen">, <div id="overlay">. Overlay pełnoekranowy z półprzezroczystym tłem, ukryty gdy pusty.
   - <script type="module" src="js/main.js">.

2. css/base.css
   - zmienne kolorów z sekcji "Wygląd" w CLAUDE.md, reset, font system-ui,
   - klasy wspólne: .btn (duży, zaokrąglony, warianty .btn-primary zielony, .btn-danger, .btn-ghost), .card (biała karta z cieniem), .bar + .bar-fill (pasek postępu), .badge, .stripes-hazard (żółto-czarne pasy), .shake (animacja potrząśnięcia), .pop (animacja pojawienia).
   - layout 16:9 wycentrowany, skaluje się do okna (max 1280×720), działa też na rzutniku.

3. js/core/events.js – on/emit zgodnie z kontraktem.

4. js/core/state.js – obiekt state i WSZYSTKIE funkcje pomocnicze z kontraktu. Każda zmiana emituje 'state:changed' {key}.
   recordReturned(instance, how, products) zwiększa returned, dayStats, recoveredKg (weightKg z items.js), dayStats.products[p]++.

5. js/core/scenes.js – registerScene, showScreen, openOverlay, closeOverlay, isOverlayOpen. Overlay tylko jeden naraz.

6. js/core/assets.js
   - img(path, emoji, alt, className) → zwraca element <img>, który przy błędzie ładowania zamienia się w <span class="emoji-fallback">emoji</span>,
   - itemImg(itemDef) → img(`assets/img/items/${id}.png`, emoji, name),
   - materialImg(id), productImg(id) analogicznie,
   - pick(arr), rand(min,max), randInt(min,max), shuffle(arr).

7. js/data/config.js – export const CONFIG:
   DAYS: 3, DAY_SECONDS: 150, CARGO_CAPACITY: 6, BIN_PICK_SECONDS: 10,
   DECAY_PER_SEC: 0.8 (spadek stanu sprzętu w koszu na sekundę), REPAIR_MIN_CONDITION: 60, HINT_DAYS: 1,
   TRUCK_TILE_SECONDS: 0.55, BUS_TILE_SECONDS: 0.16, BIN_REFILL_SECONDS: 25,
   BIN_EWASTE_BASE: 2, BIN_EWASTE_PER_DAY: 1, BIN_TRASH: 4,
   POINTS: { pickEwaste:10, pickTrash:-5, repair:30, dataNotWiped:-15, materialOk:5, materialWrong:-3, hazardOk:15, hazardWrong:-10 },
   NETWORK: { pszok:{cost:0, itemsPerDay:2, binReduce:0}, school:{cost:150, itemsPerDay:3, binReduce:1}, shop:{cost:250, itemsPerDay:4, binReduce:1} },
   NETWORK_CONDITION: [85,100]
   Jeśli w URL jest ?szybko=1 → DAY_SECONDS = 30.

8. js/data/items.js – MATERIALS, PRODUCTS, getItem i ITEMS z 6 przykładowymi przedmiotami według schematu z CLAUDE.md:
   smartfon (ewaste, hasData, containsBattery), bateria (ewaste, hazardous), swietlowka (ewaste, hazardous), ladowarka (ewaste, repairable:false), butelka (ewaste:false), zarowka_tradycyjna (ewaste:false – zwykła żarówka może iść do zmieszanych).
   Osoba od "ekrany" później podmieni to pełną listą.

9. js/data/texts.js – TEXTS z WSZYSTKIMI kluczami z kontraktu, każdy z 1 krótkim tekstem testowym (prefiks "[TEST] "). Osoba od "ekrany" podmieni treści.

10. js/core/mock.js – export function runMockIfRequested() → jeśli jest ?scena=..., ustawia przykładowy stan (dzień z ?dzien=, 120 punktów, ładunek 4 przedmioty o różnym stanie, kilka liczników) i otwiera tylko tę scenę (dla overlay najpierw montuje pusty #screen). Zwraca true, gdy tryb testowy jest aktywny.

11. js/main.js
   - importuje i rejestruje wszystkie sceny i ui (hud.js, dialog.js mają export function initHud(), initDialog()),
   - jeśli runMockIfRequested() → koniec,
   - inaczej: showScreen('start'). Start emituje kliknięcie przez wywołanie startGame() – udostępnij startGame i nextDay jako eksporty z js/core/flow.js (nowy plik szkieletu), żeby sceny nie importowały main.js,
   - zegar: setInterval co 100 ms; gdy nie ma pauzy i dzień trwa → state.timeLeft -= 0.1, emit('tick',{dt:0.1}); przy 0 → emit('day:end'), potem przebieg z punktu 7 kontraktu,
   - dostawy z sieci na koniec dnia: dla każdego zbudowanego punktu itemsPerDay losowych przedmiotów z ewaste:true i condition z NETWORK_CONDITION.

12. ZAŚLEPKI scen i ui (każda w swoim pliku, prosta, ale DZIAŁAJĄCA zgodnie z kontraktem):
   - start.js: tytuł "Elektrobus" + przycisk Graj → startGame().
   - miasto.js: napis "MIASTO (zaślepka)", przyciski: "Otwórz śmietnik" (openOverlay('smietnik', {binId:1, items: 3 instancje})), "Jedź do PSZOK" (openOverlay('sortownia', {items: takeCargo(), source:'bus'})). Słucha overlay:closed.
   - smietnik.js: lista przedmiotów jako przyciski; klik ewaste → addCargo; przycisk "Odjeżdżam" → closeOverlay({binId, left}).
   - sortownia.js: lista przedmiotów; przycisk "Przetwórz wszystko" → recordReturned każdego (how:'dismantle'), closeOverlay({processed: n}).
   - koniecDnia.js: liczby z dayStats + przycisk "Następny dzień" → nextDay().
   - final.js: cityLoop() % + "Zagraj jeszcze raz" → resetGame + start.
   - ui/hud.js: jedna linijka: dzień, czas, punkty, ładunek x/6, obieg %, odświeżana na state:changed i tick.
   - ui/dialog.js: dymek w rogu, który pokazuje text z 'say' przez 3 s.
   Każda zaślepka ma na górze komentarz: "// ZAŚLEPKA – właściciel: gałąź X. Podmień całość, zachowując kontrakt."

13. assets/img/ui/przekreslony-kosz.svg – prosty znak przekreślonego kosza na kółkach (kosz z pokrywą, dwa kółka, ukośny krzyż X, pozioma belka pod spodem), czarny, viewBox 0 0 64 64.

14. Utwórz puste foldery z plikiem .gitkeep: assets/img/items, materials, products, city, characters, assets/sfx, assets/fonts.

Na koniec:
- sprawdź, że cała pętla 3 dni przechodzi z ?szybko=1 bez błędów w konsoli (jeśli masz Playwright – przejdź ją w przeglądarce),
- wypisz mi listę adresów testowych (?scena=...),
- przypomnij komendy git do wypchnięcia na main i utworzenia gałęzi miasto / sortowanie / ekrany.
```

---

## Po szkielecie (komendy dla całego zespołu)
```bash
# osoba od szkieletu:
git add . && git commit -m "Szkielet gry" && git push

# każdy u siebie:
git pull
git checkout -b miasto        # albo: sortowanie / ekrany
git push -u origin miasto
```
