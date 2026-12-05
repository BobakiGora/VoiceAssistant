# VoiceAssistant

A command-driven voice assistant for **Windows and Linux**. Say the wake word and a command, e.g. "computer, mute" or "computer, open browser".

Speech is recognized **locally** by default (Whisper model), so recordings never leave your computer. More accurate recognition via Google can optionally be switched on.

**This repository contains the code of the website. Visit the project website or [Releases](../../releases/latest) to download the program.**

## Main features

- 40+ commands: windows, volume, media, screenshots, timers, browser and more,
- dictation into any window,
- your own apps and keyboard shortcuts launched by voice,
- your own wake word,
- interface and commands in English and Polish.

## Download

The latest version is under [Releases](../../releases/latest):

| System | File |
|---|---|
| Windows x64 / ARM64 | `VoiceAssistant-win-x64.exe` (installer, includes NVIDIA libraries) |
| Windows (no installation) | `VoiceAssistant.zip` |
| Linux x86_64 | `VoiceAssistant-x86_64.AppImage` |
| macOS | coming soon |

On Windows ARM64 the x64 installer runs through the emulation built into Windows 11.

## Documentation

- Program overview: [English](docs/en/README.md) · [Polski](docs/pl/README.md)
- List of commands: [English](docs/en/COMMANDS.md) · [Polski](docs/pl/COMMANDS.md)

## License

The program is **freeware**: free to use, also commercially. Its source code is not published. See [LICENSE.txt](docs/LICENSE.txt).

This repository contains the program's download page, available in English, Polish, French and German. Links and file details are set in `config.js`, texts in the `lang/` folder.

## Important information

The program was created with the help of AI. This is new project, so when you find any bugs or you have good ideas write this on Issues Tab and label it as "error" or "idea"
