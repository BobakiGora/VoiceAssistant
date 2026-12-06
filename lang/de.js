/* German texts. Keep the same keys in every language file.
 * The program itself is available in English and Polish, so the example
 * commands below are the English ones. */
window.SITE_LANG = window.SITE_LANG || {};
window.SITE_LANG.de = {
  label: "Deutsch",
  short: "DE",
  locale: "de-DE",

  app: {
    name: "VoiceAssistant",
    tagline: "Steuere deinen Computer mit der Stimme. Sag „computer, mute“ oder „computer, open browser“ – den Rest erledigt der Assistent.",
    description:
      "Ein befehlsgesteuerter Sprachassistent für Windows und Linux. Sag das Aktivierungswort (standardmäßig „computer“) und einen Befehl. " +
      "Die Spracherkennung läuft standardmäßig lokal (Whisper-Modell), es verlässt also nichts deinen Computer. " +
      "Optional lässt sich eine genauere Erkennung über Google einschalten. Die Oberfläche des Programms gibt es auf Englisch und Polnisch.",
  },

  ui: {
    pageTitle: "{name} — Download",
    language: "Sprache",
    nav: { download: "Download", about: "Über", commands: "Befehle", requirements: "Voraussetzungen", changes: "Änderungen" },
    version: "Version {v}",
    primaryDefault: "Herunterladen",
    primaryDefaultSub: "Wähle unten eine Version",
    primaryFor: "Herunterladen für {title}",
    primarySub: "Version {v} · {file}",
    primarySoonSub: "Versionen für andere Systeme ansehen",
    allVersions: "Alle Versionen",
    downloadTitle: "Herunterladen",
    downloadLead: "Wähle die Version für dein System. Die erkannte Plattform ist hervorgehoben.",
    recommended: "Für dich empfohlen",
    download: "Herunterladen",
    soon: "Demnächst",
    notAvailable: "Datei noch nicht verfügbar",
    size: "Größe",
    aboutTitle: "Über das Projekt",
    author: "Autor",
    license: "Lizenz",
    licenseValue: "Freeware",
    currentVersion: "Aktuelle Version",
    source: "GitHub",
    repository: "Repository",
    issuesLabel: "Fehler und Ideen",
    issues: "Auf GitHub Issues melden",
    reportBug: "Fehler melden",
    docsTitle: "Dokumentation",
    commandsTitle: "Beispielbefehle",
    commandsMore: "Vollständige Liste mit über 40 Befehlen: {link}",
    commandsMoreLink: "{file} herunterladen",
    requirementsTitle: "Systemvoraussetzungen",
    changesTitle: "Änderungsprotokoll",
    olderVersions: "Ältere Versionen ({list})",
    contact: "Kontakt",
    docLanguageNote: "auf Englisch",
  },

  downloads: {
    "win-x64": {
      title: "Windows x64",
      subtitle: "Installationsprogramm für Intel-/AMD-Prozessoren (64 Bit). Enthält die NVIDIA-Bibliotheken (CUDA), die die Erkennung auf der Grafikkarte beschleunigen.",
    },
    "win-arm64": {
      title: "Windows ARM64",
      subtitle: "Für ARM-Prozessoren (z. B. Snapdragon X). Dasselbe Installationsprogramm wie x64 – es läuft über die in Windows 11 eingebaute Emulation.",
    },
    "win-portable": {
      title: "Windows Portable",
      subtitle: "ZIP-Archiv – ohne Installation, aus jedem Ordner startbar. Enthält keine NVIDIA-Bibliotheken – wenn du eine NVIDIA-Karte hast, lade sie separat herunter.",
    },
    macos: { title: "macOS", subtitle: "Erscheint demnächst..." },
    linux: { title: "Linux", subtitle: "AppImage für x86_64-Systeme (X11 und Wayland)" },
  },
  extras: {
    nvidia: {
      label: "NVIDIA-Bibliotheken",
      note: "Optional – nur für NVIDIA-Karten (CUDA). Entpacke das Archiv in den Programmordner.",
    },
  },
  downloadsNote:
    "Dein Computer hat einen ARM-Prozessor? Die Windows-x64-Versionen laufen auch auf ARM64 – Windows 11 führt sie über die eingebaute Emulation aus. " +
    "Beim ersten Start lädt das Programm das Spracherkennungsmodell herunter (das Modell „small“ hat etwa 0,5 GB), danach funktioniert es offline.",

  features: [
    { icon: "🔒", title: "Funktioniert offline", text: "Spracherkennung mit einem lokalen Whisper-Modell. Aufnahmen verlassen nie deinen Computer." },
    { icon: "🌐", title: "Online-Modus", text: "Optional genauere Erkennung über Google, mit dem lokalen Modell als Reserve." },
    { icon: "🗣️", title: "Über 40 Befehle", text: "Fenster, Lautstärke, Medien, Bildschirmfotos, Timer, Browser (auch privat) und mehr." },
    { icon: "✍️", title: "Diktieren", text: "Schreibt gesprochenen Text ins aktive Fenster, mit Satzzeichen und Großbuchstaben am Satzanfang." },
    { icon: "🚀", title: "Eigene Programme", text: "Füge ein beliebiges installiertes Programm hinzu und starte es per Sprachbefehl." },
    { icon: "⌨️", title: "Eigene Tastenkürzel", text: "Weise einem Befehl ein Tastenkürzel zu, z. B. „close tab“ → Strg+W." },
    { icon: "🎙️", title: "Aktivierungswort", text: "„computer“, „assistant“, „jarvis“, „alfred“ oder ein eigenes Wort." },
    { icon: "🔊", title: "Stimme des Assistenten", text: "Systemstimmen oder neuronale Online-Stimmen (Edge)." },
    { icon: "🪟", title: "Animiertes Fenster", text: "Ein transparentes Fenster in der Bildschirmecke zeigt, was der Assistent gehört hat und was er gerade tut." },
    { icon: "🌍", title: "Englisch und Polnisch", text: "Weitere Sprachen lassen sich per automatischer Übersetzung hinzufügen." },
  ],

  wakeWord: "computer",
  commandsIntro:
    "Das Programm versteht Englisch und Polnisch; die Beispiele unten sind auf Englisch. " +
    "Sag das Aktivierungswort und den Befehl in einem Satz – oder nur „computer“, warte auf „Listening“ und sag dann den Befehl. " +
    "Befehle müssen nicht wortgenau sein: Das Programm erkennt ähnliche Formulierungen.",
  commands: [
    { group: "Programme und Fenster", items: ["open browser", "open incognito window", "show desktop", "snap window left", "maximize window"] },
    { group: "Ton und Musik", items: ["mute", "volume up", "set volume to 50", "pause", "next track"] },
    { group: "Werkzeuge", items: ["search the web", "take a screenshot", "set timer for 5 minutes", "what time is it", "cancel timer"] },
    {
      group: "Diktieren",
      items: ["dictate", "start dictation"],
      note: "Beim Diktieren sag „period“, „comma“, „new paragraph“, „undo“ und zum Schluss „stop dictation“.",
    },
  ],

  docs: {
    readme: { title: "README.md", text: "Programmbeschreibung: Funktionen, Voraussetzungen, erste Schritte, Befehlszeilenoptionen und Datenschutz." },
    commands: { title: "COMMANDS.md", text: "Vollständige Befehlsliste mit Beschreibungen, Diktierregeln, eigenen Programmen und Tastenkürzeln." },
    license: { title: "LICENSE.txt", text: "Freeware-Lizenz (PL / EN): Das Programm ist kostenlos, auch für die gewerbliche Nutzung; der Quellcode ist nicht verfügbar." },
  },

  requirements: [
    { os: "Windows", text: "Windows 10 oder 11, 64 Bit (ARM64 über die x64-Emulation in Windows 11)" },
    { os: "Linux", text: "x86_64, X11 oder Wayland (unter Wayland brauchen manche Befehle ydotool). Online-Stimmen brauchen einen Player: mpv, ffplay, mpg123 oder VLC – ohne ihn spricht der Assistent mit der Systemstimme." },
    { os: "macOS", text: "Erscheint demnächst..." },
    { os: "Mikrofon", text: "Erforderlich" },
    { os: "Internet", text: "Nur für den ersten Download des Modells sowie für den Online-Modus, das Diktieren und die Edge-Stimmen" },
    { os: "Grafikkarte", text: "Optional NVIDIA (CUDA 12) – beschleunigt die Erkennung" },
  ],

  changelogIntro:
    "Nur die wichtigsten Änderungen. Die Nummerierung beginnt bei Version 2.2 (der ersten mit Einstellungen), und jede Programmänderung erhöht die Version um 0,1.",
  changelogOpen: 1,
  changelog: [
    {
      group: "4.x",
      versions: [
        { v: "4.4", text: "Unter Linux spielt ein externes Programm (mpv, ffplay, mpg123 oder VLC) die Online-Stimmen ab; ohne eines davon spricht der Assistent mit der Systemstimme. Neue Meldung, wenn kein Player gefunden wird (PL und EN). Kleineres Paket, da das Programm FFmpeg nicht mehr enthält." },
        { v: "4.3", text: "Linux-Version (AppImage). Funktioniert unter X11 und Wayland (Tasten, Zwischenablage, Lautstärke, Medien, Fenster, Bildschirmfotos, Stimmen über espeak-ng / Speech Dispatcher, Programme aus `.desktop`-Einträgen), optional mit NVIDIA-Karte. Windows funktioniert wie bisher." },
        { v: "4.2", text: "Liegt das Programm in einem Ordner ohne Schreibrechte (z. B. `Program Files`), landen seine Daten in `%APPDATA%\\AsystentGlosowy`. Das ermöglicht das Windows-Installationsprogramm." },
        { v: "4.1", text: "Weitere Sprachen als Dateien `jezyk_<code>.json` neben dem Programm, die automatisch erkannt und der Liste im Einstellungsfenster hinzugefügt werden." },
        { v: "4.0", text: "Englische Sprache (Oberfläche, Befehle, Diktieren, Stimmen) und Sprachauswahl im Einstellungsfenster." },
      ],
    },
    {
      group: "3.x",
      versions: [
        { v: "3.9", text: "Mikrofontest in den erweiterten Einstellungen (Lautstärkebalken mit der Schwelle für die Spracherkennung)." },
        { v: "3.8", text: "Diktieren (`dictate`): fortlaufende Eingabe von gesprochenem Text, Satzzeichen, `undo`, `stop dictation`; immer online. Verbesserte Eingabe polnischer Zeichen (über die Zwischenablage)." },
        { v: "3.6", text: "Befehl `open incognito window`. Der Browser wird anhand des Systemstandards gewählt (Fehlerbehebung: Chrome öffnete sich im normalen Modus)." },
        { v: "3.4", text: "Eigene Tastenkürzel, die Sprachbefehlen zugewiesen werden." },
        { v: "3.3", text: "Befehlsformulierungen manuell in `ustawienia.json` ändern, eingebauter Minecraft-Start entfernt (Nutzer fügen ihn selbst als eigenes Programm hinzu), versteckte Überraschung auf dem Startbildschirm." },
        { v: "3.2", text: "Befehle `what time is it`, `what is todays date`, `how is the weather`, Korrekturen der Online-Erkennung (FLAC)." },
        { v: "3.1", text: "Erstellen des Programms als `.exe` (PyInstaller), Unterstützung eines Ordners `modele/` mit einem Whisper-Modell ohne Download." },
        { v: "3.0", text: "Wählbare Stimme des Assistenten: Systemstimmen (SAPI5) und neuronale Online-Stimmen (Edge)." },
      ],
    },
    {
      group: "2.x",
      versions: [
        { v: "2.9", text: "Schaltfläche im Fenster zum Anhalten des Assistenten (zurück zum Startbildschirm) und erste Version der Stimmauswahl." },
        { v: "2.8", text: "Eigene GIF-Animation im Fenster, im Einstellungsfenster wählbar." },
        { v: "2.7", text: "Bildschirm „Befehle“ mit der Liste aller Befehle." },
        { v: "2.6", text: "Erweiterte Einstellungen (Schwellenwerte, Whisper-Genauigkeit, Mikrofonempfindlichkeit)." },
        { v: "2.5", text: "Eigene Programme, die per Sprachbefehl gestartet werden." },
        { v: "2.4", text: "Stabilerer Startbildschirm (das Modell lädt im Hintergrund, ohne das Fenster einzufrieren)." },
        { v: "2.1 – 2.3", text: "Einstellungen auf dem Startbildschirm (Modus, Modell, Gerät, Aktivierungswort, Fensterecke, Animation), gespeichert in `ustawienia.json`." },
        { v: "2.0", text: "Startbildschirm mit grafischer Oberfläche." },
      ],
    },
    {
      group: "1.x",
      versions: [
        { v: "1.8", text: "Erkennung mit dem Whisper-Modell." },
        { v: "1.7", text: "Meldungsfenster." },
        { v: "1.6", text: "Umschalten zwischen Online- und Offline-Modus." },
        { v: "1.5", text: "Mehr Funktionen: Lautstärke, Medien usw." },
        { v: "1.4", text: "Offline-Erkennung mit Vosk." },
        { v: "1.3", text: "Gesprochene Antworten." },
        { v: "1.2", text: "Aktivierungswort „computer“." },
        { v: "1.1", text: "Erste Befehle und Abgleich ähnlicher Formulierungen." },
        { v: "1.0", text: "Erkennung von „hello“ über Google." },
      ],
    },
  ],
};
