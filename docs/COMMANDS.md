# Komendy asystenta głosowego

Opis wszystkich komend wersji 4.3. Domyślne frazy są polskie; w angielskim interfejsie obowiązują ich angielskie odpowiedniki (tabela na końcu).

## Jak wydawać komendy

Są dwa sposoby:

1. **W jednej wypowiedzi**: „komputer, wycisz”.
2. **W dwóch krokach**: powiedz samo „komputer”, poczekaj na odpowiedź „Słucham” i podaj komendę (masz na to ok. 5 sekund).

Domyślne słowo aktywujące to „komputer”. Możesz wybrać „asystent”, „jarvis”, „alfred” albo własne (zakładka *Słowo* w ustawieniach). Poniżej „komputer” oznacza Twoje słowo aktywujące.

**Dopasowanie fraz.** Komenda nie musi być wypowiedziana co do litery. Program porównuje rozpoznany tekst z listą komend i wybiera najbardziej podobną (próg regulowany w *Zaawansowane → Progi*). Dla kilku komend działa dodatkowo rozpoznawanie po słowach kluczowych, np. „otwórz chrome w trybie incognito” zostanie rozpoznane jako „otwórz przeglądarkę incognito”.

**Liczby** w komendach z parametrem można mówić słowami („pięćdziesiąt”) albo cyframi („50”).

Gdy komenda się nie powiedzie, asystent mówi, co poszło nie tak (np. brak narzędzia w Linuksie), a program działa dalej.

---

## Spis komend

