# Voice assistant commands

Description of all commands in version 4.3. This file lists the phrases of the English interface; the Polish equivalents are in the table at the end.

## How to give commands

There are two ways:

1. **In one utterance**: "computer, mute".
2. **In two steps**: say just "computer", wait for the "Listening" reply and give the command (you have about 5 seconds).

The default wake word is "computer". You can choose "assistant", "jarvis", "alfred" or your own (the *Word* tab in the settings). Below, "computer" stands for your wake word.

**Phrase matching.** A command doesn't have to be spoken letter for letter. The program compares the recognized text with the list of commands and picks the most similar one (the threshold can be adjusted in *Advanced → Thresholds*). For some commands, recognition by keywords also works, e.g. "open chrome in incognito mode" will be recognized as "open incognito window".

**Numbers** in commands with a parameter can be spoken as words ("fifty") or digits ("50").

When a command fails, the assistant says what went wrong (e.g. a missing tool on Linux) and the program keeps running.

---

## Contents

- [Programs and windows](#programs-and-windows)
- [Sound and music](#sound-and-music)
- [Tools](#tools)
- [Dictation](#dictation)
- [Overlay and animation](#overlay-and-animation)
- [Recognition mode](#recognition-mode)
- [Program](#program)
- [Your own apps and shortcuts](#your-own-apps-and-shortcuts)
- [Changing command phrases](#changing-command-phrases)
- [Polish equivalents](#polish-equivalents)

---

## Programs and windows

| Command | What it does |
|---|---|
| `open browser` | Opens Google in the default browser. |
| `open incognito window` | Opens the browser in private mode (incognito / InPrivate). The program checks which browser is the default and uses its matching switch. If it doesn't know the default one, it picks the first known installed browser (Chrome, Edge, Firefox, Brave, Opera, Chromium, Vivaldi). |
| `close browser` | Closes all browser windows. Before doing so it asks "Are you sure you want to close the browser?" and waits about 5 s for the answer "yes". Any other answer or silence cancels the command, because closing may discard unsaved data. |
| `open notepad` | Starts Notepad (Linux: the first text editor found, e.g. gedit, kate, mousepad). |
| `open calculator` | Starts Calculator (Linux: the first calculator found, e.g. gnome-calculator, kcalc). |
| `show desktop` | Minimizes all windows. Repeating the command restores the windows (the `Win+D` shortcut / `wmctrl` work as a toggle). |
| `close window` | Closes the active window with `Alt+F4`. |
| `minimize window` | Minimizes the active window. |
| `maximize window` | Maximizes the active window to the full screen. |
| `restore window` | Restores the previous window size. |
| `switch window` | Switches to the previous window (`Alt+Tab`). |
| `snap window left` | Snaps the window to the left half of the screen. |
| `snap window right` | Snaps the window to the right half of the screen. |

**Notes for Linux**

- X11: windows are handled by `xdotool` and `wmctrl`. Wayland: the assistant presses desktop shortcuts (GNOME or KDE) via `ydotool` or `wtype`.
- On Wayland the program cannot see other programs' windows, so `close browser` ends the browser processes (`SIGTERM` signal, also after confirmation).

---

## Sound and music

| Command | What it does |
|---|---|
| `mute` | Mutes or unmutes the sound (toggle). |
| `volume up` | Raises the volume by 10% and says the new level. |
| `volume down` | Lowers the volume by 10% and says the new level. |
| `set volume to <number>` | Sets the volume in percent, e.g. "set volume to fifty". The value is limited to 0–100. If it doesn't hear a number, it says "I didn't understand the volume value". |
| `pause` | Pauses or resumes playback. |
| `resume` | Same as `pause` (playback toggle). |
| `next track` | Skips to the next track. |
| `previous track` | Goes back to the previous track. |

Media commands send the system media key. On Linux they first try `playerctl`, and if it's missing, the key. Volume on Linux is handled by `pactl`, `wpctl` or `amixer` (the first available).

---

## Tools

| Command | What it does |
|---|---|
| `search the web` | Asks "What should I search for?", listens for the phrase (up to 8 s) and opens the results in Google. The phrase is recognized online (more accurate), and without internet with the local model. If it hears nothing, it says "I didn't hear a phrase". |
| `take a screenshot` | Saves a screenshot of the whole screen as a PNG in the *Pictures* folder, in an "Assistant screenshots" subfolder (the name depends on the language). The file is named with the date and time, e.g. `zrzut_2026-12-04_13-56-10.png`. |
| `set timer for <number> minutes` | Sets a timer, e.g. "set timer for five minutes". When the time is up, three beeps sound and the assistant says the countdown has finished. |
| `set timer for <number> seconds` | The same, but in seconds, e.g. "set timer for thirty seconds". If the command doesn't contain the word "seconds", the number is treated as minutes. |
| `cancel timer` | Cancels all active timers (or says there are none). Several timers can run at once. |
| `what time is it` | Tells the time. |
| `what is todays date` | Tells the day, month and year. |
| `how is the weather` | A joke answer instead of a forecast: the assistant does not check the weather. |

Screenshots on Linux: Pillow (X11), and if that is not available, `grim`, `gnome-screenshot`, `spectacle`, `xfce4-screenshooter`, `scrot` or `import` (ImageMagick). The *Pictures* folder is taken from `xdg-user-dir PICTURES`.

---

## Dictation

| Command | What it does |
|---|---|
| `dictate` | Starts continuous dictation: everything you say is typed into the active window (e.g. Notepad, an editor, the browser). |
| `start dictation` | Same as `dictate`. |

**Dictation rules**

- Requires internet and **always** uses Google, regardless of the mode and the wake-word gate. During dictation every utterance is sent to Google. Without internet the assistant says "Dictation requires internet".
- Before dictating, place the cursor in the window the text should go to. The assistant's overlay never takes focus.
- Dictation ends after the command "stop dictation", after 15 seconds of silence, or when the online service stops responding.
- Dictation uses a longer pause than ordinary commands (1.2 s), so sentences are cut off less often.

**Special words in dictation**

| Say | Result |
|---|---|
| `stop dictation`, `end dictation`, `finish dictation` | ends dictation |
| `undo`, `delete that`, `scratch that` | removes the last typed fragment (you can undo further fragments) |
| `period` | `.` |
| `comma` | `,` |
| `colon` | `:` |
| `semicolon` | `;` |
| `dash` | `–` |
| `question mark` | `?` |
| `exclamation mark` | `!` |
| `open parenthesis` / `close parenthesis` | `(` / `)` |
| `new line` | line break |
| `new paragraph` | blank line (new paragraph) |

The program fixes spacing by itself (no space before `.,?!:;)`) and starts sentences with a capital letter. The word "I" is always capitalized. Special characters are typed correctly: on Windows through Unicode events or the clipboard, on Linux through the clipboard and `Ctrl+V` (the previous clipboard content is restored).

---

## Overlay and animation

The message overlay shows what the assistant heard and what it is doing. It can be hidden and moved by voice.

| Command | What it does |
|---|---|
| `hide overlay` | Hides the message overlay. |
| `show overlay` | Shows the overlay again. |
| `hide animation` | Hides just the animation in the overlay. |
| `show animation` | Shows the animation again. |
| `move overlay left` | Moves the overlay to the left corner. |
| `move overlay right` | Moves the overlay to the right corner. |
| `move overlay up` | Moves the overlay to the top corner. |
| `move overlay down` | Moves the overlay to the bottom corner. |

When the overlay is switched off in the settings, the move commands say "The overlay is not enabled". You can set the starting corner in the panel (the *Overlay* tab) or with the `--rog` option.

---

## Recognition mode

| Command | What it does |
|---|---|
| `online mode` | Switches recognition to Google (until the end of the session). Without internet the assistant stays in offline mode and says so. |
| `internet mode` | Same as `online mode`. |
| `offline mode` | Switches recognition to the local Whisper model (until the end of the session). |
| `local mode` | Same as `offline mode`. |

A mode change made by command is not saved in the settings. On the next start, the mode chosen in the panel applies.

---

## Program

| Command | What it does |
|---|---|
| `hello` | The assistant says hello. |
| `exit program` | Ends the assistant session and returns to the start screen (without the start screen, it closes the program). |
| `you are lame` | The assistant takes offence and switches off. |
| `i do not like you` | Answers "The feeling is mutual" and also switches off. |

The last two commands are a joke, but they really stop the assistant.

---

## Your own apps and shortcuts

You create these commands on the start screen, with the **Apps** and **Shortcuts** buttons. Both buttons also show your current commands. The whole list (built-in and your own) is under the **Commands** button.

### Apps

- **Adding**: *Apps → Add app*, search for the program in the list of installed ones, select it and enter a phrase (by default "open <name>").
- **Use**: "computer, open spotify". The assistant says "Opening <name>". If it fails, it says "Could not start the application".
- **Where the list comes from**: Windows: applications from the `shell:AppsFolder` folder. Linux: `.desktop` entries from the XDG, Flatpak and Snap directories (localized names are taken into account, hidden entries are skipped). Launching via `gtk-launch`, `gio launch` or directly with the command from the entry.
- **Removing**: select the app and click *Remove selected*.

### Keyboard shortcuts

- **Adding**: *Shortcuts → Add shortcut*, enter a name, the keys and the command phrase.
- **Writing keys**: enter them separated by `+` (e.g. `ctrl+shift+t`, `alt+f4`, `win+e`) or click *Record* and press the shortcut. Shortcuts with the Windows (Super) key must be typed by hand, because the system intercepts them before the program.
- **Use**: say the command phrase. The assistant presses the shortcut in the active window and then says the shortcut's name.
- **Allowed keys**: letters, digits, `f1`–`f24`, `num0`–`num9`, `esc`, `enter`, `tab`, `space`, `backspace`, `delete`, `insert`, `home`, `end`, `pageup`, `pagedown`, arrows (`up`, `down`, `left`, `right`), `printscreen`, `capslock`, `numlock`, `scrolllock`, `pause`, `apps`, media keys (`volumemute`, `volumeup`, `volumedown`, `playpause`, `nexttrack`, `prevtrack`, `stop`), browser keys (`browserback`, `browserforward`, `browserrefresh`, `browserhome`, `browsersearch`) and the characters `, . - = / ; ' [ ] \ ` +`.
- **Aliases**: `control`, `strg`, `option`, `super`, `cmd`, `windows`, `escape`, `return`, `spacja`, `del`, `pgup`, `pgdn`, `góra`, `dół`, `lewo`, `prawo` etc. are converted to the proper names.
- **Rules**: a shortcut is modifiers (`ctrl`, `alt`, `shift`, `win`) and at most one ordinary key. A key cannot repeat. Windows does not let programs press `Ctrl+Alt+Delete` or lock the computer with `Win+L`.

### Rules for phrases of your own commands

- 2 to 40 characters and at most 5 words,
- without the wake word,
- not repeating an existing command or another of your own,
- must not start like a command with a number ("set volume to…", "set timer for…").

---

## Changing command phrases

You can change the phrases of built-in commands by hand in the `ustawienia.json` file (no GUI). The file sits next to the program (when installed in `Program Files`, in `%APPDATA%\AsystentGlosowy`; for the AppImage, in `~/.config/AsystentGlosowy`).

```json
{
  "open browser": "search engine",
  "mute": ["silence", "quiet"],
  "set volume to": "volume"
}
```

Result: "computer, search engine" opens the browser, and "computer, set volume to fifty" will also work as "computer, volume fifty". The old phrase stops working.

**Rules**

- The key is any built-in phrase. Letter case and Polish characters don't matter (`otworz przegladarke` works too). Keys starting with `_` are ignored (you can use them for notes).
- The value is one phrase or a list of phrases. Each new phrase has the same limits as phrases of your own commands (2–40 characters, up to 5 words, no wake word, no duplicates).
- Lines can also be grouped in a `"komendy": { ... }` object.
- A phrase that clashes with another command, one of your apps or the wake word is skipped. If none of the new phrases fit, the command keeps the old one.
- The change takes effect the next time the assistant starts. The *Commands* screen shows changed phrases with a note of the default one, plus warnings about rejected entries.
- You only change phrases of the current language. Command keys from another language are skipped without a warning.
- The settings panel does not overwrite lines added by hand.

---

## Polish equivalents

In the Polish interface (`--jezyk pl` or chosen in the panel) the phrases below apply, and the wake words are `komputer`, `asystent`, `jarvis`, `alfred`. The confirmation "yes" is replaced by `tak`.

| English phrase | Polish phrase |
|---|---|
| open browser | otwórz przeglądarkę |
| open incognito window | otwórz przeglądarkę incognito |
| close browser | zamknij przeglądarkę |
| open notepad | otwórz notatnik |
| open calculator | otwórz kalkulator |
| show desktop | pokaż pulpit |
| close window | zamknij okno |
| minimize window | minimalizuj okno |
| maximize window | maksymalizuj okno |
| restore window | przywróć okno |
| switch window | przełącz okno |
| snap window left | okno w lewo |
| snap window right | okno w prawo |
| mute | wycisz |
| volume up | głośniej |
| volume down | ciszej |
| set volume to `<number>` | ustaw głośność na `<liczba>` |
| pause | pauza |
| resume | wznów |
| next track | następny utwór |
| previous track | poprzedni utwór |
| search the web | wyszukaj w internecie |
| take a screenshot | zrób zrzut ekranu |
| set timer for `<number>` minutes | ustaw minutnik na `<liczba>` minut |
| cancel timer | anuluj minutnik |
| dictate | dyktuj |
| start dictation | zacznij dyktowanie |
| what time is it | która godzina |
| what is todays date | podaj datę |
| how is the weather | jaka jest pogoda |
| hide overlay | ukryj okienko |
| show overlay | pokaż okienko |
| hide animation | ukryj animację |
| show animation | pokaż animację |
| move overlay left / right / up / down | przesuń okienko w lewo / w prawo / w górę / w dół |
| online mode | tryb online |
| internet mode | tryb internetowy |
| offline mode | tryb offline |
| local mode | tryb lokalny |
| hello | cześć |
| exit program | zakończ program |
| you are lame | słaby jesteś |
| i do not like you | nie lubię cię |

Phrases of your own apps sound "open <name>" by default (in Polish "uruchom <nazwa>"). Polish dictation words: `koniec dyktowania`, `cofnij`, `kropka`, `przecinek`, `dwukropek`, `średnik`, `myślnik`, `znak zapytania`, `wykrzyknik`, `otwórz nawias` / `zamknij nawias`, `nowa linia`, `nowy akapit`.
