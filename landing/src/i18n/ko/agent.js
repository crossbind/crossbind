// The /agent/ page (src/pages/agent.js) in Korean, keyed by its English. Its code blocks, the prompt and AGENTS.md included, stay as written.
export default {
    'Set up a coding agent with one line, or install the crossbind skill yourself and verify it, or use the zero-install rule when a client cannot install skills.':
        '한 줄로 코딩 에이전트를 설정하거나, crossbind 스킬을 직접 설치하고 확인하거나, 스킬을 설치할 수 없는 클라이언트에서는 설치 없이 쓰는 규칙을 사용하세요.',
    "crossbind ships one portable skill for coding agents. It teaches the agent to check whether crossbind fits, inspect the project, pick the right integration or API reference, package native libraries and validate the build - using the agent's normal filesystem and terminal access.":
        'crossbind는 코딩 에이전트용 이식 가능한 스킬 하나를 제공합니다. 이 스킬은 에이전트가 crossbind가 맞는지 판단하고, 프로젝트를 살펴보고, 알맞은 통합 가이드나 API 레퍼런스를 고르고, 네이티브 라이브러리를 패키징하고, 빌드를 검증하도록 가르칩니다. 이때 에이전트는 평소의 파일 시스템과 터미널 권한만 사용합니다.',
    'Install the skill': '스킬 설치',
    'Paste this line into the agent: it installs the skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        '이 한 줄을 에이전트에 붙여 넣으세요. 스킬을 설치하고 프로젝트에 crossbind를 추가한 다음, [이 안내](/agent/prompt.md)에 따라 JavaScript에서 호출 하나를 확인합니다.',
    'Or install the skill yourself with the Skills CLI:': '또는 Skills CLI로 스킬을 직접 설치하세요.',
    'Drop `--global` to install it into the current project only:': '현재 프로젝트에만 설치하려면 `--global`을 빼세요.',
    'The installation contains no background server, client-specific plugin, slash-command layer or tool protocol. The agent reads files, edits the project and runs ordinary package-manager and `crossbind` commands within its existing permissions.':
        '설치에는 백그라운드 서버, 클라이언트 전용 플러그인, 슬래시 명령 계층, 도구 프로토콜이 없습니다. 에이전트는 기존 권한 안에서 파일을 읽고, 프로젝트를 편집하고, 일반적인 패키지 관리자 명령과 `crossbind` 명령을 실행합니다.',
    'What the skill does': '스킬이 하는 일',
    'Decides whether crossbind is a good fit instead of recommending it unconditionally; it names simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.':
        'crossbind를 무조건 권하지 않고 잘 맞는지 판단합니다. Node 전용 애드온, Rust만 쓰는 작은 브라우저 모듈, 네이티브 툴체인까지 둘 필요가 없는 문제에는 더 간단한 대안을 알려 줍니다.',
    'Inspects the package manager, framework, target runtime, native sources and any existing crossbind configuration with a read-only inspector.':
        '읽기 전용 검사기로 패키지 관리자, 프레임워크, 대상 실행 환경, 네이티브 소스, 기존 crossbind 설정을 살펴봅니다.',
    'Checks the generated library catalog before proposing a new wrapper - the same data as [Libraries](/extensions/#libraries).':
        '새 래퍼를 제안하기 전에 생성된 라이브러리 카탈로그를 확인합니다. [라이브러리](/extensions/#libraries)와 같은 데이터입니다.',
    'Loads exactly the integration playbook or API reference the question needs.':
        '질문에 필요한 통합 playbook이나 API 레퍼런스만 정확히 불러옵니다.',
    "Applies an idempotent change and validates it with the project's normal build and test commands when you ask for implementation.":
        '구현을 요청하면 멱등적인 변경을 적용하고, 프로젝트의 평소 빌드 및 테스트 명령으로 검증합니다.',
    'Verify the installation': '설치 확인',
    'List installed skills and confirm `crossbind` appears:': '설치된 스킬을 나열하고 `crossbind`가 있는지 확인하세요.',
    'Then ask a read-only question:': '그런 다음 읽기 전용 질문을 하세요.',
    'Inspect this project and tell me how you would add GDAL with crossbind. Do not edit anything yet.':
        '이 프로젝트를 살펴보고 crossbind로 GDAL을 추가하는 방법을 알려 줘. 아직 아무것도 수정하지 마.',
    'The agent inspects the project and identifies the framework, package manager, target runtime and native sources, citing evidence rather than guessing.':
        '에이전트는 프로젝트를 살펴보고 프레임워크, 패키지 관리자, 대상 실행 환경, 네이티브 소스를 짐작이 아닌 근거를 들어 파악합니다.',
    'It finds `@crossbind/extension-gdal` in the catalog and loads the matching integration reference.':
        '카탈로그에서 `@crossbind/extension-gdal`을 찾고, 맞는 통합 레퍼런스를 불러옵니다.',
    'It mentions production COOP/COEP headers only if a browser multithread build is relevant.':
        '프로덕션의 COOP/COEP 헤더는 브라우저 멀티스레드 빌드와 관련이 있을 때만 언급합니다.',
    'No dependency, config or source file changes.': '의존성, 설정, 소스 파일은 바뀌지 않습니다.',
    'Three questions, each in a new session, show that it reaches the right reference:':
        '새 세션에서 하나씩 묻는 세 가지 질문으로 에이전트가 올바른 레퍼런스를 찾아가는지 확인할 수 있습니다.',
    'You ask': '질문',
    'It reaches': '찾아가는 곳',
    'Add GDAL to my Vite application.': '내 Vite 앱에 GDAL을 추가해 줘.',
    'The Vite integration and `@crossbind/extension-gdal`': 'Vite 통합과 `@crossbind/extension-gdal`',
    'How does OPFS persistence work?': 'OPFS 영속성은 어떻게 동작해?',
    'The files reference and `useWorker: true`': '파일 레퍼런스와 `useWorker: true`',
    'I only need a Node native addon.': 'Node 네이티브 애드온만 있으면 돼.',
    'crossbind weighed against a plain Node-API addon': '일반 Node-API 애드온과 비교한 crossbind',
    'If `npx skills list` does not show `crossbind`, install it again without `--global`, for a copy in the project, and restart the agent. If the skill lacks its references, update it: never write them by hand.':
        '`npx skills list`에 `crossbind`가 보이지 않으면 `--global` 없이 다시 설치해 프로젝트 안에 사본을 두고 에이전트를 다시 시작하세요. 스킬에 레퍼런스가 없으면 업데이트하세요. 레퍼런스를 직접 작성하지 마세요.',
    'Without skill installation': '스킬을 설치하지 않고 쓰기',
    "For clients that cannot install portable skills, add this rule to the project's `AGENTS.md`, `GEMINI.md`, Copilot instructions or equivalent file. It gives recognition and the essential constraints; the installable skill additionally carries the offline references, the library catalog and the inspector.":
        '이식 가능한 스킬을 설치할 수 없는 클라이언트에서는 프로젝트의 `AGENTS.md`, `GEMINI.md`, Copilot 지침 또는 그에 해당하는 파일에 이 규칙을 추가하세요. 에이전트가 crossbind를 알아보고 핵심 제약을 지키게 합니다. 설치형 스킬은 여기에 더해 오프라인 레퍼런스, 라이브러리 카탈로그, 검사기를 함께 제공합니다.',
    'What it runs': '실행하는 명령',
    '`crossbind build` and `crossbind licenses` - see [CLI](/reference/cli/).':
        '`crossbind build`와 `crossbind licenses`. [CLI](/reference/cli/)를 참고하세요.',
    '`{create}` for applications and standalone libraries.': '앱과 독립 실행형 라이브러리를 만드는 `{create}`.',
    "The project's own install, build and test commands.": '프로젝트 자체의 설치, 빌드, 테스트 명령.',
    'Inside the crossbind repository, `pnpm scaffold:port`, `pnpm doctor` and `pnpm check:native`.':
        'crossbind 저장소 안에서는 `pnpm scaffold:port`, `pnpm doctor`, `pnpm check:native`.',
    Sources: '출처',
    "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - routing, product-fit and safety rules; the skill's entry point.":
        '[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md): 라우팅, 제품 적합성, 안전 규칙을 담은 스킬의 진입점.',
    '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - layout of the skill and how the reference bundle is generated.':
        '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md): 스킬의 구성과 레퍼런스 번들을 생성하는 방법.',
    '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - execution model and sources of truth.':
        '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md): 실행 모델과 기준이 되는 출처.',
    '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - the zero-install rule above.':
        '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md): 위의 설치 없이 쓰는 규칙.',
    '[Quick start](/guide/quick-start/) - the same setup done by hand.':
        '[빠른 시작](/guide/quick-start/): 같은 설정을 직접 하는 방법.',
    'Agent setup': '에이전트 설정',
};
