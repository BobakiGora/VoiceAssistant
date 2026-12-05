/*
 * ===============================================================
 *  KONFIGURACJA STRONY — edytuj tylko ten plik
 * ===============================================================
 *  Wszystkie teksty i linki do pobrania są tutaj. Plik index.html
 *  nie wymaga zmian.
 *
 *  Pliki instalacyjne możesz:
 *   a) wrzucić do folderu "downloads/" obok index.html
 *      i podać ścieżkę względną, np. "downloads/MojaApp-setup-x64.exe"
 *   b) albo podać pełny adres URL, np. do GitHub Releases:
 *      "https://github.com/uzytkownik/repo/releases/download/v1.0.0/plik.zip"
 *
 *  Linki ".../releases/latest/download/NAZWA" zawsze prowadzą do pliku
 *  z najnowszego wydania — przy nowej wersji wystarczy dodać release
 *  z plikami o tych samych nazwach i zmienić tu "version", "size" i "sha256".
 *
 *  Pole z pustym tekstem "" jest na stronie ukrywane.
 * ===============================================================
 */
window.SITE_CONFIG = {
  app: {
    name: "Asystent głosowy",
    tagline:
      "Steruj komputerem głosem. Powiedz „komputer, wycisz” albo „komputer, otwórz przeglądarkę”, a asystent zrobi resztę.",
    description:
      "Asystent głosowy sterowany komendami dla Windows i Linuksa. Wystarczy powiedzieć słowo " +
      "aktywujące (domyślnie „komputer”) i polecenie. Rozpoznawanie mowy domyślnie działa lokalnie " +
      "(model Whisper), więc nic nie opuszcza komputera. Opcjonalnie można włączyć dokładniejsze " +
      "rozpoznawanie przez Google. Program ma interfejs po polsku i angielsku.",
    version: "4.4",
    releaseDate: "",      // np. "2026-12-04" — puste = nie pokazuj daty
    license: "Freeware",  // pełna treść: docs/LICENCJA.txt
    author: "BobakiGora",
    repoUrl: "",          // np. "https://github.com/BobakiGora/VoiceAssistant"
    contactEmail: "",     // np. "kontakt@example.com"
  },

  // Pliki do pobrania. "size" i "sha256" są opcjonalne.
  // Wpis bez "file" (pusty tekst) pokazuje się jako „wkrótce” — bez przycisku pobierania.
  //   "soonLabel" — napis zamiast przycisku (domyślnie „Wkrótce”),
  //   "fallback"  — id wersji, którą polecić zamiast niedostępnej (np. Portable zamiast instalatora).
  //   "extras"    — dodatkowe pliki pod głównym przyciskiem karty:
  //                 { label, file, size, sha256, note, enabled }
  //                 enabled: false = przycisk widoczny, ale wyłączony (np. plik jeszcze nie wysłany).
  downloads: [
    {
      id: "win-x64",
      os: "windows",
      title: "Windows x64",
      subtitle: "Instalator dla procesorów Intel / AMD (64-bit). Zawiera biblioteki NVIDIA (CUDA) do przyspieszenia rozpoznawania na karcie graficznej.",
      file: "https://github.com/BobakiGora/VoiceAssistant/releases/latest/download/AsystentGlosowy-win-x64.exe",
      size: "1,0 GB",
      sha256: "78cd60a3538d578d42e9d75f857e95339d20b9d24dc1342882c105f4fb185ea8",
    },
    {
      id: "win-arm64",
      os: "windows",
      title: "Windows ARM64",
      subtitle:
        "Dla procesorów ARM (np. Snapdragon X). To ten sam instalator co x64 — działa dzięki emulacji wbudowanej w Windows 11.",
      file: "https://github.com/BobakiGora/VoiceAssistant/releases/latest/download/AsystentGlosowy-win-x64.exe",   // ten sam plik co Windows x64
      size: "1,0 GB",
      sha256: "78cd60a3538d578d42e9d75f857e95339d20b9d24dc1342882c105f4fb185ea8",
    },
    {
      id: "win-portable",
      os: "windows",
      title: "Windows Portable",
      subtitle: "Archiwum ZIP — bez instalacji, uruchom z dowolnego folderu. Nie zawiera bibliotek NVIDIA — jeśli masz kartę NVIDIA, pobierz je osobno.",
      file: "https://github.com/BobakiGora/VoiceAssistant/releases/latest/download/AsystentGlosowy.zip",
      size: "137 MB",
      sha256: "c9887ef07bf829f8e10132347a6c899838f030e3942e2e9c1297bbb9f98fd14e",
      extras: [
        {
          label: "Biblioteki NVIDIA",
          file: "https://github.com/BobakiGora/VoiceAssistant/releases/latest/download/nvidia.7z",
          size: "",
          sha256: "",
          note: "Opcjonalne — tylko dla kart NVIDIA (CUDA). Rozpakuj archiwum do folderu z programem.",
          enabled: false,   // zmień na true, gdy nvidia.7z będzie w release
        },
      ],
    },
    {
      id: "macos",
      os: "macos",
      title: "macOS",
      subtitle: "Wychodzi wkrótce...",
      file: "",
      size: "",
      sha256: "",
    },
    {
      id: "linux",
      os: "linux",
      title: "Linux",
      subtitle: "AppImage dla systemów x86_64 (X11 i Wayland)",
      file: "https://github.com/BobakiGora/VoiceAssistant/releases/latest/download/AsystentGlosowy-x86_64.AppImage",
      size: "149 MB",
      sha256: "0565388deaf784919716cb5554e338820459cb665db1b47fe8f8bc9a98228953",
    },
  ],

  // Wskazówka pod kartami pobierania (puste = brak)
  downloadsNote:
    "Masz komputer z procesorem ARM? Wersje dla Windows x64 działają też na ARM64 — Windows 11 uruchomi je przez wbudowaną emulację. " +
    "Przy pierwszym uruchomieniu program pobiera model rozpoznawania mowy (model „small” ma ok. 0,5 GB), później działa bez internetu.",

  // Najważniejsze funkcje (sekcja „O projekcie”). Ikony: dowolne emoji.
  features: [
    { icon: "🔒", title: "Działa offline", text: "Rozpoznawanie mowy lokalnym modelem Whisper. Nagrania nie opuszczają komputera." },
    { icon: "🌐", title: "Tryb online", text: "Opcjonalnie dokładniejsze rozpoznawanie przez Google, z lokalnym modelem jako zapasem." },
    { icon: "🗣️", title: "Ponad 40 komend", text: "Okna, głośność, multimedia, zrzuty ekranu, minutniki, przeglądarka (także incognito) i więcej." },
    { icon: "✍️", title: "Dyktowanie", text: "Wpisuje mówiony tekst w aktywne okno, z interpunkcją i wielkimi literami na początku zdań." },
    { icon: "🚀", title: "Własne aplikacje", text: "Dodaj dowolny zainstalowany program i uruchamiaj go komendą głosową." },
    { icon: "⌨️", title: "Własne skróty", text: "Przypisz komendę do skrótu klawiaturowego, np. „zamknij kartę” → Ctrl+W." },
    { icon: "🎙️", title: "Słowo aktywujące", text: "„komputer”, „asystent”, „jarvis”, „alfred” albo dowolne własne." },
    { icon: "🔊", title: "Głos asystenta", text: "Głosy systemowe albo neuronowe głosy online (Edge)." },
    { icon: "🪟", title: "Okienko z animacją", text: "Przezroczyste okienko w rogu ekranu pokazuje, co asystent usłyszał i co robi." },
    { icon: "🇵🇱", title: "Polski i angielski", text: "Kolejne języki można dodać automatycznym tłumaczeniem." },
  ],

  // Przykładowe komendy (sekcja „Przykładowe komendy”). Puste [] = sekcja ukryta.
  // Każda komenda wyświetla się z słowem aktywującym, np. „komputer, wycisz”.
  // "note" to opcjonalny dopisek pod listą.
  wakeWord: "komputer",
  commandsIntro:
    "Powiedz słowo aktywujące i polecenie w jednej wypowiedzi albo samo „komputer”, poczekaj na „Słucham” i wtedy podaj komendę. " +
    "Komendy nie muszą być wypowiedziane co do słowa — program dopasowuje podobne frazy.",
  commands: [
    { group: "Programy i okna", items: ["otwórz przeglądarkę", "otwórz przeglądarkę incognito", "pokaż pulpit", "okno w lewo", "maksymalizuj okno"] },
    { group: "Dźwięk i muzyka", items: ["wycisz", "głośniej", "ustaw głośność na 50", "pauza", "następny utwór"] },
    { group: "Narzędzia", items: ["wyszukaj w internecie", "zrób zrzut ekranu", "ustaw minutnik na 5 minut", "która godzina", "podaj datę"] },
    {
      group: "Dyktowanie",
      items: ["dyktuj", "zacznij dyktowanie"],
      note: "W trakcie dyktowania mów: „kropka”, „przecinek”, „nowy akapit”, „cofnij”, a na koniec „koniec dyktowania”.",
    },
  ],

  // Dokumentacja do pobrania (sekcja „O projekcie”). Puste [] = brak.
  docs: [
    {
      title: "README.md",
      text: "Opis programu: funkcje, wymagania, pierwsze kroki, uruchamianie z wiersza poleceń i prywatność.",
      file: "docs/README.md",
    },
    {
      title: "COMMANDS.md",
      text: "Pełna lista komend z opisami, zasady dyktowania, własne aplikacje i skróty oraz angielskie odpowiedniki.",
      file: "docs/COMMANDS.md",
    },
    {
      title: "LICENCJA.txt",
      text: "Licencja freeware (PL / EN): program jest darmowy, także do użytku komercyjnego; bez dostępu do kodu źródłowego.",
      file: "docs/LICENCJA.txt",
    },
  ],
  // Link pod przykładowymi komendami (puste = brak)
  commandsDocFile: "docs/COMMANDS.md",

  // Wymagania systemowe
  requirements: [
    { os: "Windows", text: "Windows 10 lub 11, 64-bit (ARM64 przez emulację x64 w Windows 11)" },
    { os: "Linux", text: "x86_64, X11 lub Wayland (na Waylandzie część komend wymaga ydotool). Do głosów online potrzebny jest odtwarzacz: mpv, ffplay, mpg123 lub VLC — bez niego asystent mówi głosem systemowym." },
    { os: "macOS", text: "Wychodzi wkrótce..." },
    { os: "Mikrofon", text: "Wymagany" },
    { os: "Internet", text: "Tylko przy pierwszym pobraniu modelu oraz w trybie online, przy dyktowaniu i głosach Edge" },
    { os: "Karta graficzna", text: "Opcjonalnie NVIDIA (CUDA 12) — przyspiesza rozpoznawanie" },
  ],

  // Lista zmian — najnowsza wersja na górze. Puste [] = sekcja ukryta.
  // Każda grupa ("4.x") to lista wersji; tekst w `odwrotnych apostrofach` wyświetla się jako kod.
  // Grupy od indeksu changelogOpen w górę są zwinięte pod „Starsze wersje”.
  changelogIntro:
    "Tylko najważniejsze zmiany. Numeracja zaczyna się od wersji 2.2 (pierwsza z możliwością ustawień), a każda zmiana programu podnosi wersję o 0,1.",
  changelogOpen: 1,
  changelog: [
    {
      group: "4.x",
      versions: [
        { v: "4.4", text: "Na Linuksie głosy online odtwarza zewnętrzny program (mpv, ffplay, mpg123 lub VLC); bez żadnego z nich asystent mówi głosem systemowym. Nowy komunikat o braku odtwarzacza (PL i EN). Mniejsza paczka, bo program nie zawiera już FFmpeg." },
        { v: "4.3", text: "Wersja na Linuksa (AppImage). Działa X11 i Wayland (klawisze, schowek, głośność, multimedia, okna, zrzuty ekranu, głosy espeak-ng / Speech Dispatcher, aplikacje z wpisów `.desktop`), opcjonalnie karta NVIDIA. Windows działa jak dotąd." },
        { v: "4.2", text: "Gdy program stoi w katalogu bez prawa zapisu (np. `Program Files`), dane trafiają do `%APPDATA%\\AsystentGlosowy`. Umożliwia to instalator Windows." },
        { v: "4.1", text: "Kolejne języki jako pliki `jezyk_<kod>.json` obok programu, wykrywane automatycznie i dodawane do listy w panelu." },
        { v: "4.0", text: "Język angielski (interfejs, komendy, dyktowanie, głosy) i lista wyboru języka w panelu." },
      ],
    },
    {
      group: "3.x",
      versions: [
        { v: "3.9", text: "Test mikrofonu w ustawieniach zaawansowanych (pasek głośności z progiem wykrywania mowy)." },
        { v: "3.8", text: "Dyktowanie (`dyktuj`): ciągłe wpisywanie mówionego tekstu, interpunkcja, `cofnij`, `koniec dyktowania`; zawsze online. Poprawione wpisywanie polskich znaków (przez schowek)." },
        { v: "3.6", text: "Komenda `otwórz przeglądarkę incognito`. Przeglądarka jest wykrywana na podstawie domyślnej w systemie (poprawka: Chrome otwierał się w zwykłym trybie)." },
        { v: "3.4", text: "Własne skróty klawiaturowe przypisywane do komend głosowych." },
        { v: "3.3", text: "Zmiana fraz komend ręcznie w `ustawienia.json`, usunięte wbudowane uruchamianie Minecrafta (użytkownik dodaje je sam jako własną aplikację), ukryta niespodzianka na ekranie startowym." },
        { v: "3.2", text: "Komendy `która godzina`, `podaj datę`, `jaka jest pogoda`, poprawki rozpoznawania online (FLAC)." },
        { v: "3.1", text: "Budowanie programu do `.exe` (PyInstaller), obsługa folderu `modele/` z modelem Whisper bez pobierania." },
        { v: "3.0", text: "Głos asystenta do wyboru: głosy systemowe (SAPI5) i neuronowe głosy online (Edge)." },
      ],
    },
    {
      group: "2.x",
      versions: [
        { v: "2.9", text: "Przycisk zatrzymania asystenta w okienku (wraca do ekranu startowego) i pierwsza wersja wyboru głosu." },
        { v: "2.8", text: "Własna animacja GIF w okienku, wybierana w panelu." },
        { v: "2.7", text: "Ekran „Komendy” z listą wszystkich komend." },
        { v: "2.6", text: "Ustawienia zaawansowane (progi, dokładność Whisper, czułość mikrofonu)." },
        { v: "2.5", text: "Własne aplikacje uruchamiane komendą głosową." },
        { v: "2.4", text: "Stabilniejszy ekran startowy (model wczytuje się w tle bez zawieszania okna)." },
        { v: "2.1 – 2.3", text: "Ustawienia w ekranie startowym (tryb, model, urządzenie, słowo aktywujące, róg okienka, animacja) zapisywane w `ustawienia.json`." },
        { v: "2.0", text: "Ekran startowy z GUI." },
      ],
    },
    {
      group: "1.x",
      versions: [
        { v: "1.8", text: "Rozpoznawanie modelem Whisper." },
        { v: "1.7", text: "Okienko z komunikatami." },
        { v: "1.6", text: "Przełączanie trybów online i offline." },
        { v: "1.5", text: "Więcej funkcji: głośność, multimedia itd." },
        { v: "1.4", text: "Rozpoznawanie offline za pomocą Vosk." },
        { v: "1.3", text: "Odpowiedzi głosowe." },
        { v: "1.2", text: "Słowo aktywujące „komputer”." },
        { v: "1.1", text: "Pierwsze komendy i dopasowywanie fraz." },
        { v: "1.0", text: "Rozpoznawanie „cześć” przez Google." },
      ],
    },
  ],
};
