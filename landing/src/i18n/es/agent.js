// The /agent/ page (src/pages/agent.js) in Spanish, keyed by its English. Its code blocks, the prompt and AGENTS.md included, stay as written.
export default {
    'Set up a coding agent with one line, or install the crossbind skill yourself and verify it, or use the zero-install rule when a client cannot install skills.':
        'Configura un agente de programación con una línea, o instala la skill de crossbind por tu cuenta y verifícala, o usa la regla sin instalación cuando un cliente no puede instalar skills.',
    "crossbind ships one portable skill for coding agents. It teaches the agent to check whether crossbind fits, inspect the project, pick the right integration or API reference, package native libraries and validate the build - using the agent's normal filesystem and terminal access.":
        'crossbind incluye una skill portátil para agentes de programación. Enseña al agente a comprobar si crossbind encaja, revisar el proyecto, elegir la integración o la referencia de API adecuada, empaquetar bibliotecas nativas y validar la compilación, con el acceso normal del agente al sistema de archivos y a la terminal.',
    'Install the skill': 'Instala la skill',
    'Paste this line into the agent: it installs the skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Pega esta línea en el agente: instala la skill, añade crossbind al proyecto y comprueba una llamada desde JavaScript, siguiendo [estas instrucciones](/agent/prompt.md).',
    'Or install the skill yourself with the Skills CLI:': 'O instala la skill por tu cuenta con la CLI de Skills:',
    'Drop `--global` to install it into the current project only:':
        'Quita `--global` para instalarla solo en el proyecto actual:',
    'The installation contains no background server, client-specific plugin, slash-command layer or tool protocol. The agent reads files, edits the project and runs ordinary package-manager and `crossbind` commands within its existing permissions.':
        'La instalación no incluye ningún servidor en segundo plano, plugin específico de un cliente, capa de comandos con barra ni protocolo de herramientas. El agente lee archivos, edita el proyecto y ejecuta comandos normales del gestor de paquetes y de `crossbind` dentro de los permisos que ya tiene.',
    'What the skill does': 'Qué hace la skill',
    'Decides whether crossbind is a good fit instead of recommending it unconditionally; it names simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.':
        'Decide si crossbind encaja bien en lugar de recomendarlo sin condiciones; propone alternativas más simples para complementos solo de Node, módulos pequeños de navegador solo en Rust y problemas que no justifican una cadena de herramientas nativa.',
    'Inspects the package manager, framework, target runtime, native sources and any existing crossbind configuration with a read-only inspector.':
        'Revisa el gestor de paquetes, el framework, el entorno de ejecución de destino, el código fuente nativo y cualquier configuración de crossbind existente con un inspector de solo lectura.',
    'Checks the generated library catalog before proposing a new wrapper - the same data as [Libraries](/extensions/#libraries).':
        'Consulta el catálogo de bibliotecas generado antes de proponer un nuevo wrapper: los mismos datos que [Bibliotecas](/extensions/#libraries).',
    'Loads exactly the integration playbook or API reference the question needs.':
        'Carga exactamente el playbook de integración o la referencia de API que necesita la pregunta.',
    "Applies an idempotent change and validates it with the project's normal build and test commands when you ask for implementation.":
        'Aplica un cambio idempotente y lo valida con los comandos normales de compilación y prueba del proyecto cuando le pides que lo implemente.',
    'Verify the installation': 'Verifica la instalación',
    'List installed skills and confirm `crossbind` appears:':
        'Lista las skills instaladas y confirma que aparece `crossbind`:',
    'Then ask a read-only question:': 'Luego haz una pregunta de solo lectura:',
    'Inspect this project and tell me how you would add GDAL with crossbind. Do not edit anything yet.':
        'Revisa este proyecto y dime cómo añadirías GDAL con crossbind. No cambies nada todavía.',
    'The agent inspects the project and identifies the framework, package manager, target runtime and native sources, citing evidence rather than guessing.':
        'El agente revisa el proyecto e identifica el framework, el gestor de paquetes, el entorno de ejecución de destino y el código fuente nativo, citando pruebas en lugar de adivinar.',
    'It finds `@crossbind/extension-gdal` in the catalog and loads the matching integration reference.':
        'Encuentra `@crossbind/extension-gdal` en el catálogo y carga la referencia de integración correspondiente.',
    'It mentions production COOP/COEP headers only if a browser multithread build is relevant.':
        'Menciona los encabezados COOP/COEP de producción solo si importa una compilación multihilo para el navegador.',
    'No dependency, config or source file changes.': 'Ningún cambio en dependencias, configuración ni archivos fuente.',
    'Three questions, each in a new session, show that it reaches the right reference:':
        'Tres preguntas, cada una en una sesión nueva, muestran que llega a la referencia correcta:',
    'You ask': 'Tu pregunta',
    'It reaches': 'Llega a',
    'Add GDAL to my Vite application.': 'Añade GDAL a mi aplicación de Vite.',
    'The Vite integration and `@crossbind/extension-gdal`': 'La integración de Vite y `@crossbind/extension-gdal`',
    'How does OPFS persistence work?': '¿Cómo funciona la persistencia con OPFS?',
    'The files reference and `useWorker: true`': 'La referencia de archivos y `useWorker: true`',
    'I only need a Node native addon.': 'Solo necesito un complemento nativo de Node.',
    'crossbind weighed against a plain Node-API addon': 'crossbind comparado con un complemento de Node-API sin más',
    'If `npx skills list` does not show `crossbind`, install it again without `--global`, for a copy in the project, and restart the agent. If the skill lacks its references, update it: never write them by hand.':
        'Si `npx skills list` no muestra `crossbind`, vuelve a instalarla sin `--global`, para tener una copia en el proyecto, y reinicia el agente. Si a la skill le faltan sus referencias, actualízala: nunca las escribas a mano.',
    'Without skill installation': 'Sin instalar la skill',
    "For clients that cannot install portable skills, add this rule to the project's `AGENTS.md`, `GEMINI.md`, Copilot instructions or equivalent file. It gives recognition and the essential constraints; the installable skill additionally carries the offline references, the library catalog and the inspector.":
        'Para clientes que no pueden instalar skills portátiles, añade esta regla al `AGENTS.md`, al `GEMINI.md`, a las instrucciones de Copilot o al archivo equivalente del proyecto. Le da al agente el reconocimiento y las restricciones esenciales; la skill instalable además incluye las referencias sin conexión, el catálogo de bibliotecas y el inspector.',
    'What it runs': 'Qué ejecuta',
    '`crossbind build` and `crossbind licenses` - see [CLI](/reference/cli/).':
        '`crossbind build` y `crossbind licenses`: consulta [CLI](/reference/cli/).',
    '`{create}` for applications and standalone libraries.': '`{create}` para apps y bibliotecas independientes.',
    "The project's own install, build and test commands.":
        'Los propios comandos de instalación, compilación y prueba del proyecto.',
    'Inside the crossbind repository, `pnpm scaffold:port`, `pnpm doctor` and `pnpm check:native`.':
        'Dentro del repositorio de crossbind, `pnpm scaffold:port`, `pnpm doctor` y `pnpm check:native`.',
    Sources: 'Fuentes',
    "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - routing, product-fit and safety rules; the skill's entry point.":
        '[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md): reglas de enrutamiento, de encaje del producto y de seguridad; el punto de entrada de la skill.',
    '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - layout of the skill and how the reference bundle is generated.':
        '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md): estructura de la skill y cómo se genera el paquete de referencias.',
    '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - execution model and sources of truth.':
        '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md): modelo de ejecución y fuentes de verdad.',
    '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - the zero-install rule above.':
        '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md): la regla sin instalación de arriba.',
    '[Quick start](/guide/quick-start/) - the same setup done by hand.':
        '[Inicio rápido](/guide/quick-start/): la misma configuración hecha a mano.',
    'Agent setup': 'Configuración con un agente',
};
