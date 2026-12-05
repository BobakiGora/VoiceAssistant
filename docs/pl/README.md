# Asystent głosowy

Asystent głosowy sterowany komendami dla Windows i Linuksa. Wystarczy powiedzieć słowo aktywujące (domyślnie „komputer”) i polecenie, np. „komputer, wycisz” albo „komputer, otwórz przeglądarkę”. Rozpoznawanie mowy domyślnie działa **lokalnie** (model Whisper), więc nic nie opuszcza komputera. Opcjonalnie można włączyć rozpoznawanie przez Google.

Wersja: **4.3** · Python 3.10+ (zalecany 3.12) · interfejs po polsku i angielsku

Pełną listę komend z opisami znajdziesz w [COMMANDS.md](COMMANDS.md).

---

## Najważniejsze funkcje

- **Rozpoznawanie offline** modelem Whisper (`small`, `medium`, `large-v3-turbo`, `large-v3` albo własny). Działa bez internetu.
- **Tryb online** (Google): dokładniejszy, wymaga internetu. Model lokalny wykrywa wtedy słowo aktywujące i jest zapasem, gdy internet zniknie.
- **Słowo aktywujące**: `komputer`, `asystent`, `jarvis`, `alfred` albo dowolne własne.
- **Ponad 40 komend** wbudowanych: okna, głośność, multimedia, zrzuty ekranu, minutniki, przeglądarka (także incognito), dyktowanie i inne.
- **Dyktowanie**: wpisuje mówiony tekst w aktywne okno, z interpunkcją i wielkimi literami na początku zdań (zawsze przez Google).
- **Własne aplikacje**: dodajesz dowolny program z listy zainstalowanych i uruchamiasz go komendą głosową.
- **Własne skróty klawiaturowe**: przypisujesz komendę do skrótu, np. „zamknij kartę” → `Ctrl+W`.
- **Zmiana fraz komend**: ręcznie w `ustawienia.json` (bez GUI) zmieniasz słowa, którymi wywołujesz komendy.
- **Głos asystenta**: głosy systemowe (SAPI5 w Windows, espeak-ng lub Speech Dispatcher w Linuksie) albo neuronowe głosy online (Edge).
- **Okienko z komunikatami** w rogu ekranu z animacją GIF (możesz wybrać własną), przezroczyste i nieprzejmujące fokusu.
- **Panel ustawień** z testem mikrofonu, wyborem modelu, trybu, urządzenia (procesor / karta NVIDIA), głosu, progów i czułości.
- **Języki**: polski i angielski. Kolejne języki powstają automatycznie skryptem `utworz_jezyk.py` (patrz niżej).

---

## Wymagania

| | Windows | Linux |
|---|---|---|
| System | Windows 10/11 x64 | x86_64, X11 lub Wayland |
| Python (uruchamianie ze źródeł) | 3.10+, zalecany 3.12 | 3.10+, z `python3-tk` i `libportaudio2` |
| Mikrofon | wymagany | wymagany |
| Internet | tylko przy pierwszym pobraniu modelu oraz w trybie online, dyktowaniu i głosach Edge | j.w. |
| Karta NVIDIA | opcjonalnie (CUDA 12) | opcjonalnie (CUDA 12) |

Przy pierwszym uruchomieniu model Whisper jest pobierany z internetu (`small` ok. 0,5 GB). Później program działa bez sieci.

---

## Pierwsze kroki

1. Uruchom program. Na **ekranie startowym** wybierz tryb, model, słowo aktywujące, głos i wygląd okienka, a potem kliknij **Uruchom asystenta**.
2. Przycisk **Testuj mikrofon** (ustawienia → Zaawansowane → Mikrofon) pozwala sprawdzić, czy asystent Cię słyszy. Zachowaj 1,5 s ciszy, potem mów normalnie.
3. Powiedz: „komputer, która godzina” albo samo „komputer” i poczekaj na „Słucham”.
4. Przycisk **Komendy** pokazuje listę wszystkiego, co asystent potrafi, z uwzględnieniem Twojego słowa, aplikacji, skrótów i zmienionych fraz.

Komendy nie muszą być wypowiedziane dokładnie: program dopasowuje podobne frazy, a przy kilku komendach rozpoznaje też charakterystyczne słowa (np. „incognito”).

---

## Własne aplikacje i skróty

- **Aplikacje**: ekran startowy → *Aplikacje* → *Dodaj aplikację*. Program szuka zainstalowanych aplikacji (w Linuksie według wpisów `.desktop`, także Flatpak i Snap). Domyślna fraza to „uruchom <nazwa>”, ale możesz wpisać własną.
- **Skróty**: ekran startowy → *Skróty* → *Dodaj skrót*. Wpisz klawisze rozdzielone `+` (np. `ctrl+shift+t`) albo kliknij *Nagraj* i naciśnij skrót. Skrót to modyfikatory plus najwyżej jeden zwykły klawisz. Windows nie pozwala programom naciskać `Ctrl+Alt+Delete` ani blokować komputera przez `Win+L`.

