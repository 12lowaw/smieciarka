# Zadanie 07 – Propozycje rozbudowy gry

Gra już działa, więc teraz liczy się **głębia**: żeby po 2 minutach grania nadal było co odkrywać, a jury zapamiętało coś więcej niż „klikanie śmieci”. Propozycje są ułożone od największego efektu przy najmniejszym koszcie.

**Najpierw zróbcie poprawki z zadania 06**, dopiero potem bierzcie stąd.

| # | Pomysł | Efekt dla jury | Kto | Czas |
|---|---|---|---|---|
| 1 | Mini-gra „Kasowanie danych w 4 krokach” | ⭐⭐⭐ edukacja + zabawa | Osoba 2 | 40 min |
| 2 | Wydarzenie dnia (wystawka, remont, deszcz, zbiórka w szkole) | ⭐⭐⭐ każdy dzień inny | Osoba 1 | 50 min |
| 3 | Ulepszenia Elektrobusa za punkty | ⭐⭐ decyzje gracza | Osoba 3 + 1 | 40 min |
| 4 | Seria bez pomyłek = mnożnik punktów | ⭐⭐ emocje | Osoba 2 | 20 min |
| 5 | Pora dnia i latarnie | ⭐⭐ wygląd | Osoba 1 | (w zadaniu 06, krok D) |
| 6 | Rekord i tablica klasy (tryb klasowy) | ⭐⭐ powód, żeby zagrać jeszcze raz | Osoba 3 | 40 min |
| 7 | Mieszkańcy niosący sprzęt do punktów | ⭐ pokazuje efekt sieci | Osoba 1 | 30 min |
| 8 | Dźwięki i „juice” (lecące punkty, konfetti) | ⭐ odczucie gry | Osoba 2 / 3 | 30 min |

---

## 1. Mini-gra „Kasowanie danych w 4 krokach” (Osoba 2)
Zamiast jednego przycisku „Skasuj dane” gracz układa kroki we właściwej kolejności. Właśnie tego dorośli nie wiedzą, a jury to doceni.

```
Przeczytaj CLAUDE.md i js/scenes/sortownia.js. Zastąp krok "Skasuj dane" mini-grą (tylko dla przedmiotów z hasData:true):
- 4 kafelki w losowej kolejności: "Zrób kopię zapasową", "Wyloguj się z kont", "Przywróć ustawienia fabryczne", "Wyjmij kartę SIM i kartę pamięci"
  (dla routera: "Zapisz ustawienia", "Przywróć ustawienia fabryczne", "Zmień hasło Wi-Fi w nowym routerze" – 3 kafelki; dla pendrive/dysku: "Skopiuj pliki", "Usuń pliki", "Sformatuj nośnik").
- Gracz klika kafelki w kolejności; dobry → kafelek zielenieje i wskakuje na listę; zły → kafelek się trzęsie, -5 pkt, say z podpowiedzią.
- Bezbłędnie za pierwszym razem: +20 pkt bonusu i say "Dane bezpieczne – właściciel może spać spokojnie".
- Kroki trzymaj w js/data/texts.js jako TEXTS.dataWipe = { phone:[...], router:[...], storage:[...] } (poproś osobę od ekranów o dopisanie albo dodaj sam z komentarzem).
Test: ?scena=sortownia ze smartfonem, routerem i pendrive.
```

## 2. Wydarzenie dnia (Osoba 1)
Każdy dzień zaczyna się kartą z wydarzeniem. Gra przestaje być powtarzalna.

```
Przeczytaj CLAUDE.md, js/core/flow.js, js/scenes/miasto.js. Dodaj wydarzenie dnia:
- CONFIG.EVENTS = [
   {id:'wystawka', title:'Wystawka na osiedlu', desc:'Jeden kosz jest pełen sprzętu – kto pierwszy, ten lepszy!'},  // 1 kosz dostaje 6 elektroodpadów, oznaczony gwiazdką
   {id:'remont', title:'Remont drogi', desc:'Jeden odcinek jest zamknięty – szukaj objazdu.'},             // 2–3 pola drogi zablokowane (pachołki), BFS ich nie używa (bus też nie wjedzie)
   {id:'deszcz', title:'Ulewa', desc:'Sprzęt w koszach niszczy się dwa razy szybciej.'},                  // DECAY x2, niebieska nakładka z kroplami (CSS)
   {id:'zbiorka', title:'Zbiórka w szkole', desc:'Uczniowie przynoszą sprzęt – szkoła daje dziś podwójnie.'} // jeśli szkoła zbudowana: itemsPerDay x2, jeśli nie – zachęta do budowy
 ]
- Na day:start (od dnia 2) losuj jedno wydarzenie bez powtórek, pokaż kartę na środku (3 s albo klik), zapisz w state.event, emit('say').
- Dzień 1 bez wydarzenia (samouczek).
Test: ?scena=miasto&dzien=2&szybko=1 – dodaj w mock.js parametr &event=remont.
```

