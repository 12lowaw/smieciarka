# Nowe przedmioty i nazwy plików (runda 2)

**Dla:** Osoba 3. Kod wkleja Claude Code (prompt nr 3 na stronie „Poprawki po testach”), grafiki robicie w Gemini, a ciekawostki w Bieliku.

## Zasady nazw plików
- Folder: **`assets/img/items/`**
- Nazwa: **`<id>.svg`**, czyli dokładnie `id` z tabeli: małe litery, bez polskich znaków, podkreślnik zamiast spacji.
- PNG też zadziała (`<id>.png`), bo gra próbuje najpierw `.svg`, potem `.png`, a na końcu pokazuje emoji.
- Jeden przedmiot = jeden plik, wyśrodkowany, z marginesem, na **białym albo przezroczystym tle**.

Razem ze starymi przedmiotami gra będzie miała **60** przedmiotów: 39 elektroodpadów (w tym 6 niebezpiecznych) i 21 zwykłych śmieci.

---

## Elektroodpady (21 nowych)

| Plik | Nazwa w grze | Dane | Bateria w środku | Niebezp. | Naprawa | Rzadkość |
|---|---|:-:|:-:|:-:|:-:|---|
| `pendrive.svg` | Pendrive | ✔ | | | ✔ | częsty |
| `dysk_zewnetrzny.svg` | Dysk zewnętrzny | ✔ | | | ✔ | rzadki |
| `aparat_cyfrowy.svg` | Aparat cyfrowy | ✔ | ✔ | | ✔ | rzadki |
| `czytnik_ebookow.svg` | Czytnik e-booków | ✔ | ✔ | | ✔ | rzadki |
| `router.svg` | Router Wi-Fi | ✔ | | | ✔ | częsty |
| `pad_do_gier.svg` | Pad do gier | | ✔ | | ✔ | częsty |
| `klawiatura.svg` | Klawiatura | | | | ✔ | częsty |
| `glosnik_bluetooth.svg` | Głośnik Bluetooth | | ✔ | | ✔ | częsty |
| `lampka_biurkowa.svg` | Lampka biurkowa | | | | ✔ | częsty |
| `lampki_choinkowe.svg` | Lampki choinkowe | | | | ✘ | częsty |
| `golarka.svg` | Golarka elektryczna | | ✔ | | ✔ | rzadki |
| `szczoteczka_elektryczna.svg` | Szczoteczka elektryczna | | ✔ | | ✘ | rzadki |
| `budzik.svg` | Budzik | | ✔ | | ✔ | częsty |
| `kalkulator.svg` | Kalkulator | | ✔ | | ✔ | częsty |
| `latarka.svg` | Latarka | | ✔ | | ✔ | częsty |
| `kabel_hdmi.svg` | Kabel HDMI | | | | ✘ | częsty |
| `mikser.svg` | Mikser ręczny | | | | ✔ | rzadki |
| `radio.svg` | Radio | | | | ✔ | rzadki |
| `bateria_guzikowa.svg` | Bateria guzikowa | | | ✔ | | częsty |
| `spuchnieta_bateria.svg` | Spuchnięta bateria | | | ✔ | | rzadki |
| `swietlowka_liniowa.svg` | Świetlówka liniowa | | | ✔ | | rzadki |

## Zwykłe śmieci (13 nowych, mają zostać w koszu)