Frazy własnych komend nie mogą zawierać słowa aktywującego ani powtarzać istniejącej komendy.

---

## Zmiana fraz komend (`ustawienia.json`)

Plik `ustawienia.json` leży obok programu (albo w folderze danych). Panel zapisuje w nim własne klucze, a wiersze dopisane ręcznie zostają nietknięte. Żeby zmienić frazę komendy wbudowanej, dopisz wiersz:

```json
{
  "otwórz przeglądarkę": "wyszukiwarka",
  "wycisz": ["cisza", "uciszyć"]
}
```

Zmiana działa od następnego uruchomienia asystenta. Klucz może być zapisany bez polskich znaków i wielkich liter. Nowa fraza może być jedną wartością albo listą. Wiersze można też zgrupować w obiekcie `"komendy": { ... }`. Szczegóły i ograniczenia opisano w [COMMANDS.md](COMMANDS.md#zmiana-fraz-komend).

---

## Uruchamianie z wiersza poleceń

```
komendy_offline.py [--jezyk pl|en] [--model MODEL] [--tryb offline|online]
                   [--urzadzenie auto|cpu|cuda] [--rog ROG] [--animacja | --bez-animacji]
                   [--slowo SLOWO] [--glos GLOS] [--obliczenia TYP] [--bez-ekranu]
```

| Opcja | Znaczenie |
|---|---|
| `--jezyk` | język programu i komend |
| `--model` | `small`, `medium`, `large-v3-turbo`, `large-v3` albo ścieżka do własnego modelu |
| `--tryb` | rozpoznawanie lokalne (`offline`) lub przez Google (`online`) |
| `--urzadzenie` | procesor (`cpu`), karta NVIDIA (`cuda`) albo automatycznie |
| `--rog` | `prawy-dolny`, `prawy-gorny`, `lewy-dolny`, `lewy-gorny` |
| `--slowo` | słowo aktywujące (jedno słowo) |
| `--glos` | `auto`, `sapi:<id>` albo `edge:<nazwa>` (na Linuksie także `spd:<język>`) |
| `--obliczenia` | typ obliczeń, np. `int8`, `float16` (domyślnie dobierany automatycznie) |
| `--bez-ekranu` | pomija ekran startowy i od razu uruchamia asystenta |

Kolejność ważności: wiersz poleceń → zapisane ustawienia → wartości domyślne w kodzie.

---

## Modele offline

Jeśli obok programu (lub w folderze danych) leży folder `modele/<nazwa>`, np. `modele/small`, program używa go bez pobierania z internetu. Przydatne na komputerach bez sieci.

---

## Dodawanie kolejnych języków

Plik `jezyk_en.json` zawiera angielskie teksty programu, komendy, słowa dyktowania i liczby. Nowy język powstaje automatycznym tłumaczeniem:

```bash
pip install deep-translator
python utworz_jezyk.py de          # niemiecki -> jezyk_de.json
python utworz_jezyk.py --jezyki    # lista kodów języków
```

Gotowy plik `jezyk_<kod>.json` połóż obok programu. Po ponownym uruchomieniu język pojawi się na liście w panelu. Tłumaczenie automatyczne bywa niezręczne, więc plik warto przejrzeć (to zwykły JSON). Gdy Google zablokuje zapytania, uruchom skrypt ponownie później: dokończy od miejsca przerwania.

---

## Prywatność

- W trybie **offline** nagrania są przetwarzane wyłącznie na komputerze.
- W trybie **online** do Google trafiają wypowiedzi, w których lokalny model usłyszał słowo aktywujące (tzw. bramka, regulowana w ustawieniach zaawansowanych). Po wyłączeniu bramki do Google idzie każda wykryta wypowiedź, także rozmowy w tle.
- **Dyktowanie** i głosy **Edge** zawsze korzystają z internetu.
- Komenda „wyszukaj w internecie” próbuje najpierw rozpoznać frazę online (dokładniej), a bez internetu użyje modelu lokalnego.

---

## Ograniczenia i uwagi

- Na Waylandzie programy nie widzą cudzych okien ani nie mogą naciskać klawiszy bez `ydotool`, dlatego niektóre komendy (zamykanie przeglądarki, układ okien) działają inaczej niż w Windows lub X11.
- Dyktowanie może nie wpisywać tekstu w oknach uruchomionych jako administrator (Windows).
- Na Linuksie funkcje systemowe sprawdzono na X11. Gdy coś nie działa, uruchom program z terminala i zajrzyj do komunikatów.
- macOS nie jest obsługiwany.
