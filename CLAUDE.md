# Elektrobus – gra o ratowaniu elektroodpadów

Gra przeglądarkowa na ElektroEkologiczny Hackathon dla młodzieży 13–19 lat.

- Gracz jeździ **Elektrobusem** po mieście i ściga się ze **śmieciarką** do śmietników, żeby wyłowić elektroodpady, zanim przepadną.
- W **sortowni** decyduje, czy sprzęt naprawić (po skasowaniu cudzych danych), czy rozłożyć na surowce.
- Za punkty buduje **sieć punktów zbierania**. PSZOK działa od początku, do kupienia są punkty w szkole i w sklepie z elektroniką.
- Wynik pokazuje wskaźnik **„miasto w obiegu”**.

Warunki: około 4 godziny, 3 osoby, każda na swojej gałęzi Gita. Priorytet to grywalne demo (3 dni po około 2,5 minuty), a nie liczba funkcji.

---

## Stack (trzymaj się go)
- **HTML + CSS + czysty JavaScript (ES modules)**. Bez frameworków, bez npm, bez bundlerów, bez bibliotek z CDN.
- Uruchamianie przez lokalny serwer, bo ES modules nie działają z `file://`. W VS Code: rozszerzenie **Live Server**, potem prawy klik na `index.html` → *Open with Live Server*.
- **Bez canvasa.** Mapa to siatka `div`ów (CSS grid), a ruch to `transform` + `transition`.
- Grafiki to PNG w `assets/`. **Gra musi działać bez grafik**: gdy brakuje obrazka, pokazuj emoji z danych (helper `img()` w `js/core/assets.js`).
- Czcionka: systemowa (`system-ui`) albo plik `.woff2` w `assets/fonts/`. Żadnych zewnętrznych linków, bo internet na sali może nie działać.

---

## Gałęzie i właściciele plików

| Gałąź | Kto | Co |
|---|---|---|
| `main` (szkielet) | **Osoba 1** (cięższa część), pierwsze 30 min | core, `main.js`, `flow.js`, `config.js`, puste sceny-zaślepki; potem scalanie gałęzi |
| `miasto` | **Osoba 1** | mapa, Elektrobus, śmieciarka, śmietniki, odliczanie |
| `sortowanie` | **Osoba 2** (lżejsza) | okno śmietnika + sortownia |
| `ekrany` | **Osoba 3** (lżejsza) | start, HUD, dialogi Volty, koniec dnia, sieć punktów, misje, finał, dane i teksty, grafiki |

**Zasada nr 1:** edytujesz tylko pliki swojej gałęzi. Jeśli potrzebujesz zmiany w cudzym pliku, powiedz o tym właścicielowi. Pliki w `js/core/`, `js/main.js` i `js/data/config.js` zmienia tylko osoba od szkieletu, po uzgodnieniu z resztą.

```
index.html                      szkielet
css/base.css                    szkielet – zmienne kolorów, przyciski, karty, paski
css/miasto.css                  miasto
css/smietnik.css                sortowanie
css/sortownia.css               sortowanie
css/ekrany.css                  ekrany (start, HUD, dialog, koniec dnia, finał)
js/main.js                      szkielet – zegar, rejestracja scen, initHud(), initDialog()
js/core/flow.js                 szkielet – startGame(), nextDay() (sceny importują stąd, nigdy z main.js)
js/core/events.js               szkielet – szyna zdarzeń
js/core/state.js                szkielet – stan gry + funkcje pomocnicze
js/core/scenes.js               szkielet – ekrany i okna
js/core/assets.js               szkielet – img() z fallbackiem emoji, pick(), rand()
js/core/mock.js                 szkielet – tryb testowy ?scena=
js/data/config.js               szkielet – balans (czasy, punkty, ceny)
js/data/items.js                ekrany – przedmioty, surowce, produkty
js/data/texts.js                ekrany – wszystkie teksty i dialogi
js/data/map.js                  miasto – układ mapy
js/scenes/miasto.js             miasto
js/scenes/smietnik.js           sortowanie
js/scenes/sortownia.js          sortowanie
js/scenes/start.js              ekrany
js/scenes/koniecDnia.js         ekrany
js/scenes/final.js              ekrany
js/ui/hud.js                    ekrany
js/ui/dialog.js                 ekrany – dymek z postacią Volta
assets/img/items/<id>.png       przedmioty (id = id z items.js)
assets/img/materials/<id>.png   copper, gold, lithium, cobalt, glass, plastic, battery
assets/img/products/<id>.png    wiring, electronics, casings, furniture, reuse
assets/img/city/                bus.png, truck.png, bin.png, pszok.png, school.png, shop.png
assets/img/characters/          volta.png, volta-happy.png, volta-worried.png
assets/img/ui/przekreslony-kosz.svg
assets/img/start-bg.png         tło ekranu startowego (opcjonalne)
assets/sfx/                     pick.mp3, good.mp3, bad.mp3 (opcjonalnie)
```