| Plik | Nazwa w grze | Dokąd naprawdę |
|---|---|---|
| `zarowka_halogenowa.svg` | Żarówka halogenowa | zmieszane (pułapka: wygląda jak elektroodpad) |
| `kubek_po_kawie.svg` | Kubek po kawie | zmieszane |
| `pudelko_po_pizzy.svg` | Tłusty karton po pizzy | zmieszane |
| `reklamowka.svg` | Reklamówka | żółty – metale i tworzywa |
| `butelka_szklana.svg` | Szklana butelka | zielony – szkło |
| `karton_po_mleku.svg` | Karton po mleku | żółty |
| `opakowanie_po_chipsach.svg` | Opakowanie po chipsach | żółty |
| `puszka_po_konserwie.svg` | Puszka po konserwie | żółty |
| `chusteczki.svg` | Zużyte chusteczki | zmieszane |
| `skorupki_jajek.svg` | Skorupki jajek | brązowy – bio |
| `zabawka_plastikowa.svg` | Plastikowa zabawka (bez baterii) | zmieszane (pułapka: to nie elektroodpad) |
| `tacka_styropianowa.svg` | Tacka ze styropianu | żółty |
| `folia_babelkowa.svg` | Folia bąbelkowa | żółty |

> Pułapki (halogen, zabawka bez baterii, zwykła żarówka) są najcenniejsze edukacyjnie, bo uczą, że nie każda „techniczna” rzecz to elektroodpad.

---

## Kod do `items.js`
Pola `name` i `desc` są wypełnione. Pole `fact` uzupełnia Bielik (prompt niżej) albo zostawiacie puste. Wklejacie przez Claude Code (prompt nr 3 na stronie „Poprawki po testach”).

