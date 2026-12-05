# Grafiki w Gemini – prompty

**Najlepiej zrobić to przed hackathonem**, jeśli regulamin pozwala. W trakcie generowanie i poprawki zjedzą co najmniej godzinę. Gra działa bez grafik (pokazuje emoji), więc grafiki to dodatek, nie blokada.

## Zasady, żeby wszystko pasowało do siebie
1. **Najpierw obraz wzorcowy** (prompt 0). Potem do **każdego** kolejnego promptu dołączajcie go jako załącznik i dopisujcie: *„Match the style of the attached reference image exactly.”*
2. Prompty są po angielsku, bo modele obrazów lepiej je rozumieją. **Zawsze** dopisujcie „no text, no letters”: polskie napisy na obrazkach wychodzą z błędami, a teksty i tak robimy w HTML.
3. **Jeden obiekt na obraz**, wyśrodkowany, na **czystym białym tle**. Przedmioty w grze leżą na białych kartach, więc nie trzeba ich wycinać.
4. Wycięcie tła jest potrzebne tylko dla busa, śmieciarki, kosza, budynków i postaci (bo leżą na mapie). Użyjcie remove.bg albo Photopea (*Select → Remove background*) i zapiszcie jako PNG.
5. Nazwy plików **dokładnie** jak w tabelach poniżej (małe litery, bez polskich znaków). Wrzucajcie do folderów z `CLAUDE.md`.
6. Rozmiar wystarczy około 512 px. Gemini daje większe obrazy, co nie przeszkadza, ale można je zmniejszyć np. w squoosh.app.

---

## Blok stylu (dołączajcie na końcu każdego promptu)
```
Style: flat 2D vector game asset, bold dark outlines (3–4 px), soft cel shading with one highlight, rounded friendly shapes,
bright saturated colors, slightly chunky proportions, clean and readable at small size, mobile-game look, consistent lighting from top-left.
Background: plain pure white (#FFFFFF), object centered with generous margin, no shadow on the ground unless specified.
No text, no letters, no numbers, no logos, no watermark.
```

---

## Prompt 0 – obraz wzorcowy
```
Create a style reference sheet for a cheerful educational browser game about rescuing electronic waste in a city.
Show on one white canvas, evenly spaced: a small electric city bus in green and turquoise (top-down view, facing right),
an orange garbage truck (top-down view, facing right), a grey wheelie bin with open lid, an old smartphone with a cracked screen,
a AA battery, and a compact fluorescent light bulb.
[BLOK STYLU]
```
Wybierzcie najlepszy wynik i zapiszcie go jako `wzorzec.png`. Ten plik dołączacie do wszystkich kolejnych promptów.

---

## Miasto (`assets/img/city/`), wyciąć tło

| Plik | Prompt (+ wzorzec + blok stylu) |
|---|---|
| `bus.png` | `A small modern electric city bus, green and turquoise body with a lightning-bolt shape on the roof, roof solar panel, strictly top-down view, facing right, fits in a square.` |
| `truck.png` | `A municipal garbage truck, orange and white, strictly top-down view, facing right, friendly not menacing, fits in a square.` |
| `bin.png` | `A grey wheelie bin for mixed waste, top-down three-quarter view, lid slightly open with a plastic bottle and a cardboard box peeking out.` |
| `pszok.png` | `A small recycling center building with a green roof, recycling arrows shape on the roof, a sorting conveyor visible through a big door, top-down three-quarter view.` |
| `school.png` | `A small school building with a green collection box for old electronics next to the entrance, top-down three-quarter view.` |
| `shop.png` | `A small electronics shop building with a big window showing phones and laptops and a green collection box at the door, top-down three-quarter view.` |

## Postać Volta (`assets/img/characters/`), wyciąć tło
```
A friendly small robot assistant named Volta that lives in the dashboard of an electric bus: rounded rectangular head with a screen face,
two big expressive LED eyes, a small antenna with a green spark, turquoise and white body, waist-up portrait, looking at the viewer.
Expression: [neutral, slight smile | very happy, eyes as arcs, small sparkles | worried, eyebrows raised, sweat drop].
[BLOK STYLU]
```
Pliki: `volta.png` (neutral), `volta-happy.png`, `volta-worried.png`. Robiąc 2. i 3. wersję, dołączcie też pierwszą Voltę, żeby wyglądała tak samo.

