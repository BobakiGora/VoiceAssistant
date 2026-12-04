# Strona pobierania aplikacji

Statyczna strona (HTML + CSS + JS, bez frameworków i bez budowania).

## Struktura

```
strona/
├── index.html        ← szkielet strony (nie trzeba edytować)
├── config.js         ← WSZYSTKIE teksty i linki — edytuj tutaj
├── assets/
│   ├── style.css
│   └── app.js
├── docs/             ← README.md, COMMANDS.md i LICENCJA.txt programu (do pobrania ze strony)
└── downloads/        ← tu wrzuć pliki instalacyjne
```

## Jak dostosować

1. Otwórz `config.js` i uzupełnij nazwę, opis, wersję, autora, licencję itd.
2. Wrzuć pliki aplikacji do `downloads/` i popraw ich nazwy w sekcji `downloads`
   (albo podaj pełne adresy URL, np. z GitHub Releases).
3. Opcjonalnie uzupełnij `size` i `sha256` (suma kontrolna:
   `sha256sum plik` na Linux/macOS, `Get-FileHash plik` w PowerShell).

## Podgląd lokalny

```
cd strona
python3 -m http.server 8000
```
Następnie otwórz http://localhost:8000

## Publikacja

Wystarczy dowolny hosting plików statycznych: GitHub Pages, Netlify,
Cloudflare Pages lub zwykły serwer WWW. Uwaga: GitHub Pages ma limit
100 MB na plik — większe instalatory lepiej trzymać w GitHub Releases
i wpisać do `config.js` pełne linki.

## Co robi strona

- Wykrywa system odwiedzającego (Windows x64 / Windows ARM64 / macOS / Linux)
  i wyróżnia zalecaną wersję oraz ustawia główny przycisk „Pobierz”.
- Sekcje: pobieranie, o projekcie (opis, funkcje, autor, licencja),
  wymagania systemowe, lista zmian.
- Automatyczny tryb jasny/ciemny zgodny z ustawieniami systemu.
