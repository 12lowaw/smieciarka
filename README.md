# Elektrobus

Gra przeglądarkowa o ratowaniu elektroodpadów (HTML + CSS + JavaScript, bez bibliotek).

## Uruchomienie
```bash
python3 -m http.server 5500
```
Otwórz http://localhost:5500 (albo VS Code → Live Server). Z `file://` gra nie zadziała.

## Sterowanie
Strzałki / WSAD albo przyciski na ekranie. Reszta myszką lub palcem.

## Tryb testowy
| Adres | Co |
|---|---|
| `?szybko=1` | dzień trwa 30 s |
| `?scena=miasto&dzien=2&event=remont` | wydarzenia: `wystawka`, `remont`, `deszcz`, `zbiorka` |
| `?scena=smietnik`, `?scena=sortownia` | okna z przykładowymi danymi |
| `?scena=transport`, `?scena=fabryka` | przejazd i nocna fabryka |
| `?scena=koniecDnia&dzien=2`, `?scena=final` | ekrany |

## Grafiki
Lista wszystkich nazw plików: [`assets/README.md`](assets/README.md). Wrzuć SVG i odśwież.

## Dokumenty
- [`CLAUDE.md`](CLAUDE.md) – kontrakt projektu
- [`docs/zadania/09-lancuch-obiegu.md`](docs/zadania/09-lancuch-obiegu.md) – PSZOK, zakład, fabryka
- [`docs/POMYSLY.md`](docs/POMYSLY.md) – błędy w założeniach, poprawki i rozbudowy
