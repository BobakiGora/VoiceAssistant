/* English texts. Keep the same keys in every language file. */
window.SITE_LANG = window.SITE_LANG || {};
window.SITE_LANG.en = {
  label: "English",
  short: "EN",
  locale: "en-GB",

  app: {
    name: "VoiceAssistant",
    tagline: "Control your computer with your voice. Say “computer, mute” or “computer, open browser” and the assistant does the rest.",
    description:
      "A command-driven voice assistant for Windows and Linux. Say the wake word (“computer” by default) followed by a command. " +
      "Speech recognition runs locally by default (Whisper model), so nothing leaves your computer. " +
      "You can optionally switch on more accurate recognition via Google. The program’s interface is available in English and Polish.",
  },

  ui: {
    pageTitle: "{name} — download",
    language: "Language",
    nav: { download: "Download", about: "About", commands: "Commands", requirements: "Requirements", changes: "Changelog" },
    version: "Version {v}",
    primaryDefault: "Download",
    primaryDefaultSub: "Choose a version below",
    primaryFor: "Download for {title}",
    primarySub: "Version {v} · {file}",
    primarySoonSub: "See the versions for other systems",
    allVersions: "All versions",
    downloadTitle: "Download",
    downloadLead: "Choose the version for your system. The platform we detected is highlighted.",
    recommended: "Recommended for you",
    download: "Download",
    soon: "Coming soon",
    notAvailable: "File not available yet",
    size: "Size",
    aboutTitle: "About",
    author: "Author",
    license: "License",
    licenseValue: "Freeware",
    currentVersion: "Current version",
    source: "GitHub",
    repository: "Repository",
    issuesLabel: "Bugs and ideas",
    issues: "Report on GitHub Issues",
    reportBug: "Report a bug",
    docsTitle: "Documentation",
    commandsTitle: "Example commands",
    commandsMore: "Full list of 40+ commands: {link}",
    commandsMoreLink: "download {file}",
    requirementsTitle: "System requirements",
    changesTitle: "Changelog",
    olderVersions: "Older versions ({list})",
    contact: "Contact",
    docLanguageNote: "",
  },

  downloads: {
    "win-x64": {
      title: "Windows x64",
      subtitle: "Installer for Intel / AMD processors (64-bit). Includes NVIDIA (CUDA) libraries to speed up recognition on the graphics card.",
    },
    "win-arm64": {
      title: "Windows ARM64",
      subtitle: "For ARM processors (e.g. Snapdragon X). The same installer as x64 — it runs through the emulation built into Windows 11.",
    },
    "win-portable": {
      title: "Windows Portable",
      subtitle: "ZIP archive — no installation, run it from any folder. Does not include the NVIDIA libraries — if you have an NVIDIA card, download them separately.",
    },
    macos: { title: "macOS", subtitle: "Coming soon..." },
    linux: { title: "Linux", subtitle: "AppImage for x86_64 systems (X11 and Wayland)" },
  },
  extras: {
    nvidia: {
      label: "NVIDIA libraries",
      note: "Optional — only for NVIDIA (CUDA) cards. Extract the archive into the program folder.",
    },
  },
  downloadsNote:
    "Have a computer with an ARM processor? The Windows x64 versions also run on ARM64 — Windows 11 runs them through its built-in emulation. " +
    "On first launch the program downloads the speech recognition model (the “small” model is about 0.5 GB); after that it works offline.",

  features: [
    { icon: "🔒", title: "Works offline", text: "Speech recognition with a local Whisper model. Recordings never leave your computer." },
    { icon: "🌐", title: "Online mode", text: "Optionally more accurate recognition via Google, with the local model as a backup." },
    { icon: "🗣️", title: "40+ commands", text: "Windows, volume, media, screenshots, timers, browser (incognito too) and more." },
    { icon: "✍️", title: "Dictation", text: "Types spoken text into the active window, with punctuation and capital letters at the start of sentences." },
    { icon: "🚀", title: "Your own apps", text: "Add any installed program and launch it with a voice command." },
    { icon: "⌨️", title: "Your own shortcuts", text: "Assign a command to a keyboard shortcut, e.g. “close tab” → Ctrl+W." },
    { icon: "🎙️", title: "Wake word", text: "“computer”, “assistant”, “jarvis”, “alfred” or any word of your own." },
    { icon: "🔊", title: "Assistant voice", text: "System voices or neural online voices (Edge)." },
    { icon: "🪟", title: "Animated overlay", text: "A transparent overlay in the corner of the screen shows what the assistant heard and what it is doing." },
    { icon: "🌍", title: "English and Polish", text: "More languages can be added with automatic translation." },
  ],

  wakeWord: "computer",
  commandsIntro:
    "Say the wake word and the command in one go, or say just “computer”, wait for “Listening” and then give the command. " +
    "Commands don’t have to be word-perfect — the program matches similar phrases.",
  commands: [
    { group: "Programs and windows", items: ["open browser", "open incognito window", "show desktop", "snap window left", "maximize window"] },
    { group: "Sound and music", items: ["mute", "volume up", "set volume to 50", "pause", "next track"] },
    { group: "Tools", items: ["search the web", "take a screenshot", "set timer for 5 minutes", "what time is it", "cancel timer"] },
    {
      group: "Dictation",
      items: ["dictate", "start dictation"],
      note: "While dictating say “period”, “comma”, “new paragraph”, “undo”, and finally “stop dictation”.",
    },
  ],

  docs: {
    readme: { title: "README.md", text: "Program overview: features, requirements, getting started, command-line options and privacy." },
    commands: { title: "COMMANDS.md", text: "Full list of commands with descriptions, dictation rules, your own apps and shortcuts, and Polish equivalents." },
    license: { title: "LICENSE.txt", text: "Freeware license (PL / EN): the program is free, also for commercial use; the source code is not available." },
  },

  requirements: [
    { os: "Windows", text: "Windows 10 or 11, 64-bit (ARM64 through x64 emulation in Windows 11)" },
    { os: "Linux", text: "x86_64, X11 or Wayland (on Wayland some commands need ydotool). Online voices need a player: mpv, ffplay, mpg123 or VLC — without one the assistant uses the system voice." },
    { os: "macOS", text: "Coming soon..." },
    { os: "Microphone", text: "Required" },
    { os: "Internet", text: "Only to download the model the first time, and for online mode, dictation and Edge voices" },
    { os: "Graphics card", text: "Optional NVIDIA (CUDA 12) — speeds up recognition" },
  ],

  changelogIntro:
    "Only the most important changes. Numbering starts at version 2.2 (the first with settings), and every change to the program raises the version by 0.1.",
  changelogOpen: 1,
  changelog: [
    {
      group: "4.x",
      versions: [
        { v: "4.4", text: "On Linux, online voices are played by an external program (mpv, ffplay, mpg123 or VLC); without any of them the assistant speaks with the system voice. New message when no player is found (PL and EN). Smaller package, because the program no longer includes FFmpeg." },
        { v: "4.3", text: "Linux version (AppImage). Works on X11 and Wayland (keys, clipboard, volume, media, windows, screenshots, espeak-ng / Speech Dispatcher voices, apps from `.desktop` entries), optionally with an NVIDIA card. Windows works as before." },
        { v: "4.2", text: "When the program sits in a folder without write access (e.g. `Program Files`), its data goes to `%APPDATA%\\AsystentGlosowy`. This makes the Windows installer possible." },
        { v: "4.1", text: "More languages as `jezyk_<code>.json` files next to the program, detected automatically and added to the list in the panel." },
        { v: "4.0", text: "English language (interface, commands, dictation, voices) and a language list in the panel." },
      ],
    },
    {
      group: "3.x",
      versions: [
        { v: "3.9", text: "Microphone test in the advanced settings (volume bar with the speech detection threshold)." },
        { v: "3.8", text: "Dictation (`dictate`): continuous typing of spoken text, punctuation, `undo`, `stop dictation`; always online. Improved typing of Polish characters (via the clipboard)." },
        { v: "3.6", text: "The `open incognito window` command. The browser is chosen based on the system default (fix: Chrome opened in normal mode)." },
        { v: "3.4", text: "Your own keyboard shortcuts assigned to voice commands." },
        { v: "3.3", text: "Changing command phrases by hand in `ustawienia.json`, built-in Minecraft launching removed (users add it themselves as their own app), a hidden surprise on the start screen." },
        { v: "3.2", text: "Commands `what time is it`, `what is todays date`, `how is the weather`, online recognition fixes (FLAC)." },
        { v: "3.1", text: "Building the program into an `.exe` (PyInstaller), support for a `modele/` folder with a Whisper model that needs no download." },
        { v: "3.0", text: "Choice of assistant voice: system voices (SAPI5) and neural online voices (Edge)." },
      ],
    },
    {
      group: "2.x",
      versions: [
        { v: "2.9", text: "Button in the overlay that stops the assistant (back to the start screen) and the first version of voice selection." },
        { v: "2.8", text: "Custom GIF animation in the overlay, chosen in the panel." },
        { v: "2.7", text: "“Commands” screen listing all commands." },
        { v: "2.6", text: "Advanced settings (thresholds, Whisper accuracy, microphone sensitivity)." },
        { v: "2.5", text: "Your own apps launched with a voice command." },
        { v: "2.4", text: "More stable start screen (the model loads in the background without freezing the window)." },
        { v: "2.1 – 2.3", text: "Settings on the start screen (mode, model, device, wake word, overlay corner, animation) saved in `ustawienia.json`." },
        { v: "2.0", text: "Start screen with a GUI." },
      ],
    },
    {
      group: "1.x",
      versions: [
        { v: "1.8", text: "Recognition with the Whisper model." },
        { v: "1.7", text: "Message overlay." },
        { v: "1.6", text: "Switching between online and offline modes." },
        { v: "1.5", text: "More features: volume, media and more." },
        { v: "1.4", text: "Offline recognition with Vosk." },
        { v: "1.3", text: "Spoken replies." },
        { v: "1.2", text: "Wake word “computer”." },
        { v: "1.1", text: "First commands and phrase matching." },
        { v: "1.0", text: "Recognizing “hello” via Google." },
      ],
    },
  ],
};
