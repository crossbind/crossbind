// The vite extension's page, its README (extensions/vite/README.md), in Russian, keyed by its English.
export default {
    vite: 'vite',
    "`crossbind()` in Vite's plugin list: a web build's page, an app's page and a preview's.":
        '`crossbind()` в списке плагинов Vite: страница веб-сборки, страница приложения и страница превью.',
    npm: 'npm',
    Source: 'Исходный код',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Оно входит в зависимости crossbind: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    "A page imports a header as a module, as `import { initNative, Native } from './native/native.h'` does. `vite` serves the glue the page's boot code asks for, linked again after the native code changes, and `vite build` puts `crossbind.js` and `crossbind.wasm` beside the page.":
        "Страница импортирует заголовочный файл как модуль, как это делает `import { initNative, Native } from './native/native.h'`. `vite` отдаёт связующий код, который запрашивает код запуска страницы, и линкует его заново после изменения нативного кода, а `vite build` кладёт `crossbind.js` и `crossbind.wasm` рядом со страницей.",
    Builds: 'Сборки',
    'A web build: wasm for a browser, multithreaded where `crossbind.config.js` asks for it, which the dev server and `vite preview` serve with the headers that isolate the page.':
        'Веб-сборка: wasm для браузера, многопоточный там, где этого требует `crossbind.config.js`; сервер разработки и `vite preview` отдают его с заголовками изоляции страницы.',
    "An app's build, as `crossbind app build` and `crossbind app dev` run Vite: the app's host, and the session that opens the app and opens it again after a native change.":
        'Сборка приложения, когда Vite запускают `crossbind app build` и `crossbind app dev`: хост приложения и сеанс, который открывает приложение и открывает его заново после изменения нативного кода.',
    'A preview, which `crossbind app preview` runs.': 'Превью, которое запускает `crossbind app preview`.',
    Replace: 'Замена',
    'An extension named `vite` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Его место занимает расширение с именем `vite`, которое перечислено в `crossbind.config.js` и имеет собственную интеграцию.',
};