---

## KONTRAKT – nie zmieniaj bez uzgodnienia z całym zespołem

### 1. Scena (każdy plik w `js/scenes/`)
```js
export default {
  id: 'sortownia',
  type: 'overlay',        // 'screen' = pełny ekran | 'overlay' = okno nad miastem, pauzuje zegar
  mount(root, params) {}, // zbuduj DOM w root, podepnij zdarzenia
  unmount() {}            // posprzątaj: timery (clearInterval), listenery (off())
};
```
Identyfikatory scen: `start`, `miasto`, `koniecDnia`, `final` (screen) oraz `smietnik`, `sortownia` (overlay).
Sceny **nie importują siebie nawzajem**. Komunikują się przez `scenes.js`, `events.js` i `state.js`.

### 2. `js/core/scenes.js`
```js
registerScene(scene)
showScreen(id, params)   // podmienia zawartość #screen (unmount starej, mount nowej)
openOverlay(id, params)  // montuje w #overlay, emituje 'game:pause'
closeOverlay(result)     // odmontowuje, emituje 'overlay:closed' {id, result}, potem 'game:resume'
isOverlayOpen()
```
W `index.html` są trzy warstwy: `#hud` (zawsze na wierzchu), `#screen` i `#overlay`. Miasto zostaje zamontowane pod oknem.

### 3. `js/core/events.js`
```js
on(name, fn)  // zwraca funkcję off()
emit(name, data)
```

| Zdarzenie | Dane | Kto emituje | Kto słucha |
|---|---|---|---|
| `game:pause` / `game:resume` | – | scenes.js | main.js (zegar), miasto |
| `tick` | `{dt}` (sekundy, co 0,1 s, tylko gdy nie ma pauzy) | main.js | miasto, hud |
| `day:start` | `{day}` | main.js | miasto, hud |
| `day:end` | `{day}` | main.js (czas = 0) | miasto (zatrzymuje ruch) |
| `overlay:closed` | `{id, result}` | scenes.js | miasto, main.js |
| `state:changed` | `{key}` (`points`, `cargo`, `loop`, `network`…) | state.js | hud |
| `say` | `{text, mood}` (mood: `happy` / `worried` / `neutral`) | każdy | dialog.js |
| `bin:collected` | `{binId, lost}` (lost = liczba utraconych elektroodpadów) | miasto | dialog/hud |
| `network:built` | `{id}` | koniecDnia | miasto (podświetla punkt) |

### 4. Stan – `js/core/state.js`
```js
export const state = {
  day: 1,
  timeLeft: 0,              // sekundy do końca dnia
  points: 0,
  cargo: [],                // ItemInstance[] w Elektrobusie
  materials: { copper:0, gold:0, lithium:0, cobalt:0, glass:0, plastic:0 },
  hazardous: 0,             // sztuki oddane do strefy niebezpiecznej
  returned: 0,              // sztuki, które wróciły do obiegu (cała gra)
  lost: 0,                  // elektroodpady stracone w śmietnikach (cała gra)
  recoveredKg: 0,
  network: { pszok: true, school: false, shop: false },
  missionsAccepted: [],     // id misji
  dayStats: { returned:0, lost:0, repaired:0, dismantled:0, kg:0, products:{} },
};
// funkcje pomocnicze (każda emituje 'state:changed'):
addPoints(n, reason)
addCargo(instance)          // zwraca false, gdy bus pełny (CONFIG.CARGO_CAPACITY)
takeCargo()                 // zwraca i czyści cały ładunek
recordLost(count)
recordReturned(instance, how, products)  // how: 'repair' | 'dismantle' | 'hazard'
cityLoop()                  // 0–100 = round(100 * returned / max(1, returned + lost))
newInstance(itemId, condition)           // {uid, id, condition}
resetDay(), resetGame()
```

