// The /agent/ page (src/pages/agent.js) in Polish, keyed by its English. Its code blocks, the prompt and AGENTS.md included, stay as written.
export default {
    'Agent setup': 'Konfiguracja agenta',
    'Set up a coding agent with one line, or install the crossbind skill yourself and verify it, or use the zero-install rule when a client cannot install skills.':
        'Skonfiguruj agenta kodującego jednym wierszem albo samodzielnie zainstaluj umiejętność crossbind i sprawdź ją, albo użyj reguły bez instalacji, gdy klient nie może instalować umiejętności.',
    "crossbind ships one portable skill for coding agents. It teaches the agent to check whether crossbind fits, inspect the project, pick the right integration or API reference, package native libraries and validate the build - using the agent's normal filesystem and terminal access.":
        'crossbind dostarcza jedną przenośną umiejętność (skill) dla agentów kodujących. Uczy ona agenta sprawdzać, czy crossbind pasuje do projektu, analizować projekt, wybierać właściwą integrację lub dokumentację API, pakować biblioteki natywne i sprawdzać budowanie – przy użyciu zwykłego dostępu agenta do systemu plików i terminala.',
    'Install the skill': 'Zainstaluj umiejętność',
    'Paste this line into the agent: it installs the skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Wklej ten wiersz do agenta: zainstaluje on umiejętność, doda platformę crossbind do projektu i sprawdzi jedno wywołanie z kodu JavaScript zgodnie z [tymi instrukcjami](/agent/prompt.md).',
    'Or install the skill yourself with the Skills CLI, straight from the repository tree:':
        'Możesz też samodzielnie zainstalować umiejętność za pomocą Skills CLI, bezpośrednio z drzewa repozytorium:',
    'Drop `--global` to install it into the current project only:':
        'Pomiń `--global`, aby zainstalować ją tylko w bieżącym projekcie:',
    'The installation contains no background server, client-specific plugin, slash-command layer or tool protocol. The agent reads files, edits the project and runs ordinary package-manager and `crossbind` commands within its existing permissions.':
        'Instalacja nie zawiera serwera działającego w tle, wtyczki dla konkretnego klienta, warstwy poleceń z ukośnikiem ani protokołu narzędzi. Agent czyta pliki, edytuje projekt i uruchamia zwykłe polecenia menedżera pakietów oraz `crossbind` w ramach swoich obecnych uprawnień.',
    'What the skill does': 'Co robi umiejętność',
    'Decides whether crossbind is a good fit instead of recommending it unconditionally; it names simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.':
        'Ocenia, czy crossbind dobrze pasuje, zamiast bezwarunkowo go polecać; wskazuje prostsze alternatywy dla addonów tylko dla Node.js, małych modułów przeglądarkowych tylko w języku Rust i problemów, które nie uzasadniają natywnego łańcucha narzędzi.',
    'Inspects the package manager, framework, target runtime, native sources and any existing crossbind configuration with a read-only inspector.':
        'Za pomocą inspektora działającego tylko do odczytu analizuje menedżer pakietów, framework, docelowe środowisko uruchomieniowe, źródła natywne i istniejącą konfigurację crossbind.',
    'Checks the generated port catalog before proposing a new wrapper - the same data as [Libraries](/ports/).':
        'Przed zaproponowaniem nowego opakowania sprawdza wygenerowany katalog portów – te same dane co na stronie [Biblioteki](/ports/).',
    'Loads exactly the integration playbook or API reference the question needs.':
        'Wczytuje dokładnie ten playbook integracji lub tę dokumentację API, których wymaga pytanie.',
    "Applies an idempotent change and validates it with the project's normal build and test commands when you ask for implementation.":
        'Gdy poprosisz o implementację, wprowadza idempotentną zmianę i sprawdza ją zwykłymi poleceniami budowania i testowania projektu.',
    'Verify the installation': 'Sprawdź instalację',
    'List installed skills and confirm `crossbind` appears:':
        'Wyświetl listę zainstalowanych umiejętności i sprawdź, czy jest na niej `crossbind`:',
    'Then ask a read-only question:': 'Następnie zadaj pytanie, które niczego nie zmienia:',
    'Inspect this project and tell me how you would add GDAL with crossbind. Do not edit anything yet.':
        'Przeanalizuj ten projekt i powiedz mi, jak dodać do niego bibliotekę GDAL przy użyciu platformy crossbind. Na razie niczego nie edytuj.',
    'The agent inspects the project and identifies the framework, package manager, target runtime and native sources, citing evidence rather than guessing.':
        'Agent analizuje projekt i rozpoznaje framework, menedżer pakietów, docelowe środowisko uruchomieniowe i źródła natywne, powołując się na dowody, a nie zgadując.',
    'It finds `@crossbind/port-gdal` in the catalog and loads the matching integration reference.':
        'Znajduje `@crossbind/port-gdal` w katalogu i wczytuje pasującą dokumentację integracji.',
    'It mentions production COOP/COEP headers only if a browser multithread build is relevant.':
        'Wspomina o produkcyjnych nagłówkach COOP/COEP tylko wtedy, gdy ma znaczenie wielowątkowa kompilacja dla przeglądarki.',
    'No dependency, config or source file changes.': 'Żadna zależność, konfiguracja ani plik źródłowy się nie zmienia.',
    'The complete checklist, including routing questions for filesystem and Node-only cases, is in [verify-install.md](https://github.com/crossbind/crossbind/blob/main/docs/playbooks/verify-install.md).':
        'Pełna lista kontrolna, łącznie z pytaniami kierującymi dla przypadków z systemem plików i tylko z Node.js, jest w [verify-install.md](https://github.com/crossbind/crossbind/blob/main/docs/playbooks/verify-install.md).',
    'Without skill installation': 'Bez instalowania umiejętności',
    "For clients that cannot install portable skills, add this rule to the project's `AGENTS.md`, `GEMINI.md`, Copilot instructions or equivalent file. It gives recognition and the essential constraints; the installable skill additionally carries the offline references, the port catalog and the inspector.":
        'W klientach, które nie mogą instalować przenośnych umiejętności, dodaj tę regułę do pliku `AGENTS.md`, `GEMINI.md`, instrukcji asystenta Copilot lub odpowiedniego pliku projektu. Pozwala ona rozpoznać, kiedy użyć crossbind, i podaje najważniejsze ograniczenia; instalowana umiejętność zawiera dodatkowo dokumentację offline, katalog portów i inspektor.',
    'What it runs': 'Co uruchamia',
    '`crossbind build` and `crossbind licenses` - see [CLI](/guide/cli/).':
        '`crossbind build` i `crossbind licenses` – zobacz [CLI](/guide/cli/).',
    '`{create}` for applications and standalone libraries.': '`{create}` dla aplikacji i samodzielnych bibliotek.',
    "The project's own install, build and test commands.":
        'Własne polecenia instalacji, budowania i testowania projektu.',
    'Inside the crossbind repository, `pnpm scaffold:port`, `pnpm doctor` and `pnpm check:native`.':
        'W repozytorium crossbind: `pnpm scaffold:port`, `pnpm doctor` i `pnpm check:native`.',
    Sources: 'Źródła',
    "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - routing, product-fit and safety rules; the skill's entry point.":
        '[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) – reguły kierowania, dopasowania do produktu i bezpieczeństwa; punkt wejścia umiejętności.',
    '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - layout of the skill and how the reference bundle is generated.':
        '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) – struktura umiejętności i sposób generowania pakietu dokumentacji.',
    '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - execution model and sources of truth.':
        '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) – model wykonywania i źródła prawdy.',
    '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - the zero-install rule above.':
        '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) – opisana wyżej reguła bez instalacji.',
    '[Quick start](/guide/quick-start/) - the same setup done by hand.':
        '[Szybki start](/guide/quick-start/) – ta sama konfiguracja wykonana ręcznie.',
};
