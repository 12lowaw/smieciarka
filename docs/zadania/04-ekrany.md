# Zadanie 04 – Ekrany, sieć, misje i treści (gałąź `ekrany`, Osoba 3)

**Twoje pliki:** `js/scenes/start.js`, `koniecDnia.js`, `final.js`, `js/ui/hud.js`, `js/ui/dialog.js`, `js/data/items.js`, `js/data/texts.js`, `css/ekrany.css`, wszystkie grafiki w `assets/`
**Testujesz pod:** `?scena=koniecDnia&dzien=2`, `?scena=final`, a HUD i dialog na `?scena=miasto`
**Najważniejsze:** ekran końca dnia z porównaniem „stracone w śmietniku” i „wróciło do obiegu”. To jest wasza teza i jury ją zapamięta.

Najpierw (od 10:30, gdy powstaje szkielet) wklej do `items.js` i `texts.js` gotowe treści z Bielika. Instrukcja jest w `prompty/teksty-bielik.md`. Grafiki wrzuć do `assets/` według nazw z `CLAUDE.md`.

---

### Krok 1 – dane i HUD (około 35 min)
```
Przeczytaj CLAUDE.md. Pracuję na gałęzi "ekrany" – edytuj TYLKO swoje pliki z sekcji "Gałęzie i właściciele".

1. Sprawdź js/data/items.js i js/data/texts.js (wkleiłem treści): czy pasują do schematu z kontraktu
   (wszystkie pola, poprawne id surowców i produktów, każdy klucz TEXTS istnieje i jest tablicą tam, gdzie trzeba).
   Wypisz błędy i je popraw. NIE zmieniaj treści merytorycznych bez pytania.
   Wypisz też, których plików graficznych brakuje w assets/ (fallback emoji zadziała, ale chcę wiedzieć).

2. js/ui/hud.js – export function initHud(): pasek na górze (#hud), zawsze widoczny w czasie dnia, ukryty na start/final:
   - "Dzień 2/3", zegar mm:ss (czerwony < 20 s),
   - punkty z animacją +N/-N (zielone/czerwone) na state:changed key 'points',
   - ładunek: 6 slotów, wypełnione ikonami przedmiotów z cargo,
   - wskaźnik "Miasto w obiegu": okrąg conic-gradient (zielony --obieg na szarym --strata) z % w środku i ikoną ♻️; płynna zmiana.

3. js/ui/dialog.js – export function initDialog(): postać Volta (assets/img/characters/volta.png, volta-happy.png, volta-worried.png wg mood; fallback 🤖)
   w lewym dolnym rogu + dymek. Kolejka komunikatów z 'say', każdy 3,5 s (dłuższe teksty dłużej), max 3 w kolejce (starsze odrzuć), klik zamyka.
   Nie zasłania przycisków na dole okien (podnieś, gdy overlay otwarty).
Pokaż plan, potem zrób.
```

### Krok 2 – start i koniec dnia z siecią (około 50 min)
```
Kontynuuj na gałęzi "ekrany".

1. start.js (screen): tło w kolorach obiegu, duży tytuł TEXTS.start.title, podtytuł TEXTS.start.subtitle,
   ilustracja Elektrobusa (img city/bus.png) + śmieciarka w tle,
   przyciski: "▶ Graj" → startGame() z js/core/flow.js, "❓ Jak grać" (karta z TEXTS.start.howTo – lista kroków z ikonami),
   "🏫 Tryb klasowy" (karta z TEXTS.start.classMode – sam opis, bez logiki). Stopka z creditami (TEXTS.final.credits).

2. koniecDnia.js (screen):
   - nagłówek "Koniec dnia N" + tekst z TEXTS.dayEnd.good/ok/bad wg cityLoop() (>=70 good, >=40 ok, reszta bad),
   - DWIE KOLUMNY obok siebie (serce gry):
     lewa szara "🗑️ Stracone w śmietniku": dayStats.lost sztuk, mała grafika kosza, tekst "surowce przepadły",
     prawa zielona "♻️ Wróciło do obiegu": dayStats.returned sztuk, kg, ikony produktów z dayStats.products z licznikami ("🔌 Instalacje ×3"),
   - wskaźnik "miasto w obiegu" duży, z animacją od poprzedniej wartości,
   - "SIEĆ PUNKTÓW ZBIERANIA": 3 karty (pszok – aktywny od początku; school; shop) z TEXTS.network.*.title/desc,
     kosztem CONFIG.NETWORK.*.cost, efektem ("+3 sprzęty dziennie, mniej elektrośmieci w koszach"),
     przycisk "Zbuduj" (gdy stać → addPoints(-cost), state.network[id]=true, emit('network:built',{id}), karta zielona z ✔).
   - MISJA DNIA (dobrowolna): losowa z TEXTS.missions (bez powtórek), przycisk "Podejmuję misję" → state.missionsAccepted.push(id),
   - przycisk "Następny dzień ➜" → nextDay() (ostatni dzień: "Wynik końcowy ➜").

3. final.js (screen): ogromny wskaźnik "Miasto w obiegu X%", tier z TEXTS.final.tiers (pierwszy, gdzie X >= min),
   statystyki całej gry (wróciło / stracone / kg / surowce z ikonami / punkty w sieci), lista podjętych misji jako checklista "do zrobienia w domu",
   przycisk "Zagraj jeszcze raz", stopka credits.
Test: ?scena=koniecDnia&dzien=2 i ?scena=final.
```

### Krok 3 – szlif (jeśli zostanie czas)
```
Użyj skilla frontend-design: dopracuj start i koniec dnia tak, żeby wyglądały jak gra, a nie formularz –
mocna typografia, ilustracje, animacja liczników (count-up), lekki parallax na starcie. Nie zmieniaj logiki ani kontraktu.
```

---
**Plan B:** sieć tylko jako jedna karta „Zbuduj punkt w szkole”, misja jako sam tekst bez przycisku, a HUD bez slotów (sama liczba x/6).
