# Elektrobus – gra o zużytym sprzęcie elektrycznym i elektronicznym

Prototyp konkursowy na **V ElektroEkologiczny Hackathon** (Centrum ElektroEkologii).
Gra przeglądarkowa dla uczniów szkół ponadpodstawowych o tym, gdzie oddać elektroodpady i co się z nimi dzieje.

## Zagraj
- Gra: [index.html](https://12lowaw.github.io/smieciarka/)
- Demo do przeklikania: [?demo=start](https://12lowaw.github.io/smieciarka/?demo=start)
- Dokumentacja w przeglądarce: [docs/](https://12lowaw.github.io/smieciarka/docs/)

Adresy działają po włączeniu GitHub Pages (opis niżej).

## Przebieg dnia
| Etap | Co robi gracz |
|---|---|
| Zadanie dnia | Czyta scenariusz i cel |
| Miasto | Pojazdem zbiórki objeżdża PSZOK-i, pojemniki na elektroodpady i na baterie |
| Rozładunek | Zostawia pełną pakę w bazie |
| Transport baterii | Zużyte baterie i akumulatory jadą osobno, jako odpady niebezpieczne |
| Sortownia | Przygotowanie do ponownego użycia (z usunięciem danych), zakład przetwarzania albo odpady niebezpieczne |
| Zakład przetwarzania | Demontaż i rozdział surowców |
| Fabryka | Budowanie z odzyskanych surowców według receptur |
| Koniec dnia | Wynik, cel dnia, nowe punkty zbierania, ulepszenia pojazdu |

Gra trwa 3 dni. Na finale: wynik „miasto w obiegu”, odznaki, quiz, katalog sprzętu, słownik pojęć, misje domowe i tablica wyników.

## Sterowanie
| Akcja | Jak |
|---|---|
| Jazda | strzałki / WSAD albo przyciski na ekranie; pojazd jedzie dalej sam |
| Jazda do celu | kliknięcie drogi lub punktu na mapie |
| Stop | spacja albo ⏹ |
| Pauza | Esc albo przycisk |
| Pozostałe | mysz lub palec |

## Receptury
Koszty i punkty: `js/data/config.js`. Receptury są uproszczone na potrzeby gry.

| Przedmiot | Surowce | Efekt | Jak często |
|---|---|---|---|
| Latarnia solarna | szkło 2, miedź 1 | jaśniejsze wieczory | raz |
| Bateria do pojazdu | lit 2, kobalt 1 | szybsza jazda następnego dnia | co noc |
| Ławka przy PSZOK-u | plastik 4 | więcej sprzętu na PSZOK-ach | raz |
| Pojemnik na baterie | plastik 2, miedź 1 | więcej punktów za odpady niebezpieczne | raz |
| Czujnik w pojemniku | miedź 2, złoto 1 | punkty zapełniają się wolniej | raz |
| Klocki z recyklingu | plastik 3 | 40 pkt | co noc |
| Nowe przewody | miedź 3, plastik 1 | 50 pkt | co noc |
| Doniczki | plastik 2 | 25 pkt | co noc |
| Mozaika szklana | szkło 3 | 40 pkt | co noc |
| Większe pojemniki | plastik 3, miedź 1 | +2 miejsca w punktach | raz |
| Przyczepka | plastik 2, miedź 2 | +2 miejsca na pace | raz |
| Komputer dla szkoły | złoto 1, miedź 2, plastik 2, szkło 1, lit 1 | 150 pkt | raz |

## Licencja
Kod, muzyka i efekty dźwiękowe: [MIT](LICENSE). Gra nie korzysta z cudzych bibliotek, nagrań ani sampli.
Logotypy w `assets/img/brand/` nie są objęte tą licencją i należą do ich właścicieli.

## Dźwięk
Muzyka w tle (inna dla startu, miasta, sortowni, nocy i finału) oraz efekty powstają w przeglądarce, bez plików.
Przyciski 🎵 i 🔊 wyłączają osobno muzykę i efekty. Dźwięk rusza po pierwszym kliknięciu.

## Demo na prezentację
`?demo=start` → **⏩ Cały pokaz** (gra przechodzi się sama, około 2 minut) albo **▶ Pokaż ten krok**.
Na dole opis bieżącego etapu; w każdej chwili można klikać samodzielnie. Czas dnia w demo stoi.

## Odznaki
Zero strat · Mistrz ponownego użycia · Łowca baterii · Budowniczy obiegu · Wszystkie zadania · Znawca sprzętu.

## Uruchomienie lokalne
```bash
python3 -m http.server 5500
```
Otwórz http://localhost:5500. Z `file://` gra nie zadziała.

## GitHub Pages
1. Repozytorium → **Settings → Pages**.
2. **Source:** Deploy from a branch.
3. **Branch:** `develop` (albo `prod` po scaleniu), folder **`/ (root)`**.
4. Po kilku minutach gra i `docs/` są pod adresem projektu.

Nie wybierajcie folderu `/docs` jako źródła: wtedy opublikuje się sama dokumentacja, bez gry.

## Tryb testowy
| Adres | Co |
|---|---|
| `?demo=start` | prowadzony pokaz z autopilotem |
| `?szybko=1` | dzień trwa 30 s |
| `?scena=miasto&dzien=2&event=remont` | wydarzenia: `wystawka`, `remont`, `deszcz`, `zbiorka` |
| `?scena=sortownia`, `?scena=sortownia&tryb=zaklad` | sortownia i zakład |
| `?scena=transport`, `?scena=fabryka` | przejazd i fabryka |
| `?scena=koniecDnia&dzien=2`, `?scena=final` | ekrany |

## Struktura
| Ścieżka | Zawartość |
|---|---|
| `index.html`, `css/` | szkielet i style |
| `js/core/` | stan, sceny, zdarzenia, przebieg, demo |
| `js/scenes/` | ekrany i okna |
| `js/city/`, `js/sort/`, `js/ui/` | mapa, sortowanie, elementy interfejsu |
| `js/data/` | balans, sprzęt, receptury, mapa, teksty |
| `assets/` | grafiki i dźwięki ([lista nazw](assets/README.md)) |
| `docs/` | dokumentacja i prezentacja |

Technologie: HTML, CSS, JavaScript (ES modules), SVG. Bez bibliotek i bez serwera aplikacji.

## Grafiki i dźwięki
Podmiana: plik SVG pod tą samą nazwą w `assets/img/`. Pojazdy: widok z góry, przód w prawo.
Własne pliki mp3 (zamiast efektów z syntezatora) i tło startu włącza się w `js/data/config.js` (`SFX_FILES`, `START_BG`).

## Źródła i zastrzeżenia
- [Centrum ElektroEkologii](https://www.centrumelektroekologii.pl/) – tematy warsztatów i dane w sekcji „Czy wiesz, że”.
- [Ustawa o zużytym sprzęcie elektrycznym i elektronicznym](https://eli.gov.pl/api/acts/DU/2024/573/text.html) – przed prezentacją sprawdźcie brzmienie przepisów.
- Definicje w słowniku, quiz i część ciekawostek o sprzęcie są uproszczone i wymagają weryfikacji.
- Logotypy należą do ich właścicieli. Gra nie jest oficjalnym produktem organizatora.
- Prawa autorskie i licencja dla Organizatora: §6 [regulaminu](https://www.centrumelektroekologii.pl/_files/ugd/f2f530_34dade1e4b594327a5c6598f2462f85d.pdf).

## Pomysły na rozwój
1. Samouczek ze strzałką w pierwszym dniu.
2. Linia przetwarzania: demontaż, rozdrabnianie, separacja magnetyczna, separacja metali nieżelaznych.
3. Zlecenia mieszkańców i szkół.
4. Nowe surowce: stal, aluminium, srebro.
5. Karta wyniku do udostępnienia z misją domową.
6. Mapa prawdziwych punktów zbierania w gminie.
7. Tryb nauczyciela: eksport wyników klasy.
8. Wersja na telefon w pionie.

## Dokumenty
- [Prezentacja dla jury](docs/PREZENTACJA.md)
- [Pomysły i przegląd](docs/POMYSLY.md)
- [Lista grafik](docs/GRAFIKI.md)
- [Historia zadań](docs/zadania/)
