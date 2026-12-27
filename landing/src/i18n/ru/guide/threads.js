// The guide's "Threads and workers" page (src/guide/pages/threads.js) in Russian, keyed by its English.
export default {
    'Threads and workers': 'Потоки и worker',
    'st versus mt, useWorker, and the COOP/COEP headers production needs.':
        'st и mt, useWorker и заголовки COOP/COEP, которые нужны в продакшене.',
    "Two independent switches: `threading: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "Два независимых переключателя: `threading: 'st' | 'mt'`\u00a0— это выбор во время сборки, есть ли потоки внутри wasm-модуля, а `useWorker`\u00a0— выбор во время выполнения, в каком потоке JavaScript работает модуль. Используйте любой из них, оба или ни одного.",
    'The two axes': 'Две оси',
    "threading: 'st'": "threading: 'st'",
    "threading: 'mt'": "threading: 'mt'",
    '`useWorker: true`, the browser default': '`useWorker: true`, по умолчанию в браузере',
    'wasm in one Web Worker, main thread stays free': 'wasm в одном Web Worker, основной поток остаётся свободным',
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        'wasm в worker, pthreads запускаются оттуда: нужны COOP/COEP; OPFS включена по умолчанию',
    'wasm on the main thread, synchronous calls': 'wasm в основном потоке, синхронные вызовы',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        'pthreads через `SharedArrayBuffer` в основном потоке: нужны COOP/COEP',
    'You want': 'Вам нужно',
    Pick: 'Выбирайте',
    'The quickest path to C++ in the browser': 'Самый быстрый путь к C++ в браузере',
    '`st`, the defaults': '`st`, значения по умолчанию',
    'Synchronous calls from the page': 'Синхронные вызовы со страницы',
    'Persistent storage in the browser (OPFS)': 'Постоянное хранилище в браузере (OPFS)',
    '`mt`, or `st` with [`-sJSPI`](/reference/bindings/cpp/#jspi), in the default worker':
        '`mt` или `st` с [`-sJSPI`](/reference/bindings/cpp/#jspi), в worker по умолчанию',
    'CPU-bound parallelism (image, geo, crypto)':
        'Параллельные вычисления на процессоре (изображения, геоданные, криптография)',
    'Cloudflare Workers, Deno Deploy, Vercel Edge': 'Cloudflare Workers, Deno Deploy, Vercel Edge',
    '`st` only, with no worker': 'только `st`, без worker',
    'React Native': 'React Native',
    'always `mt`; no host configuration needed': 'всегда `mt`; настройка хостинга не нужна',
    'Turning on multithreading': 'Включение многопоточности',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        'Если какая-то зависимость `mt`, ваш проект тоже становится `mt`: многопоточную библиотеку нельзя использовать в однопоточном режиме.',
    'The COOP/COEP requirement': 'Требование COOP/COEP',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        'Многопоточному wasm нужен `SharedArrayBuffer`, который браузеры открывают только при изоляции между источниками. Ваш хостинг должен отправлять два заголовка ответа:',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        'Без них `SharedArrayBuffer` не определён, и инициализация молча завершается неудачей. Проверьте это в консоли развёрнутой страницы:',
    Host: 'Хостинг',
    'Where the headers go': 'Куда идут заголовки',
    'Vite dev server and preview': 'Dev-сервер и preview Vite',
    'sent by `crossbind()`': 'отправляет `crossbind()`',
    'Webpack and Rspack dev servers': 'Dev-серверы Webpack и Rspack',
    'Rsbuild dev server and preview': 'Dev-сервер и preview Rsbuild',
    '`next dev` and `next start`': '`next dev` and `next start`',
    'sent by `crossbind(nextConfig)`': 'отправляет `crossbind(nextConfig)`',
    Vercel: 'Vercel',
    'the `headers` array in `vercel.json`': 'массив `headers` в `vercel.json`',
    'Netlify, Cloudflare Pages': 'Netlify, Cloudflare Pages',
    'a `_headers` file': 'файл `_headers`',
    nginx: 'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;` и такой же для COEP',
    'Express or your own server': 'Express или ваш собственный сервер',
    'middleware that sets both on every response': 'middleware, которое задаёт оба заголовка в каждом ответе',
    '`serve`, for a static page': '`serve` для статической страницы',
    'a `serve.json` in the folder it starts in': '`serve.json` в папке, где он запускается',
    'Amazon CloudFront': 'Amazon CloudFront',
    'a response headers policy': 'политика заголовков ответа (response headers policy)',
    'GitHub Pages': 'GitHub Pages',
    'none: it sends no headers of yours, so an `mt` build cannot run there':
        'никак: он не отправляет ваши заголовки, поэтому сборка `mt` там работать не может',
    'require-corp blocks third-party assets': 'require-corp блокирует сторонние ресурсы',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Load them with a `crossorigin` attribute from a server that answers CORS, switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy them through your own origin.':
        'Изображения, шрифты и скрипты с других источников перестают загружаться, если они не отправляют `Cross-Origin-Resource-Policy: cross-origin`. Загружайте их с атрибутом `crossorigin` с сервера, который поддерживает CORS, перейдите на `Cross-Origin-Embedder-Policy: credentialless` или проксируйте их через собственный источник.',
    'The headers reach the whole page, and `Cross-Origin-Opener-Policy: same-origin` also cuts the link between it and a popup of another origin it opens, which a popup sign-in uses.':
        'Заголовки действуют на всю страницу, а `Cross-Origin-Opener-Policy: same-origin` также разрывает связь между ней и открытым ею всплывающим окном другого источника, которую использует вход через всплывающее окно.',
    'What changes with useWorker': 'Что меняет useWorker',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/reference/js/init-native/#worker) lists everything that changes.':
        'Модуль работает в собственном Web Worker, а страница общается с ним через прокси: тот же API, но каждый вызов возвращает промис. Это включено по умолчанию в любом браузере; передайте `useWorker: false`, чтобы оставить модуль в потоке страницы. Всё, что меняется, перечислено в разделе [Режим worker](/reference/js/init-native/#worker).',
    'Where it does not apply': 'Где это не действует',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**Среды edge** (Cloudflare Workers, Deno Deploy, Vercel Edge) не имеют конструктора Worker и `SharedArrayBuffer`: только `st`, а `m.FS`\u00a0— в памяти.',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply. An Expo app's web build is a browser build: `mt` there needs the headers.":
        'Сборки **React Native** всегда `mt`, с собственными потоками устройства: заголовки не нужны, а `useWorker` не действует. Веб-сборка приложения Expo\u00a0— это браузерная сборка: для `mt` там нужны заголовки.',
    '**Node.js** runs `mt` without any host configuration.':
        '**Node.js** запускает `mt` без какой-либо настройки хостинга.',
    Pitfalls: 'Подводные камни',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**Работает при разработке, ломается в продакшене.** Сборке `mt` нужны заголовки, которые отправляет dev-сервер, а ваш хостинг может не отправлять. Проверьте `crossOriginIsolated`.',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        '**Смешанные сборки.** Смешение сборок `mt` и `st` в одном бандле приводит к ошибке потоковой компиляции. После переключения пересоберите с нуля.',
    '**A multithreaded start that hangs with no error.** Suspect a blocked storage backend first: an OPFS that is there need not work, as in the WebKit that Playwright bundles. The runtime tries it before mounting and falls back to `/memfs/` with a logged error.':
        '**Многопоточный запуск зависает без ошибки.** Сначала заподозрите заблокированное хранилище: OPFS может присутствовать, но не работать, как в WebKit, который поставляется с Playwright. Рантайм проверяет её перед монтированием и при сбое переходит на `/memfs/`, записав ошибку в лог.',
};
