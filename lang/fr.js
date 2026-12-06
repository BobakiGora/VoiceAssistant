/* French texts. Keep the same keys in every language file.
 * The program itself is available in English and Polish, so the example
 * commands below are the English ones. */
window.SITE_LANG = window.SITE_LANG || {};
window.SITE_LANG.fr = {
  label: "Français",
  short: "FR",
  locale: "fr-FR",

  app: {
    name: "VoiceAssistant",
    tagline: "Contrôlez votre ordinateur à la voix. Dites « computer, mute » ou « computer, open browser » et l’assistant s’occupe du reste.",
    description:
      "Un assistant vocal à commandes pour Windows et Linux. Prononcez le mot d’activation (« computer » par défaut) suivi d’une commande. " +
      "Par défaut, la reconnaissance vocale fonctionne en local (modèle Whisper) : rien ne quitte votre ordinateur. " +
      "Vous pouvez aussi activer une reconnaissance plus précise via Google. L’interface du programme est disponible en anglais et en polonais.",
  },

  ui: {
    pageTitle: "{name} — téléchargement",
    language: "Langue",
    nav: { download: "Télécharger", about: "À propos", commands: "Commandes", requirements: "Configuration", changes: "Nouveautés" },
    version: "Version {v}",
    primaryDefault: "Télécharger",
    primaryDefaultSub: "Choisissez une version ci-dessous",
    primaryFor: "Télécharger pour {title}",
    primarySub: "Version {v} · {file}",
    primarySoonSub: "Voir les versions pour les autres systèmes",
    allVersions: "Toutes les versions",
    downloadTitle: "Télécharger",
    downloadLead: "Choisissez la version adaptée à votre système. La plateforme détectée est mise en évidence.",
    recommended: "Recommandé pour vous",
    download: "Télécharger",
    soon: "Bientôt",
    notAvailable: "Fichier pas encore disponible",
    size: "Taille",
    aboutTitle: "À propos",
    author: "Auteur",
    license: "Licence",
    licenseValue: "Freeware (gratuiciel)",
    currentVersion: "Version actuelle",
    source: "GitHub",
    repository: "Dépôt",
    issuesLabel: "Bugs et idées",
    issues: "Signaler sur GitHub Issues",
    reportBug: "Signaler un bug",
    docsTitle: "Documentation",
    commandsTitle: "Exemples de commandes",
    commandsMore: "Liste complète de plus de 40 commandes : {link}",
    commandsMoreLink: "télécharger {file}",
    requirementsTitle: "Configuration requise",
    changesTitle: "Historique des versions",
    olderVersions: "Versions précédentes ({list})",
    contact: "Contact",
    docLanguageNote: "en anglais",
  },

  downloads: {
    "win-x64": {
      title: "Windows x64",
      subtitle: "Programme d’installation pour processeurs Intel / AMD (64 bits). Inclut les bibliothèques NVIDIA (CUDA) pour accélérer la reconnaissance sur la carte graphique.",
    },
    "win-arm64": {
      title: "Windows ARM64",
      subtitle: "Pour processeurs ARM (p. ex. Snapdragon X). Le même programme d’installation que x64 — il fonctionne grâce à l’émulation intégrée à Windows 11.",
    },
    "win-portable": {
      title: "Windows Portable",
      subtitle: "Archive ZIP — sans installation, à lancer depuis n’importe quel dossier. N’inclut pas les bibliothèques NVIDIA : si vous avez une carte NVIDIA, téléchargez-les séparément.",
    },
    macos: { title: "macOS", subtitle: "Bientôt disponible..." },
    linux: { title: "Linux", subtitle: "AppImage pour systèmes x86_64 (X11 et Wayland)" },
  },
  extras: {
    nvidia: {
      label: "Bibliothèques NVIDIA",
      note: "Facultatif — uniquement pour les cartes NVIDIA (CUDA). Décompressez l’archive dans le dossier du programme.",
    },
  },
  downloadsNote:
    "Votre ordinateur a un processeur ARM ? Les versions Windows x64 fonctionnent aussi sur ARM64 : Windows 11 les exécute grâce à son émulation intégrée. " +
    "Au premier lancement, le programme télécharge le modèle de reconnaissance vocale (le modèle « small » fait environ 0,5 Go) ; ensuite, il fonctionne hors ligne.",

  features: [
    { icon: "🔒", title: "Fonctionne hors ligne", text: "Reconnaissance vocale avec un modèle Whisper local. Les enregistrements ne quittent jamais votre ordinateur." },
    { icon: "🌐", title: "Mode en ligne", text: "En option, une reconnaissance plus précise via Google, avec le modèle local en secours." },
    { icon: "🗣️", title: "Plus de 40 commandes", text: "Fenêtres, volume, multimédia, captures d’écran, minuteurs, navigateur (navigation privée incluse) et plus encore." },
    { icon: "✍️", title: "Dictée", text: "Saisit le texte dicté dans la fenêtre active, avec la ponctuation et une majuscule en début de phrase." },
    { icon: "🚀", title: "Vos applications", text: "Ajoutez n’importe quel programme installé et lancez-le par une commande vocale." },
    { icon: "⌨️", title: "Vos raccourcis", text: "Associez une commande à un raccourci clavier, p. ex. « close tab » → Ctrl+W." },
    { icon: "🎙️", title: "Mot d’activation", text: "« computer », « assistant », « jarvis », « alfred » ou le mot de votre choix." },
    { icon: "🔊", title: "Voix de l’assistant", text: "Voix du système ou voix neuronales en ligne (Edge)." },
    { icon: "🪟", title: "Fenêtre animée", text: "Une petite fenêtre transparente dans un coin de l’écran montre ce que l’assistant a entendu et ce qu’il fait." },
    { icon: "🌍", title: "Anglais et polonais", text: "D’autres langues peuvent être ajoutées par traduction automatique." },
  ],

  wakeWord: "computer",
  commandsIntro:
    "Le programme comprend l’anglais et le polonais ; les exemples ci-dessous sont en anglais. " +
    "Dites le mot d’activation et la commande d’une traite, ou dites simplement « computer », attendez « Listening » puis donnez la commande. " +
    "Inutile de prononcer la commande mot pour mot : le programme reconnaît les phrases proches.",
  commands: [
    { group: "Programmes et fenêtres", items: ["open browser", "open incognito window", "show desktop", "snap window left", "maximize window"] },
    { group: "Son et musique", items: ["mute", "volume up", "set volume to 50", "pause", "next track"] },
    { group: "Outils", items: ["search the web", "take a screenshot", "set timer for 5 minutes", "what time is it", "cancel timer"] },
    {
      group: "Dictée",
      items: ["dictate", "start dictation"],
      note: "Pendant la dictée, dites « period », « comma », « new paragraph », « undo », puis « stop dictation » pour terminer.",
    },
  ],

  docs: {
    readme: { title: "README.md", text: "Présentation du programme : fonctionnalités, configuration requise, prise en main, options en ligne de commande et confidentialité." },
    commands: { title: "COMMANDS.md", text: "Liste complète des commandes avec descriptions, règles de dictée, applications et raccourcis personnalisés." },
    license: { title: "LICENSE.txt", text: "Licence freeware (PL / EN) : le programme est gratuit, y compris pour un usage commercial ; le code source n’est pas fourni." },
  },

  requirements: [
    { os: "Windows", text: "Windows 10 ou 11, 64 bits (ARM64 via l’émulation x64 de Windows 11)" },
    { os: "Linux", text: "x86_64, X11 ou Wayland (sous Wayland, certaines commandes nécessitent ydotool). Les voix en ligne nécessitent un lecteur : mpv, ffplay, mpg123 ou VLC ; sans lecteur, l’assistant utilise la voix du système." },
    { os: "macOS", text: "Bientôt disponible..." },
    { os: "Microphone", text: "Obligatoire" },
    { os: "Internet", text: "Uniquement pour le premier téléchargement du modèle, ainsi que pour le mode en ligne, la dictée et les voix Edge" },
    { os: "Carte graphique", text: "NVIDIA en option (CUDA 12) — accélère la reconnaissance" },
  ],

  changelogIntro:
    "Uniquement les changements les plus importants. La numérotation commence à la version 2.2 (la première avec des réglages), et chaque modification du programme augmente la version de 0,1.",
  changelogOpen: 1,
  changelog: [
    {
      group: "4.x",
      versions: [
        { v: "4.4", text: "Sous Linux, les voix en ligne sont lues par un programme externe (mpv, ffplay, mpg123 ou VLC) ; sans aucun d’eux, l’assistant parle avec la voix du système. Nouveau message en l’absence de lecteur (PL et EN). Paquet plus léger : le programme n’inclut plus FFmpeg." },
        { v: "4.3", text: "Version Linux (AppImage). Fonctionne sous X11 et Wayland (touches, presse-papiers, volume, multimédia, fenêtres, captures d’écran, voix espeak-ng / Speech Dispatcher, applications des entrées `.desktop`), carte NVIDIA en option. Windows fonctionne comme avant." },
        { v: "4.2", text: "Quand le programme se trouve dans un dossier sans droit d’écriture (p. ex. `Program Files`), ses données vont dans `%APPDATA%\\AsystentGlosowy`. Cela rend possible le programme d’installation Windows." },
        { v: "4.1", text: "Nouvelles langues sous forme de fichiers `jezyk_<code>.json` à côté du programme, détectés automatiquement et ajoutés à la liste du panneau." },
        { v: "4.0", text: "Langue anglaise (interface, commandes, dictée, voix) et choix de la langue dans le panneau." },
      ],
    },
    {
      group: "3.x",
      versions: [
        { v: "3.9", text: "Test du microphone dans les réglages avancés (barre de volume avec le seuil de détection de la parole)." },
        { v: "3.8", text: "Dictée (`dictate`) : saisie continue du texte dicté, ponctuation, `undo`, `stop dictation` ; toujours en ligne. Meilleure saisie des caractères polonais (via le presse-papiers)." },
        { v: "3.6", text: "Commande `open incognito window`. Le navigateur est choisi d’après celui par défaut du système (correctif : Chrome s’ouvrait en mode normal)." },
        { v: "3.4", text: "Raccourcis clavier personnalisés associés aux commandes vocales." },
        { v: "3.3", text: "Modification manuelle des phrases de commande dans `ustawienia.json`, suppression du lancement intégré de Minecraft (l’utilisateur l’ajoute lui-même comme application), surprise cachée sur l’écran de démarrage." },
        { v: "3.2", text: "Commandes `what time is it`, `what is todays date`, `how is the weather`, corrections de la reconnaissance en ligne (FLAC)." },
        { v: "3.1", text: "Compilation du programme en `.exe` (PyInstaller), prise en charge d’un dossier `modele/` contenant un modèle Whisper sans téléchargement." },
        { v: "3.0", text: "Choix de la voix de l’assistant : voix du système (SAPI5) et voix neuronales en ligne (Edge)." },
      ],
    },
    {
      group: "2.x",
      versions: [
        { v: "2.9", text: "Bouton d’arrêt de l’assistant dans la fenêtre (retour à l’écran de démarrage) et première version du choix de la voix." },
        { v: "2.8", text: "Animation GIF personnalisée dans la fenêtre, choisie dans le panneau." },
        { v: "2.7", text: "Écran « Commandes » listant toutes les commandes." },
        { v: "2.6", text: "Réglages avancés (seuils, précision de Whisper, sensibilité du microphone)." },
        { v: "2.5", text: "Applications personnalisées lancées par commande vocale." },
        { v: "2.4", text: "Écran de démarrage plus stable (le modèle se charge en arrière-plan sans bloquer la fenêtre)." },
        { v: "2.1 – 2.3", text: "Réglages sur l’écran de démarrage (mode, modèle, périphérique, mot d’activation, coin de la fenêtre, animation) enregistrés dans `ustawienia.json`." },
        { v: "2.0", text: "Écran de démarrage avec interface graphique." },
      ],
    },
    {
      group: "1.x",
      versions: [
        { v: "1.8", text: "Reconnaissance avec le modèle Whisper." },
        { v: "1.7", text: "Fenêtre de messages." },
        { v: "1.6", text: "Basculement entre les modes en ligne et hors ligne." },
        { v: "1.5", text: "Plus de fonctions : volume, multimédia, etc." },
        { v: "1.4", text: "Reconnaissance hors ligne avec Vosk." },
        { v: "1.3", text: "Réponses vocales." },
        { v: "1.2", text: "Mot d’activation « computer »." },
        { v: "1.1", text: "Premières commandes et correspondance des phrases." },
        { v: "1.0", text: "Reconnaissance de « hello » via Google." },
      ],
    },
  ],
};
