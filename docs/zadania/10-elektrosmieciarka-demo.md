# Zadanie 10 – Elektrośmieciarka i demo (zrobione, aktualny przebieg)

## Co i jak
| Etap | Co robi gracz | Co dalej |
|---|---|---|
| 1. Miasto | Prowadzi elektrośmieciarkę (strzałki / WSAD) po PSZOK-ach i elektrokoszach, otwiera je i klika sprzęt. Pełną pakę zostawia na „Rozładunku”. | Koniec czasu albo przycisk „Koniec zbierania” |
| 2. Transport baterii | Baterie i powerbanki jadą osobno, jako odpady niebezpieczne. | punkty |
| 3. Sortownia | Dla każdego sprzętu: **Napraw** (najpierw kasowanie danych), **Do zakładu recyklingu** albo **Strefa niebezpieczna** (np. świetlówki). | transport do zakładu |
| 4. Zakład recyklingu | Rozkłada sprzęt: klika żeton, potem pojemnik z surowcem. | transport do fabryki |
| 5. Fabryka | Wybiera recepturę i klika surowce, aż wypełni wszystkie pola. | efekty od następnego dnia |
| 6. Koniec dnia | Buduje punkty zbiórki (szkoła, sklep = nowe miejsca na mapie) i ulepsza śmieciarkę. | następny dzień / finał |

## Punkty na mapie
- Kosz na elektroodpady: sprzęt bez baterii luzem.
- Pojemnik na baterie: baterie i powerbanki.
- PSZOK (dwa): wszystko, najwięcej.
- Szkoła i sklep: działają po zbudowaniu.
- Pełny punkt, który dostaje kolejny sprzęt, się przepełnia: sztuka liczy się jako stracona.
- Zwykłych śmietników i śmieciarki-rywala już nie ma.

## Demo do prezentacji
Adres `?demo=start` albo przycisk **🎬 Demo** na starcie. Na dole jest pasek: Start, Miasto, PSZOK, Baterie, Sortownia, Zakład, Fabryka, Koniec dnia, Finał i „Następny etap”.
- Każdy etap ma przykładowe dane i otwiera się od zera.
- Przejazdy czekają na przycisk „Dalej”.
- „⚡ Zbierz wszystko” i „⚡ Rozłóż automatycznie” skracają pokaz.

## Instrukcje
W mieście, przy otwartym punkcie, na starcie i w fabryce instrukcje oraz przepisy są zwinięte. Rozwija je kliknięcie nagłówka.

## Balans (`js/data/config.js`)
`SPOTS`, `SPOT_ADD_SECONDS`, `CARGO_CAPACITY`, `RECIPES`. Liczby nie były testowane na graczach.

## Do sprawdzenia w przeglądarce
- układ miasta, paska demo, sortowni i stołu roboczego,
- czy punkty nie przepełniają się za szybko,
- czy dymek Volty nie zasłania przycisków.
