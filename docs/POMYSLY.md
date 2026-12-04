# Elektrobus – przegląd: błędy, poprawki, rozbudowa

Gra jest zrobiona według specyfikacji. Poniższych zmian **nie ma w kodzie** – to propozycje do wyboru.

## 1. Błędy w założeniach gry (od najważniejszego)

| # | Problem | Skutek | Poprawka |
|---|---|---|---|
| 1 | Sprzęt z sieci punktów liczy się do „miasta w obiegu” tak samo jak uratowany z kosza | W teście automat odwiedził **jeden kosz przez 3 dni**, a skończył z wynikiem 72% („Strażnik surowców”) | Pokazywać osobno „uratowane przez ciebie” i „z sieci” albo liczyć sieć z wagą 0,5 |
| 2 | Materiały (miedź, złoto…) tylko się zliczają | Rozbiórka nie daje niczego poza punktami | „Fabryka obiegu”: z materiałów buduje się ulepszenia i produkty |
| 3 | Naprawa i rozbiórka ważą w obiegu tyle samo | Gra nie uczy, że ponowne użycie jest lepsze niż recykling | Naprawa = 1,5 pkt obiegu, rozbiórka = 1, strefa = 1 |
| 4 | Wynik w tablicy to punkty **niewydane** | Kto rozbudował sieć, spada w rankingu | Zapisywać punkty zdobyte łącznie |
| 5 | Zakupy po dniu 3 nic nie dają; seria x2 szybko daje nadmiar punktów | Brak decyzji pod koniec | W ostatnim dniu ukryć sklep, ceny rosnące, 5 dni w trybie „długim” |
| 6 | Zegar stoi w śmietniku i sortowni, a ponowny wjazd w kosz daje nowe 10 s | Wyścig da się oszukać: wjazd, wyjazd, wjazd | Blokada kosza na 8 s po odjeździe |
| 7 | Ładunek w busie i tak trafia do sortowni na koniec dnia | Nie trzeba wracać na PSZOK | Niedowieziony sprzęt nie liczy się albo traci stan |
| 8 | Sprzęt nadaje się do naprawy tylko przez ok. 38–50 s od napełnienia kosza | Gracz rzadko naprawia i rzadko widzi kasowanie danych | `DECAY_PER_SEC` 0,5 – sprawdzić na ludziach |
| 9 | Volta trzyma max 3 komunikaty i wyrzuca starsze | Ważna podpowiedź może zniknąć pod reakcjami | Podpowiedzi z priorytetem, reakcje krótsze |

## 2. Błędy merytoryczne – sprawdzić przed jury
- **Srebro** jest w faktach o telefonie, ale nie ma go wśród surowców.
- **Kolejność kasowania danych:** kartę pamięci i SIM bezpieczniej wyjąć przed resetem. Gra trzyma kolejność ze specyfikacji (karty na końcu).
- Laptop, konsola i czytnik dostają krok „Wyjmij kartę SIM”, choć często jej nie mają. Warto dodać osobne zestawy kroków.
- **Tacka ze styropianu → żółty:** brudne opakowania bywają przyjmowane inaczej. Sprawdzić zasady swojej gminy.
- **Spuchnięta bateria:** dopisać „poproś dorosłego”.
- **Rozbiórka:** dodać zdanie, że robi to zakład przetwarzania, nie gracz w domu.
- Fakt o złocie i zasady przyjmowania sprzętu w sklepach: mieć pod ręką źródło (ustawa o zużytym sprzęcie elektrycznym i elektronicznym, strona gminy).

## 3. Recykling i utylizacja – rozbudowa

### Najlepszy efekt dla jury
1. **Linia zakładu przetwarzania** (mini-gra po rozbiórce): demontaż niebezpiecznych części → rozdrabniacz → magnes (stal) → prądy wirowe (aluminium, miedź) → separator optyczny (szkło, plastik) → huta. Zła kolejność, np. bateria do rozdrabniacza = pożar.
2. **Hierarchia postępowania z odpadami** jako drabina na ekranie końca dnia: ogranicz → użyj ponownie → napraw → recykling → unieszkodliwienie.
3. **Fabryka obiegu:** miedź + plastik = nowy kabel; lit + kobalt = bateria do busa (szybsza jazda). Gracz widzi, że odpad staje się produktem.
4. **Strefa utylizacji z rodzajami:** baterie litowe (zaklej styki), alkaliczne, guzikowe, świetlówki (rtęć), tonery. Każde ma osobny pojemnik i zasadę.

### Kolejne
- Nowe surowce: srebro, aluminium, stal, magnesy neodymowe.
- Nowe elektroodpady: lodówka (czynnik chłodniczy), monitor, drukarka i toner, panel fotowoltaiczny, akumulator do hulajnogi.
- **Wielkogabaryty:** zlecenie „odbierz pralkę spod bloku”, zajmuje 3 miejsca w busie.
- **Odpady problematyczne** jako wydarzenie dnia: przeterminowane leki → apteka; farby i opony → PSZOK.
- **Druga segregacja:** zwykły śmieć przeciągany do właściwego koloru pojemnika za bonus.
- **Repair café:** naprawa to wybór usterki (bateria, kabel, włącznik) i części odzyskanej wcześniej.
- **Pożar w śmieciarce:** bateria Li-ion, która przepadła, może wywołać zdarzenie. Pokazuje skutek bez obwiniania kierowcy.

## 4. Funkcje i edukacja
- Encyklopedia „Mój katalog”: odkryte przedmioty z ciekawostkami.
- Raport po grze: „co pomyliłeś najczęściej” z wyjaśnieniem.
- Quiz 3 pytań przed i po grze – dowód dla jury, że gra uczy.
- Tryb nauczyciela: eksport wyników klasy do CSV, licznik prawdziwej zbiórki w kg.
- Mapa prawdziwych punktów w waszej gminie (statyczny plik JSON, bez internetu).
- Poziomy trudności i druga mapa.

## 5. Technika i dostępność
- Pauza po przełączeniu karty i klawisz Esc / przycisk pauzy.
- Na telefonie w pionie gra jest bardzo mała – układ pionowy albo prośba o obrót.
- Stan sprzętu pokazuje tylko pasek i kolor – dodać liczbę lub ikonę (daltonizm).
- PWA (działa offline po pierwszym wejściu).
- Testy logiki w repo (stan, trasa śmieciarki, dane przedmiotów).
- Przy brakujących grafikach przeglądarka loguje 404 w konsoli. Znikną po dodaniu plików; pliki PNG zamiast SVG też dają jedno 404 na obrazek.

## 6. Co zrobić najpierw
1. Błąd 1 i 4 (uczciwy wynik) – ok. 20 min.
2. Błąd 6 (blokada kosza) – ok. 10 min.
3. Srebro i teksty merytoryczne – ok. 20 min.
4. Fabryka obiegu – ok. 1–1,5 h.
5. Linia zakładu przetwarzania – ok. 1,5–2 h.

Czasy to szacunki.
