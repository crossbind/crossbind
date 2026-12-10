// The guide's "Electron" page (src/guide/pages/electron.js) in Russian, keyed by its English.
export default {
    Electron: 'Electron',
    "Load a Node-API addon in Electron's main process, call it from the window, and package the app.":
        'Загрузите аддон Node-API в главном процессе Electron, вызывайте его из окна и упакуйте приложение.',
    "Electron's main process is Node.js, so it loads the same Node-API addon crossbind builds for [Node.js](/guide/node/#addon). The window has no Node.js: a preload script exposes the calls it needs, and the main process answers them over IPC.":
        'Главный процесс Electron\u00a0— это Node.js, поэтому он загружает тот же аддон Node-API, который crossbind собирает для [Node.js](/guide/node/#addon). В окне Node.js нет: preload-скрипт открывает нужные ему вызовы, а главный процесс отвечает на них через IPC.',
    Setup: 'Настройка',
    'Start from the template:': 'Начните с шаблона:',
    'Or, in an existing app, add this config and build the addon:':
        'Или в существующем приложении добавьте эту конфигурацию и соберите аддон:',
    "C++ goes in `src/native`. The build writes this machine's addons, one per architecture, as `dist/my-app.<platform>-<arch>.node`, and the loader `dist/my-app.native.cjs`, which picks one at run time. `-p darwin,linux,win32` builds all three desktop platforms.":
        'C++ лежит в `src/native`. Сборка записывает аддоны этой машины, по одному на архитектуру, как `dist/my-app.<platform>-<arch>.node`, и загрузчик `dist/my-app.native.cjs`, который выбирает нужный во время выполнения. `-p darwin,linux,win32` собирает все три десктопные платформы.',
    'The addon in the main process': 'Аддон в главном процессе',
    'Load the addon in the main process and answer the window over IPC:':
        'Загрузите аддон в главном процессе и отвечайте окну через IPC:',
    "The page calls `await window.native.sample()` and keeps Electron's sandbox. A prebuilt library works the same way: install its `-standalone-napi` package and import it in the main process, as on [Node.js](/guide/node/#addon).":
        'Страница вызывает `await window.native.sample()` и сохраняет изолированную среду (sandbox) Electron. Готовая библиотека работает так же: установите её пакет `-standalone-napi` и импортируйте его в главном процессе, как в [Node.js](/guide/node/#addon).',
    'Nothing is rebuilt per Electron version: Node-API is ABI-stable, so the same addon loads in Node.js and in Electron, on Windows too, and `electron-rebuild` is not needed.':
        'Ничего не пересобирается под каждую версию Electron: Node-API стабилен на уровне ABI, поэтому один и тот же аддон загружается в Node.js и в Electron, в том числе в Windows, и `electron-rebuild` не нужен.',
    Packaging: 'Упаковка',
    "Keep crossbind's output outside the asar archive: a library's native code reads its data, such as `proj.db`, with file APIs that cannot open a file inside the archive. With electron-builder:":
        'Держите результат crossbind вне архива asar: нативный код библиотеки читает свои данные, например `proj.db`, файловыми API, которые не могут открыть файл внутри архива. С electron-builder:',
    "`directories.output` moves electron-builder's output out of `dist`, where crossbind writes, and `dist/prebuilt` (the static archives the addon was linked from) stays out of the app. Package each platform with its addons in `dist`; the loader picks the one for the machine.":
        '`directories.output` выносит результат electron-builder из `dist`, куда пишет crossbind, а `dist/prebuilt` (статические архивы, из которых слинкован аддон) не попадает в приложение. Упаковывайте каждую платформу с её аддонами в `dist`; загрузчик выберет нужный для машины.',
    "A library's `-standalone-napi` package keeps its data in its own `dist/data`, so unpack `node_modules/@crossbind/**` as well. Electron Forge takes `packagerConfig.asar.unpackDir: 'dist'`, and under pnpm it also wants `node-linker=hoisted`.":
        "Пакет `-standalone-napi` библиотеки хранит свои данные в собственном `dist/data`, поэтому распакуйте также `node_modules/@crossbind/**`. Electron Forge принимает `packagerConfig.asar.unpackDir: 'dist'`, а под pnpm ему также нужен `node-linker=hoisted`.",
    Limits: 'Ограничения',
    "**macOS addons build only on a Mac** with Xcode's command line tools. Linux and Windows addons build in Docker on any host, a Mac included.":
        '**Аддоны для macOS собираются только на Mac** с инструментами командной строки Xcode. Аддоны для Linux и Windows собираются в Docker на любом хосте, включая Mac.',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker of the main process; `initNative()` there rejects with an error.':
        '**Одно окружение Node на процесс.** Аддон нельзя загрузить повторно в worker из `worker_threads` главного процесса; `initNative()` там отклоняется с ошибкой.',
    '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) is a complete app with electron-builder packaging, and a test that CI runs on macOS, Linux and Windows.':
        '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron)\u00a0— готовое приложение с упаковкой через electron-builder и тестом, который CI запускает на macOS, Linux и Windows.',
};
