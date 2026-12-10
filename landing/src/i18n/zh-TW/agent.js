// The /agent/ page (src/pages/agent.js) in Chinese (Taiwan), keyed by its English. Its code blocks, the prompt and AGENTS.md included, stay as written.
export default {
    'Set up a coding agent with one line, or install the crossbind skill yourself and verify it, or use the zero-install rule when a client cannot install skills.':
        '用一行文字設定 AI 程式代理；也可以自己安裝 crossbind skill 並驗證；如果用戶端無法安裝 skill，則使用免安裝規則。',
    "crossbind ships one portable skill for coding agents. It teaches the agent to check whether crossbind fits, inspect the project, pick the right integration or API reference, package native libraries and validate the build - using the agent's normal filesystem and terminal access.":
        'crossbind 為 AI 程式代理提供一個可攜式的 skill。它會教 AI 代理判斷 crossbind 是否適用、檢查專案、選擇合適的整合方式或 API 參考、把原生函式庫做成套件，並驗證建置——全部使用 AI 代理平常的檔案系統和終端機存取權限。',
    'Install the skill': '安裝 skill',
    'Paste this line into the agent: it installs the skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        '把這一行貼給 AI 代理：它會依照[這些說明](/agent/prompt.md)安裝 skill、把 crossbind 加入專案，並從 JavaScript 驗證一次呼叫。',
    'Or install the skill yourself with the Skills CLI:': '也可以用 Skills CLI 自己安裝 skill：',
    'Drop `--global` to install it into the current project only:': '拿掉 `--global`，就只會安裝到目前的專案：',
    'The installation contains no background server, client-specific plugin, slash-command layer or tool protocol. The agent reads files, edits the project and runs ordinary package-manager and `crossbind` commands within its existing permissions.':
        '安裝的內容不包含背景伺服器、特定用戶端的外掛、斜線指令層或工具通訊協定。AI 代理會在現有的權限範圍內讀取檔案、編輯專案，並執行一般的套件管理工具指令和 `crossbind` 指令。',
    'What the skill does': 'skill 的作用',
    'Decides whether crossbind is a good fit instead of recommending it unconditionally; it names simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.':
        '判斷 crossbind 是否合適，而不是無條件推薦它；對於只用在 Node 的附加元件、只用 Rust 的小型瀏覽器模組，以及不值得動用原生工具鏈的問題，它會提出更簡單的替代方案。',
    'Inspects the package manager, framework, target runtime, native sources and any existing crossbind configuration with a read-only inspector.':
        '用唯讀的檢查工具查看套件管理工具、框架、目標執行環境、原生原始碼，以及既有的 crossbind 設定。',
    'Checks the generated library catalog before proposing a new wrapper - the same data as [Libraries](/extensions/#libraries).':
        '在提議新的包裝之前，先查看產生的函式庫目錄——和[函式庫](/extensions/#libraries)頁面的資料相同。',
    'Loads exactly the integration playbook or API reference the question needs.': '只載入問題需要的整合操作手冊或 API 參考。',
    "Applies an idempotent change and validates it with the project's normal build and test commands when you ask for implementation.":
        '當你要求實作時，它會做出冪等的修改，並用專案平常的建置和測試指令驗證。',
    'Verify the installation': '驗證安裝',
    'List installed skills and confirm `crossbind` appears:': '列出已安裝的 skill，確認其中有 `crossbind`：',
    'Then ask a read-only question:': '然後問一個唯讀的問題：',
    'Inspect this project and tell me how you would add GDAL with crossbind. Do not edit anything yet.':
        '檢查這個專案，告訴我你會如何用 crossbind 加入 GDAL。先不要修改任何內容。',
    'The agent inspects the project and identifies the framework, package manager, target runtime and native sources, citing evidence rather than guessing.':
        'AI 代理會檢查專案，找出框架、套件管理工具、目標執行環境和原生原始碼，並提出依據，而不是猜測。',
    'It finds `@crossbind/extension-gdal` in the catalog and loads the matching integration reference.':
        '它會在目錄中找到 `@crossbind/extension-gdal`，並載入對應的整合參考。',
    'It mentions production COOP/COEP headers only if a browser multithread build is relevant.':
        '只有在涉及瀏覽器多執行緒建置時，它才會提到正式環境的 COOP/COEP 標頭。',
    'No dependency, config or source file changes.': '依賴套件、設定和原始檔都沒有任何變更。',
    'Three questions, each in a new session, show that it reaches the right reference:':
        '用三個問題（每個都在新的工作階段中提出）驗證它能找到正確的參考資料：',
    'You ask': '你的提問',
    'It reaches': '它找到的內容',
    'Add GDAL to my Vite application.': '把 GDAL 加入我的 Vite 應用程式。',
    'The Vite integration and `@crossbind/extension-gdal`': 'Vite 整合和 `@crossbind/extension-gdal`',
    'How does OPFS persistence work?': 'OPFS 持久保存是如何運作的？',
    'The files reference and `useWorker: true`': '檔案參考頁和 `useWorker: true`',
    'I only need a Node native addon.': '我只需要一個 Node 原生附加元件。',
    'crossbind weighed against a plain Node-API addon': 'crossbind 與一般 Node-API 附加元件的比較',
    'If `npx skills list` does not show `crossbind`, install it again without `--global`, for a copy in the project, and restart the agent. If the skill lacks its references, update it: never write them by hand.':
        '如果 `npx skills list` 沒有顯示 `crossbind`，請不加 `--global` 重新安裝，在專案中放一份副本，然後重新啟動 AI 程式代理。如果 skill 缺少參考資料，請更新它：不要手動撰寫這些資料。',
    'Without skill installation': '不安裝 skill',
    "For clients that cannot install portable skills, add this rule to the project's `AGENTS.md`, `GEMINI.md`, Copilot instructions or equivalent file. It gives recognition and the essential constraints; the installable skill additionally carries the offline references, the library catalog and the inspector.":
        '對於無法安裝可攜式 skill 的用戶端，請把這條規則加入專案的 `AGENTS.md`、`GEMINI.md`、Copilot 指示或同類檔案中。它提供辨識能力和基本限制；可安裝的 skill 另外還附帶離線參考、函式庫目錄和檢查工具。',
    'What it runs': '它會執行什麼',
    '`crossbind build` and `crossbind licenses` - see [CLI](/reference/cli/).':
        '`crossbind build` 和 `crossbind licenses`——請參閱 [CLI](/reference/cli/)。',
    '`{create}` for applications and standalone libraries.': '`{create}`，用於應用程式和獨立的函式庫。',
    "The project's own install, build and test commands.": '專案本身的安裝、建置和測試指令。',
    'Inside the crossbind repository, `pnpm scaffold:port`, `pnpm doctor` and `pnpm check:native`.':
        '在 crossbind 儲存庫內：`pnpm scaffold:port`、`pnpm doctor` 和 `pnpm check:native`。',
    Sources: '來源',
    "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - routing, product-fit and safety rules; the skill's entry point.":
        '[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md)——路由、產品適用性和安全規則；skill 的進入點。',
    '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - layout of the skill and how the reference bundle is generated.':
        '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md)——skill 的結構，以及參考資料包的產生方式。',
    '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - execution model and sources of truth.':
        '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md)——執行模型和權威資料來源。',
    '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - the zero-install rule above.':
        '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md)——上面的免安裝規則。',
    '[Quick start](/guide/quick-start/) - the same setup done by hand.': '[快速入門](/guide/quick-start/)——手動完成同樣的設定。',
    'Agent setup': '用 AI 代理設定',
};
