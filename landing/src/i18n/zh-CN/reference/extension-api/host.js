// The reference's "The host's own extensions and the page side" page (src/reference/pages/extension-api/host.js) in Chinese (China), keyed by its English.
export default {
    'Native jobs':
        '原生任务',
    'All three limits must be positive integers. The job limit includes queued work, running jobs and pending replies. The byte budget covers native inputs.':
        '三个上限都必须是正整数。任务数包括排队中的任务、运行中的任务和待发送的回复。字节预算用于原生输入。',
    'A batch runs in order as one job. Cancellation stops further work. Completed changes remain. A worker may keep its slot until it returns.':
        '同一批次作为一个任务按顺序执行。取消会停止后续操作，已完成的更改会保留。工作线程可能会占用名额直到返回。',
    'The page queue limits simultaneous calls, waiting calls and waiting bytes. Host limits still apply. Dispose of unused native buffers.':
        '页面队列限制并发调用数、等待中的调用数和字节数。主机的限制仍然有效。请释放未使用的原生缓冲区。',
    '[Process bytes on a worker](/guide/writing-an-extension/#buffer-job)':
        '[在工作线程上处理字节](/guide/writing-an-extension/#buffer-job)',
    "The host's own extensions and the page side": '宿主自带的扩展与页面端',
    "The extensions the app host brings, and an extension's JavaScript on the page.": '应用宿主带来的扩展，以及扩展在页面上的 JavaScript。',
    'The extensions every app has through its host, and the JavaScript an extension gives the page.':
        '每个应用通过其宿主拥有的扩展，以及扩展提供给页面的 JavaScript。',
    "The host's own extensions": '宿主自带的扩展',
    "Each is a package of the repository's `extensions/`, `@crossbind/extension-<name>`, among the dependencies of `@crossbind/extension-app`, as crossbind's stores and installers are: an app has them by having the host, and crossbind finds them through it, as `pnpm` shows them to the host alone. The host's `package.json` is the one list of them, with its `js/app.js` and `app.d.ts`, which put together what each gives the page. Each says the rest of itself in its own `crossbind.extension.js`: `holds`, the roles it holds where they are more than its name; `reads`, the options of the app it reads, by their paths in `app({ … })`, where it reads any; and `app:part.options`, which takes them, or its call's, and leaves out of an app one that has nothing to do there. An app sets one's options by installing its package and listing it with them, as `crossbind add @crossbind/extension-shell` lists `shell()`, whose call then takes `{ openPath: ['logs'] }`: the one listed takes the place of the host's, saying nothing, as it is the same.":
        "每个都是仓库 `extensions/` 中的一个包，即 `@crossbind/extension-<name>`，与 crossbind 的商店和安装程序一样，属于 `@crossbind/extension-app` 的依赖：应用拥有宿主，也就拥有了它们，crossbind 通过宿主找到它们，因为 `pnpm` 只让宿主看到它们。宿主的 `package.json` 是它们唯一的列表，宿主的 `js/app.js` 和 `app.d.ts` 则汇集了每个扩展提供给页面的内容。每个扩展在自己的 `crossbind.extension.js` 中说明其余部分：`holds`，它承担的角色（如果不止于它的名称）；`reads`，它读取的应用选项（如果有的话），按它们在 `app({ … })` 中的路径列出；以及 `app:part.options`，它接收这些选项或其调用的选项，并让在应用中无事可做的扩展不被包含进应用。应用要设置其中某个扩展的选项，就安装它的包并带着选项列出它，例如 `crossbind add @crossbind/extension-shell` 会列出 `shell()`，然后它的调用就可以接收 `{ openPath: ['logs'] }`：列出的扩展会取代宿主的那个扩展，不会给出提示，因为两者是同一个扩展。",
    'The page calls them through `@crossbind/extension-app/page`, whose functions serve any extension that holds their role. An app\'s bundler plugin takes it from the host: the functions in `@crossbind/core-app-page`, with what each package\'s `page.js` gives. A TypeScript page reads its types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s.':
        '页面通过 `@crossbind/extension-app/page` 调用它们，其函数为承担相应角色的任何扩展服务。应用的打包工具插件从宿主获取它：`@crossbind/core-app-page` 中的函数，加上每个包的 `page.js` 所提供的内容。TypeScript 页面用 `/// <reference types="@crossbind/extension-app/app" />` 读取它的类型，就像读取 `vite/client` 的类型一样。',
    '`without` leaves out those it names, of every kind, with their commands, stores and installers:':
        '`without` 会排除它所列出的各类扩展，连同它们的命令、商店和安装程序：',
    "A page that calls one of their functions then hears that the app has no such function. One whose option the app's config sets to something stops the build, as `without: ['links']` with `app({ urlSchemes })`, as nothing would honor it. An extension may still take a role of one it leaves out.":
        "此后，调用其中某个函数的页面会得知应用没有这个函数。如果应用的配置为被排除的扩展的某个选项设置了值，构建会停止，例如同时使用 `without: ['links']` 和 `app({ urlSchemes })`，因为没有任何扩展会执行这项设置。扩展仍然可以承担被排除扩展的某个角色。",
    "Each of the host's own extensions holds roles, which an app's extension takes with `roles`: `menu` holds `menu`, `tray` and `notification`, `page-navigation` holds `page-navigation` and `page-authentication`, and each other one the role of its own name. The extension that takes a role takes its calls and hooks, and answers them as the host's does: by the same names, with the options the page's `@crossbind/extension-app/page` sends, and with the results [The app's functions](/reference/js/app/#the-app-s-functions) gives. The host's extension leaves it the functions of that role, whose names start with the role's and a dot, and the hooks of the page's requests the role takes, and goes on with its other roles; one left with none is not built in. An app's `acme-tray` takes `tray.set` and `tray.remove`, and the host's `menu` goes on with the menus and the notifications:":
        '宿主自带的每个扩展都承担若干角色，应用的扩展可以用 `roles` 接管这些角色：`menu` 承担 `menu`、`tray` 和 `notification`，`page-navigation` 承担 `page-navigation` 和 `page-authentication`，其他每个扩展承担与其名称相同的角色。接管角色的扩展会接收该角色的调用和钩子，并像宿主的扩展那样响应：使用相同的名称，接收页面的 `@crossbind/extension-app/page` 发送的选项，并返回[应用的函数](/reference/js/app/#the-app-s-functions)中给出的结果。宿主的扩展会把该角色的函数（名称以角色名加一个点开头）以及该角色所接管的页面请求钩子交给它，自己继续承担其他角色；不再承担任何角色的扩展不会被构建进应用。应用的 `acme-tray` 接管 `tray.set` 和 `tray.remove`，宿主的 `menu` 则继续负责菜单和通知：',
    "Windows shows a notification as a balloon of a tray icon, so where an app's extension takes `tray` alone, the host's `notification.show()` shows an icon of the app's of its own beside that extension's until the notification goes; one that takes both shows them from its own. Two extensions that take one role stop the build, and one that takes several takes each, as `['page-navigation', 'page-downloads']`. An extension in a role's place gets its own options alone, as its call takes them or its `app:part.options` gives them, and the host's `app:part.options` does not run, so that the app's options the host's read, as `app({ urlSchemes })` is `links`', are its own to read, and it reads the app's id with `appId()`.":
        "Windows 把通知显示为托盘图标的气泡提示，因此当应用的扩展只接管 `tray` 时，宿主的 `notification.show()` 会在该扩展的图标旁边显示一个它自己的应用图标，直到通知消失；同时接管两者的扩展则用自己的图标显示通知。两个扩展接管同一个角色会让构建停止，接管多个角色的扩展则逐一接管，例如 `['page-navigation', 'page-downloads']`。取代某个角色的扩展只会得到它自己的选项（来自其调用或其 `app:part.options`），宿主的 `app:part.options` 不会运行，因此宿主的扩展所读取的应用选项（例如 `links` 读取的 `app({ urlSchemes })`）要由它自己读取，它用 `appId()` 读取应用的 id。",
    "An extension named as one of the host's own takes its place with the roles it held, saying so at each build, as a later crossbind may add one of a name an app has already. One named as a role that another of the host's holds, as `tray`, stops the build.":
        '与宿主自带的某个扩展同名的扩展，会连同那个扩展承担的角色取代它，并在每次构建时给出提示，因为以后的 crossbind 可能会添加一个应用已在使用的名称的扩展。与宿主的另一个扩展所承担的角色同名的扩展（例如 `tray`）会让构建停止。',
    "`back`: `back.take` with none, on Android alone, for pages of the role `app`: the call stays open while the page holds Back, sends the page `'taken'` once its callback on the activity's `OnBackInvokedDispatcher` holds Back, over the host's own and the keyboard's and under an overlay's, and `'back'` at each Back it takes but one while the keyboard shows in the activity's window, which takes the keyboard down and sends nothing; it lets go of Back as the call is cancelled, as the page lets go of it or goes.":
        "`back`：不带选项的 `back.take`，仅限 Android，用于 `app` 角色的页面：页面接管返回键期间，调用保持打开；一旦它在 activity 的 `OnBackInvokedDispatcher` 上的回调接管了返回键（优先于宿主自己的和键盘的回调，但低于浮层的回调），就向页面发送 `'taken'`；之后每次接管返回键时发送 `'back'`，但键盘在 activity 的窗口中显示时的那一次除外，那一次会收起键盘，不发送任何内容；调用被取消时（页面释放返回键或离开时），它会释放返回键。",
    "`dialog`: `dialog.open`, `dialog.save` and `dialog.message`, with the page's options; `dialog.message` for pages of the role `project` as well, as [Origins](/reference/extension-api/routes/#origins) tells.":
        '`dialog`：`dialog.open`、`dialog.save` 和 `dialog.message`，使用页面的选项；`dialog.message` 也适用于 `project` 角色的页面，参见[源](/reference/extension-api/routes/#origins)。',
    '`shell`: `shell.openExternal` with `{ url }`; `shell.openPath`, `shell.revealInFolder` and `shell.trash` with `{ path }`, in the places `shell({ openPath })` names.':
        '`shell`：带 `{ url }` 的 `shell.openExternal`；带 `{ path }` 的 `shell.openPath`、`shell.revealInFolder` 和 `shell.trash`，限于 `shell({ openPath })` 指定的位置。',
    "`menu`, holding `menu`, `tray` and `notification`: `menu.set` with `{ menus }`, `menu.popup` with `{ items, x, y }`, which answers the id clicked or null, `menu.setDock` with `{ items }`, `tray.set` with the page's options, `tray.remove` with none, and `notification.show` with the page's options; it sends the page the events of [Menus](/reference/js/app/#menus) and [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        '`menu`，承担 `menu`、`tray` 和 `notification`：带 `{ menus }` 的 `menu.set`；带 `{ items, x, y }` 的 `menu.popup`，返回被点击项的 id 或 null；带 `{ items }` 的 `menu.setDock`；使用页面选项的 `tray.set`；不带选项的 `tray.remove`；以及使用页面选项的 `notification.show`；它向页面发送[菜单](/reference/js/app/#menus)和[托盘与通知](/reference/js/app/#tray-and-notifications)中的事件。',
    '`power`: it sends the page the events `suspend` and `resume` of [Events and callbacks](/reference/js/app/#events-and-callbacks).':
        '`power`：向页面发送[事件与回调](/reference/js/app/#events-and-callbacks)中的 `suspend` 和 `resume` 事件。',
    "`links`: `onOpenUrl`, for the links of `app({ urlSchemes })` and a phone's `app({ links })`; it sends the page the held event `open-url`, `{ url }`, as [Links](/reference/app/links/#links) tells.":
        '`links`：`onOpenUrl`，用于 `app({ urlSchemes })` 的链接和手机上 `app({ links })` 的链接；它向页面发送被保留的事件 `open-url`，即 `{ url }`，参见[链接](/reference/app/links/#links)。',
    '`files`: `onOpenFiles`, for the files of `app({ fileTypes })` and of a type no extension owns; it sends the page the held event `open-files`, `{ paths }`, as [Files](/reference/app/links/#files) tells.':
        '`files`：`onOpenFiles`，用于 `app({ fileTypes })` 的文件以及没有扩展拥有的类型的文件；它向页面发送被保留的事件 `open-files`，即 `{ paths }`，参见[文件](/reference/app/links/#files)。',
    '`instance`: `onLaunch` and `onQuit`, with `launchedAgain()`, and the single instance `instance({ single })` asks for.':
        '`instance`：`onLaunch` 和 `onQuit`，以及 `launchedAgain()`，还有 `instance({ single })` 所要求的单实例。',
    "`page-dialogs`, `page-permissions`, `page-files`: The hooks of [the page's requests](/reference/extension-api/page/#the-page-s-requests).":
        '`page-dialogs`、`page-permissions`、`page-files`：[页面的请求](/reference/extension-api/page/#the-page-s-requests)中的钩子。',
    '`page-navigation`, holding `page-navigation` and `page-authentication`: The hooks of [Navigation](/reference/extension-api/page/#navigation), with `pageNavigation({ load })` as its options.':
        '`page-navigation`，承担 `page-navigation` 和 `page-authentication`：[导航](/reference/extension-api/page/#navigation)中的钩子，以 `pageNavigation({ load })` 作为其选项。',
    '`page-downloads`: The hook of [Downloads](/reference/extension-api/page/#downloads).':
        '`page-downloads`：[下载](/reference/extension-api/page/#downloads)中的钩子。',
    '`page-drops`: The hook of [Drops](/reference/extension-api/page/#drops); it sends the page the event `drop`, `{ paths, x, y }`.':
        '`page-drops`：[拖放](/reference/extension-api/page/#drops)中的钩子；它向页面发送 `drop` 事件，即 `{ paths, x, y }`。',
    '`page-feel`: `onWindow`, or on Android `onCreate`, where it has the page behave as [How the page behaves](/reference/app/page/#how-the-page-behaves) tells.':
        '`page-feel`：`onWindow`（在 Android 上为 `onCreate`），它在其中让页面按[页面的行为](/reference/app/page/#how-the-page-behaves)所述的方式运行。',
    '`page-location`: `onWindow`, where it gives a macOS page its `navigator.geolocation`, and `askPagePermission()`.':
        '`page-location`：`onWindow`，它在其中为 macOS 上的页面提供 `navigator.geolocation`；以及 `askPagePermission()`。',
    "crossbind's `activities`, `shortcuts` and `updater` are no host's: an app that uses one adds its package, as `crossbind add @crossbind/extension-updater`, and lists it with its options.":
        'crossbind 的 `activities`、`shortcuts` 和 `updater` 不属于宿主：使用其中之一的应用要添加它的包（例如 `crossbind add @crossbind/extension-updater`），并带着选项列出它。',
    '`activities.set` with `{ type, userInfo, webpageUrl }`, or `{}` for none, with `activities({ types })` as its options, and `onUserActivity`, for the user activities of those types; it sends the page the held event `user-activity`, `{ type, userInfo, webpageUrl }`, as [User activities](/reference/app/links/#user-activities) tells.':
        '带 `{ type, userInfo, webpageUrl }`（或表示没有活动的 `{}`）的 `activities.set`，以 `activities({ types })` 作为其选项；以及 `onUserActivity`，用于这些类型的用户活动；它向页面发送被保留的事件 `user-activity`，即 `{ type, userInfo, webpageUrl }`，参见[用户活动](/reference/app/links/#user-activities)。',
    '`onShortcutItem`, for the taps of the quick actions of `shortcuts({ items })`; it sends the page the held event `shortcut-item`, `{ type }`, as [Quick actions](/reference/app/links/#quick-actions) tells.':
        '`onShortcutItem`，用于 `shortcuts({ items })` 中快捷操作的点按；它向页面发送被保留的事件 `shortcut-item`，即 `{ type }`，参见[快捷操作](/reference/app/links/#quick-actions)。',
    '`updater.check` and `updater.install`, with none, from the manifest of `updater({ url, publicKey })`.':
        '不带选项的 `updater.check` 和 `updater.install`，依据 `updater({ url, publicKey })` 的清单。',
    'The page side': '页面端',
    "`invoke(name, options)` from `@crossbind/extension-app/page` calls one of the app's functions by its name, with options of JSON values and bytes, and resolves with its result or rejects with why it failed. An extension's package wraps its functions in its own, which check their arguments as the page gives them, and types them:":
        '来自 `@crossbind/extension-app/page` 的 `invoke(name, options)` 按名称调用应用的某个函数，选项由 JSON 值和字节组成，并以函数的结果完成，或以失败原因拒绝。扩展的包会把它的函数包装在自己的函数中，在页面传入参数时检查参数，并为它们提供类型：',
    "A third argument takes the call's messages and cancels it:": '第三个参数用于接收调用的消息并取消调用：',
    "`routeUrl(extension, path)` names a URL an extension's route serves, as `routeUrl('media', '/clips/intro.mp4')`, with the path as a URL holds it: escaped where it must be, with a query of its own after a `?`, and without a part `.` or `..`, which the URL would resolve to another extension's or the page's own. It needs no `initNative()`.":
        "`routeUrl(extension, path)` 给出扩展的路由所提供的 URL，例如 `routeUrl('media', '/clips/intro.mp4')`，路径的写法与它在 URL 中的写法相同：必要时进行转义，`?` 之后可以带自己的查询部分，并且不能包含 `.` 或 `..` 段，否则 URL 会解析到另一个扩展或页面自己的地址。它不需要 `initNative()`。",
};
