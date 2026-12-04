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
| Miasto | Prowadzi śmieciarkę na elektroodpady po PSZOK-ach, pojemnikach na sprzęt i na baterie |
| Zakład | Pełną pakę zostawia na zakładzie przetwarzania |
| Zakład przetwarzania | Demontaż ręczny, rozdrabniarka, separacja frakcji; świetlówki na osobnej linii |
| Zakład recyklingu baterii | Rozdział baterii według rodzaju i linia dla każdego rodzaju |
| Fabryka | Buduje z odzyskanych surowców według receptur |
| Koniec dnia | Wynik, cel dnia, nowe punkty zbierania, ulepszenia pojazdu |

Gra trwa 3 dni. Na finale: wynik „miasto w obiegu”, odznaki, quiz, katalog sprzętu, słownik pojęć, misje domowe i tablica wyników.

## Jak przetwarzamy sprzęt (model w grze, uproszczony)
1. **Demontaż ręczny:** wyjęcie m.in. baterii, płytek drukowanych, dużych ekranów LCD, zewnętrznych przewodów i większych kondensatorów. Taką listę elementów do usunięcia zawiera [załącznik VII dyrektywy 2012/19/UE](https://www.legislation.gov.uk/eudr/2012/19/annex/VII/adopted).
2. **Dalej osobnymi drogami:** płytki do huty i rafinacji (miedź, złoto, srebro), ekrany, przewody i kondensatory do wyspecjalizowanych instalacji.
3. **Rozdrabnianie i separacja:** magnetyczna (stal), wiroprądowa (aluminium, miedź), gęstościowa (tworzywa), optyczna (szkło).
4. **Świetlówki:** szczelna instalacja z odzyskiem rtęci.
5. **Baterie:** litowo-jonowe (rozładowanie, mielenie, czarna masa, hydrometalurgia), alkaliczne (stal, cynk, mangan), guzikowe.

Które frakcje i surowce daje dany przedmiot, to nasze przybliżenie (`js/data/processing.js`). Zakłady stosują różne technologie.

## Sterowanie
| Akcja | Jak |
|---|---|
| Jazda | trzymaj WSAD / strzałki albo przyciski na ekranie |
| Pauza | Esc albo przycisk |
| Pozostałe | mysz lub palec |

## Receptury
Koszty i punkty: `js/data/config.js`. Receptury są uproszczone na potrzeby gry.
Surowce: miedź, złoto, srebro, stal, aluminium, lit, kobalt, nikiel, mangan, cynk, szkło, plastik.

| Przedmiot | Surowce | Efekt | Jak często |
|---|---|---|---|
| Latarnia solarna | stal 2, szkło 1, miedź 1 | jaśniejsze wieczory | raz |
| Bateria do pojazdu | lit 1, kobalt 1, nikiel 1 | szybsza jazda następnego dnia | co noc |
| Ławka przy PSZOK-u | stal 1, plastik 3 | więcej sprzętu na PSZOK-ach | raz |
| Pojemnik na baterie | stal 1, plastik 2 | więcej punktów za baterie | raz |
| Czujnik w pojemniku | miedź 1, złoto 1, srebro 1 | punkty zapełniają się wolniej | raz |
| Klocki z recyklingu | plastik 3 | 40 pkt | co noc |
| Nowe przewody | miedź 3, plastik 1 | 50 pkt | co noc |
| Doniczki | plastik 2 | 25 pkt | co noc |
| Mozaika szklana | szkło 3 | 40 pkt | co noc |
| Większe pojemniki | stal 3, plastik 1 | +2 miejsca w punktach | raz |
| Przyczepka | stal 2, aluminium 2 | +2 miejsca na pace | raz |
| Komputer dla szkoły | złoto, srebro, aluminium, lit po 1, miedź 2, plastik 2 | 150 pkt | raz |
| Stojak rowerowy | stal 3, cynk 1 | 55 pkt | co noc |
| Rama rowerowa | aluminium 4 | 60 pkt | co noc |
| Stalowe narzędzia | stal 2, mangan 1 | 45 pkt | co noc |

## Licencja
Kod, muzyka i efekty dźwiękowe: [MIT](LICENSE). Gra nie korzysta z cudzych bibliotek, nagrań ani sampli.
Logotypy w `assets/img/brand/` nie są objęte tą licencją i należą do ich właścicieli.

## Dźwięk
Muzyka w tle (inna dla startu, miasta, zakładów, nocy i finału) oraz efekty powstają w przeglądarce, bez plików.
Przyciski 🎵 i 🔊 wyłączają osobno muzykę i efekty. Dźwięk rusza po pierwszym kliknięciu.

## Demo na prezentację
`?demo=start` → **⏩ Cały pokaz** (gra przechodzi się sama, około 2 minut) albo **▶ Pokaż ten krok**.
Na dole opis bieżącego etapu; w każdej chwili można klikać samodzielnie. Czas dnia w demo stoi.

## Odznaki
Zero strat · Odzysk metali · Łowca baterii · Budowniczy obiegu · Wszystkie zadania · Znawca sprzętu.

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
| `?scena=miasto&dzien=2&event=remont` | wydarzenia: `wystawka`, `remont`, `zbiorka` |
| `?scena=sortownia`, `?scena=sortownia&tryb=baterie` | zakład przetwarzania i zakład baterii |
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
2. Kolejne linie: ekrany, płytki drukowane i huta jako osobne etapy.
3. Zlecenia mieszkańców i szkół.
4. Przedmioty większe: lodówki (usuwanie czynnika chłodniczego), monitory.
5. Karta wyniku do udostępnienia z misją domową.
6. Mapa prawdziwych punktów zbierania w gminie.
7. Tryb nauczyciela: eksport wyników klasy.
8. Wersja na telefon w pionie.

## Dokumenty
- [Prezentacja dla jury](docs/PREZENTACJA.md)
- [Pomysły i przegląd](docs/POMYSLY.md)
- [Lista grafik](docs/GRAFIKI.md)
- [Historia zadań](docs/zadania/)