## 3. Ulepszenia Elektrobusa (Osoba 3 – ekran, Osoba 1 – efekty)
Na ekranie końca dnia obok sieci punktów jest sekcja „Warsztat”. Gracz wybiera: rozwijać sieć (długofalowo) albo busa (od razu). To dobra decyzja do opowiedzenia jury.

```
Przeczytaj CLAUDE.md. Dodaj ulepszenia busa:
- CONFIG.UPGRADES = { capacity:{title:'Większa paka', desc:'+2 miejsca w busie', cost:100, max:2},
                      engine:{title:'Mocniejszy silnik', desc:'Bus jedzie 15% szybciej', cost:120, max:1},
                      scanner:{title:'Skaner tabliczek', desc:'Znak kosza widoczny bez najeżdżania', cost:80, max:1} }
- state.upgrades = {capacity:0, engine:0, scanner:0}; zakup na ekranie koniecDnia (sekcja "Warsztat" pod siecią punktów).
- Efekty: CARGO_CAPACITY + 2*capacity (state.js), BUS_TILE_SECONDS * (engine ? 0.85 : 1) (miasto.js), scanner → śmietnik pokazuje znaki zawsze (smietnik.js).
Każdy plik zmienia jego właściciel – rozpisz mi zmiany per plik i per osoba.
```

## 4. Seria bez pomyłek (Osoba 2)
```
W smietnik.js i sortownia.js: licznik serii (state.streak). Każda dobra decyzja +1, pomyłka zeruje.
Seria 5+ → mnożnik punktów x1.5, 10+ → x2. W HUD (poproś osobę od ekranów) mała plakietka "Seria 7 · x1.5".
Przy wejściu na x1.5 i x2: say + krótka animacja.
```

## 6. Rekord i tablica klasy (Osoba 3)
```
Na ekranie final: zapisz wynik w localStorage (klucz 'elektrobus-wyniki': [{nick, obieg, punkty, data}]), w try/catch.
- Pole "Twój nick" (max 12 znaków) przed zapisem, top 10 wyników jako tabela, wyróżniony nowy rekord.
- Tryb klasowy: na starcie opcjonalny "kod klasy" (np. 2B); tablica filtruje wyniki po kodzie.
  Uwaga: to działa na JEDNYM komputerze (np. tablica w klasie) – bez serwera.
```

## 7. Mieszkańcy niosą sprzęt (Osoba 1)
```
Gdy punkt sieci jest zbudowany: co 8–12 s z losowego budynku mieszkalnego wychodzi ludzik (kółko z cieniem + mała ikona przedmiotu nad głową),
idzie chodnikiem do najbliższego punktu zbierania i znika z animacją "+1 ♻️".
To czysto wizualne – pokazuje, że sieć działa. Max 4 ludziki naraz.
```

## 8. Dźwięki i „juice” (Osoba 2 / 3)
```
Dodaj js/core/sfx.js: play('pick'|'good'|'bad'|'truck'|'build'), pliki z assets/sfx (Kenney – CC0), głośność 0.4, przycisk wyciszenia w HUD,
brak pliku = cisza bez błędu. "Juice": +punkty lecą od przedmiotu do licznika w HUD, konfetti w kolorach surowców po naprawie,
lekkie potrząśnięcie ekranu, gdy śmieciarka zabierze kosz z elektroodpadami.
```

---

## Na prezentację
Te trzy rzeczy warto pokazać na żywo, bo każda opowiada osobną historię:
1. **Wydarzenie „Remont drogi”**: gracz musi szukać objazdu, a śmieciarka też.
2. **Kasowanie danych w 4 krokach**: strach o dane to częsty powód, dla którego ludzie trzymają stare telefony w szufladzie, a gra uczy, jak sobie z tym poradzić. Nie podawajcie liczb bez źródła.
3. **Ekran końca dnia**: stracone kontra w obiegu, plus decyzja: sieć czy warsztat.
