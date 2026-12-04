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
 * ===============================================================
 */
window.SITE_CONFIG = {
  app: {
    name: "Nazwa Aplikacji",
    tagline: "Krótkie, chwytliwe hasło opisujące, co robi Twoja aplikacja.",
    description:
      "Tu wpisz 2–3 zdania o projekcie: jaki problem rozwiązuje, dla kogo jest " +
      "przeznaczony i co go wyróżnia. Ten tekst pojawi się w sekcji „O projekcie”.",
    version: "1.0.0",
    releaseDate: "2026-12-04",
    license: "MIT",
    author: "Twoje Imię",
    // Opcjonalne linki — zostaw pusty tekst "", żeby ukryć
    repoUrl: "",          // np. "https://github.com/uzytkownik/repo"
    contactEmail: "",     // np. "kontakt@example.com"
  },

  // Pliki do pobrania. "size" i "sha256" są opcjonalne (zostaw "" aby ukryć).
  downloads: [
    {
      id: "win-x64",
      os: "windows",
      title: "Windows x64",
      subtitle: "Instalator dla procesorów Intel / AMD (64-bit)",
      file: "downloads/NazwaAplikacji-1.0.0-win-x64.exe",
      size: "",
      sha256: "",
    },
    {
      id: "win-arm64",
      os: "windows",
      title: "Windows ARM64",
      subtitle: "Instalator dla procesorów ARM (np. Snapdragon X)",
      file: "downloads/NazwaAplikacji-1.0.0-win-arm64.exe",
      size: "",
      sha256: "",
    },
    {
      id: "win-portable",
      os: "windows",
      title: "Windows Portable",
      subtitle: "Archiwum ZIP — bez instalacji, uruchom z dowolnego folderu",
      file: "downloads/NazwaAplikacji-1.0.0-win-portable.zip",
      size: "",
      sha256: "",
    },
    {
      id: "macos",
      os: "macos",
      title: "macOS",
      subtitle: "Dla komputerów Mac (Apple Silicon i Intel)",
      file: "downloads/NazwaAplikacji-1.0.0-macos.dmg",
      size: "",
      sha256: "",
    },
    {
      id: "linux",
      os: "linux",
      title: "Linux",
      subtitle: "Pakiet dla dystrybucji 64-bitowych",
      file: "downloads/NazwaAplikacji-1.0.0-linux-x64.AppImage",
      size: "",
      sha256: "",
    },
  ],

  // Najważniejsze funkcje (sekcja „Funkcje”). Ikony: dowolne emoji.
  features: [
    { icon: "⚡", title: "Szybkość", text: "Opisz pierwszą kluczową zaletę aplikacji." },
    { icon: "🔒", title: "Prywatność", text: "Opisz drugą kluczową zaletę aplikacji." },
    { icon: "🎨", title: "Prosty interfejs", text: "Opisz trzecią kluczową zaletę aplikacji." },
    { icon: "🌍", title: "Wieloplatformowość", text: "Działa na Windows, macOS i Linux." },
  ],

  // Wymagania systemowe
  requirements: [
    { os: "Windows", text: "Windows 10 lub 11, 64-bit (x64 lub ARM64)" },
    { os: "macOS", text: "macOS 12 Monterey lub nowszy" },
    { os: "Linux", text: "Dystrybucja 64-bit z glibc 2.31+ (np. Ubuntu 20.04+)" },
  ],

  // Lista zmian — najnowsza wersja na górze
  changelog: [
    {
      version: "1.0.0",
      date: "2026-12-04",
      changes: ["Pierwsze publiczne wydanie."],
    },
  ],
};
