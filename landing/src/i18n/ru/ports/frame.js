// The Libraries page (src/ports/pages.js) and the frame every library's page shares, its install tabs
// (src/ports/platforms.js) and target labels (src/ports/catalog.js), in Russian, keyed by the English.
export default {
    '`wasm32`, single-threaded and multi-threaded': '`wasm32`, однопоточные и многопоточные сборки',
    '`arm64-v8a` devices and the `x86_64` emulator': 'устройства `arm64-v8a` и эмулятор `x86_64`',
    '`arm64` devices and simulators': 'устройства и симуляторы `arm64`',
    macOS: 'macOS',
    '`arm64` and `x64`, macOS 11 or later': '`arm64` и `x64`, macOS 11 или новее',
    Linux: 'Linux',
    '`x64` and `arm64`, glibc 2.28 or later': '`x64` и `arm64`, glibc 2.28 или новее',
    'Linux (musl)': 'Linux (musl)',
    '`x64` and `arm64`, musl 1.2.5 or later': '`x64` и `arm64`, musl 1.2.5 или новее',
    Windows: 'Windows',
    '`x64` and `arm64`, Windows 10 or later': '`x64` и `arm64`, Windows 10 или новее',
    '`wasm32-wasip3`, single-threaded': '`wasm32-wasip3`, однопоточные сборки',
    'Built for': 'Сборки',
    'Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.':
        'Работает в браузерах; Node.js и среды edge используют тот же пакет. Сборки: {builds}.',
    'crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.':
        'Сам crossbind приходит с плагином вашего бандлера; Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun и Next.js описаны в разделе [Плагины бандлеров]({href}).',
    'Prebuilt addon': 'Готовый аддон',
    'The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.':
        'Готовый пакет не требует сборки: npm устанавливает аддон для этой машины, а каждый биндинг\u00a0— это экспорт.',
    'The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.':
        'Пакет `-wasm` работает и в Node.js\u00a0— одним файлом для всех платформ и без нативной сборки. Запускайте Node через crossbind, и он будет собирать при каждом изменении нативных импортов.',
    '[Node.js]({href}#wasm) has the build a deployed app starts with.':
        'Сборка, с которой стартует развёрнутое приложение, описана в разделе [Node.js]({href}#wasm).',
    'With C++ of your own': 'С собственным C++',
    'Build the addon': 'Соберите аддон',
    'Your own headers and the library build into one addon. Install the platform packages you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.':
        'Ваши собственные заголовочные файлы и библиотека собираются в один аддон. Установите платформенные пакеты, которые поставляете; аддон и его загрузчик `dist/<name>.native.cjs` окажутся в `dist`.',
    "`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.":
        '`-p host` собирает платформу этой машины. Весь процесс описан в разделе [Node.js]({href}#addon).',
    'Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.':
        'Cloudflare Workers и среды edge, следующие их модели, запускают пакет `-wasm` однопоточно, без Worker и без OPFS. У Worker нет плагина бандлера, поэтому до {name} он добирается через ваш собственный заголовочный файл в `src/native`.',
    "A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.":
        'Бесплатный Worker получает 10 ms процессорного времени на запрос, а каждый тариф ограничивает размер Worker: сверьте с этим `.wasm` библиотеки. Остальное\u00a0— в разделе [Edge]({href}#cloudflare-workers).',
    'WASI 0.3': 'WASI 0.3',
    'Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.':
        'Spin, wasmCloud и `wasmtime serve` запускают HTTP-компонент, экспортирующий `wasi:http/handler`: ваш собственный обработчик в `src/native` и слинкованная с ним библиотека {name} из пакета `-wasi`.',
    'The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.':
        'Обработчик получает каждый запрос с телом целиком. Что он делает и чего пока не делает, описано в разделе [Edge]({href}#http).',
    "Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js.":
        'Главный процесс Electron загружает тот же аддон Node-API, что и Node.js, без пересборки под каждую версию Electron. Загрузите его там и передавайте результаты окну через IPC; в окне нет Node.js.',
    "A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.":
        "Упакованное приложение держит аддон и его данные вне архива asar, где их может прочитать нативный код: `asarUnpack: ['node_modules/@crossbind/**']` в electron-builder. Вся настройка описана в разделе [Electron]({href}).",
    'Built for {platform} {builds}.': 'Сборки для {platform}: {builds}.',
    'Built for {platform} {builds}, and {other} {otherBuilds}.':
        'Сборки для {platform}: {builds}; для {other}: {otherBuilds}.',
    'The whole flow, Expo included, is on the [React Native]({href}) page.':
        'Весь процесс, включая Expo, описан на странице [React Native]({href}).',
    "Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.":
        'Запускайте собственные инструменты командной строки {name} как есть или соберите свою программу: `main(int, char**)` в `src/native`, {name} как зависимость, сборка в нативный исполняемый файл или команду WASI.',
    'A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.':
        'Ваша собственная программа: `main(int, char**)` в `src/native`, {name} как зависимость, сборка в нативный исполняемый файл или команду WASI.',
    'Prebuilt tools': 'Готовые инструменты',
    'One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'Одна команда оригинального проекта поставляется как исполняемый npm-файл, собранный для `wasm32-wasip3`. Ей нужен `wasmtime` в `PATH` и не нужен компилятор\u00a0— см. [Исполняемые файлы]({href}#tools).',
    '{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'Команды оригинального проекта (их {count}) поставляются как исполняемые npm-файлы, собранные для `wasm32-wasip3`. Им нужен `wasmtime` в `PATH` и не нужен компилятор\u00a0— см. [Исполняемые файлы]({href}#tools).',
    'All {count} commands': 'Все команды ({count})',
    "`-p host` builds this machine's platform, `-p linux,linuxmusl,darwin,win32` all four; the musl executable is fully static.":
        '`-p host` собирает платформу этой машины, `-p linux,linuxmusl,darwin,win32`\u00a0— все четыре; исполняемый файл musl полностью статический.',
    '[The command-line tool under Examples](#{id}) is a whole program built this way.':
        '[Инструмент командной строки в разделе «Примеры»](#{id})\u00a0— целая программа, собранная таким способом.',
    'With your own build system': 'С собственной системой сборки',
    'Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.':
        'Каждый платформенный пакет поставляет заголовочные файлы, статические архивы и файлы pkg-config в `dist/prebuilt/<platform>-<arch>-mt-release`: добавьте его `lib/pkgconfig` в `PKG_CONFIG_PATH` или дерево в `CMAKE_PREFIX_PATH`, если оригинальный проект устанавливает конфигурации CMake. Библиотеке C++ и всему, что её линкует, нужен clang с `-stdlib=libc++`. Правила описаны в разделе [Исполняемые файлы]({href}#archives).',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.":
        'Каждый пример\u00a0— это небольшой заголовочный файл C++ и вызывающий его JavaScript с тем, что он вывел при сборке сайта. Вкладка **Только JavaScript** делает то же с собственными заголовочными файлами {name} и без файла C++. Последний пример\u00a0— целая программа на C++, собранная для WASI.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.":
        'Каждый пример\u00a0— это небольшой заголовочный файл C++ и вызывающий его JavaScript с тем, что он вывел при сборке сайта. Вкладка **Только JavaScript** делает то же с собственными заголовочными файлами {name} и без файла C++.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.':
        'Каждый пример\u00a0— это небольшой заголовочный файл C++ и вызывающий его JavaScript с тем, что он вывел при сборке сайта. Последний пример\u00a0— целая программа на C++, собранная для WASI.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.':
        'Каждый пример\u00a0— это небольшой заголовочный файл C++ и вызывающий его JavaScript с тем, что он вывел при сборке сайта.',
    'Setup for the JavaScript only examples': 'Настройка для примеров «Только JavaScript»',
    'Imported straight from JavaScript, the headers need this configuration today; its comments say why.':
        'При импорте прямо из JavaScript заголовочным файлам сегодня нужна такая конфигурация; почему\u00a0— сказано в её комментариях.',
    '{summary}. Prebuilt for {targets}.': '{summary}. Готовые сборки: {targets}.',
    'no published target yet': 'опубликованных целей пока нет',
    '{summary}.': '{summary}.',
    'Port recipe': 'Рецепт порта',
    'Upstream source': 'Исходники оригинального проекта',
    'Web and Node.js': 'Веб и Node.js',
    'WASI library': 'Библиотека WASI',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.':
        'Готовые библиотеки C и C++, каждая скомпилирована из закреплённых исходников оригинального проекта и поставляется для платформ: {targets} и {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.':
        'Готовые библиотеки C и C++, каждая скомпилирована из закреплённых исходников оригинального проекта и поставляется для платформы {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source.':
        'Готовые библиотеки C и C++, каждая скомпилирована из закреплённых исходников оригинального проекта.',
    '{libraries} C and C++ libraries prebuilt for the web, Node.js, iOS, Android and WASI, plus the command-line tools of {tools} of them as npm executables.':
        'Готовые библиотеки C и C++ для веба, Node.js, iOS, Android и WASI (всего {libraries}), а также инструменты командной строки части из них (сейчас {tools}) в виде исполняемых npm-файлов.',
    '{count} of them also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).':
        'Часть из них (сейчас {count}) также поставляет свои инструменты командной строки как исполняемые npm-файлы, работающие на wasmtime; см. [Исполняемые файлы]({href}#tools).',
};