```js
export const ITEMS_EWASTE_2 = [
 { id:'pendrive', emoji:'💾', ewaste:true, hazardous:false, repairable:true, hasData:true, containsBattery:false, weightKg:0.02, rarity:'common', materials:['copper','gold','plastic'], products:['electronics'], name:'Pendrive', desc:'Mały, ale pełen cudzych plików – najpierw kasujemy dane.', fact:'' },
 { id:'dysk_zewnetrzny', emoji:'💽', ewaste:true, hazardous:false, repairable:true, hasData:true, containsBattery:false, weightKg:0.25, rarity:'rare', materials:['copper','gold','plastic'], products:['electronics','casings'], name:'Dysk zewnętrzny', desc:'Może mieć tysiące zdjęć – formatujemy go przed ponownym użyciem.', fact:'' },
 { id:'aparat_cyfrowy', emoji:'📷', ewaste:true, hazardous:false, repairable:true, hasData:true, containsBattery:true, weightKg:0.3, rarity:'rare', materials:['copper','gold','lithium','glass','plastic'], products:['electronics','casings'], name:'Aparat cyfrowy', desc:'Ma baterię i kartę pamięci ze zdjęciami.', fact:'' },
 { id:'czytnik_ebookow', emoji:'📖', ewaste:true, hazardous:false, repairable:true, hasData:true, containsBattery:true, weightKg:0.2, rarity:'rare', materials:['copper','gold','lithium','glass','plastic'], products:['electronics'], name:'Czytnik e-booków', desc:'Konto i biblioteka właściciela – trzeba je usunąć.', fact:'' },
 { id:'router', emoji:'📶', ewaste:true, hazardous:false, repairable:true, hasData:true, containsBattery:false, weightKg:0.4, rarity:'common', materials:['copper','gold','plastic'], products:['electronics','wiring'], name:'Router Wi-Fi', desc:'Pamięta hasło do domowej sieci – przywracamy ustawienia fabryczne.', fact:'' },
 { id:'pad_do_gier', emoji:'🎮', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:true, weightKg:0.25, rarity:'common', materials:['copper','lithium','plastic'], products:['electronics','casings'], name:'Pad do gier', desc:'Często wystarczy wymienić drążek albo baterię.', fact:'' },
 { id:'klawiatura', emoji:'⌨️', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:false, weightKg:0.6, rarity:'common', materials:['copper','plastic'], products:['casings','wiring'], name:'Klawiatura', desc:'Po czyszczeniu zwykle działa jak nowa.', fact:'' },
 { id:'glosnik_bluetooth', emoji:'🔊', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:true, weightKg:0.4, rarity:'common', materials:['copper','lithium','plastic'], products:['electronics','casings'], name:'Głośnik Bluetooth', desc:'W środku jest akumulator litowy.', fact:'' },
 { id:'lampka_biurkowa', emoji:'🔆', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:false, weightKg:0.8, rarity:'common', materials:['copper','glass','plastic'], products:['wiring','casings'], name:'Lampka biurkowa', desc:'Często psuje się tylko włącznik albo kabel.', fact:'' },
 { id:'lampki_choinkowe', emoji:'🎄', ewaste:true, hazardous:false, repairable:false, hasData:false, containsBattery:false, weightKg:0.3, rarity:'common', materials:['copper','glass','plastic'], products:['wiring'], name:'Lampki choinkowe', desc:'Po świętach to elektroodpad, nie zwykły śmieć.', fact:'' },
 { id:'golarka', emoji:'🪒', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:true, weightKg:0.3, rarity:'rare', materials:['copper','lithium','plastic'], products:['casings','wiring'], name:'Golarka elektryczna', desc:'Ma akumulator – nie wyrzucamy do zmieszanych.', fact:'' },
 { id:'szczoteczka_elektryczna', emoji:'🪥', ewaste:true, hazardous:false, repairable:false, hasData:false, containsBattery:true, weightKg:0.15, rarity:'rare', materials:['copper','lithium','plastic'], products:['casings'], name:'Szczoteczka elektryczna', desc:'Zamknięta obudowa, w środku akumulator.', fact:'' },
 { id:'budzik', emoji:'⏰', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:true, weightKg:0.3, rarity:'common', materials:['copper','glass','plastic'], products:['casings','wiring'], name:'Budzik', desc:'Zwykle wystarczy nowa bateria.', fact:'' },
 { id:'kalkulator', emoji:'🧮', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:true, weightKg:0.1, rarity:'common', materials:['copper','glass','plastic'], products:['electronics','casings'], name:'Kalkulator', desc:'W środku bateria guzikowa.', fact:'' },
 { id:'latarka', emoji:'🔦', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:true, weightKg:0.2, rarity:'common', materials:['copper','glass','plastic'], products:['casings','wiring'], name:'Latarka', desc:'Baterie wyjmujemy osobno do strefy niebezpiecznej.', fact:'' },
 { id:'kabel_hdmi', emoji:'🔗', ewaste:true, hazardous:false, repairable:false, hasData:false, containsBattery:false, weightKg:0.2, rarity:'common', materials:['copper','plastic'], products:['wiring','furniture'], name:'Kabel HDMI', desc:'Sama miedź i plastik – idealny do rozbiórki.', fact:'' },
 { id:'mikser', emoji:'🥣', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:false, weightKg:1.0, rarity:'rare', materials:['copper','plastic'], products:['wiring','casings'], name:'Mikser ręczny', desc:'Silnik z miedzianym uzwojeniem.', fact:'' },
 { id:'radio', emoji:'📻', ewaste:true, hazardous:false, repairable:true, hasData:false, containsBattery:false, weightKg:1.2, rarity:'rare', materials:['copper','plastic'], products:['wiring','casings','electronics'], name:'Radio', desc:'Stare, ale często da się je uratować.', fact:'' },
 { id:'bateria_guzikowa', emoji:'🪙', ewaste:true, hazardous:true, repairable:false, hasData:false, containsBattery:false, weightKg:0.01, rarity:'common', materials:[], products:[], name:'Bateria guzikowa', desc:'Mała i groźna – w całości do strefy niebezpiecznej.', fact:'' },
 { id:'spuchnieta_bateria', emoji:'🔋', ewaste:true, hazardous:true, repairable:false, hasData:false, containsBattery:false, weightKg:0.05, rarity:'rare', materials:[], products:[], name:'Spuchnięta bateria', desc:'Nie naciskaj! Od razu do strefy niebezpiecznej.', fact:'' },
 { id:'swietlowka_liniowa', emoji:'📏', ewaste:true, hazardous:true, repairable:false, hasData:false, containsBattery:false, weightKg:0.2, rarity:'rare', materials:[], products:[], name:'Świetlówka liniowa', desc:'Zawiera rtęć – nie tłuc, do strefy niebezpiecznej.', fact:'' },
];

export const ITEMS_TRASH_2 = [
 { id:'zarowka_halogenowa', emoji:'💡', ewaste:false, rarity:'common', name:'Żarówka halogenowa', desc:'Halogen to nie elektroodpad – trafia do zmieszanych.', fact:'' },
 { id:'kubek_po_kawie', emoji:'🥤', ewaste:false, rarity:'common', name:'Kubek po kawie', desc:'Papierowy kubek z powłoką – do zmieszanych.', fact:'' },
 { id:'pudelko_po_pizzy', emoji:'🍕', ewaste:false, rarity:'common', name:'Tłusty karton po pizzy', desc:'Tłusty karton nie nadaje się do papieru – zmieszane.', fact:'' },
 { id:'reklamowka', emoji:'🛍️', ewaste:false, rarity:'common', name:'Reklamówka', desc:'Plastikowa torba – żółty pojemnik.', fact:'' },
 { id:'butelka_szklana', emoji:'🍾', ewaste:false, rarity:'common', name:'Szklana butelka', desc:'Szkło – zielony pojemnik.', fact:'' },
 { id:'karton_po_mleku', emoji:'🥛', ewaste:false, rarity:'common', name:'Karton po mleku', desc:'Kartony po napojach wrzucamy do żółtego.', fact:'' },
 { id:'opakowanie_po_chipsach', emoji:'🍟', ewaste:false, rarity:'common', name:'Opakowanie po chipsach', desc:'Błyszcząca folia – żółty pojemnik.', fact:'' },
 { id:'puszka_po_konserwie', emoji:'🥫', ewaste:false, rarity:'common', name:'Puszka po konserwie', desc:'Metal – żółty pojemnik.', fact:'' },
 { id:'chusteczki', emoji:'🧻', ewaste:false, rarity:'common', name:'Zużyte chusteczki', desc:'Brudny papier – do zmieszanych.', fact:'' },
 { id:'skorupki_jajek', emoji:'🥚', ewaste:false, rarity:'common', name:'Skorupki jajek', desc:'Odpady kuchenne – brązowy pojemnik.', fact:'' },
 { id:'zabawka_plastikowa', emoji:'🧸', ewaste:false, rarity:'rare', name:'Plastikowa zabawka', desc:'Bez baterii i kabla to nie elektroodpad.', fact:'' },
 { id:'tacka_styropianowa', emoji:'🍱', ewaste:false, rarity:'common', name:'Tacka ze styropianu', desc:'Opakowanie – żółty pojemnik.', fact:'' },
 { id:'folia_babelkowa', emoji:'🫧', ewaste:false, rarity:'common', name:'Folia bąbelkowa', desc:'Folia z paczki – żółty pojemnik.', fact:'' },
];
// w items.js: export const ITEMS = [...ITEMS_EWASTE, ...ITEMS_TRASH, ...ITEMS_EWASTE_2, ...ITEMS_TRASH_2];
```

