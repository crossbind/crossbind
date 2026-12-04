// The /agent/ page (src/pages/agent.js) in Russian, keyed by its English. Its code blocks, the prompt and AGENTS.md included, stay as written.
export default {
    'Agent setup': 'Настройка агента',
    'Set up a coding agent with one line, or install the crossbind skill yourself and verify it, or use the zero-install rule when a client cannot install skills.':
        'Настройте агент для программирования одной строкой, установите навык crossbind сами и проверьте его или воспользуйтесь правилом без установки, если клиент не умеет устанавливать навыки.',
    "crossbind ships one portable skill for coding agents. It teaches the agent to check whether crossbind fits, inspect the project, pick the right integration or API reference, package native libraries and validate the build - using the agent's normal filesystem and terminal access.":
        'crossbind поставляет один переносимый навык для агентов программирования. Он учит агента проверять, подходит ли crossbind, изучать проект, выбирать нужную интеграцию или справочник API, упаковывать нативные библиотеки и проверять сборку\u00a0— с обычным доступом агента к файловой системе и терминалу.',
    'Install the skill': 'Установка навыка',
    'Paste this line into the agent: it installs the skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Вставьте эту строку в агент: он установит навык, добавит crossbind в проект и проверит один вызов из JavaScript, следуя [этим инструкциям](/agent/prompt.md).',
    'Or install the skill yourself with the Skills CLI, straight from the repository tree:':
        'Или установите навык сами с помощью Skills CLI, прямо из дерева репозитория:',
    'Drop `--global` to install it into the current project only:':
        'Уберите `--global`, чтобы установить его только в текущий проект:',
    'The installation contains no background server, client-specific plugin, slash-command layer or tool protocol. The agent reads files, edits the project and runs ordinary package-manager and `crossbind` commands within its existing permissions.':
        'Установка не содержит ни фонового сервера, ни плагина для конкретного клиента, ни слоя slash-команд, ни протокола инструментов. Агент читает файлы, редактирует проект и выполняет обычные команды менеджера пакетов и `crossbind` в рамках уже выданных ему разрешений.',
    'What the skill does': 'Что делает навык',
    'Decides whether crossbind is a good fit instead of recommending it unconditionally; it names simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.':
        'Решает, подходит ли crossbind, а не рекомендует его безоговорочно; называет более простые альтернативы для аддонов только под Node, небольших браузерных модулей только на Rust и задач, которые не оправдывают нативный тулчейн.',
    'Inspects the package manager, framework, target runtime, native sources and any existing crossbind configuration with a read-only inspector.':
        'Изучает менеджер пакетов, фреймворк, целевую среду выполнения, нативные исходники и существующую конфигурацию crossbind с помощью инспектора, который ничего не меняет.',
    'Checks the generated port catalog before proposing a new wrapper - the same data as [Libraries](/ports/).':
        'Проверяет сгенерированный каталог портов, прежде чем предлагать новую обёртку,\u00a0— это те же данные, что и в разделе [Библиотеки](/ports/).',
    'Loads exactly the integration playbook or API reference the question needs.':
        'Загружает ровно тот плейбук интеграции или справочник API, который нужен для вопроса.',
    "Applies an idempotent change and validates it with the project's normal build and test commands when you ask for implementation.":
        'Вносит идемпотентное изменение и проверяет его обычными командами сборки и тестирования проекта, когда вы просите реализацию.',
    'Verify the installation': 'Проверка установки',
    'List installed skills and confirm `crossbind` appears:':
        'Выведите список установленных навыков и убедитесь, что в нём есть `crossbind`:',
    'Then ask a read-only question:': 'Затем задайте вопрос, который ничего не меняет:',
    'Inspect this project and tell me how you would add GDAL with crossbind. Do not edit anything yet.':
        'Изучи этот проект и расскажи, как добавить GDAL с помощью crossbind. Пока ничего не меняй.',
    'The agent inspects the project and identifies the framework, package manager, target runtime and native sources, citing evidence rather than guessing.':
        'Агент изучает проект и определяет фреймворк, менеджер пакетов, целевую среду выполнения и нативные исходники, опираясь на факты, а не на догадки.',
    'It finds `@crossbind/port-gdal` in the catalog and loads the matching integration reference.':
        'Он находит `@crossbind/port-gdal` в каталоге и загружает соответствующий справочник по интеграции.',
    'It mentions production COOP/COEP headers only if a browser multithread build is relevant.':
        'Он упоминает заголовки COOP/COEP для продакшена, только если речь идёт о многопоточной сборке для браузера.',
    'No dependency, config or source file changes.': 'Ни зависимости, ни конфигурация, ни исходные файлы не меняются.',
    'The complete checklist, including routing questions for filesystem and Node-only cases, is in [verify-install.md](https://github.com/crossbind/crossbind/blob/main/docs/playbooks/verify-install.md).':
        'Полный чек-лист, включая вопросы маршрутизации для файловой системы и случаев только с Node, находится в [verify-install.md](https://github.com/crossbind/crossbind/blob/main/docs/playbooks/verify-install.md).',
    'Without skill installation': 'Без установки навыка',
    "For clients that cannot install portable skills, add this rule to the project's `AGENTS.md`, `GEMINI.md`, Copilot instructions or equivalent file. It gives recognition and the essential constraints; the installable skill additionally carries the offline references, the port catalog and the inspector.":
        'Для клиентов, которые не умеют устанавливать переносимые навыки, добавьте это правило в файл проекта `AGENTS.md`, `GEMINI.md`, инструкции Copilot или аналогичный файл. Оно даёт распознавание и основные ограничения; устанавливаемый навык дополнительно несёт офлайн-справочники, каталог портов и инспектор.',
    'What it runs': 'Что он запускает',
    '`crossbind build` and `crossbind licenses` - see [CLI](/guide/cli/).':
        '`crossbind build` и `crossbind licenses`\u00a0— см. [CLI](/guide/cli/).',
    '`{create}` for applications and standalone libraries.': '`{create}` для приложений и самостоятельных библиотек.',
    "The project's own install, build and test commands.":
        'Собственные команды установки, сборки и тестирования проекта.',
    'Inside the crossbind repository, `pnpm scaffold:port`, `pnpm doctor` and `pnpm check:native`.':
        'Внутри репозитория crossbind\u00a0— `pnpm scaffold:port`, `pnpm doctor` и `pnpm check:native`.',
    Sources: 'Источники',
    "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - routing, product-fit and safety rules; the skill's entry point.":
        '[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md)\u00a0— правила маршрутизации, уместности продукта и безопасности; точка входа навыка.',
    '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - layout of the skill and how the reference bundle is generated.':
        '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md)\u00a0— устройство навыка и то, как генерируется комплект справочников.',
    '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - execution model and sources of truth.':
        '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md)\u00a0— модель выполнения и источники истины.',
    '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - the zero-install rule above.':
        '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md)\u00a0— правило без установки, приведённое выше.',
    '[Quick start](/guide/quick-start/) - the same setup done by hand.':
        '[Быстрый старт](/guide/quick-start/)\u00a0— та же настройка вручную.',
};
