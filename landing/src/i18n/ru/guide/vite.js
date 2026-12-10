// The guide's "Vite" page (src/guide/pages/vite.js) in Russian, keyed by its English.
export default {
    Vite: 'Vite',
    "Add crossbind to a Vite project: crossbind() beside your framework's plugin, a dev server that rebuilds the wasm, and a build that ships it.":
        'Добавьте crossbind в проект Vite: crossbind() рядом с плагином вашего фреймворка, dev-сервер, который пересобирает wasm, и сборка, которая его поставляет.',
    "`crossbind()` in Vite's plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.":
        '`crossbind()` в плагинах Vite превращает каждый импортируемый вами заголовочный файл и файл `.rs` в модуль. `vite` пересобирает wasm при изменении нативного файла и перезагружает страницу, а `vite build` помещает его рядом с вашим бандлом. React, Vue, Svelte, Solid и Preact не требуют ничего, кроме собственного плагина.',
    'Set up': 'Настройка',
    "Add `crossbind()` to the plugins, beside your framework's:":
        'Добавьте `crossbind()` в плагины рядом с плагином вашего фреймворка:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Остальная часть проекта\u00a0— `crossbind.config.js`, C++ в `src/native` и заголовочный файл, который импортирует страница,\u00a0— одинакова для всех бандлеров: см. [Браузер](/guide/browser/#setup).',
    'Develop and build': 'Разработка и сборка',
    'The plugin:': 'Плагин:',
    'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;':
        'отправляет `Cross-Origin-Opener-Policy` и `Cross-Origin-Embedder-Policy` из dev-сервера и из `vite preview`, поэтому многопоточная сборка работает без вашей настройки сервера;',
    'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;':
        'наблюдает за нативными исходниками, `paths.native` (по умолчанию `src/native`): сохранение файла `.cpp`, `.h` или `.rs` там пересобирает wasm и перезагружает страницу;',
    'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;':
        'раздаёт `/crossbind.js`, `/crossbind.wasm` и `/crossbind.data.txt` из последней сборки;',
    "loads them from Vite's `base`, so a build with `--base /app/` runs from `/app/`.":
        'загружает их из `base` Vite, поэтому сборка с `--base /app/` работает из `/app/`.',
    '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).':
        '`crossbind app dev` и `crossbind app build` тоже запускают Vite, чтобы сделать из страницы приложение: см. [Приложения](/guide/apps/).',
    'Threads in production': 'Потоки в продакшене',
    "The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: 'mt'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build's output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.":
        "Плагин отправляет заголовки изоляции только из dev-сервера и `vite preview`. Многопоточная сборка (`target.runtime: 'mt'`) работает в `vite preview` и не работает на хостинге, который их не отправляет, причём вывод сборки ни о чём не предупреждает: задайте их на хостинге, как показано для каждого в разделе [Потоки и worker](/guide/threads/#coop-coep). Однопоточной сборке они не нужны.",
    'Check it': 'Проверка',
    '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.':
        '`npx vite` запускается, и вкладка Network не показывает 404 для `/crossbind.js`, `/crossbind.wasm` или `/crossbind.data.txt`.',
    'A call into the C++ returns, after `await initNative()`.':
        'Вызов C++ после `await initNative()` возвращает результат.',
    '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx vite build` записывает в `dist/` бандл, `crossbind.js` и `crossbind.wasm`.',
    '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.':
        '`npx vite preview` раздаёт сборку, и на многопоточной странице в консоли `crossOriginIsolated === true`.',
    Pitfalls: 'Подводные камни',
    '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.':
        '**Собственные заголовки изоляции.** Плагин уже отправляет их при разработке и предпросмотре: ещё один слой только запутает следующего читателя конфигурации.',
    "**crossbind's paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.":
        '**Пути crossbind в конфигурации Vite.** Плагин читает их из `crossbind.config.js`: меняйте их там.',
    "**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: 'mt'`.":
        "**Не та среда выполнения, которую вы имели в виду.** Потоки не работают, пока `crossbind.config.js` не задаст `target.runtime: 'mt'`.",
    '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.':
        '**Ошибка сборки, хотя страница загружается.** Dev-сервер показывает сбой в своём оверлее, а страница работает на последней удачной сборке: однократный `npx vite build` покажет ошибку полностью.',
    '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.':
        '**Нет пересборки после правки C++.** Dev-сервер наблюдает за `paths.native`: если исходники перенесены из `src/native`, укажите в нём новое место.',
    'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).':
        'Готовые проекты: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) и [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).',
};