- [Programy i okna](#programy-i-okna)
- [Dźwięk i muzyka](#dźwięk-i-muzyka)
- [Narzędzia](#narzędzia)
- [Dyktowanie](#dyktowanie)
- [Okienko i animacja](#okienko-i-animacja)
- [Tryb rozpoznawania](#tryb-rozpoznawania)
- [Program](#program)
- [Własne aplikacje i skróty](#własne-aplikacje-i-skróty)
- [Zmiana fraz komend](#zmiana-fraz-komend)
- [Angielskie odpowiedniki](#angielskie-odpowiedniki)

---

## Programy i okna

| Komenda | Co robi |
|---|---|
| `otwórz przeglądarkę` | Otwiera Google w domyślnej przeglądarce. |
| `otwórz przeglądarkę incognito` | Otwiera przeglądarkę w trybie prywatnym (incognito / InPrivate). Program sprawdza, jaka przeglądarka jest domyślna, i użyje jej odpowiedniego przełącznika. Gdy domyślnej nie zna, wybierze pierwszą znaną z zainstalowanych (Chrome, Edge, Firefox, Brave, Opera, Chromium, Vivaldi). |
| `zamknij przeglądarkę` | Zamyka wszystkie okna przeglądarek. Zanim to zrobi, pyta „Czy na pewno zamknąć przeglądarkę?” i czeka ok. 5 s na odpowiedź „tak”. Każda inna odpowiedź albo cisza anuluje komendę, bo zamknięcie może skasować niezapisane dane. |
| `otwórz notatnik` | Uruchamia Notatnik (Linux: pierwszy znaleziony edytor tekstu, np. gedit, kate, mousepad). |
| `otwórz kalkulator` | Uruchamia Kalkulator (Linux: pierwszy znaleziony kalkulator, np. gnome-calculator, kcalc). |
| `pokaż pulpit` | Minimalizuje wszystkie okna. Powtórzenie komendy przywraca okna (skrót `Win+D` / `wmctrl` działają jak przełącznik). |
| `zamknij okno` | Zamyka aktywne okno skrótem `Alt+F4`. |
| `minimalizuj okno` | Minimalizuje aktywne okno. |
| `maksymalizuj okno` | Powiększa aktywne okno na cały ekran. |
| `przywróć okno` | Przywraca poprzedni rozmiar okna. |
| `przełącz okno` | Przechodzi do poprzedniego okna (`Alt+Tab`). |
| `okno w lewo` | Przyciąga okno do lewej połowy ekranu. |
| `okno w prawo` | Przyciąga okno do prawej połowy ekranu. |

**Uwagi dla Linuksa**

- X11: okna obsługują `xdotool` i `wmctrl`. Wayland: asystent naciska skróty pulpitu (GNOME lub KDE) przez `ydotool` lub `wtype`.
- Na Waylandzie program nie widzi cudzych okien, więc `zamknij przeglądarkę` kończy procesy przeglądarek (sygnał `SIGTERM`, też po potwierdzeniu).

---

## Dźwięk i muzyka

| Komenda | Co robi |
|---|---|
| `wycisz` | Wycisza dźwięk albo go przywraca (przełącznik). |
| `głośniej` | Zwiększa głośność o 10% i mówi, ile wynosi. |
| `ciszej` | Zmniejsza głośność o 10% i mówi, ile wynosi. |
| `ustaw głośność na <liczba>` | Ustawia głośność w procentach, np. „ustaw głośność na pięćdziesiąt”. Wartość jest ograniczana do zakresu 0–100. Gdy nie usłyszy liczby, mówi „Nie zrozumiałem wartości głośności”. |
| `pauza` | Wstrzymuje lub wznawia odtwarzanie. |
| `wznów` | To samo co `pauza` (przełącznik odtwarzania). |
| `następny utwór` | Przechodzi do następnego utworu. |
| `poprzedni utwór` | Wraca do poprzedniego utworu. |

Komendy multimedialne wysyłają systemowy klawisz multimedialny. Na Linuksie najpierw próbują `playerctl`, a gdy go brak, klawisza. Głośność w Linuksie obsługuje `pactl`, `wpctl` lub `amixer` (pierwszy dostępny).

---

## Narzędzia

| Komenda | Co robi |
|---|---|
| `wyszukaj w internecie` | Pyta „Co mam wyszukać?”, słucha frazy (do 8 s) i otwiera wyniki w Google. Fraza jest rozpoznawana online (dokładniej), a bez internetu lokalnym modelem. Gdy nic nie usłyszy, mówi „Nie usłyszałem frazy”. |
| `zrób zrzut ekranu` | Zapisuje zrzut całego ekranu jako PNG w folderze *Obrazy*, w podfolderze „Zrzuty z asystenta” (nazwa zależy od języka). Plik ma nazwę z datą i godziną, np. `zrzut_2026-12-04_13-56-10.png`. |
| `ustaw minutnik na <liczba> minut` | Ustawia minutnik, np. „ustaw minutnik na pięć minut”. Po upływie czasu rozlegają się trzy sygnały i asystent mówi, że odliczanie się zakończyło. |
| `ustaw minutnik na <liczba> sekund` | To samo, ale w sekundach, np. „ustaw minutnik na trzydzieści sekund”. Gdy w komendzie nie ma słowa „sekund…”, liczba jest traktowana jako minuty. |
| `anuluj minutnik` | Anuluje wszystkie aktywne minutniki (albo mówi, że żadnego nie ma). Można mieć kilka minutników naraz. |
| `która godzina` | Podaje godzinę. |
| `podaj datę` | Podaje dzień, miesiąc i rok. |
| `jaka jest pogoda` | Żartobliwa odpowiedź zamiast prognozy: asystent nie sprawdza pogody. |

Zrzuty ekranu w Linuksie: Pillow (X11), a w razie jego braku `grim`, `gnome-screenshot`, `spectacle`, `xfce4-screenshooter`, `scrot` lub `import` (ImageMagick). Folder *Obrazy* jest brany z `xdg-user-dir PICTURES`.

---

## Dyktowanie

| Komenda | Co robi |
|---|---|
| `dyktuj` | Rozpoczyna ciągłe dyktowanie: wszystko, co powiesz, jest wpisywane w aktywne okno (np. Notatnik, edytor, przeglądarkę). |
| `zacznij dyktowanie` | To samo co `dyktuj`. |

**Zasady dyktowania**

- Wymaga internetu i **zawsze** używa Google, niezależnie od trybu i bramki słowa aktywującego. W trakcie dyktowania każda wypowiedź trafia do Google. Bez internetu asystent mówi „Dyktowanie wymaga internetu”.
- Przed dyktowaniem ustaw kursor w oknie, do którego ma trafić tekst. Okienko asystenta nie przejmuje fokusu.
- Dyktowanie kończy się po komendzie „koniec dyktowania”, po 15 sekundach ciszy albo gdy usługa online przestanie odpowiadać.
- Dyktowanie używa dłuższej pauzy niż zwykłe komendy (1,2 s), żeby mniej urywać zdania.

**Słowa specjalne w dyktowaniu**

| Powiedz | Efekt |
|---|---|
| `koniec dyktowania`, `zakończ dyktowanie`, `stop dyktowanie` | kończy dyktowanie |
| `cofnij`, `usuń to` | usuwa ostatnio wpisany fragment (można cofać kolejne fragmenty) |
| `kropka` | `.` |
| `przecinek` | `,` |
| `dwukropek` | `:` |
| `średnik` | `;` |
| `myślnik` | `–` |
| `znak zapytania` | `?` |
| `znak wykrzyknienia`, `wykrzyknik` | `!` |
| `otwórz nawias` / `zamknij nawias` | `(` / `)` |
| `nowa linia`, `nowy wiersz` | przejście do nowego wiersza |
| `nowy akapit` | pusty wiersz (nowy akapit) |

Program sam poprawia odstępy (bez spacji przed `.,?!:;)`) i zaczyna zdania wielką literą. Polskie znaki wpisywane są poprawnie: w Windows przez zdarzenia Unicode lub schowek, w Linuksie przez schowek i `Ctrl+V` (poprzednia zawartość schowka jest przywracana).

**Angielski**: `stop dictation` / `end dictation` / `finish dictation`, `undo` / `delete that` / `scratch that`, `period`, `comma`, `colon`, `semicolon`, `dash`, `question mark`, `exclamation mark`, `open parenthesis` / `close parenthesis`, `new line`, `new paragraph`. Słowo „I” jest zawsze pisane wielką literą.

---

## Okienko i animacja

Okienko z komunikatami pokazuje, co usłyszał i co robi asystent. Można je ukrywać i przesuwać głosem.

| Komenda | Co robi |
|---|---|
| `ukryj okienko` | Chowa okienko z komunikatami. |
| `pokaż okienko` | Pokazuje okienko ponownie. |
| `ukryj animację` | Chowa samą animację w okienku. |
| `pokaż animację` | Pokazuje animację ponownie. |
| `przesuń okienko w lewo` | Przenosi okienko do lewego rogu. |
| `przesuń okienko w prawo` | Przenosi okienko do prawego rogu. |
| `przesuń okienko w górę` | Przenosi okienko do górnego rogu. |
| `przesuń okienko w dół` | Przenosi okienko do dolnego rogu. |

Gdy okienko jest wyłączone w ustawieniach, komendy przesuwania mówią „Okienko nie jest włączone”. Początkowy róg ustawisz w panelu (zakładka *Okienko*) lub opcją `--rog`.

---

## Tryb rozpoznawania

| Komenda | Co robi |
|---|---|
| `tryb online` | Przełącza rozpoznawanie na Google (do końca sesji). Bez internetu asystent zostaje w trybie offline i mówi o tym. |
| `tryb internetowy` | To samo co `tryb online`. |
| `tryb offline` | Przełącza rozpoznawanie na lokalny model Whisper (do końca sesji). |
| `tryb lokalny` | To samo co `tryb offline`. |

Zmiana trybu komendą nie jest zapisywana w ustawieniach. Przy następnym uruchomieniu obowiązuje tryb wybrany w panelu.

---

## Program

| Komenda | Co robi |
|---|---|
| `cześć` | Asystent się przywita. |
| `zakończ program` | Kończy sesję asystenta i wraca do ekranu startowego (bez ekranu startowego zamyka program). |
| `słaby jesteś` | Asystent się obraża i wyłącza. |
| `nie lubię cię` | Odpowiada „Z wzajemnością” i też się wyłącza. |

Dwie ostatnie komendy są żartem, ale naprawdę zatrzymują asystenta.

---

## Własne aplikacje i skróty

Komendy tworzysz w ekranie startowym, w przyciskach **Aplikacje** i **Skróty**. Oba przyciski pokazują też Twoje obecne komendy. Całą listę (wbudowane i własne) zobaczysz pod przyciskiem **Komendy**.

### Aplikacje

- **Dodawanie**: *Aplikacje → Dodaj aplikację*, wyszukaj program na liście zainstalowanych, wybierz go i wpisz frazę (domyślnie „uruchom <nazwa>”).
- **Użycie**: „komputer, uruchom spotify”. Asystent mówi „Uruchamiam <nazwa>”. Gdy się nie uda, mówi „Nie udało się uruchomić aplikacji”.
- **Skąd lista**: Windows: aplikacje z folderu `shell:AppsFolder`. Linux: wpisy `.desktop` z katalogów XDG, Flatpak i Snap (uwzględnia lokalizowane nazwy, pomija ukryte wpisy). Uruchamianie przez `gtk-launch`, `gio launch` lub bezpośrednio polecenie z wpisu.
- **Usuwanie**: zaznacz aplikację i kliknij *Usuń zaznaczoną*.

### Skróty klawiaturowe

- **Dodawanie**: *Skróty → Dodaj skrót*, wpisz nazwę, klawisze i frazę komendy.
- **Zapis klawiszy**: wpisz je rozdzielone `+` (np. `ctrl+shift+t`, `alt+f4`, `win+e`) albo kliknij *Nagraj* i naciśnij skrót. Skróty z klawiszem Windows (Super) trzeba wpisać ręcznie, bo system przechwytuje je przed programem.
- **Użycie**: powiedz frazę komendy. Asystent naciśnie skrót w aktywnym oknie, a potem wypowie nazwę skrótu.
- **Dozwolone klawisze**: litery, cyfry, `f1`–`f24`, `num0`–`num9`, `esc`, `enter`, `tab`, `space`, `backspace`, `delete`, `insert`, `home`, `end`, `pageup`, `pagedown`, strzałki (`up`, `down`, `left`, `right`), `printscreen`, `capslock`, `numlock`, `scrolllock`, `pause`, `apps`, klawisze multimedialne (`volumemute`, `volumeup`, `volumedown`, `playpause`, `nexttrack`, `prevtrack`, `stop`), klawisze przeglądarki (`browserback`, `browserforward`, `browserrefresh`, `browserhome`, `browsersearch`) i znaki `, . - = / ; ' [ ] \ ` +`.
- **Aliasy**: `control`, `strg`, `option`, `super`, `cmd`, `windows`, `escape`, `return`, `spacja`, `del`, `pgup`, `pgdn`, `góra`, `dół`, `lewo`, `prawo` itd. są zamieniane na właściwe nazwy.
- **Zasady**: skrót to modyfikatory (`ctrl`, `alt`, `shift`, `win`) i najwyżej jeden zwykły klawisz. Klawisz nie może się powtarzać. Windows nie pozwala programom naciskać `Ctrl+Alt+Delete` ani blokować komputera przez `Win+L`.

### Zasady dla fraz własnych komend

- od 2 do 40 znaków i najwyżej 5 słów,
- bez słowa aktywującego,
- niepowtarzająca istniejącej komendy ani innej własnej,
- nie może zaczynać się tak jak komenda z liczbą („ustaw głośność na…”, „ustaw minutnik na…”).

---

## Zmiana fraz komend

Frazy komend wbudowanych możesz zmienić ręcznie w pliku `ustawienia.json` (bez GUI). Plik leży obok programu (w instalacji w `Program Files` w `%APPDATA%\AsystentGlosowy`, w AppImage w `~/.config/AsystentGlosowy`).

```json
{
  "otwórz przeglądarkę": "wyszukiwarka",
  "wycisz": ["cisza", "uciszyć"],
  "ustaw głośność na": "głośność"
}
```

Efekt: „komputer, wyszukiwarka” otwiera przeglądarkę, a „komputer, ustaw głośność na pięćdziesiąt” zadziała też jako „komputer, głośność pięćdziesiąt”. Stara fraza przestaje działać.

**Reguły**

- Klucz to dowolna fraza wbudowana. Wielkość liter i polskie znaki nie mają znaczenia (`otworz przegladarke` też zadziała). Klucze zaczynające się od `_` są ignorowane (można ich użyć na notatki).
- Wartość to jedna fraza albo lista fraz. Każda nowa fraza ma te same ograniczenia co frazy własnych komend (2–40 znaków, do 5 słów, bez słowa aktywującego, bez duplikatów).
- Wiersze możesz też zgrupować w obiekcie `"komendy": { ... }`.
- Fraza kolidująca z inną komendą, własną aplikacją albo słowem aktywującym jest pomijana. Gdy żadna z nowych fraz nie pasuje, komenda zostaje przy starej.
- Zmiana działa od następnego uruchomienia asystenta. Ekran *Komendy* pokazuje zmienione frazy z dopiskiem, jaka była domyślna, oraz ostrzeżenia o odrzuconych wpisach.
- Zmieniasz tylko frazy bieżącego języka. Klucze komend z innego języka są pomijane bez ostrzeżenia.
- Panel ustawień nie nadpisuje ręcznie dopisanych wierszy.

---

## Angielskie odpowiedniki

W interfejsie angielskim (`--jezyk en` lub wybór w panelu) obowiązują frazy poniżej, a słowa aktywujące to `computer`, `assistant`, `jarvis`, `alfred`. Potwierdzenia „tak” zastępują `yes`, `yeah`, `yep`, `sure`.

| Polska fraza | Angielska fraza |
|---|---|
| otwórz przeglądarkę | open browser |
| otwórz przeglądarkę incognito | open incognito window |
| zamknij przeglądarkę | close browser |
| otwórz notatnik | open notepad |
| otwórz kalkulator | open calculator |
| pokaż pulpit | show desktop |
| zamknij okno | close window |
| minimalizuj okno | minimize window |
| maksymalizuj okno | maximize window |
| przywróć okno | restore window |
| przełącz okno | switch window |
| okno w lewo | snap window left |
| okno w prawo | snap window right |
| wycisz | mute |
| głośniej | volume up |
| ciszej | volume down |
| ustaw głośność na `<liczba>` | set volume to `<number>` |
| pauza | pause |
| wznów | resume |
| następny utwór | next track |
| poprzedni utwór | previous track |
| wyszukaj w internecie | search the web |
| zrób zrzut ekranu | take a screenshot |
| ustaw minutnik na `<liczba>` minut | set timer for `<number>` minutes |
| anuluj minutnik | cancel timer |
| dyktuj | dictate |
| zacznij dyktowanie | start dictation |
| która godzina | what time is it |
| podaj datę | what is todays date |
| jaka jest pogoda | how is the weather |
| ukryj okienko | hide overlay |
| pokaż okienko | show overlay |
| ukryj animację | hide animation |
| pokaż animację | show animation |
| przesuń okienko w lewo / w prawo / w górę / w dół | move overlay left / right / up / down |
| tryb online | online mode |
| tryb internetowy | internet mode |
| tryb offline | offline mode |
| tryb lokalny | local mode |
| cześć | hello |
| zakończ program | exit program |
| słaby jesteś | you are lame |
| nie lubię cię | i do not like you |

Frazy własnych aplikacji domyślnie brzmią „open <name>” (po polsku „uruchom <nazwa>”), a angielskie słowa dyktowania opisano w sekcji [Dyktowanie](#dyktowanie).
