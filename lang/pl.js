/* Polish texts. Keep the same keys in every language file. */
window.SITE_LANG = window.SITE_LANG || {};
window.SITE_LANG.pl = {
  label: "Polski",
  short: "PL",
  locale: "pl-PL",

  app: {
    name: "Asystent głosowy",
    tagline: "Steruj komputerem głosem. Powiedz „komputer, wycisz” albo „komputer, otwórz przeglądarkę”, a asystent zrobi resztę.",
    description:
      "Asystent głosowy sterowany komendami dla Windows i Linuksa. Wystarczy powiedzieć słowo aktywujące (domyślnie „komputer”) i polecenie. " +
      "Rozpoznawanie mowy domyślnie działa lokalnie (model Whisper), więc nic nie opuszcza komputera. " +
      "Opcjonalnie można włączyć dokładniejsze rozpoznawanie przez Google. Program ma interfejs po polsku i angielsku.",
  },

  ui: {
    pageTitle: "{name} — pobierz",
    language: "Język",
    nav: { download: "Pobierz", about: "O projekcie", commands: "Komendy", requirements: "Wymagania", changes: "Zmiany" },
    version: "Wersja {v}",
    primaryDefault: "Pobierz",
    primaryDefaultSub: "Wybierz wersję poniżej",
    primaryFor: "Pobierz dla {title}",
    primarySub: "Wersja {v} · {file}",
    primarySoonSub: "Zobacz wersje dla innych systemów",
    allVersions: "Wszystkie wersje",
    downloadTitle: "Pobierz",
    downloadLead: "Wybierz wersję dla swojego systemu. Wykryta przez nas platforma jest wyróżniona.",
    recommended: "Zalecane dla Ciebie",
    download: "Pobierz",
    soon: "Wkrótce",
    notAvailable: "Plik jeszcze niedostępny",
    size: "Rozmiar",
    aboutTitle: "O projekcie",
    author: "Autor",
    license: "Licencja",
    licenseValue: "Freeware",
    currentVersion: "Aktualna wersja",
    source: "GitHub",
    repository: "Repozytorium",
    issuesLabel: "Błędy i pomysły",
    issues: "Zgłoś w GitHub Issues",
    reportBug: "Zgłoś błąd",
    docsTitle: "Dokumentacja",
    commandsTitle: "Przykładowe komendy",
    commandsMore: "Pełna lista ponad 40 komend: {link}",
    commandsMoreLink: "pobierz {file}",
    requirementsTitle: "Wymagania systemowe",
    changesTitle: "Lista zmian",
    olderVersions: "Starsze wersje ({list})",
    contact: "Kontakt",
    docLanguageNote: "",
  },

  downloads: {
    "win-x64": {
      title: "Windows x64",
      subtitle: "Instalator dla procesorów Intel / AMD (64-bit). Zawiera biblioteki NVIDIA (CUDA) do przyspieszenia rozpoznawania na karcie graficznej.",
    },
    "win-arm64": {
      title: "Windows ARM64",
      subtitle: "Dla procesorów ARM (np. Snapdragon X). To ten sam instalator co x64 — działa dzięki emulacji wbudowanej w Windows 11.",
    },
    "win-portable": {
      title: "Windows Portable",
      subtitle: "Archiwum ZIP — bez instalacji, uruchom z dowolnego folderu. Nie zawiera bibliotek NVIDIA — jeśli masz kartę NVIDIA, pobierz je osobno.",
    },
    macos: { title: "macOS", subtitle: "Wychodzi wkrótce..." },
    linux: { title: "Linux", subtitle: "AppImage dla systemów x86_64 (X11 i Wayland)" },
  },
  extras: {
    nvidia: {
      label: "Biblioteki NVIDIA",
      note: "Opcjonalne — tylko dla kart NVIDIA (CUDA). Rozpakuj archiwum do folderu z programem.",
    },
  },
  downloadsNote:
    "Masz komputer z procesorem ARM? Wersje dla Windows x64 działają też na ARM64 — Windows 11 uruchomi je przez wbudowaną emulację. " +
    "Przy pierwszym uruchomieniu program pobiera model rozpoznawania mowy (model „small” ma ok. 0,5 GB), później działa bez internetu.",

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
    { icon: "🌍", title: "Polski i angielski", text: "Kolejne języki można dodać automatycznym tłumaczeniem." },
  ],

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

  docs: {
    readme: { title: "README.md", text: "Opis programu: funkcje, wymagania, pierwsze kroki, uruchamianie z wiersza poleceń i prywatność." },
    commands: { title: "COMMANDS.md", text: "Pełna lista komend z opisami, zasady dyktowania, własne aplikacje i skróty oraz angielskie odpowiedniki." },
    license: { title: "LICENSE.txt", text: "Licencja freeware (PL / EN): program jest darmowy, także do użytku komercyjnego; bez dostępu do kodu źródłowego." },
  },

  requirements: [
    { os: "Windows", text: "Windows 10 lub 11, 64-bit (ARM64 przez emulację x64 w Windows 11)" },
    { os: "Linux", text: "x86_64, X11 lub Wayland (na Waylandzie część komend wymaga ydotool). Do głosów online potrzebny jest odtwarzacz: mpv, ffplay, mpg123 lub VLC — bez niego asystent mówi głosem systemowym." },
    { os: "macOS", text: "Wychodzi wkrótce..." },
    { os: "Mikrofon", text: "Wymagany" },
    { os: "Internet", text: "Tylko przy pierwszym pobraniu modelu oraz w trybie online, przy dyktowaniu i głosach Edge" },
    { os: "Karta graficzna", text: "Opcjonalnie NVIDIA (CUDA 12) — przyspiesza rozpoznawanie" },
  ],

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
