/*
 * ===============================================================
 *  SITE CONFIGURATION — data shared by all languages
 * ===============================================================
 *  This file holds links, sizes and checksums. All texts shown on
 *  the page live in the language files in "lang/" (en, pl, fr, de).
 *  index.html does not need to be edited.
 *
 *  Download links ".../releases/latest/download/NAME" always point to
 *  the file in the newest GitHub release. For a new version, publish a
 *  release with files of the same names, then update "version" here
 *  and the "size" / "sha256" of each file.
 *
 *  A field set to an empty string "" is hidden on the page.
 * ===============================================================
 */
window.SITE_CONFIG = {
  version: "4.4",
  releaseDate: "",        // e.g. "2026-12-04" — empty = date not shown
  author: "BobakiGora",
  repoUrl: "https://github.com/BobakiGora/VoiceAssistant",          // empty = hidden
  issuesUrl: "https://github.com/BobakiGora/VoiceAssistant/issues",  // bug reports and ideas; empty = hidden
  contactEmail: "",       // e.g. "contact@example.com" — empty = hidden

  // Languages offered in the switcher. The first one is the fallback
  // when the visitor's browser language is not on the list.
  languages: ["en", "pl", "fr", "de"],

  // Downloads. Titles and descriptions are in the language files (by "id").
  //   file      — download URL; empty = card shown as "coming soon"
  //   size      — optional, e.g. "137 MB"
  //   sha256    — optional checksum shown under the button
  //   fallback  — id of the version to recommend while this one has no file
  //   extras    — additional files under the main button:
  //               { id, file, size, sha256, enabled }
  //               enabled: false = button visible but disabled (file not uploaded yet)
  downloads: [
    {
      id: "win-x64",
      os: "windows",
      file: "https://github.com/BobakiGora/VoiceAssistant/releases/latest/download/VoiceAssistant-win-x64.exe",
      size: "1.0 GB",
      sha256: "a957cf0789aff191c33d45d9db81e255cd08c2c7934cf13b33e14fc9c70549e7",
    },
    {
      id: "win-arm64",
      os: "windows",
      file: "https://github.com/BobakiGora/VoiceAssistant/releases/latest/download/VoiceAssistant-win-x64.exe", // same file as Windows x64
      size: "1.0 GB",
      sha256: "a957cf0789aff191c33d45d9db81e255cd08c2c7934cf13b33e14fc9c70549e7",
    },
    {
      id: "win-portable",
      os: "windows",
      file: "https://github.com/BobakiGora/VoiceAssistant/releases/latest/download/VoiceAssistant.zip",
      size: "137 MB",
      sha256: "eb13bbabfaaa0454d6ed449921b9414c17cf648c2ac8cedc1f099214edfbf3f6",
      extras: [
        {
          id: "nvidia",
          file: "https://github.com/BobakiGora/VoiceAssistant/releases/latest/download/nvidia.7z",
          size: "881 MB",
          sha256: "f62ad2c6fb45bbb2a78f094d719e07ace60984907c4fb1d92ef5f39da0e6ec36",
          enabled: true, // false = button shown but disabled (file not uploaded yet)
        },
      ],
    },
    {
      id: "macos",
      os: "macos",
      file: "",
      size: "",
      sha256: "",
    },
    {
      id: "linux",
      os: "linux",
      file: "https://github.com/BobakiGora/VoiceAssistant/releases/latest/download/VoiceAssistant-x86_64.AppImage",
      size: "149 MB",
      sha256: "0565388deaf784919716cb5554e338820459cb665db1b47fe8f8bc9a98228953",
    },
  ],

  // Documentation files. "files" maps a language to a file; "*" is used
  // for every language without its own file. Languages that fall back to
  // another language's file get a "(in English)" style note from the language file.
  docs: [
    { id: "readme",   files: { en: "docs/en/README.md",   pl: "docs/pl/README.md" } },
    { id: "commands", files: { en: "docs/en/COMMANDS.md", pl: "docs/pl/COMMANDS.md" } },
    { id: "license",  files: { "*": "docs/LICENSE.txt" } },
  ],
  docsFallbackLanguage: "en",
  // Which doc the "full list of commands" link under the examples points to (empty = no link)
  commandsDoc: "commands",
};