## Przedmioty (`assets/img/items/`), białe tło zostaje
Szablon: `A single [OPIS], slightly worn and used, isolated object, three-quarter view. [BLOK STYLU]`

**Elektroodpady (priorytet 1, kolejność ważności):**

| Plik | [OPIS] |
|---|---|
| `smartfon.png` | old smartphone with a cracked screen |
| `bateria.png` | two AA batteries |
| `swietlowka.png` | compact fluorescent energy-saving bulb (spiral tube) |
| `laptop.png` | old open laptop with a dusty keyboard |
| `ladowarka.png` | phone charger with a tangled cable |
| `powerbank.png` | small rectangular power bank |
| `zarowka_led.png` | LED light bulb with a white plastic base |
| `sluchawki.png` | wireless earbuds in an open charging case |
| `pilot.png` | TV remote control |
| `tablet.png` | old tablet with a scratched screen |

**Elektroodpady (priorytet 2):** `myszka.png` (computer mouse with cable), `suszarka.png` (hair dryer), `toster.png` (two-slot toaster), `czajnik.png` (electric kettle), `konsola.png` (old handheld game console, generic, not resembling any real brand), `smartwatch.png` (smartwatch with a rubber strap), `zabawka.png` (battery-powered toy robot), `kable.png` (bundle of old cables).

**Zwykłe śmieci (bez znaku kosza):** `butelka.png` (crushed plastic water bottle), `karton.png` (flattened cardboard box), `puszka.png` (crushed drink can, no brand), `skorka_banana.png` (banana peel), `ogryzek.png` (apple core), `sloik.png` (empty glass jar), `gazeta.png` (folded old newspaper, no readable text), `zarowka_tradycyjna.png` (classic incandescent light bulb with a visible filament).

> Uwaga merytoryczna: tradycyjna żarówka z drucikiem i LED muszą się wyraźnie różnić wyglądem, bo gracz ma je rozróżnić.

## Surowce (`assets/img/materials/`), białe tło zostaje
Szablon: `A game resource icon: [OPIS], chunky and shiny, like a collectible in a mobile game. [BLOK STYLU]`

| Plik | [OPIS] |
|---|---|
| `copper.png` | coiled copper wire, warm orange metal |
| `gold.png` | small gold nugget with a few tiny gold flakes |
| `lithium.png` | silvery-white lithium metal chunk with a faint blue glow |
| `cobalt.png` | deep blue cobalt crystal chunk |
| `glass.png` | clean pieces of light-blue glass |
| `plastic.png` | pile of white and colorful plastic pellets |
| `battery.png` | small lithium-ion phone battery pack with a yellow warning stripe |

## Produkty z odzysku (`assets/img/products/`), białe tło zostaje
| Plik | Prompt |
|---|---|
| `wiring.png` | `New coiled electrical cables and a wall socket. [BLOK STYLU]` |
| `electronics.png` | `A new shiny circuit board with chips. [BLOK STYLU]` |
| `casings.png` | `New colorful plastic device casings stacked together. [BLOK STYLU]` |
| `furniture.png` | `A modern garden chair made of recycled plastic. [BLOK STYLU]` |
| `reuse.png` | `A refurbished smartphone with a green check mark sticker, looking like new. [BLOK STYLU]` |

## Ekran startowy (opcjonalnie)
```
Wide 16:9 game title illustration (no text): a cheerful green electric bus racing an orange garbage truck through a colorful flat-style city street
at sunrise, old phones, batteries and cables glowing softly in an open wheelie bin in the foreground, recycling-themed details, lots of empty sky at the top for a title.
Style: flat 2D vector, bold outlines, bright colors, mobile-game look. No text, no letters.
```
Plik: `assets/img/start-bg.png`. Przekażcie go osobie od ekranów, która podepnie go jako tło startu.

---

### Gdy Gemini coś psuje
- **Pojawia się tekst:** dopiszcie na początku *„Absolutely no text or letters anywhere.”*
- **Inny styl:** dołączcie znowu `wzorzec.png` i napiszcie *„Redraw the [object] in exactly the same style as the attached image.”*
- **Widok z boku zamiast z góry (pojazdy):** dopiszcie *„strictly top-down bird's-eye view, we see only the roof”*.