---

## Grafiki – Gemini
Użyjcie tego samego **obrazu wzorcowego** i **bloku stylu** co wcześniej (strona „Grafiki – Gemini”). Szablon:

```
A single [OPIS], slightly worn and used, isolated object, three-quarter view, centered with generous margin.
Match the style of the attached reference image exactly.
Style: flat 2D vector game asset, bold dark outlines, soft cel shading, bright colors, mobile-game look.
Background: plain pure white. No text, no letters, no numbers, no logos, no brand names.
```

| Plik | [OPIS] |
|---|---|
| `pendrive.svg` | USB flash drive with a small cap |
| `dysk_zewnetrzny.svg` | portable external hard drive with a short USB cable |
| `aparat_cyfrowy.svg` | compact digital camera, generic, no brand |
| `czytnik_ebookow.svg` | e-book reader with a grey e-ink screen |
| `router.svg` | Wi-Fi router with two antennas and small status lights |
| `pad_do_gier.svg` | generic wireless game controller, not resembling any real brand |
| `klawiatura.svg` | computer keyboard with a few missing keys |
| `glosnik_bluetooth.svg` | small cylindrical portable speaker |
| `lampka_biurkowa.svg` | desk lamp with a bendable arm |
| `lampki_choinkowe.svg` | tangled string of small Christmas lights |
| `golarka.svg` | electric shaver |
| `szczoteczka_elektryczna.svg` | electric toothbrush on its charging base |
| `budzik.svg` | digital alarm clock |
| `kalkulator.svg` | pocket calculator |
| `latarka.svg` | handheld flashlight |
| `kabel_hdmi.svg` | coiled HDMI cable |
| `mikser.svg` | hand mixer with two beaters |
| `radio.svg` | retro portable radio with a handle and an antenna |
| `bateria_guzikowa.svg` | three coin-cell batteries |
| `spuchnieta_bateria.svg` | swollen, bulging rectangular phone battery with a yellow warning stripe |
| `swietlowka_liniowa.svg` | long straight fluorescent tube, drawn diagonally |
| `zarowka_halogenowa.svg` | halogen light bulb with a small glass capsule and two pins |
| `kubek_po_kawie.svg` | paper coffee cup with a plastic lid |
| `pudelko_po_pizzy.svg` | open greasy pizza box with crumbs |
| `reklamowka.svg` | crumpled plastic shopping bag |
| `butelka_szklana.svg` | empty green glass bottle |
| `karton_po_mleku.svg` | empty milk carton |
| `opakowanie_po_chipsach.svg` | empty crumpled chips bag, shiny foil, no brand |
| `puszka_po_konserwie.svg` | opened empty tin can with the lid bent up |
| `chusteczki.svg` | a few used crumpled paper tissues |
| `skorupki_jajek.svg` | broken eggshells |
| `zabawka_plastikowa.svg` | simple plastic toy truck without any electronics |
| `tacka_styropianowa.svg` | white foam food tray |
| `folia_babelkowa.svg` | piece of bubble wrap |

