# Zadanie 05 – Łączenie, testy, balans i prezentacja

## Łączenie gałęzi: dwa razy w ciągu dnia (około 12:00 i 12:45)

Każdy pracuje na swoich plikach, więc konfliktów prawie nie będzie. Kolejność:

```bash
# 1. każdy na swojej gałęzi: zapisz pracę
git add . && git commit -m "miasto: śmieciarka i kosze" && git push

# 2. Osoba 1 scala na main, po kolei:
git checkout main && git pull
git merge origin/miasto
git merge origin/sortowanie
git merge origin/ekrany
git push

# 3. każdy pobiera wspólną wersję do swojej gałęzi i pracuje dalej:
git checkout miasto        # / sortowanie / ekrany
git merge origin/main
```
Gdy wyskoczy konflikt, napisz Claude Code: *„Mam konflikt w pliku X po merge'u. Pokaż obie wersje i połącz je zgodnie z CLAUDE.md, niczego nie usuwając.”*

---

## Prompt: sprawdzenie integracji (po każdym scaleniu, na `main`)
```
Przeczytaj CLAUDE.md. Właśnie scaliliśmy gałęzie miasto, sortowanie i ekrany na main.
Sprawdź integrację, NIE dopisując nowych funkcji:
1. Czy każda scena trzyma się kontraktu (id, type, mount/unmount, params, wyniki closeOverlay, nazwy zdarzeń i pól stanu)?
   Wypisz każdą niezgodność jako: plik – co jest – co powinno być.
2. Czy w jakimś pliku zostały zaślepki ("ZAŚLEPKA") albo teksty "[TEST]"?
3. Przejdź całą grę z ?szybko=1 (3 dni): start → miasto → śmietnik → sortownia → koniec dnia → budowa punktu → … → final.
   Jeśli masz Playwright – zrób to w przeglądarce i sprawdź konsolę. Jeśli nie – przeanalizuj przepływ w kodzie.
4. Napraw tylko błędy blokujące przejście gry. Przy każdej poprawce podaj plik i właściciela (gałąź), żeby wiedział.
```

## Prompt: test w przeglądarce (z pluginem Playwright)
```
Uruchom grę (Live Server albo: python -m http.server 5500) i za pomocą Playwright:
- otwórz index.html?szybko=1, kliknij Graj,
- jedź busem strzałkami do najbliższego kosza, zbierz elektroodpady, wróć do PSZOK,
- przejdź sortownię (jedna naprawa ze skasowaniem danych, jedna rozbiórka z baterią do strefy niebezpiecznej),
- poczekaj do końca dnia, zbuduj punkt w szkole, przejdź do finału,
- rób zrzut ekranu każdego ekranu i zbieraj błędy z konsoli.
Na koniec: lista błędów (plik, linia, przyczyna) + zrzuty. Niczego nie naprawiaj bez mojej zgody.
```

## Prompt: balans (14:00–14:30)
```
Zagraliśmy kilka razy. Problemy: [WPISZCIE, np. "śmieciarka zawsze pierwsza", "za mało punktów na szkołę po dniu 1", "dzień za długi"].
Zaproponuj zmiany TYLKO w js/data/config.js (tabela: parametr – było – będzie – dlaczego). Cel:
- dzień 1: gracz ratuje ok. połowę elektroodpadów i stać go na punkt w szkole,
- dzień 2: stać go na sklep, jeśli grał dobrze,
- wskaźnik na koniec dobrej gry 70–85%, słabej 30–45%.
Wprowadź zmiany dopiero po moim "OK".
```

## Prompt: zamrożenie kodu (14:40)
```
Zamrażamy kod przed prezentacją. Sprawdź tylko:
- brak błędów w konsoli na każdym ekranie,
- czy ?szybko=1 działa (pokażemy na prezentacji),
- czy brakujące obrazki mają fallback emoji,
- czy wszystkie teksty są po polsku i bez "[TEST]".
Niczego nie dodawaj. Wypisz listę problemów, poprawiaj tylko te, które psują grę.
```

---

## Prezentacja (15:00): prompt do Claude albo Bielika
```
Jesteśmy 3-osobową drużyną licealistów na ElektroEkologicznym Hackathonie. Zrobiliśmy grę przeglądarkową "Elektrobus" (opis poniżej).
Napisz scenariusz prezentacji na [X] minut dla jury, podzielony na role (Osoba 1, 2, 3; najwięcej mówi Osoba 3, demo klika Osoba 1), mówiony językiem naturalnym, bez korpomowy:
1. Haczyk (20 s): w tonie starych telefonów jest więcej złota niż w tonie rudy, a telefony lądują w śmietniku.
2. Problem: dlaczego ludzie wyrzucają elektroodpady do zwykłych koszy (nie znają znaku przekreślonego kosza, nie wiedzą, gdzie oddać, boją się o dane).
3. Demo na żywo (co dokładnie kliknąć, w jakiej kolejności, ok. 90 s): wyścig ze śmieciarką → śmietnik i znak kosza → sortownia: kasowanie danych, bateria do strefy niebezpiecznej → koniec dnia: stracone vs. w obiegu → budowa punktu w szkole.
4. Jak gra zmienia zachowanie: misje domowe, tryb klasowy ze szkolną zbiórką, wskaźnik "miasto w obiegu".
5. Jak pracowaliśmy z AI (Claude – koncepcja i kod, Gemini – grafiki, Bielik – teksty) i co zrobiliśmy sami.
6. Co dalej (gdybyśmy wygrali): pilotaż w naszej szkole, mapa prawdziwych punktów zbierania.
Na końcu: 5 pytań, które może zadać jury, z krótkimi odpowiedziami.

Opis gry: [WKLEJCIE OPIS KONCEPCJI]
```

**Na demo:** otwórzcie grę z `?szybko=1` i przećwiczcie jedno przejście wcześniej. Drugą kartę przeglądarki trzymajcie z `?scena=koniecDnia&dzien=2` jako awaryjne pokazanie najważniejszego ekranu.
