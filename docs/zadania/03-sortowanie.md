# Zadanie 03 – Śmietnik i sortownia (gałąź `sortowanie`, Osoba 2)

**Twoje pliki:** `js/scenes/smietnik.js`, `js/scenes/sortownia.js`, `css/smietnik.css`, `css/sortownia.css`
**Testujesz pod:** `index.html?scena=smietnik` i `?scena=sortownia`
**Najważniejsze:** to tu dzieje się cała edukacja: znak przekreślonego kosza, kasowanie danych, surowce i strefa niebezpieczna.

---

### Krok 1 – okno śmietnika (około 40 min)
```
Przeczytaj CLAUDE.md. Pracuję na gałęzi "sortowanie" – edytuj TYLKO js/scenes/smietnik.js i css/smietnik.css.
Podmień zaślepkę smietnik.js (type:'overlay'), zachowując kontrakt: params {binId, items}, zamknięcie closeOverlay({binId, left}).

1. Widok: duży otwarty kontener z góry (CSS: ciemnoszare wnętrze, gruba krawędź, lekki cień) na środku okna.
   Przedmioty (ItemInstance → getItem) rozrzucone losowo wewnątrz (pozycja absolutna, obrót -25..25°, lekko na siebie nachodzą),
   każdy jako itemImg(def) ~80px na małej białej "naklejce", żeby było widać kształt.
   Elektroodpady mają pod obrazkiem mały pasek stanu (condition) – zielony→czerwony.

2. Znak przekreślonego kosza (assets/img/ui/przekreslony-kosz.svg):
   - w dniach <= CONFIG.HINT_DAYS: widoczny w rogu każdego elektroodpadu + delikatne pulsowanie (podpowiedź),
   - później: widoczny dopiero po najechaniu myszką / przytrzymaniu palcem ("czytanie tabliczki"), żeby gracz musiał rozpoznać sprzęt.

3. Kliknięcie:
   - ewaste: addCargo(instance) → jeśli false: emit('say', cargoFull, 'worried'), przedmiot zostaje;
     jeśli true: addPoints(CONFIG.POINTS.pickEwaste, 'pick'), animacja lotu przedmiotu do ikony busa w rogu okna, emit('say', goodPick, 'happy') co 3. raz (nie spamuj).
   - zwykły śmieć: addPoints(CONFIG.POINTS.pickTrash), przedmiot się trzęsie (.shake) i zostaje, emit('say', {text: def.desc || wrongPick, mood:'worried'}).
     Ważne: zarowka_tradycyjna ma w desc wyjaśnienie, że zwykła żarówka może iść do zmieszanych, a LED i świetlówki nie.

4. Góra okna: nazwa "Śmietnik #binId", pasek czasu CONFIG.BIN_PICK_SECONDS (odliczanie własnym interwałem – zegar gry stoi), licznik ładunku x/6.
   Dół: przycisk "Odjeżdżam ➜". Koniec czasu lub przycisk → closeOverlay({binId, left: pozostałe instancje}).
   Przy pierwszym otwarciu w grze: emit('say', TEXTS.hints.bin).

5. unmount: wyczyść interwał.
Pokaż plan, potem zrób. Test: ?scena=smietnik.
```

### Krok 2 – sortownia (około 70 min)
```
Kontynuuj na gałęzi "sortowanie": js/scenes/sortownia.js + css/sortownia.css (type:'overlay').
Params {items: ItemInstance[], source: 'bus'|'endOfDay'}. Na końcu closeOverlay({processed, repaired, dismantled}).

UKŁAD: u góry nagłówek "Sortownia" (+ jeśli source==='endOfDay': "Mieszkańcy oddali dziś X sprzętów przez sieć punktów!"),
po lewej taśma (animowane ukośne paski CSS) z kolejką małych ikon, na środku karta aktualnego przedmiotu,
na dole rząd 6 pojemników na surowce (kolory z CLAUDE.md, ikona materialImg + nazwa) i osobna STREFA NIEBEZPIECZNA (.stripes-hazard, ikona ⚠️).

KARTA PRZEDMIOTU: duży itemImg, nazwa, pasek stanu, desc, mała ramka "Ciekawostka: fact".
Trzy przyciski decyzji: "🔧 Napraw", "🪛 Rozłóż na części", "⚠️ Strefa niebezpieczna".

LOGIKA:
A) Strefa niebezpieczna:
   - hazardous:true → addPoints(hazardOk), state.hazardous++, recordReturned(inst,'hazard',[]), say hazardOk, przedmiot "wjeżdża" do strefy,
   - inaczej → addPoints(hazardWrong), say hazardWrong, karta się trzęsie, wybór dalej.
B) Napraw:
   - hazardous → say hazardWrong ("baterii/świetlówki nie naprawiamy tutaj"), wybór dalej,
   - !repairable lub condition < REPAIR_MIN_CONDITION → say tooDamaged, automatycznie przejdź do C,
   - hasData → pokaż ekran "Kasowanie danych": dwa przyciski "🧹 Skasuj dane" (pasek 1,5 s z napisami: "Wylogowywanie z kont… Usuwanie zdjęć… Przywracanie ustawień fabrycznych… 100%")
     i "📦 Wydaj do ponownego użycia". Kliknięcie "Wydaj" przed skasowaniem → addPoints(dataNotWiped), say dataNotWiped (cudze zdjęcia/konta!), trzeba skasować.
     Po skasowaniu → say dataWiped, potem "Wydaj" aktywny,
   - sukces: addPoints(repair), recordReturned(inst,'repair',['reuse']), dayStats.repaired++, animacja "♻️ Wraca do użytku!".
C) Rozłóż na części:
   - hazardous → jak w B (najpierw strefa),
   - tworzysz "żetony" z def.materials (+ żeton 'battery' 🔋, jeśli containsBattery),
   - gracz klika żeton, potem pojemnik (albo przeciąga – klik-klik MUSI działać, drag opcjonalnie).
     Dobry pojemnik → addPoints(materialOk), state.materials[m]++, żeton leci do pojemnika, licznik na pojemniku rośnie.
     Bateria musi trafić do strefy niebezpiecznej (dobrze → hazardOk, state.hazardous++).
     Zły pojemnik → addPoints(materialWrong), say materialWrong, pojemnik się trzęsie.
   - po rozłożeniu wszystkich żetonów: plansza 1,5 s "Z tego powstanie:" + productImg dla def.products → recordReturned(inst,'dismantle',def.products), dayStats.dismantled++.
D) Następny przedmiot z kolejki. Gdy kolejka pusta: podsumowanie (naprawione / rozłożone / do strefy niebezpiecznej / zebrane surowce)
   i przycisk "Wracam na trasę ➜" (dla endOfDay: "Podsumowanie dnia ➜") → closeOverlay(...).

Przy pierwszym otwarciu w grze pokaż kolejno hints.sortRepair, hints.sortDismantle, hints.hazard (przez 'say').
Test: ?scena=sortownia – w mocku musi być smartfon (dane + bateria), bateria, ładowarka i coś zniszczonego (condition < 60).
```

### Krok 3 – szlif (jeśli zostanie czas)
```
Dopracuj sortownię i śmietnik wizualnie (skill frontend-design, jeśli jest): płynne przejścia kart, licznik na pojemnikach z animacją +1,
konfetti z małych kółek w kolorach surowców po udanej naprawie, dźwięki z assets/sfx (brak pliku = brak błędu).
Nie zmieniaj logiki ani kontraktu.
```

---
**Plan B:** bez przeciągania (tylko klik-klik), bez animacji lotu, kasowanie danych jako jeden przycisk z paskiem.
