# Zadanie 08 – Nocna budowa i Centrum ElektroEkologii

Grupa wiekowa: 10–15 lat. Opis pomysłu: `docs/POMYSLY.md`, punkty 7 i 8.

**Zasady:** nie zmieniamy nazw plików (nowe tylko w razie potrzeby), nie dodajemy nowych elektroodpadów, nie przywracamy kroku z kopią zapasową.

Wariant: **A – warsztat nocny**. Róbcie kroki po kolei, po każdym test i commit.

## Krok 1 – dane i stan (osoba od szkieletu)
```
Przeczytaj CLAUDE.md i docs/POMYSLY.md (pkt 7). Dodaj:
- CONFIG.RECIPES w js/data/config.js: lamp {glass:2, copper:1}, busBattery {lithium:2, cobalt:1}, bench {plastic:4}, batteryBox {plastic:2, copper:1}, binSensor {copper:2, gold:1}, repairStation {copper:2, plastic:2, glass:1}.
- W js/core/state.js: state.built = {} oraz buildRecipe(id): sprawdza surowce, odejmuje, zapisuje, emituje 'state:changed' {key:'materials'}.
- Finał ma dalej pokazywać surowce odzyskane łącznie: dodaj state.recovered, liczone w addMaterial.
```

## Krok 2 – ekran nocy (osoba od ekranów)
```
W js/scenes/koniecDnia.js dodaj sekcję "Nocny warsztat" z kartami przepisów: ikony surowców, licznik "masz/potrzeba", przycisk "Zbuduj".
Teksty w js/data/texts.js (TEXTS.night), style nocne w css/ekrany.css. W js/scenes/final.js użyj state.recovered.
Test: ?scena=koniecDnia&dzien=2 (w mock.js muszą być przykładowe surowce).
```

## Krok 3 – efekty (osoba od miasta i sortowni)
```
Efekty budowli od następnego dnia, liczby w CONFIG:
lamp – kosze obok latarni pokazują liczbę sprzętu; busBattery – szybszy bus przez 1 dzień; bench – +1 sprzęt z sieci;
batteryBox – bonus punktów za strefę niebezpieczną; binSensor – sygnał przy koszu z elektroodpadem; repairStation – niższy próg naprawy.
Zacznij od busBattery, bench i batteryBox (najprostsze).
```

## Krok 4 – testy
- 3 dni z `?szybko=1`, bez błędów w konsoli.
- Czy po 1. dniu stać gracza na choć jedną budowlę? Jeśli nie, obniżyć koszty.