### 5. Dane – `js/data/items.js`
```js
export const MATERIALS = { copper:{name:'Miedź', emoji:'🟠'}, gold:{name:'Złoto', emoji:'🟡'},
  lithium:{name:'Lit', emoji:'⚪'}, cobalt:{name:'Kobalt', emoji:'🔵'},
  glass:{name:'Szkło', emoji:'🔷'}, plastic:{name:'Plastik', emoji:'⬜'} };
export const PRODUCTS = { wiring:{name:'Instalacje elektryczne', emoji:'🔌'},
  electronics:{name:'Nowa elektronika', emoji:'💻'}, casings:{name:'Obudowy', emoji:'📦'},
  furniture:{name:'Meble', emoji:'🪑'}, reuse:{name:'Ponowne użycie', emoji:'♻️'} };
export const ITEMS = [ /* ItemDef[] */ ];
export function getItem(id) {}
```
ItemDef:
```js
{
  id: 'smartfon',          // = nazwa pliku assets/img/items/smartfon.png
  name: 'Stary smartfon',
  emoji: '📱',
  ewaste: true,            // ma znak przekreślonego kosza (false = zwykły śmieć)
  hazardous: false,        // true = w całości do strefy niebezpiecznej (baterie, świetlówki, powerbank)
  repairable: true,        // da się naprawić, gdy condition >= CONFIG.REPAIR_MIN_CONDITION
  hasData: true,           // przed naprawą trzeba skasować dane
  containsBattery: true,   // przy rozbiórce wypada bateria → strefa niebezpieczna
  weightKg: 0.2,
  materials: ['copper','gold','lithium','cobalt','glass','plastic'],
  products: ['electronics','wiring','casings'],
  desc: 'Krótki opis (1 zdanie).',
  fact: 'Ciekawostka (1 zdanie).'
}
```
ItemInstance: `{ uid, id, condition }` (condition 0–100, spada w śmietniku).
Bateria wyjęta przy rozbiórce to tylko żeton w sortowni (`img('assets/img/materials/battery.png','🔋')`). Nie ma jej w `MATERIALS` ani w `state.materials`, liczy się do `state.hazardous`.

### 6. Teksty – `js/data/texts.js`
```js
export const TEXTS = {
  start: { title, subtitle, howTo: [] , classMode },
  intro: [],                                   // Volta na początku dnia 1
  hints: { bin, sortRepair, sortDismantle, hazard, network },
  reactions: { goodPick:[], wrongPick:[], cargoFull:[], emptyCargo:[], truckFirst:[], repairOk:[],
               tooDamaged:[], dataNotWiped:[], dataWiped:[], materialOk:[], materialWrong:[],
               hazardOk:[], hazardWrong:[] },
  dayEnd: { good:[], ok:[], bad:[] },
  network: { school:{title, desc}, shop:{title, desc}, pszok:{title, desc} },
  missions: [ {id, title, desc} ],
  final: { tiers: [ {min, title, text} ], credits }
};
```
Z każdej tablicy losuj tekst przez `pick(arr)` z `assets.js`. **Nie wpisuj tekstów na sztywno w scenach.** Brakujący klucz to fallback na krótki tekst w kodzie z komentarzem `// TODO tekst`.

### 7. Przebieg gry (main.js)
`start` → [Graj] = `startGame()` → dzień N: `resetDay()`, `showScreen('miasto')`, `emit('day:start')`, zegar `CONFIG.DAY_SECONDS`
→ gdy czas = 0: `day:end` → poczekaj na zamknięcie otwartego okna
→ dostawy z sieci: `openOverlay('sortownia', {items: takeCargo() + dostawy z sieci, source:'endOfDay'})` (pomiń, gdy lista pusta)
→ `showScreen('koniecDnia')` → [Następny dzień] = `nextDay()` → dzień N+1 … po `CONFIG.DAYS` → `showScreen('final')`.

Śmietnik otwiera **miasto**: `openOverlay('smietnik', {binId, items})`. Wynik `closeOverlay({binId, left})` to przedmioty, które zostały w koszu.
Sortownię w trakcie dnia otwiera **miasto**, gdy bus z ładunkiem wjedzie na PSZOK: `openOverlay('sortownia', {items: takeCargo(), source:'bus'})`.

### 8. Tryb testowy (każda gałąź testuje się sama)
- `index.html?scena=smietnik`, `?scena=sortownia`, `?scena=koniecDnia&dzien=2`, `?scena=final`, `?scena=miasto`: `mock.js` wypełnia stan przykładowymi danymi i otwiera tylko tę scenę.
- `?szybko=1`: dzień trwa 30 s (do testów i prezentacji).

---

## Runda 2 – zmiany kontraktu (po testach)
Jeśli kod różni się od opisu wyżej, **ważniejszy jest kod**. Dopasuj się do niego i dopisz tu różnice.

- **CONFIG**, nowe klucze:
  - `TRUCK_TILE_SECONDS_BY_DAY: [0.85, 0.75, 0.65]`, `TRUCK_EMPTY_SECONDS: [1.5, 2.5]`,
  - `TRUCK_DETOUR_CHANCE: 0.3`, `TRUCK_IGNORE_FRESH_SECONDS: 12`, `BIN_REFILL_SECONDS: [18, 35]` (przedział),
  - `IMG_EXT: 'svg'` (albo `'png'`).