**Na SVG:** Gemini zwraca PNG. Najprościej zostać przy PNG (w `config.js` ustawić `IMG_EXT: 'png'`, nazwy plików bez zmian, inne rozszerzenie). Jeśli chcecie SVG, zwektoryzujcie PNG w vectorizer.ai albo w Inkscape (*Ścieżka → Wektoryzuj bitmapę*) i zapiszcie jako `<id>.svg`.

---

## Ciekawostki – Bielik
W tej samej rozmowie co poprzednio (po prompcie 1 z faktami) albo w nowej, zaczynając od promptu 1:

```
Dodaję nowe FAKTY (używaj tylko faktów 1–18, nie wymyślaj liczb):
13. Router przechowuje hasło do Wi-Fi i ustawienia sieci – przed oddaniem przywróć ustawienia fabryczne.
14. Pendrive, dysk i karta pamięci to też dane – przed oddaniem usuń pliki i sformatuj nośnik.
15. Spuchniętej baterii nie wolno zgniatać ani przebijać – grozi to pożarem; oddaj ją do punktu zbierania.
16. Lampki choinkowe to elektroodpad – po świętach nie wyrzucaj ich do zmieszanych.
17. Kartony po mleku i sokach wrzucamy do żółtego pojemnika; tłusty karton po pizzy i papierowy kubek po kawie – do zmieszanych.
18. Żarówki tradycyjne i halogenowe wyrzucamy do zmieszanych; LED i świetlówki oddajemy do punktu zbierania.

Uzupełnij TYLKO puste pola fact (1 zdanie, max 20 słów, wyłącznie na podstawie faktów 1–18) w poniższym kodzie.
Niczego innego nie zmieniaj. Zwróć sam kod.

[WKLEJ ITEMS_EWASTE_2 i ITEMS_TRASH_2]
```
