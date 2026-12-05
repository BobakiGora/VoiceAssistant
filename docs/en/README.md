# Voice assistant

A command-driven voice assistant for Windows and Linux. Just say the wake word ("computer" by default) and a command, e.g. "computer, mute" or "computer, open browser". Speech recognition runs **locally** by default (Whisper model), so nothing leaves your computer. Recognition via Google can optionally be switched on.

Version: **4.3** · Python 3.10+ (3.12 recommended) · interface in Polish and English

The full list of commands with descriptions is in [COMMANDS.md](COMMANDS.md).

---

## Main features

- **Offline recognition** with a Whisper model (`small`, `medium`, `large-v3-turbo`, `large-v3` or your own). Works without internet.
- **Online mode** (Google): more accurate, needs internet. The local model then detects the wake word and serves as a backup when the internet goes away.
- **Wake word**: `computer`, `assistant`, `jarvis`, `alfred` or any word of your own.
- **More than 40 built-in commands**: windows, volume, media, screenshots, timers, browser (incognito too), dictation and more.
- **Dictation**: types spoken text into the active window, with punctuation and capital letters at the start of sentences (always via Google).
- **Your own apps**: add any program from the list of installed ones and launch it with a voice command.
- **Your own keyboard shortcuts**: assign a command to a shortcut, e.g. "close tab" → `Ctrl+W`.
- **Changing command phrases**: change the words used to trigger commands by hand in `ustawienia.json` (no GUI).
- **Assistant voice**: system voices (SAPI5 on Windows, espeak-ng or Speech Dispatcher on Linux) or neural online voices (Edge).
- **Message overlay** in the corner of the screen with a GIF animation (you can pick your own), transparent and never taking focus.
- **Settings panel** with a microphone test and choice of model, mode, device (CPU / NVIDIA card), voice, thresholds and sensitivity.
- **Languages**: Polish and English. More languages are created automatically with the `utworz_jezyk.py` script (see below).

---

## Requirements

| | Windows | Linux |
|---|---|---|
| System | Windows 10/11 x64 | x86_64, X11 or Wayland |
| Python (running from source) | 3.10+, 3.12 recommended | 3.10+, with `python3-tk` and `libportaudio2` |
| Microphone | required | required |
| Internet | only for the first model download, and for online mode, dictation and Edge voices | same |
| NVIDIA card | optional (CUDA 12) | optional (CUDA 12) |

On first launch the Whisper model is downloaded from the internet (`small` is about 0.5 GB). After that the program works without a network.

---

## Getting started

1. Start the program. On the **start screen** choose the mode, model, wake word, voice and overlay look, then click **Start assistant**.
2. The **Test microphone** button (settings → Advanced → Microphone) lets you check that the assistant can hear you. Stay silent for 1.5 s, then speak normally.
3. Say: "computer, what time is it", or just "computer" and wait for "Listening".
4. The **Commands** button shows the list of everything the assistant can do, including your wake word, apps, shortcuts and changed phrases.

Commands don't have to be spoken exactly: the program matches similar phrases, and for some commands it also recognizes characteristic words (e.g. "incognito").

---

## Your own apps and shortcuts

- **Apps**: start screen → *Apps* → *Add app*. The program searches the installed applications (on Linux using `.desktop` entries, including Flatpak and Snap). The default phrase is "open <name>", but you can enter your own.
- **Shortcuts**: start screen → *Shortcuts* → *Add shortcut*. Enter the keys separated by `+` (e.g. `ctrl+shift+t`) or click *Record* and press the shortcut. A shortcut is modifiers plus at most one ordinary key. Windows does not let programs press `Ctrl+Alt+Delete` or lock the computer with `Win+L`.

Phrases of your own commands must not contain the wake word or repeat an existing command.

---

## Changing command phrases (`ustawienia.json`)

The `ustawienia.json` file sits next to the program (or in the data folder). The panel saves its own keys there and leaves lines added by hand untouched. To change the phrase of a built-in command, add a line:

```json
{
  "open browser": "search engine",
  "mute": ["silence", "quiet"]
}
```

The change takes effect the next time the assistant starts. The key can be written without Polish characters or capital letters. The new phrase can be a single value or a list. Lines can also be grouped in a `"komendy": { ... }` object. Details and limits are described in [COMMANDS.md](COMMANDS.md#changing-command-phrases).

---

## Running from the command line

```
komendy_offline.py [--jezyk pl|en] [--model MODEL] [--tryb offline|online]
                   [--urzadzenie auto|cpu|cuda] [--rog ROG] [--animacja | --bez-animacji]
                   [--slowo SLOWO] [--glos GLOS] [--obliczenia TYP] [--bez-ekranu]
```

| Option | Meaning |
|---|---|
| `--jezyk` | language of the program and commands |
| `--model` | `small`, `medium`, `large-v3-turbo`, `large-v3` or a path to your own model |
| `--tryb` | local recognition (`offline`) or via Google (`online`) |
| `--urzadzenie` | processor (`cpu`), NVIDIA card (`cuda`) or automatic |
| `--rog` | overlay corner: `prawy-dolny` (bottom right), `prawy-gorny` (top right), `lewy-dolny` (bottom left), `lewy-gorny` (top left) |
| `--slowo` | wake word (a single word) |
| `--glos` | `auto`, `sapi:<id>` or `edge:<name>` (on Linux also `spd:<language>`) |
| `--obliczenia` | compute type, e.g. `int8`, `float16` (chosen automatically by default) |
| `--bez-ekranu` | skips the start screen and starts the assistant right away |

Order of precedence: command line → saved settings → defaults in the code.

---

## Offline models

If a `modele/<name>` folder, e.g. `modele/small`, sits next to the program (or in the data folder), the program uses it without downloading from the internet. Useful on computers without a network.

---

## Adding more languages

The `jezyk_en.json` file contains the program's English texts, commands, dictation words and numbers. A new language is created by automatic translation:

```bash
pip install deep-translator
python utworz_jezyk.py de          # German -> jezyk_de.json
python utworz_jezyk.py --jezyki    # list of language codes
```

Put the finished `jezyk_<code>.json` file next to the program. After a restart the language appears in the list in the panel. Automatic translation can be clumsy, so it's worth reviewing the file (it's plain JSON). If Google blocks the requests, run the script again later: it will continue where it stopped.

---

## Privacy

- In **offline** mode recordings are processed only on your computer.
- In **online** mode, utterances in which the local model heard the wake word are sent to Google (the so-called gate, adjustable in the advanced settings). With the gate switched off, every detected utterance is sent to Google, including background conversations.
- **Dictation** and **Edge** voices always use the internet.
- The "search the web" command first tries to recognize the phrase online (more accurate), and without internet uses the local model.

---

## Limitations and notes

- On Wayland, programs cannot see other programs' windows or press keys without `ydotool`, so some commands (closing the browser, window layout) work differently than on Windows or X11.
- Dictation may not type text into windows running as administrator (Windows).
- On Linux the system features were tested on X11. If something doesn't work, start the program from a terminal and check the messages.
- macOS is not supported.
