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
    version: "4.3",
    releaseDate: "",      // np. "2026-12-04" — puste = nie pokazuj daty
    license: "",          // np. "MIT" — puste = nie pokazuj
    author: "BobakiGora",
    repoUrl: "",          // np. "https://github.com/BobakiGora/asystent-pobieranie"
    contactEmail: "",     // np. "kontakt@example.com"
  },

  // Pliki do pobrania. "size" i "sha256" są opcjonalne.
  // Wpis bez "file" (pusty tekst) pokazuje się jako „wkrótce” — bez przycisku pobierania.
  downloads: [
    {
      id: "win-x64",
      os: "windows",
      title: "Windows x64",
      subtitle: "Instalator dla procesorów Intel / AMD (64-bit)",
      file: "downloads/AsystentGlosowy-4.3-win-x64.exe",
      size: "",
      sha256: "",
    },
    {
      id: "win-arm64",
      os: "windows",
      title: "Windows ARM64",
      subtitle:
        "Dla procesorów ARM (np. Snapdragon X). To ten sam instalator co x64 — działa dzięki emulacji wbudowanej w Windows 11.",
      file: "downloads/AsystentGlosowy-4.3-win-x64.exe",
      size: "",
      sha256: "",
    },
    {
      id: "win-portable",
      os: "windows",
      title: "Windows Portable",
      subtitle: "Archiwum ZIP — bez instalacji, uruchom z dowolnego folderu",
      file: "downloads/AsystentGlosowy-4.3-win-portable.zip",
      size: "",
      sha256: "",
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
      file: "downloads/AsystentGlosowy-4.3-x86_64.AppImage",
      size: "",
      sha256: "",
    },
  ],

  // Wskazówka pod kartami pobierania (puste = brak)
  downloadsNote:
    "Masz komputer z procesorem ARM? Pobierz zwykły instalator x64 — Windows 11 uruchomi go przez wbudowaną emulację. " +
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
  ],
  // Link pod przykładowymi komendami (puste = brak)
  commandsDocFile: "docs/COMMANDS.md",

  // Wymagania systemowe
  requirements: [
    { os: "Windows", text: "Windows 10 lub 11, 64-bit (ARM64 przez emulację x64 w Windows 11)" },
    { os: "Linux", text: "x86_64, X11 lub Wayland (na Waylandzie część komend wymaga ydotool)" },
    { os: "macOS", text: "Wychodzi wkrótce..." },
    { os: "Mikrofon", text: "Wymagany" },
    { os: "Internet", text: "Tylko przy pierwszym pobraniu modelu oraz w trybie online, przy dyktowaniu i głosach Edge" },
    { os: "Karta graficzna", text: "Opcjonalnie NVIDIA (CUDA 12) — przyspiesza rozpoznawanie" },
  ],

  // Lista zmian — najnowsza wersja na górze. Puste [] = sekcja ukryta.
  // Przykład: { version: "4.3", date: "2026-12-04", changes: ["Nowa funkcja…", "Poprawka…"] }
  changelog: [],
};
