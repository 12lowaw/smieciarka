# Zadanie 02 – Miasto (gałąź `miasto`, Osoba 1)

**Twoje pliki:** `js/scenes/miasto.js`, `js/data/map.js`, `css/miasto.css`, `assets/img/city/*`
**Testujesz pod:** `index.html?scena=miasto` i `?scena=miasto&szybko=1`
**Najważniejsze:** Elektrobus jeździ, śmieciarka objeżdża kosze, a wyścig widać na mapie. Ten ekran jury zobaczy najdłużej.

Wklejaj prompty po kolei. Każdy krok kończ commitem.

---

### Krok 1 – mapa i ruch busa (około 40 min)
```
Przeczytaj CLAUDE.md. Pracuję na gałęzi "miasto" – edytuj TYLKO js/scenes/miasto.js, js/data/map.js i css/miasto.css.
Podmień zaślepkę miasto.js na prawdziwą scenę (type:'screen'), zachowując kontrakt.

1. js/data/map.js – export const MAP (tablica stringów, 14 kolumn × 9 wierszy) i LEGEND:
   '.' droga, '#' budynek (losowo jeden z 3 kolorów), 'T' trawa/drzewo,
   'B' śmietnik (na drodze, 6 sztuk, rozrzucone po mapie),
   'P' PSZOK + sortownia (przy krawędzi mapy, tu bus oddaje ładunek),
   'S' szkoła (miejsce na punkt zbierania), 'K' sklep z elektroniką (miejsce na punkt zbierania),
   'E' start Elektrobusa (obok P), 'G' baza śmieciarki (po przeciwnej stronie mapy).
   Drogi tworzą pętle (min. 2 trasy do każdego kosza), żeby był wybór drogi i wyścig.
   S, K, P, E, G są przejezdne (to wjazdy), budynki i trawa nie.

2. Render: CSS grid, kafelek = zmienna --tile (np. 56px), mapa wycentrowana pod HUD-em.
   Droga szara z przerywaną linią (CSS), trawa zielona, budynki jako kolorowe bloki z cieniem (bez obrazków),
   P/S/K/G jako kafelek z obrazkiem img(`assets/img/city/pszok.png`,'🏭') itd. (fallback emoji: P 🏭, S 🏫, K 🏪, G 🅿️, kosz 🗑️).
   S i K szare/półprzezroczyste z kłódką, dopóki state.network.school/shop = false; po zbudowaniu zielona obwódka + pulsowanie (słuchaj 'network:built').

3. Elektrobus: element pozycjonowany absolutnie nad siatką, img('assets/img/city/bus.png','🚌').
   Sterowanie: strzałki i WSAD (trzymanie klawisza = jazda), ruch po polach co CONFIG.BUS_TILE_SECONDS,
   płynnie przez transform translate + transition, obrót obrazka zgodnie z kierunkiem (grafika domyślnie skierowana w prawo).
   Na ekranie dotykowym/myszką: 4 przyciski strzałek w rogu (opcjonalne, małe).
   Pauza (game:pause) i day:end zatrzymują ruch.

Pokaż plan, potem zrób. Na koniec powiedz, jak przetestować.
```

### Krok 2 – śmieciarka i śmietniki (około 50 min)
```
Kontynuuj miasto.js (CLAUDE.md – kontrakt).

1. Śmietniki: każdy 'B' ma obiekt {id, x, y, items: ItemInstance[], refillAt}.
   Na day:start wypełnij każdy kosz: zwykłe śmieci (CONFIG.BIN_TRASH sztuk z ITEMS gdzie ewaste:false)
   + elektroodpady: max(0, BIN_EWASTE_BASE + BIN_EWASTE_PER_DAY*(day-1) - suma binReduce zbudowanych punktów sieci), losowo z ewaste:true, condition 90–100.
   Co tick: condition elektroodpadów w koszach spada o CONFIG.DECAY_PER_SEC*dt (min 0).

2. Śmieciarka: img('assets/img/city/truck.png','🚛'), startuje z 'G', jedzie w pętli po stałej trasie przez wszystkie kosze
   (wylicz trasę BFS-em między kolejnymi koszami w ustalonej kolejności, zapętl), 1 pole co CONFIG.TRUCK_TILE_SECONDS.
   Gdy wjedzie na kosz: liczba elektroodpadów w nim → recordLost(n), emit('bin:collected',{binId, lost:n}),
   jeśli n>0 → emit('say',{text: pick(TEXTS.reactions.truckFirst), mood:'worried'}), kosz pusty, refillAt = teraz + BIN_REFILL_SECONDS (nowa zawartość jak wyżej).
   Za śmieciarką krótki szary ślad (kilka znikających kropek), za busem zielony.

3. Nad każdym koszem dymek: ikona 🚛 + sekundy do przyjazdu śmieciarki (kroki po trasie × TRUCK_TILE_SECONDS)
   oraz kropka z liczbą elektroodpadów. Kolor dymka: zielony > 15 s, pomarańczowy 6–15 s, czerwony + pulsowanie < 6 s. Pusty kosz – dymek wyszarzony.

4. Interakcje:
   - bus wjeżdża na kosz z zawartością → openOverlay('smietnik', {binId, items: kopia items}).
     Na overlay:closed z id 'smietnik' → items kosza = result.left.
   - bus wjeżdża na 'P' i ma ładunek → openOverlay('sortownia', {items: takeCargo(), source:'bus'}).
     Pusty ładunek → emit('say', {text: pick(TEXTS.reactions.emptyCargo), mood:'neutral'}).
   - ładunek pełny (cargo.length === CONFIG.CARGO_CAPACITY) → bus dostaje zieloną poświatę i strzałkę-wskazówkę do P.
   - pierwszy dzień: po 2 s emit('say', {text: TEXTS.intro[0], mood:'happy'}) i kolejne linie intro co 4 s.
   - wszystkie emit('say') mają postać {text, mood}.

5. unmount: wyczyść interwały i listenery (off()).

Przetestuj ?scena=miasto&szybko=1: śmieciarka objeżdża kosze, liczby spadają, wjazd w kosz otwiera okno (zaślepkę), wjazd do P z ładunkiem otwiera sortownię.
```

### Krok 3 – szlif (jeśli zostanie czas)
```
Dopracuj wygląd miasta (użyj skilla frontend-design, jeśli jest): delikatne cienie budynków, drzewka na trawie (emoji 🌳 lub CSS),
krótka animacja "+1" nad busem przy wjeździe do P, lekkie "bujanie" busa podczas jazdy,
dźwięk z assets/sfx (jeśli plik istnieje, ciszej 0.4; brak pliku = brak błędu). Nie zmieniaj logiki ani kontraktu.
```

---
**Plan B przy braku czasu:** śmieciarka bez BFS (ręcznie wpisana lista pól trasy w `map.js`), bez śladów i bez dotykowych strzałek.