- **Śmieciarka** nie jeździ w stałej pętli, tylko działa jak maszyna stanów: wybierz cel (losowanie ważone) → jedź (BFS) → opróżnij (postój) → czasem objazd. Obrazek obraca się w kierunku jazdy, zawsze najkrótszą drogą. Nowe zdarzenie: `truck:target` `{binId, eta}`.
- **Dymek z sekundami** ma tylko kosz, do którego śmieciarka właśnie jedzie. Pozostałe kosze pokazują liczbę elektroodpadów i stan.
- **ItemDef**: opcjonalne `rarity: 'common' | 'rare'` (waga losowania 3:1) i `img` (własna ścieżka). Obrazki: `assets/img/items/<id>.<IMG_EXT>` → druga wersja rozszerzenia (svg↔png) → emoji.
- **Sortownia**: podsumowanie pokazuje surowce zebrane w tej wizycie, naprawione jako „wracają do użytku” i baterie z rozbiórki w strefie niebezpiecznej.
- Lista nowych przedmiotów: `prompty/nowe-przedmioty.md`. Poprawki: `zadania/06-poprawki.md`. Rozbudowa: `zadania/07-propozycje.md`.

## Wygląd
- Styl płaski, kreskówkowy, widok z góry, grube kontury, zaokrąglone rogi, duże przyciski (min. 48 px).
- Kolory (zmienne w `css/base.css`):
  - `--obieg: #1fb57a`, `--obieg-2: #14b8c4`: zieleń i turkus, czyli obieg, Elektrobus, punkty zbierania, wskaźnik,
  - `--strata: #8a8f98`, `--strata-2: #8b6b4a`: szarość i brąz, czyli śmietniki i odpady zmieszane,
  - `--rywal: #ff8a1f`: śmieciarka,
  - `--zagrozenie: #ffd400` + `#1b1b1b`: strefa niebezpieczna w ukośne pasy,
  - `--tlo: #f3f7f1`, `--tekst: #1d2b24`, `--karta: #ffffff`,
  - surowce: miedź `#c8743a`, złoto `#f2c230`, lit `#b9c3cc`, kobalt `#2f5bd3`, szkło `#8fd8e8`, plastik `#ffffff` z obramowaniem.
- Przedmioty pokazuj na **białych kartach**, wtedy obrazki z białym tłem nie wymagają wycinania.
- Śmieciarka **nie jest wrogiem**: kierowca robi swoją pracę. Problemem jest to, że ludzie wyrzucają elektrośmieci do zwykłych koszy. Teksty nie mogą wyśmiewać śmieciarzy.

## Zasady kodu
- Małe pliki, krótkie funkcje, nazwy w kodzie po angielsku, komentarze po polsku.
- Wszystkie liczby do balansu w `CONFIG`, nie w kodzie scen (stałe tylko dla jednej sceny mogą być na górze jej pliku).
- Po każdej zmianie gra musi się uruchamiać bez błędów w konsoli (F12).
- Nie dodawaj funkcji spoza zadania i nie refaktoryzuj cudzych plików.

## Język
- Teksty w grze po polsku, z polskimi znakami, dla nastolatków: krótko, bez infantylizmu i bez „cringe”.
- Odpowiadaj zespołowi po polsku, krótko.

## Jak ze mną pracować
- Pracuj małymi krokami. Przy większej zmianie najpierw daj krótki plan (tryb planowania).
- Po każdej zmianie napisz w 1–2 zdaniach, co zmieniłeś i pod jakim adresem to sprawdzić (np. `?scena=sortownia`).
- Po działającym kroku przypomnij: `git add . && git commit -m "..." && git push`.
- Do wyglądu używaj skilla **frontend-design**, jeśli jest zainstalowany. Do sprawdzania gry w przeglądarce używaj **Playwright**, jeśli jest dostępny.

---

