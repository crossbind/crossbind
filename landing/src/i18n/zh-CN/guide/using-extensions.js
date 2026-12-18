// The guide's "Extensions" page (src/guide/pages/using-extensions.js) in Chinese (China), keyed by its English.
export default {
    'What an extension of a crossbind app is, how to add, replace, leave out or write one, what it reaches and what the contract promises.':
        'crossbind 应用的扩展是什么，如何添加、替换、去掉或编写扩展，它能访问什么，以及约定承诺了什么。',
    "Almost everything a crossbind app does beyond running your page and native code comes from npm packages: the dialogs, the menus, the updater, the installers, the store uploads. Yours use the same contract, so you can add to an app, replace a part or take one out. [The catalog](/extensions/) lists crossbind's own.":
        '除了运行你的页面和原生代码之外，crossbind 应用所做的几乎一切都来自 npm 包：对话框、菜单、更新程序、安装程序、商店上传。你的扩展使用同样的约定，所以你可以为应用添加功能、替换某个部分或去掉某个部分。[目录](/extensions/)列出了 crossbind 自己的扩展。',
    'What an extension is': '什么是扩展',
    "A package with three parts: a descriptor the build reads, native code the app's host compiles in, and functions your page imports. Below is a whole one, from `examples/app-extension`.":
        '一个由三部分组成的包：构建时读取的描述符、应用宿主编译进去的原生代码，以及你的页面导入的函数。下面是一个完整的扩展，来自 `examples/app-extension`。',
    'The build reads the descriptor with your config and compiles the sources into the app. A call from the page goes by name, `starter.greet`, to the function the extension registered, with JSON values and bytes either way.':
        '构建会连同你的配置一起读取描述符，并把源码编译进应用。页面发出的调用按名称（`starter.greet`）到达扩展注册的函数，双向都可以传递 JSON 值和字节。',
    'Code that is the same everywhere goes in `app:part.sources`. What one platform needs goes under `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` or `app:part.android`, in Objective-C, Swift, Java or Kotlin where that is what the platform speaks.':
        '各平台通用的代码放在 `app:part.sources` 中。某个平台特有的代码放在 `app:part.macos`、`app:part.ios`、`app:part.linux`、`app:part.windows` 或 `app:part.android` 下，可以用该平台使用的语言编写，例如 Objective-C、Swift、Java 或 Kotlin。',
    Descriptor: '描述符',
    'Native code': '原生代码',
    'Page functions': '页面函数',
    'Your config': '你的配置',
    'Your page': '你的页面',
    'Add one': '添加扩展',
    '`crossbind add` installs the package with your package manager and lists it in your config. The next build compiles it in.':
        '`crossbind add` 会用你的包管理器安装该包，并在你的配置中列出它。下一次构建会把它编译进去。',
    "Only the extensions `extensions` lists are built in, with those they bring and the host's own; nothing loads at run time. An extension's options are its call's, as `shell({ openPath: ['logs'] })` gives the host's `shell` one.":
        "只有 `extensions` 中列出的扩展（连同它们带来的扩展和宿主自带的扩展）会被构建进去；运行时不会加载任何扩展。扩展的选项就是调用它时传入的参数，例如 `shell({ openPath: ['logs'] })` 为宿主的 `shell` 设置了一个选项。",
    "A build checks each extension as the config loads, before anything compiles, and what they give together, as their Info.plist keys and Android manifests, as it writes each platform's project. In Docker it sees the project's workspace root, and a package linked in from outside it, as a sibling folder's, read-only.":
        '构建会在加载配置时（在编译任何内容之前）检查每个扩展，并在写出各平台的项目时检查它们共同提供的内容，例如它们的 Info.plist 键和 Android 清单。在 Docker 中，它以只读方式看到项目的工作空间根目录，以及从它外部链接进来的包（例如同级文件夹中的包）。',
    'Replace one': '替换扩展',
    "Each default holds roles. Take a role with `roles` and the default gives up that role alone: here `menu` keeps the menus and notifications while this extension answers `tray.set` and `tray.remove`, and the page's code stays as it is. The `page-*` extensions are roles too: a browser-like app takes `page-navigation` to decide where its pages go.":
        '每个默认扩展都承担若干角色。用 `roles` 接管某个角色后，默认扩展只会让出这一个角色：在这里，`menu` 仍然负责菜单和通知，而这个扩展负责响应 `tray.set` 和 `tray.remove`，页面的代码保持不变。`page-*` 扩展也是角色：类似浏览器的应用可以接管 `page-navigation`，自行决定页面跳转到哪里。',
    "Or give an extension the name of a default other than a `page-*` one: it takes that default's whole place, with a warning. This is how to replace a store or an installer, with an extension named `google-play`, `dmg` and so on.":
        '或者，给扩展起一个与某个默认扩展（`page-*` 除外）相同的名称：它会完全取代该默认扩展，并给出警告。替换商店或安装程序就是用这种方式，例如使用名为 `google-play`、`dmg` 等的扩展。',
    'Leave one out': '去掉扩展',
    "Its native code, commands, stores and installers go with it. A setting that nothing would honor stops the build: `without: ['links']` beside `app({ urlSchemes })` is an error. Name unwanted packagers in `without` as well.":
        "它的原生代码、命令、商店和安装程序会随之一起去掉。没有任何扩展能够执行的设置会使构建停止：在设置了 `app({ urlSchemes })` 的同时使用 `without: ['links']` 会报错。不需要的打包器也请在 `without` 中列出。",
    'Write one': '编写扩展',
    'The template is the extension above, ready to rename; [Writing an extension](/guide/writing-an-extension/) takes it from a name to a publish. Publish it with the npm keyword `crossbind-extension` so others can [find it](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).':
        '模板就是上面的扩展，改个名字即可使用；[编写扩展](/guide/writing-an-extension/)会带你从命名一直走到发布。发布时请带上 npm 关键字 `crossbind-extension`，以便其他人[找到它](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension)。',
    'On the Extensions page': '在扩展页面上',
    'The [Extensions page](/extensions/) lists every package npm finds by the keyword `crossbind-extension` whose latest version takes `crossbind` as a peer dependency, as npm serves it when the site is built: its name, its description and its repository, none of its README and none of its code. Deprecating it on npm takes it off the page.':
        '[扩展页面](/extensions/)列出 npm 通过关键字 `crossbind-extension` 找到、且最新版本将 `crossbind` 作为 peer 依赖的每个包，内容与构建网站时 npm 提供的一致：名称、描述和仓库，不含 README，也不含任何代码。在 npm 上将其标记为弃用（deprecate）后，它会从页面上移除。',
    'Name the heading it goes under in its `package.json`, as `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text` or `compression` for a library, `system`, `links` or `webview` for what an app does, `publishing` or `installers` for how it ships, `integrations`, `languages` or `sources` for a tool. Any other goes under Other.':
        '在其 `package.json` 中用 `crossbind.category` 写明它所属的标题：库用 `geo`、`image`、`database`、`crypto`、`network`、`text` 或 `compression`，应用功能用 `system`、`links` 或 `webview`，应用分发用 `publishing` 或 `installers`，工具用 `integrations`、`languages` 或 `sources`。其他任何值都归入“其他”。',
    '**Community** marks every package crossbind did not publish, which crossbind does not review.':
        '**社区**标记所有不是 crossbind 发布的包，crossbind 不会审核它们。',
    '**Provenance** marks one npm holds a provenance attestation for: a CI workflow built it from its public repository. Publishing from CI with `npm publish --provenance`, or through a trusted publisher, gives it one.':
        '**来源证明**标记 npm 保存了来源证明的包：它由 CI 工作流从其公开仓库构建。在 CI 中用 `npm publish --provenance` 发布，或通过可信发布者（trusted publisher）发布，即可获得来源证明。',
    "**Outdated** marks one whose `crossbind` range takes neither the site's version nor the stable release it leads to.":
        '**已过时**标记 `crossbind` 版本范围既不包含网站的版本、也不包含它将通向的稳定版的包。',
    'What it reaches': '它能访问什么',
    'An extension reaches what the defaults do, through the same calls. The [Extension API](/reference/extension-api/descriptor/) describes each in full.':
        '扩展能通过同样的调用访问默认扩展所能访问的一切。[扩展 API](/reference/extension-api/descriptor/) 详细描述了每一项。',
    '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, each with what it declares, as `app:part.urlSchemes`':
        '`onOpenUrl`、`onOpenFiles`、`onUserActivity`、`onShortcutItem`，各自需要声明相应的内容，例如 `app:part.urlSchemes`',
    '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, each with `roles` under `app:part`':
        '`onNavigation`、`onHttpAuthentication`、`onDownload`、`onDrop`、`onPageDialog`、`onPagePermission`、`onFileInput`，各自需要 `app:part` 下的 `roles`',
    "`packager`, `publisher`, `commands`, each with an `api` in place of crossbind's own modules":
        '`packager`、`publisher`、`commands`，各自获得一个 `api`，用来代替 crossbind 自己的模块',
    'The contract': '约定',
    "An extension names the contract version it is written for, `contract: 13`, and a build stops on one it does not take: [Versions](/reference/extension-api/descriptor/#versions) lists what each one added. The contract is the [Extension API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` and Android's `dev.crossbind.app.Extension` and `ExtensionHost`; nothing else of crossbind's is part of it.":
        '扩展会写明它所针对的约定版本（`contract: 13`），遇到不支持的版本时构建会停止：[版本](/reference/extension-api/descriptor/#versions)列出了每个版本新增的内容。约定包括[扩展 API](/reference/extension-api/descriptor/)、`<crossbind/extension.h>`、`<crossbind/app.h>`，以及 Android 的 `dev.crossbind.app.Extension` 和 `ExtensionHost`；crossbind 的其他任何部分都不属于约定。',
    'Additions raise the newest version, and extensions written for older ones keep building. A breaking change raises the oldest version too: until crossbind 2.0.0 it may come in any release, marked as breaking in the notes; from 2.0.0 only in a major version.':
        '新增内容会提高最新版本号，为旧版本编写的扩展仍能继续构建。破坏性变更还会提高最旧版本号：在 crossbind 2.0.0 之前，它可能出现在任何版本中，并在发布说明中标为破坏性变更；从 2.0.0 起，只会出现在主版本中。',
    'Good to know': '值得了解',
    '**Some enter only where asked.** Those that open the app, as `links` and `files`, stay out of a build unless the config asks for them, and the updater, the stores, quick actions and Handoff only once you add them.':
        '**有些只在需要时才加入。** 会打开应用的扩展，例如 `links` 和 `files`，除非配置要求，否则不会进入构建；更新程序、商店、快捷操作和 Handoff 只有在你添加后才会加入。',
    "**What stays in the host.** The windows, the app's folders, quitting, events, calls by name and handing links and files to their owners: a page imports these from `@crossbind/extension-app/page`. Extensions can use the underlying functions from `@crossbind/core-app-page`.":
        '**留在宿主中的部分。**窗口、应用的文件夹、退出、事件、按名称调用，以及把链接和文件交给它们的处理者：页面从 `@crossbind/extension-app/page` 导入这些功能。扩展可以使用 `@crossbind/core-app-page` 中的底层函数。',
    '**Compiled in, not loaded.** Adding or removing one takes a rebuild, and nothing loads at run time, so what an app ships is what its config listed.':
        '**编译进应用，而非运行时加载。**添加或去掉扩展都需要重新构建，运行时不会加载任何东西，因此应用发布的内容就是其配置中列出的内容。',
    "**Yours to vet.** An extension's native code runs in your app's process with your app's rights. crossbind has not reviewed the ones others publish under [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): read one as you would any native dependency.":
        '**需要你自己审查。**扩展的原生代码以你的应用的权限在应用的进程中运行。crossbind 没有审查他人以 [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension) 发布的扩展：请像对待任何原生依赖一样阅读它的代码。',
    '**Leave one out for what an app exposes, not for size:** the defaults add little ([measured](/guide/performance/#size)).':
        '**去掉扩展是为了控制应用暴露的功能，而不是为了减小体积：**默认扩展增加的体积很小（[实测数据](/guide/performance/#size)）。',
    '**A TypeScript page** reads the defaults\' types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s, because a bundler plugin puts `@crossbind/extension-app/page` together.':
        '**TypeScript 页面**通过 `/// <reference types="@crossbind/extension-app/app" />` 读取默认扩展的类型，就像读取 `vite/client` 的类型一样，因为 `@crossbind/extension-app/page` 是由打包工具插件组装起来的。',
    Extensions: '扩展',
};
