# Zadanie 00 – Instalacja, GitHub i pluginy (w domu, przed hackathonem)

Na każdym laptopie około 20–30 minut. Komendy podane są dla **Windows** (PowerShell), a niżej są różnice dla macOS.

---

## 1. Programy (każdy z 3 laptopów)

Otwórz **PowerShell** (Start → wpisz „PowerShell”) i wklejaj po kolei:

```powershell
winget install --id Git.Git -e
winget install --id Microsoft.VisualStudioCode -e
winget install --id OpenJS.NodeJS.LTS -e
winget install --id GitHub.cli -e
```
Zamknij PowerShell i otwórz go ponownie, żeby nowe programy były widoczne. Potem:

```powershell
# rozszerzenie Live Server do VS Code (uruchamia grę w przeglądarce)
code --install-extension ritwickdey.LiveServer

# Claude Code (oficjalny instalator, bez uprawnień administratora)
irm https://claude.ai/install.ps1 | iex

# sprawdzenie
git --version
node --version
claude --version
```

macOS: Git, VS Code i Node.js instaluje się z ich stron albo przez `brew`. Claude Code:
```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Uwaga: Claude Code wymaga płatnego konta Claude (Pro lub wyższe). Jeśli trzy osoby korzystają z jednego konta, dzielą jeden limit.

---

## 2. Git: podpisanie się (każdy u siebie, raz)
```powershell
git config --global user.name "Imię Nazwisko"
git config --global user.email "adres@z-konta-github"
git config --global init.defaultBranch main
```

---

## 3. GitHub: repo dla drużyny (robi **Osoba 1**)

Każda z 3 osób potrzebuje własnego, darmowego konta na github.com.

```powershell
gh auth login                                     # wybierz: GitHub.com → HTTPS → Login with a web browser
gh repo create elektrobus --private --clone       # tworzy prywatne repo i pobiera je na dysk
cd elektrobus
```

**Dodanie dwóch kolegów do repo** (wpisz ich loginy z GitHuba):
```powershell
gh api -X PUT repos/TWOJ-LOGIN/elektrobus/collaborators/LOGIN-OSOBY-2 -f permission=push
gh api -X PUT repos/TWOJ-LOGIN/elektrobus/collaborators/LOGIN-OSOBY-3 -f permission=push
```
Koledzy dostaną maila z zaproszeniem i muszą je **zaakceptować** (albo wejść na github.com/TWOJ-LOGIN/elektrobus/invitations).

Bez `gh` można to zrobić na stronie: github.com → **New repository** → nazwa `elektrobus`, *Private* → **Create**. Potem **Settings → Collaborators → Add people**.

**Wrzucenie paczki startowej** (Osoba 1, w folderze `elektrobus`):
1. Rozpakuj `elektrobus-start.zip`, a `CLAUDE.md` i folder `zadania/` skopiuj do folderu `elektrobus`.
2. Prompty z folderu `prompty/` możesz też wrzucić do repo albo trzymać osobno.
3. Wypchnij wszystko na GitHuba:
```powershell
git add .
git commit -m "Paczka startowa: CLAUDE.md i zadania"
git push -u origin main
```

**Osoba 2 i 3** pobierają repo:
```powershell
cd $HOME\Documents
git clone https://github.com/TWOJ-LOGIN/elektrobus.git
cd elektrobus
code .
```

---

## 4. Claude Code: logowanie i pluginy (każdy u siebie)

W folderze `elektrobus` uruchom:
```powershell
claude
```
Przy pierwszym uruchomieniu Claude Code poprosi o zalogowanie i zaufanie folderowi. Potem **wewnątrz Claude Code** wpisz:

```
/plugin install frontend-design@claude-plugins-official
/plugin install playwright@claude-plugins-official
/plugin install commit-commands@claude-plugins-official
/reload-plugins
```
To samo można zrobić bez otwierania sesji, z PowerShella:
```powershell
claude plugin install frontend-design@claude-plugins-official
claude plugin install playwright@claude-plugins-official
claude plugin install commit-commands@claude-plugins-official
```
Jeśli pojawi się błąd, że marketplace nie istnieje, najpierw w Claude Code wpisz:
```
/plugin marketplace add anthropics/claude-plugins-official
```
Pluginy możesz też przeglądać i włączać ręcznie: wpisz `/plugin` i wejdź w zakładkę *Discover*.

| Plugin | Po co | Kto najbardziej |
|---|---|---|
| `frontend-design` | wygląd jak gra, a nie jak szablon | Osoba 3 (ekrany), Osoba 2 (sortownia) |
| `playwright` | Claude sam otwiera grę w przeglądarce, klika, robi zrzuty i czyta błędy | Osoba 1 (testy po scaleniu) |
| `commit-commands` | `/commit` robi commit z opisem, czyli mniej Gita do pamiętania | wszyscy |

---

## 5. Próba generalna (każdy, 5 minut)
W Claude Code w folderze `elektrobus` wklej:
```
Przeczytaj CLAUDE.md i w 5 punktach powiedz mi, co jest moją częścią, jeśli jestem Osobą [1/2/3].
Potem sprawdź, czy mam zainstalowane pluginy frontend-design, playwright i commit-commands.
Nie twórz jeszcze żadnych plików.
```
Jeśli Claude poprawnie opisze twoją część, wszystko działa.

**Test Playwright (Osoba 1):**
```
Użyj Playwright: otwórz stronę https://example.com, zrób zrzut ekranu i powiedz, jaki ma tytuł.
```
Przy pierwszym użyciu plugin może pobrać przeglądarkę. Lepiej, żeby stało się to w domu, a nie na sali.

---

## Ściąga Claude Code na hackathon
| Co | Jak |
|---|---|
| tryb planowania (najpierw plan, potem zmiany) | **Shift+Tab** |
| przerwij Claude'a | **Esc** |
| wyczyść rozmowę po skończonym kroku | `/clear` |
| commit | `/commit` (z pluginu) |
| lista pluginów | `/plugin` |
| wskaż plik w poleceniu | `@zadania/02-miasto.md` |
