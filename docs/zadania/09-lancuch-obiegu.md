# Zadanie 09 – Łańcuch obiegu: PSZOK → zakład → fabryka (zrobione)

Zastępuje plan z zadania 08. Grupa wiekowa: 10–15 lat.

## Przebieg
1. **Miasto:** Elektrobus ratuje sprzęt z koszy i oddaje go na PSZOK. W dzień nic się tam nie rozbiera.
2. **Transport:** autoryzowana ciężarówka wiezie sprzęt z PSZOK-u i punktów zbiórki do zakładu.
3. **Zakład przetwarzania:** naprawa, rozbiórka, strefa niebezpieczna (dawna sortownia).
4. **Transport:** surowce jadą do fabryki.
5. **Fabryka (noc):** gracz jako pracownik buduje według receptur.
6. Podsumowanie dnia, jak dotąd.

Śmieciarka nadal jest rywalem przy koszach. Sprzęt niedowieziony na PSZOK też trafia do zakładu (jak wcześniej).

## Receptury (koszty w `CONFIG.RECIPES`)
| Budowla | Koszt | Efekt |
|---|---|---|
| Latarnia solarna | szkło 2, miedź 1 | jaśniejszy wieczór |
| Bateria do busa | lit 2, kobalt 1 | szybszy bus następnego dnia, można budować co noc |
| Ławka przy PSZOK-u | plastik 4 | +1 sprzęt z sieci |
| Pojemnik na baterie | plastik 2, miedź 1 | +5 pkt za strefę niebezpieczną |
| Czujnik w koszu | miedź 2, złoto 1 | Volta ostrzega przy każdym koszu ze sprzętem |
| Klocki z recyklingu | plastik 3 | jednorazowo +40 pkt |

## Pliki
- Nowe: `js/scenes/transport.js`, `js/scenes/fabryka.js`, `js/data/recipes.js`, `css/fabryka.css`.
- Nazwy istniejących plików bez zmian. Nie dodano nowych elektroodpadów.
- Nowe pola stanu: `depot`, `recovered` (łącznie, do finału), `built`.

## Nowe grafiki (proste SVG, można podmienić pod tą samą nazwą)
- `assets/img/city/`: `ewaste_truck`, `plant`, `factory`, `battery_bin`, `ewaste_bin`
- `assets/img/characters/`: `worker`
- `assets/img/products/`: `lamp`, `bus_battery`, `bench`, `battery_box`, `sensor`, `blocks`

## Informacje prawne – sprawdzić przed prezentacją
Tekst w grze: `TEXTS.law`. Źródło: ustawa o zużytym sprzęcie elektrycznym i elektronicznym (Dz.U. 2024 poz. 573,
https://eli.gov.pl/api/acts/DU/2024/573/text.html) i ustawa o bateriach i akumulatorach.
Według streszczenia: art. 34 – zakaz łączenia z innymi odpadami, art. 46 – demontaż w zakładzie przetwarzania.
**Dosłownego brzmienia nie zweryfikowano.** Kwot kar w grze nie ma.

## Test
| Adres | Co |
|---|---|
| `?szybko=1` | cała pętla z krótkim dniem |
| `?scena=transport` (`&etap=fabryka`) | przejazd ciężarówki |
| `?scena=sortownia` | zakład |
| `?scena=fabryka` | nocna zmiana |

Do sprawdzenia w przeglądarce: układ ekranów startowego, śmietnika, transportu i fabryki; dymek Volty nie zasłania przycisków;
czy po 1. dniu stać gracza na choć jedną budowlę; czy 3 dni nie trwają za długo.