## Różnice między kodem a kontraktem (stan po implementacji)
- Instrukcje i prompty z repo przygotowawczego leżą w `docs/zadania/` i `docs/prompty/`.
- `img()`, `itemImg()` itd. zwracają `<span class="sprite">` z obrazkiem w środku (przy braku pliku: emoji), a nie goły `<img>`. Helper `asset(folder, nazwa, emoji, alt)` dokłada rozszerzenie `CONFIG.IMG_EXT`.
- `main.js` ma zegar; przebieg dnia (`beginDay`, `finishDay`, `backToStart`) jest w `core/flow.js`.
- Nowe pliki: `js/city/*` (logika miasta), `js/sort/*` (kasowanie danych, rozbiórka), `js/core/sfx.js`, `js/core/records.js`, `js/ui/meter.js`.
- Nowe funkcje w `state.js`: `scoreDecision` (seria), `streakMultiplier`, `cargoCapacity`, `addMaterial`, `addHazardous`, `buildPoint`, `buyUpgrade`.
- Nowe pola stanu: `upgrades`, `streak`, `event`, `usedEvents`, `missionsOffered`, `prevLoop`, `seen`, `classCode`.
- Nowe zdarzenie `screen:changed {id}`; `state:changed` dla punktów ma też `delta`.
- Parametr sortowni `fromNetwork` = liczba sprzętów z sieci (do nagłówka).
- Widok grafik pojazdów (`top`) ustawia `SPRITE_VIEW` w `js/city/vehicle.js`; emoji zastępcze obsługiwane są jak widok z boku.
- Śmieciarka opróżnia tylko kosz, który jest jej celem; przez inne przejeżdża.
- Grupa wiekowa: 10–15 lat.
- Łańcuch obiegu (`docs/zadania/09-lancuch-obiegu.md`): PSZOK tylko przyjmuje sprzęt (`state.depot`), sortownia = zakład przetwarzania po dniu. Przebieg: `miasto` → `transport` → `sortownia` → `transport` → `fabryka` → `koniecDnia`.
- Nowe sceny `transport` i `fabryka` (screen), dane `js/data/recipes.js`, koszty `CONFIG.RECIPES`, styl `css/fabryka.css`.
- **Runda 3 (`docs/zadania/10-elektrosmieciarka-demo.md`) – zastępuje opis śmieciarki-rywala, `networkDeliveries` i śmietników:** gracz prowadzi elektrośmieciarkę po PSZOK-ach i elektrokoszach (`js/city/bins.js`, `CONFIG.SPOTS`); baterie osobno (`state.batteries`); sortownia ma `mode: 'sort' | 'recycle'` (`state.toRecycle`). Demo: `?demo=<etap>` (`js/core/demo.js`). `js/city/truck.js` nie jest używany.
- Słownictwo w grze jest urzędowe (`docs/zadania/11-slownictwo-i-wiedza.md`). Nowe: `js/ui/catalog.js`, `js/ui/quiz.js`, `css/wiedza.css`, pola `state.earned` (ranking) i `state.discovered`.
- **Grupa docelowa wg regulaminu hackathonu: uczniowie szkół ponadpodstawowych (poniżej 19 lat)** – zastępuje wcześniejsze „10–15 lat”.
- Bez logotypów sponsorów i organizatora. Stopka `#rights` w `index.html`: © 2026 Mateusz Jankowski, Iwan Zuk, Stanislaw Piechota. All rights reserved. Scenariusze dni: `TEXTS.scenario`, `CONFIG.SCENARIO_GOALS`.
- GitHub Pages: źródło = katalog główny (`.nojekyll`), dokumentacja w `docs/index.html` (odpowiednik `README.md`). Odznaki: `js/ui/badges.js`.
- Dźwięk: `js/core/audio.js`, `sfx.js` (efekty), `music.js` (muzyka), `js/ui/sound.js` (zdarzenia, przyciski) – wszystko z WebAudio, bez plików.
- Demo: `js/core/demo.js` (pasek z opisem) + `js/core/demoPilot.js` (autopilot klika prawdziwe przyciski); w demo zegar dnia stoi.
- **Runda 4 – zastępuje wszystko o sortowni, naprawie, kasowaniu danych i „strefie niebezpiecznej”:** przebieg `miasto` → `transport` → `sortownia` mode `recycle` (zakład przetwarzania) → `transport` → `sortownia` mode `battery` (zakład recyklingu baterii) → `transport` → `fabryka`. Id sceny `sortownia` zostało. Proces: `js/data/processing.js`, `js/sort/phases.js`, `dismantle.js`, `batteryLine.js`. ItemDef nie ma już `hazardous`, `repairable`, `hasData`, `containsBattery`, `materials`. 12 surowców w `MATERIALS`. Pojazd prowadzi gracz (klawisz trzymany).
- **Runda 5:** bez etapu separacji i bez mini-gry z bateriami (`batteryLine.js` usunięty): części → rozdrabniarka, baterie tylko jadą na specjalny zakład (surowce wpadają same). Brak przycisków „zrób to za mnie”. Grupa wg zespołu: 10–15 lat, język prosty.
- Muzyka: nuty w `js/data/songs.js`, odtwarzacz `js/core/music.js`.
