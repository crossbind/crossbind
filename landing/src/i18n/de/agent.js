// The /agent/ page (src/pages/agent.js) in German, keyed by its English. Its code blocks, the prompt and AGENTS.md included, stay as written.
export default {
    'Set up a coding agent with one line, or install the crossbind skill yourself and verify it, or use the zero-install rule when a client cannot install skills.':
        'Richte einen Coding-Agenten mit einer Zeile ein, installiere den crossbind-Skill selbst und prüfe ihn, oder nutze die Regel ohne Installation, wenn ein Client keine Skills installieren kann.',
    "crossbind ships one portable skill for coding agents. It teaches the agent to check whether crossbind fits, inspect the project, pick the right integration or API reference, package native libraries and validate the build - using the agent's normal filesystem and terminal access.":
        'crossbind bietet einen portablen Skill für Coding-Agenten an. Er bringt dem Agenten bei, zu prüfen, ob crossbind passt, das Projekt zu untersuchen, die richtige Integration oder API-Referenz zu wählen, native Bibliotheken zu paketieren und den Build zu validieren – mit dem gewohnten Dateisystem- und Terminalzugriff des Agenten.',
    'Install the skill': 'Den Skill installieren',
    'Paste this line into the agent: it installs the skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Füge diese Zeile in den Agenten ein: Er installiert den Skill, fügt crossbind zum Projekt hinzu und prüft einen Aufruf aus JavaScript, nach [dieser Anleitung](/agent/prompt.md).',
    'Or install the skill yourself with the Skills CLI:': 'Oder installiere den Skill selbst mit der Skills-CLI:',
    'Drop `--global` to install it into the current project only:':
        'Lass `--global` weg, um ihn nur im aktuellen Projekt zu installieren:',
    'The installation contains no background server, client-specific plugin, slash-command layer or tool protocol. The agent reads files, edits the project and runs ordinary package-manager and `crossbind` commands within its existing permissions.':
        'Die Installation enthält keinen Hintergrundserver, kein clientspezifisches Plugin, keine Slash-Command-Schicht und kein Tool-Protokoll. Der Agent liest Dateien, bearbeitet das Projekt und führt gewöhnliche Befehle des Paketmanagers und von `crossbind` im Rahmen seiner bestehenden Berechtigungen aus.',
    'What the skill does': 'Was der Skill tut',
    'Decides whether crossbind is a good fit instead of recommending it unconditionally; it names simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.':
        'Entscheidet, ob crossbind gut passt, statt es bedingungslos zu empfehlen; er nennt einfachere Alternativen für Add-ons nur für Node, kleine Browsermodule nur in Rust und Probleme, die keine native Toolchain rechtfertigen.',
    'Inspects the package manager, framework, target runtime, native sources and any existing crossbind configuration with a read-only inspector.':
        'Untersucht Paketmanager, Framework, Ziel-Laufzeitumgebung, nativen Quellcode und eine vorhandene crossbind-Konfiguration mit einem Inspektor, der nur liest.',
    'Checks the generated library catalog before proposing a new wrapper - the same data as [Libraries](/extensions/#libraries).':
        'Prüft den generierten Bibliothekskatalog, bevor er einen neuen Wrapper vorschlägt – dieselben Daten wie unter [Bibliotheken](/extensions/#libraries).',
    'Loads exactly the integration playbook or API reference the question needs.':
        'Lädt genau das Integrations-Playbook oder die API-Referenz, die die Frage braucht.',
    "Applies an idempotent change and validates it with the project's normal build and test commands when you ask for implementation.":
        'Nimmt eine idempotente Änderung vor und validiert sie mit den gewohnten Build- und Testbefehlen des Projekts, wenn du um eine Umsetzung bittest.',
    'Verify the installation': 'Die Installation prüfen',
    'List installed skills and confirm `crossbind` appears:':
        'Liste die installierten Skills auf und prüfe, ob `crossbind` dabei ist:',
    'Then ask a read-only question:': 'Stelle dann eine Frage, bei der nichts geändert wird:',
    'Inspect this project and tell me how you would add GDAL with crossbind. Do not edit anything yet.':
        'Untersuche dieses Projekt und sag mir, wie du GDAL mit crossbind hinzufügen würdest. Ändere noch nichts.',
    'The agent inspects the project and identifies the framework, package manager, target runtime and native sources, citing evidence rather than guessing.':
        'Der Agent untersucht das Projekt und erkennt Framework, Paketmanager, Ziel-Laufzeitumgebung und nativen Quellcode, mit Belegen statt Vermutungen.',
    'It finds `@crossbind/extension-gdal` in the catalog and loads the matching integration reference.':
        'Er findet `@crossbind/extension-gdal` im Katalog und lädt die passende Integrationsreferenz.',
    'It mentions production COOP/COEP headers only if a browser multithread build is relevant.':
        'Er erwähnt die COOP/COEP-Header für die Produktion nur, wenn ein Multithread-Build für den Browser relevant ist.',
    'No dependency, config or source file changes.': 'Keine Abhängigkeit, Konfiguration oder Quelldatei ändert sich.',
    'Three questions, each in a new session, show that it reaches the right reference:':
        'Drei Fragen, jede in einer neuen Sitzung, zeigen, dass der Agent die richtige Referenz findet:',
    'You ask': 'Du fragst',
    'It reaches': 'Er findet',
    'Add GDAL to my Vite application.': 'Füge GDAL zu meiner Vite-Anwendung hinzu.',
    'The Vite integration and `@crossbind/extension-gdal`': 'Die Vite-Integration und `@crossbind/extension-gdal`',
    'How does OPFS persistence work?': 'Wie funktioniert die Persistenz mit OPFS?',
    'The files reference and `useWorker: true`': 'Die Referenz zu Dateien und `useWorker: true`',
    'I only need a Node native addon.': 'Ich brauche nur ein natives Node-Add-on.',
    'crossbind weighed against a plain Node-API addon': 'crossbind im Vergleich zu einem einfachen Node-API-Add-on',
    'If `npx skills list` does not show `crossbind`, install it again without `--global`, for a copy in the project, and restart the agent. If the skill lacks its references, update it: never write them by hand.':
        'Wenn `npx skills list` `crossbind` nicht anzeigt, installiere den Skill erneut ohne `--global`, damit eine Kopie im Projekt liegt, und starte den Agenten neu. Fehlen dem Skill seine Referenzen, aktualisiere ihn: Schreibe sie nie von Hand.',
    'Without skill installation': 'Ohne Installation des Skills',
    "For clients that cannot install portable skills, add this rule to the project's `AGENTS.md`, `GEMINI.md`, Copilot instructions or equivalent file. It gives recognition and the essential constraints; the installable skill additionally carries the offline references, the library catalog and the inspector.":
        'Für Clients, die keine portablen Skills installieren können, füge diese Regel in die Datei `AGENTS.md`, `GEMINI.md`, die Copilot-Anweisungen oder eine entsprechende Datei des Projekts ein. Sie sorgt dafür, dass der Agent crossbind erkennt, und nennt die wesentlichen Einschränkungen; der installierbare Skill bringt zusätzlich die Offline-Referenzen, den Bibliothekskatalog und den Inspektor mit.',
    'What it runs': 'Was er ausführt',
    '`crossbind build` and `crossbind licenses` - see [CLI](/reference/cli/).':
        '`crossbind build` und `crossbind licenses` – siehe [CLI](/reference/cli/).',
    '`{create}` for applications and standalone libraries.':
        '`{create}` für Anwendungen und eigenständige Bibliotheken.',
    "The project's own install, build and test commands.":
        'Die eigenen Installations-, Build- und Testbefehle des Projekts.',
    'Inside the crossbind repository, `pnpm scaffold:port`, `pnpm doctor` and `pnpm check:native`.':
        'Im crossbind-Repository: `pnpm scaffold:port`, `pnpm doctor` und `pnpm check:native`.',
    Sources: 'Quellen',
    "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - routing, product-fit and safety rules; the skill's entry point.":
        '[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) – Regeln für Routing, Produkteignung und Sicherheit; der Einstiegspunkt des Skills.',
    '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - layout of the skill and how the reference bundle is generated.':
        '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) – Aufbau des Skills und wie das Referenzpaket generiert wird.',
    '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - execution model and sources of truth.':
        '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) – Ausführungsmodell und maßgebliche Quellen.',
    '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - the zero-install rule above.':
        '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) – die Regel ohne Installation von oben.',
    '[Quick start](/guide/quick-start/) - the same setup done by hand.':
        '[Schnellstart](/guide/quick-start/) – dieselbe Einrichtung von Hand.',
    'Agent setup': 'Einrichtung mit einem Agenten',
};
