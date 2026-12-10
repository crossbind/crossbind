// The /agent/ page (src/pages/agent.js) in Chinese (China), keyed by its English. Its code blocks, the prompt and AGENTS.md included, stay as written.
export default {
    'Set up a coding agent with one line, or install the crossbind skill yourself and verify it, or use the zero-install rule when a client cannot install skills.':
        '用一行指令设置编程智能体；也可以自己安装 crossbind skill 并验证；如果客户端无法安装 skill，则使用免安装规则。',
    "crossbind ships one portable skill for coding agents. It teaches the agent to check whether crossbind fits, inspect the project, pick the right integration or API reference, package native libraries and validate the build - using the agent's normal filesystem and terminal access.":
        'crossbind 为编程智能体提供一个可移植的 skill。它教智能体判断 crossbind 是否适用、检查项目、选择合适的集成方式或 API 参考、打包原生库并验证构建——全部使用智能体常规的文件系统和终端权限。',
    'Install the skill': '安装 skill',
    'Paste this line into the agent: it installs the skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        '把这一行粘贴给智能体：它会按照[这些说明](/agent/prompt.md)安装 skill，把 crossbind 添加到项目中，并从 JavaScript 验证一次调用。',
    'Or install the skill yourself with the Skills CLI:': '也可以用 Skills CLI 自己安装 skill：',
    'Drop `--global` to install it into the current project only:': '去掉 `--global`，即可只安装到当前项目：',
    'The installation contains no background server, client-specific plugin, slash-command layer or tool protocol. The agent reads files, edits the project and runs ordinary package-manager and `crossbind` commands within its existing permissions.':
        '安装内容不包含后台服务器、特定客户端的插件、斜杠命令层或工具协议。智能体在现有权限范围内读取文件、编辑项目，并运行普通的包管理器命令和 `crossbind` 命令。',
    'What the skill does': 'skill 的作用',
    'Decides whether crossbind is a good fit instead of recommending it unconditionally; it names simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.':
        '判断 crossbind 是否合适，而不是无条件推荐它；对于仅限 Node 的插件、仅用 Rust 的小型浏览器模块，以及不值得动用原生工具链的问题，它会给出更简单的替代方案。',
    'Inspects the package manager, framework, target runtime, native sources and any existing crossbind configuration with a read-only inspector.':
        '用只读检查器查看包管理器、框架、目标运行环境、原生源码以及现有的 crossbind 配置。',
    'Checks the generated library catalog before proposing a new wrapper - the same data as [Libraries](/extensions/#libraries).':
        '在提议新的封装之前，先查看生成的库目录——与[库](/extensions/#libraries)页面的数据相同。',
    'Loads exactly the integration playbook or API reference the question needs.': '只加载问题所需的集成 playbook 或 API 参考。',
    "Applies an idempotent change and validates it with the project's normal build and test commands when you ask for implementation.":
        '当你要求实现时，它会做出幂等的修改，并用项目常规的构建和测试命令进行验证。',
    'Verify the installation': '验证安装',
    'List installed skills and confirm `crossbind` appears:': '列出已安装的 skill，确认其中有 `crossbind`：',
    'Then ask a read-only question:': '然后问一个只读的问题：',
    'Inspect this project and tell me how you would add GDAL with crossbind. Do not edit anything yet.':
        '检查这个项目，告诉我你会如何用 crossbind 添加 GDAL。先不要修改任何内容。',
    'The agent inspects the project and identifies the framework, package manager, target runtime and native sources, citing evidence rather than guessing.':
        '智能体检查项目，识别框架、包管理器、目标运行环境和原生源码，并给出依据而不是猜测。',
    'It finds `@crossbind/extension-gdal` in the catalog and loads the matching integration reference.':
        '它在目录中找到 `@crossbind/extension-gdal`，并加载对应的集成参考。',
    'It mentions production COOP/COEP headers only if a browser multithread build is relevant.':
        '只有在涉及浏览器多线程构建时，它才会提到生产环境的 COOP/COEP 标头。',
    'No dependency, config or source file changes.': '依赖、配置和源文件都没有变化。',
    'Three questions, each in a new session, show that it reaches the right reference:':
        '用三个问题（每个都在新会话中提出）验证它能找到正确的参考资料：',
    'You ask': '你的提问',
    'It reaches': '它找到的内容',
    'Add GDAL to my Vite application.': '把 GDAL 添加到我的 Vite 应用中。',
    'The Vite integration and `@crossbind/extension-gdal`': 'Vite 集成和 `@crossbind/extension-gdal`',
    'How does OPFS persistence work?': 'OPFS 持久化是如何工作的？',
    'The files reference and `useWorker: true`': '文件参考页和 `useWorker: true`',
    'I only need a Node native addon.': '我只需要一个 Node 原生插件。',
    'crossbind weighed against a plain Node-API addon': 'crossbind 与普通 Node-API 插件的对比',
    'If `npx skills list` does not show `crossbind`, install it again without `--global`, for a copy in the project, and restart the agent. If the skill lacks its references, update it: never write them by hand.':
        '如果 `npx skills list` 没有显示 `crossbind`，请不带 `--global` 重新安装，在项目中放一份副本，然后重启智能体。如果 skill 缺少参考资料，请更新它：不要手动编写这些资料。',
    'Without skill installation': '不安装 skill',
    "For clients that cannot install portable skills, add this rule to the project's `AGENTS.md`, `GEMINI.md`, Copilot instructions or equivalent file. It gives recognition and the essential constraints; the installable skill additionally carries the offline references, the library catalog and the inspector.":
        '对于无法安装可移植 skill 的客户端，请把这条规则添加到项目的 `AGENTS.md`、`GEMINI.md`、Copilot 指令或同类文件中。它提供识别能力和基本约束；可安装的 skill 另外还附带离线参考、库目录和检查器。',
    'What it runs': '它会运行什么',
    '`crossbind build` and `crossbind licenses` - see [CLI](/reference/cli/).':
        '`crossbind build` 和 `crossbind licenses`——参见 [CLI](/reference/cli/)。',
    '`{create}` for applications and standalone libraries.': '`{create}`，用于应用和独立库。',
    "The project's own install, build and test commands.": '项目自身的安装、构建和测试命令。',
    'Inside the crossbind repository, `pnpm scaffold:port`, `pnpm doctor` and `pnpm check:native`.':
        '在 crossbind 仓库内：`pnpm scaffold:port`、`pnpm doctor` 和 `pnpm check:native`。',
    Sources: '来源',
    "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - routing, product-fit and safety rules; the skill's entry point.":
        '[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md)——路由、产品适配和安全规则；skill 的入口。',
    '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - layout of the skill and how the reference bundle is generated.':
        '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md)——skill 的结构，以及参考资料包的生成方式。',
    '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - execution model and sources of truth.':
        '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md)——执行模型和权威数据来源。',
    '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - the zero-install rule above.':
        '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md)——上面的免安装规则。',
    '[Quick start](/guide/quick-start/) - the same setup done by hand.': '[快速开始](/guide/quick-start/)——手动完成同样的设置。',
    'Agent setup': '用智能体设置',
};
