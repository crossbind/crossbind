// The reference's "The host's own extensions and the page side" page (src/reference/pages/extension-api/host.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Native jobs':
        '原生工作',
    'All three limits must be positive integers. The job limit includes queued work, running jobs and pending replies. The byte budget covers native inputs.':
        '三個上限都必須是正整數。工作數包含佇列中的工作、執行中的工作和待傳送的回覆。位元組預算用於原生輸入。',
    'A batch runs in order as one job. Cancellation stops further work. Completed changes remain. A worker may keep its slot until it returns.':
        '同一批次會當作一項工作依序執行。取消會停止後續操作，已完成的變更會保留。工作執行緒可能會占用名額直到返回。',
    'The page queue limits simultaneous calls, waiting calls and waiting bytes. Host limits still apply. Dispose of unused native buffers.':
        '頁面佇列限制同時呼叫數、等候中的呼叫數和位元組數。主機的限制仍然有效。請釋放未使用的原生緩衝區。',
    '[Process bytes on a worker](/guide/writing-an-extension/#buffer-job)':
        '[在工作執行緒上處理位元組](/guide/writing-an-extension/#buffer-job)',
    "The host's own extensions and the page side": '宿主自己的擴充功能與頁面端',
    "The extensions the app host brings, and an extension's JavaScript on the page.":
        '應用程式宿主帶來的擴充功能，以及擴充功能在頁面上的 JavaScript。',
    'The extensions every app has through its host, and the JavaScript an extension gives the page.':
        '每個應用程式透過其宿主擁有的擴充功能，以及擴充功能提供給頁面的 JavaScript。',
    "The host's own extensions": '宿主自己的擴充功能',
    "Each is a package of the repository's `extensions/`, `@crossbind/extension-<name>`, among the dependencies of `@crossbind/extension-app`, as crossbind's stores and installers are: an app has them by having the host, and crossbind finds them through it, as `pnpm` shows them to the host alone. The host's `package.json` is the one list of them, with its `js/app.js` and `app.d.ts`, which put together what each gives the page. Each says the rest of itself in its own `crossbind.extension.js`: `holds`, the roles it holds where they are more than its name; `reads`, the options of the app it reads, by their paths in `app({ … })`, where it reads any; and `app:part.options`, which takes them, or its call's, and leaves out of an app one that has nothing to do there. An app sets one's options by installing its package and listing it with them, as `crossbind add @crossbind/extension-shell` lists `shell()`, whose call then takes `{ openPath: ['logs'] }`: the one listed takes the place of the host's, saying nothing, as it is the same.":
        "每個都是儲存庫 `extensions/` 中的一個套件，即 `@crossbind/extension-<name>`，與 crossbind 的商店和安裝程式一樣，屬於 `@crossbind/extension-app` 的依賴套件：應用程式擁有宿主，也就擁有了它們，crossbind 透過宿主找到它們，因為 `pnpm` 只讓宿主看到它們。宿主的 `package.json` 是它們唯一的清單，宿主的 `js/app.js` 和 `app.d.ts` 則彙整了每個擴充功能提供給頁面的內容。每個擴充功能在自己的 `crossbind.extension.js` 中說明其餘部分：`holds`，它擔任的角色（如果不只是它的名稱）；`reads`，它讀取的應用程式選項（如果有的話），依它們在 `app({ … })` 中的路徑列出；以及 `app:part.options`，它接收這些選項或其呼叫的選項，並讓在應用程式中無事可做的擴充功能不被納入應用程式。應用程式要設定其中某個擴充功能的選項，就安裝它的套件並連同選項列出它，例如 `crossbind add @crossbind/extension-shell` 會列出 `shell()`，之後它的呼叫就可以接收 `{ openPath: ['logs'] }`：列出的擴充功能會取代宿主的那一個，不會給出任何提示，因為兩者是同一個擴充功能。",
    'The page calls them through `@crossbind/extension-app/page`, whose functions serve any extension that holds their role. An app\'s bundler plugin takes it from the host: the functions in `@crossbind/core-app-page`, with what each package\'s `page.js` gives. A TypeScript page reads its types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s.':
        '頁面透過 `@crossbind/extension-app/page` 呼叫它們，其函式為擔任相應角色的任何擴充功能服務。應用程式的打包工具外掛從宿主取得它：`@crossbind/core-app-page` 中的函式，加上每個套件的 `page.js` 所提供的內容。TypeScript 頁面以 `/// <reference types="@crossbind/extension-app/app" />` 讀取它的型別，就像讀取 `vite/client` 的型別一樣。',
    '`without` leaves out those it names, of every kind, with their commands, stores and installers:':
        '`without` 會排除它所指名的各類擴充功能，連同它們的指令、商店和安裝程式：',
    "A page that calls one of their functions then hears that the app has no such function. One whose option the app's config sets to something stops the build, as `without: ['links']` with `app({ urlSchemes })`, as nothing would honor it. An extension may still take a role of one it leaves out.":
        "此後，呼叫其中某個函式的頁面會得知應用程式沒有這個函式。應用程式的設定若為被排除之擴充功能的某個選項設定了值，建置就會停止，例如同時使用 `without: ['links']` 和 `app({ urlSchemes })`，因為沒有任何擴充功能會遵循它。擴充功能仍然可以接手被排除之擴充功能的某個角色。",
    "Each of the host's own extensions holds roles, which an app's extension takes with `roles`: `menu` holds `menu`, `tray` and `notification`, `page-navigation` holds `page-navigation` and `page-authentication`, and each other one the role of its own name. The extension that takes a role takes its calls and hooks, and answers them as the host's does: by the same names, with the options the page's `@crossbind/extension-app/page` sends, and with the results [The app's functions](/reference/js/app/#the-app-s-functions) gives. The host's extension leaves it the functions of that role, whose names start with the role's and a dot, and the hooks of the page's requests the role takes, and goes on with its other roles; one left with none is not built in. An app's `acme-tray` takes `tray.set` and `tray.remove`, and the host's `menu` goes on with the menus and the notifications:":
        '宿主自己的每個擴充功能都擔任若干角色，應用程式的擴充功能可以用 `roles` 接手這些角色：`menu` 擔任 `menu`、`tray` 和 `notification`，`page-navigation` 擔任 `page-navigation` 和 `page-authentication`，其他每個擴充功能則擔任與其名稱相同的角色。接手角色的擴充功能會接收該角色的呼叫和 hook，並像宿主的擴充功能那樣回應：使用相同的名稱、接收頁面的 `@crossbind/extension-app/page` 傳送的選項，並回傳[應用程式的函式](/reference/js/app/#the-app-s-functions)中給出的結果。宿主的擴充功能會把該角色的函式（名稱以角色名稱加一個點開頭）以及該角色接手的頁面請求 hook 交給它，自己繼續擔任其他角色；不再擔任任何角色的擴充功能不會被建置進應用程式。應用程式的 `acme-tray` 接手 `tray.set` 和 `tray.remove`，宿主的 `menu` 則繼續負責選單和通知：',
    "Windows shows a notification as a balloon of a tray icon, so where an app's extension takes `tray` alone, the host's `notification.show()` shows an icon of the app's of its own beside that extension's until the notification goes; one that takes both shows them from its own. Two extensions that take one role stop the build, and one that takes several takes each, as `['page-navigation', 'page-downloads']`. An extension in a role's place gets its own options alone, as its call takes them or its `app:part.options` gives them, and the host's `app:part.options` does not run, so that the app's options the host's read, as `app({ urlSchemes })` is `links`', are its own to read, and it reads the app's id with `appId()`.":
        "Windows 以系統匣圖示的氣球提示顯示通知，因此當應用程式的擴充功能只接手 `tray` 時，宿主的 `notification.show()` 會在該擴充功能的圖示旁邊顯示一個它自己的應用程式圖示，直到通知消失；同時接手兩者的擴充功能則從自己的圖示顯示通知。兩個擴充功能接手同一個角色會讓建置停止，接手多個角色的擴充功能則逐一接手，例如 `['page-navigation', 'page-downloads']`。取代某個角色的擴充功能只會得到它自己的選項（來自其呼叫或其 `app:part.options`），宿主的 `app:part.options` 不會執行，因此宿主的擴充功能所讀取的應用程式選項（例如 `links` 讀取的 `app({ urlSchemes })`）要由它自己讀取，它以 `appId()` 讀取應用程式的 id。",
    "An extension named as one of the host's own takes its place with the roles it held, saying so at each build, as a later crossbind may add one of a name an app has already. One named as a role that another of the host's holds, as `tray`, stops the build.":
        '與宿主自己的某個擴充功能同名的擴充功能，會連同那個擴充功能擔任的角色取代它，並在每次建置時給出提示，因為之後的 crossbind 可能會加入一個與應用程式已在使用之名稱同名的擴充功能。與宿主另一個擴充功能所擔任的角色同名的擴充功能（例如 `tray`）會讓建置停止。',
    "`back`: `back.take` with none, on Android alone, for pages of the role `app`: the call stays open while the page holds Back, sends the page `'taken'` once its callback on the activity's `OnBackInvokedDispatcher` holds Back, over the host's own and the keyboard's and under an overlay's, and `'back'` at each Back it takes but one while the keyboard shows in the activity's window, which takes the keyboard down and sends nothing; it lets go of Back as the call is cancelled, as the page lets go of it or goes.":
        "`back`：不帶選項的 `back.take`，僅限 Android，用於 `app` 角色的頁面：頁面占用返回鍵期間，呼叫會保持開啟；一旦它在 activity 的 `OnBackInvokedDispatcher` 上的回呼占用了返回鍵（優先於宿主自己的和鍵盤的回呼，但低於覆疊層的回呼），就向頁面傳送 `'taken'`；之後每次接收到返回鍵都傳送 `'back'`，但鍵盤在 activity 的視窗中顯示時的那一次除外，那一次會收起鍵盤，不傳送任何內容；呼叫被取消時（頁面釋放返回鍵或離開時），它會釋放返回鍵。",
    "`dialog`: `dialog.open`, `dialog.save` and `dialog.message`, with the page's options; `dialog.message` for pages of the role `project` as well, as [Origins](/reference/extension-api/routes/#origins) tells.":
        '`dialog`：`dialog.open`、`dialog.save` 和 `dialog.message`，使用頁面的選項；`dialog.message` 也適用於 `project` 角色的頁面，如[來源](/reference/extension-api/routes/#origins)所述。',
    '`language`, in an app of `app({ languages })`: `language.read` with none and `language.choose` with `{ language }`, a code or null. Each answers `{ languages, preferred, chosen }`; on Windows and Linux `languages` alone, and the page keeps the choice.':
        '`language`，用於使用 `app({ languages })` 的應用程式：`language.read` 不帶選項，`language.choose` 帶 `{ language }`，即語言代碼或 null。兩者都傳回 `{ languages, preferred, chosen }`；在 Windows 和 Linux 上只傳回 `languages`，由頁面保存選擇。',
    '`shell`: `shell.openExternal` with `{ url }`; `shell.openPath`, `shell.revealInFolder` and `shell.trash` with `{ path }`, in the places `shell({ openPath })` names.':
        '`shell`：帶 `{ url }` 的 `shell.openExternal`；帶 `{ path }` 的 `shell.openPath`、`shell.revealInFolder` 和 `shell.trash`，限於 `shell({ openPath })` 指定的位置。',
    "`menu`, holding `menu`, `tray` and `notification`: `menu.set` with `{ menus }`, `menu.popup` with `{ items, x, y }`, which answers the id clicked or null, `menu.setDock` with `{ items }`, `tray.set` with the page's options, `tray.remove` with none, and `notification.show` with the page's options; it sends the page the events of [Menus](/reference/js/app/#menus) and [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        '`menu`，擔任 `menu`、`tray` 和 `notification`：帶 `{ menus }` 的 `menu.set`；帶 `{ items, x, y }` 的 `menu.popup`，回傳被點按項目的 id 或 null；帶 `{ items }` 的 `menu.setDock`；使用頁面選項的 `tray.set`；不帶選項的 `tray.remove`；以及使用頁面選項的 `notification.show`；它向頁面傳送[選單](/reference/js/app/#menus)和[系統匣與通知](/reference/js/app/#tray-and-notifications)中的事件。',
    '`power`: it sends the page the events `suspend` and `resume` of [Events and callbacks](/reference/js/app/#events-and-callbacks).':
        '`power`：它向頁面傳送[事件與回呼](/reference/js/app/#events-and-callbacks)中的 `suspend` 和 `resume` 事件。',
    "`links`: `onOpenUrl`, for the links of `app({ urlSchemes })` and a phone's `app({ links })`; it sends the page the held event `open-url`, `{ url }`, as [Links](/reference/app/links/#links) tells.":
        '`links`：`onOpenUrl`，用於 `app({ urlSchemes })` 的連結和手機上 `app({ links })` 的連結；它向頁面傳送被保留的事件 `open-url`，即 `{ url }`，如[連結](/reference/app/links/#links)所述。',
    '`files`: `onOpenFiles`, for the files of `app({ fileTypes })` and of a type no extension owns; it sends the page the held event `open-files`, `{ paths }`, as [Files](/reference/app/links/#files) tells.':
        '`files`：`onOpenFiles`，用於 `app({ fileTypes })` 的檔案，以及沒有擴充功能擁有之類型的檔案；它向頁面傳送被保留的事件 `open-files`，即 `{ paths }`，如[檔案](/reference/app/links/#files)所述。',
    '`instance`: `onLaunch` and `onQuit`, with `launchedAgain()`, and the single instance `instance({ single })` asks for.':
        '`instance`：`onLaunch` 和 `onQuit`，以及 `launchedAgain()`，還有 `instance({ single })` 所要求的單一實例。',
    "`page-dialogs`, `page-permissions`, `page-files`: The hooks of [the page's requests](/reference/extension-api/page/#the-page-s-requests).":
        '`page-dialogs`、`page-permissions`、`page-files`：[頁面的請求](/reference/extension-api/page/#the-page-s-requests)中的 hook。',
    '`page-navigation`, holding `page-navigation` and `page-authentication`: The hooks of [Navigation](/reference/extension-api/page/#navigation), with `pageNavigation({ load })` as its options.':
        '`page-navigation`，擔任 `page-navigation` 和 `page-authentication`：[導覽](/reference/extension-api/page/#navigation)中的 hook，以 `pageNavigation({ load })` 作為其選項。',
    '`page-downloads`: The hook of [Downloads](/reference/extension-api/page/#downloads).':
        '`page-downloads`：[下載](/reference/extension-api/page/#downloads)中的 hook。',
    '`page-drops`: The hook of [Drops](/reference/extension-api/page/#drops); it sends the page the event `drop`, `{ paths, x, y }`.':
        '`page-drops`：[拖放](/reference/extension-api/page/#drops)中的 hook；它向頁面傳送 `drop` 事件，即 `{ paths, x, y }`。',
    '`page-feel`: `onWindow`, or on Android `onCreate`, where it has the page behave as [How the page behaves](/reference/app/page/#how-the-page-behaves) tells.':
        '`page-feel`：`onWindow`（在 Android 上為 `onCreate`），它在其中讓頁面依[頁面的行為](/reference/app/page/#how-the-page-behaves)所述的方式運作。',
    '`page-location`: `onWindow`, where it gives a macOS page its `navigator.geolocation`, and `askPagePermission()`.':
        '`page-location`：`onWindow`，它在其中為 macOS 上的頁面提供 `navigator.geolocation`；以及 `askPagePermission()`。',
    "crossbind's `activities`, `shortcuts` and `updater` are no host's: an app that uses one adds its package, as `crossbind add @crossbind/extension-updater`, and lists it with its options.":
        'crossbind 的 `activities`、`shortcuts` 和 `updater` 不屬於宿主：使用其中之一的應用程式要加入它的套件（例如 `crossbind add @crossbind/extension-updater`），並連同選項列出它。',
    '`activities.set` with `{ type, userInfo, webpageUrl }`, or `{}` for none, with `activities({ types })` as its options, and `onUserActivity`, for the user activities of those types; it sends the page the held event `user-activity`, `{ type, userInfo, webpageUrl }`, as [User activities](/reference/app/links/#user-activities) tells.':
        '帶 `{ type, userInfo, webpageUrl }`（或表示沒有活動的 `{}`）的 `activities.set`，以 `activities({ types })` 作為其選項；以及 `onUserActivity`，用於這些類型的使用者活動；它向頁面傳送被保留的事件 `user-activity`，即 `{ type, userInfo, webpageUrl }`，如[使用者活動](/reference/app/links/#user-activities)所述。',
    '`onShortcutItem`, for the taps of the quick actions of `shortcuts({ items })`; it sends the page the held event `shortcut-item`, `{ type }`, as [Quick actions](/reference/app/links/#quick-actions) tells.':
        '`onShortcutItem`，用於使用者點一下 `shortcuts({ items })` 的快速動作時；它向頁面傳送被保留的事件 `shortcut-item`，即 `{ type }`，如[快速動作](/reference/app/links/#quick-actions)所述。',
    '`updater.check` and `updater.install`, with none, from the manifest of `updater({ url, publicKey })`.':
        '不帶選項的 `updater.check` 和 `updater.install`，依據 `updater({ url, publicKey })` 的資訊清單。',
    'The page side': '頁面端',
    "`invoke(name, options)` from `@crossbind/extension-app/page` calls one of the app's functions by its name, with options of JSON values and bytes, and resolves with its result or rejects with why it failed. An extension's package wraps its functions in its own, which check their arguments as the page gives them, and types them:":
        '`@crossbind/extension-app/page` 的 `invoke(name, options)` 依名稱呼叫應用程式的某個函式，選項由 JSON 值和位元組組成，成功時傳回函式的結果，失敗時以失敗原因拒絕。擴充功能的套件會把它的函式包裝在自己的函式中，在頁面傳入引數時檢查引數，並為它們加上型別：',
    "A third argument takes the call's messages and cancels it:": '第三個引數用於接收呼叫的訊息並取消呼叫：',
    "`routeUrl(extension, path)` names a URL an extension's route serves, as `routeUrl('media', '/clips/intro.mp4')`, with the path as a URL holds it: escaped where it must be, with a query of its own after a `?`, and without a part `.` or `..`, which the URL would resolve to another extension's or the page's own. It needs no `initNative()`.":
        "`routeUrl(extension, path)` 指名擴充功能的路由所提供的 URL，例如 `routeUrl('media', '/clips/intro.mp4')`，路徑的寫法與它在 URL 中的寫法相同：必要時加以跳脫，`?` 之後可以帶自己的查詢字串，並且不能包含 `.` 或 `..` 部分，否則 URL 會解析到另一個擴充功能或頁面自己的位址。它不需要 `initNative()`。",
};
