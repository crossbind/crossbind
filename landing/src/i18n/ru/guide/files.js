// The guide's "Files" page (src/guide/pages/files.js) in Russian, keyed by its English.
export default {
    'Where files live per runtime (OPFS, memory, the host disk) and how to open the files a user picks.':
        'Где лежат файлы в каждой среде выполнения (OPFS, память, диск хоста) и как открывать файлы, выбранные пользователем.',
    "C++ wants paths. What a path means depends on where the module runs: the real disk in Node.js, an origin-private store or memory in the browser, and the isolate's memory on the edge.":
        'C++ нужны пути. Что означает путь, зависит от того, где работает модуль: настоящий диск в Node.js, приватное хранилище источника или память в браузере и память изолята на edge.',
    'The two browser roots': 'Два корня в браузере',
    'The Origin Private File System: files survive a reload. It needs `fs.opfs` on (the default in `mt` builds), the module in a worker, and a browser that supports it. An `st` build also needs [`-sJSPI`](/reference/bindings/cpp/#jspi).':
        'Origin Private File System: файлы переживают перезагрузку. Нужны включённый `fs.opfs` (по умолчанию в сборках `mt`), модуль в worker и браузер, который её поддерживает. Сборке `st` нужен ещё и [`-sJSPI`](/reference/bindings/cpp/#jspi).',
    "Memory: files last for the tab's session. Always there.":
        'Память: файлы живут до конца сессии вкладки. Доступна всегда.',
    '`<app>` is `name` from `crossbind.config.js`. Browsers give OPFS its synchronous file access only in workers, so:':
        '`<app>`\u00a0— это `name` из `crossbind.config.js`. Браузеры дают синхронный доступ к файлам OPFS только в worker, поэтому:',
    'OPFS requires useWorker: true': 'OPFS требует useWorker: true',
    'Mounting `/opfs/...` on the page thread throws. Where the browser has no OPFS, blocks it, or lacks the JSPI an `st` build needs, the path falls back to `/memfs/` and the reason is logged: writes keep working but no longer persist.':
        'Монтирование `/opfs/...` в потоке страницы выбрасывает ошибку. Если в браузере нет OPFS, она заблокирована или нет JSPI, который нужен сборке `st`, путь переходит на `/memfs/`, а причина пишется в лог: запись продолжает работать, но больше не сохраняется.',
    'Module helpers': 'Функции модуля',
    'The virtual filesystem: `mkdirTree`, `writeFile`, `readFile` and the rest.':
        'Виртуальная файловая система: `mkdirTree`, `writeFile`, `readFile` и остальные.',
    'Returns `/opfs` or `/memfs`, for the current configuration.':
        'Возвращает `/opfs` или `/memfs` для текущей конфигурации.',
    'Checks a path, falling back when OPFS is unavailable.':
        'Проверяет путь и переходит на запасной вариант, если OPFS недоступна.',
    'Creates `<start>/<app>/automounted/<random>` and returns it.':
        'Создаёт `<start>/<app>/automounted/<random>` и возвращает его.',
    'Streams `File[]` into the filesystem and returns their paths.':
        'Передаёт `File[]` потоком в файловую систему и возвращает их пути.',
    "A file's contents as a `Uint8Array`.": 'Содержимое файла в виде `Uint8Array`.',
    'A recursive listing as `[{ path, size }]`.': 'Рекурсивный список в виде `[{ path, size }]`.',
    'm.FS exists only after init': 'm.FS существует только после инициализации',
    'Use it after `initNative()` resolves, or in `onRuntimeInitialized`.':
        'Используйте его после того, как завершится `initNative()`, или в `onRuntimeInitialized`.',
    'Files the user picked': 'Файлы, выбранные пользователем',
    'A `File` from an `<input type=file>` has no path your C++ can open. `autoMountFiles` streams it in and returns paths that work, with no size limit beyond storage.':
        'У `File` из `<input type=file>` нет пути, который может открыть ваш C++. `autoMountFiles` передаёт его потоком и возвращает рабочие пути без ограничения размера, кроме объёма хранилища.',
    "Pass a second argument to mount into a known folder instead of a random one: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.":
        "Передайте второй аргумент, чтобы монтировать в известную папку, а не в случайную: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.",
    'Getting results back to JavaScript': 'Как вернуть результаты в JavaScript',
    'C++ writes to a path; JavaScript reads the bytes back:': 'C++ пишет по пути, JavaScript читает байты обратно:',
    'Per-runtime cheat sheet': 'Шпаргалка по средам выполнения',
    "`/opfs` throws; `/memfs` lasts for the tab's session.":
        '`/opfs` выбрасывает ошибку; `/memfs` живёт до конца сессии вкладки.',
    "`/opfs` persists in `mt` builds and in `st` ones with `-sJSPI`, or falls back to `/memfs`; `/memfs` lasts for the tab's session.":
        '`/opfs` сохраняется в сборках `mt` и в сборках `st` с `-sJSPI` или переходит на `/memfs`; `/memfs` живёт до конца сессии вкладки.',
    '`m.FS` reads and writes the real disk; `/memfs` is a folder in memory. `fsync` on a file of the disk returns once the system has the data, without forcing it to disk.':
        '`m.FS` читает и пишет настоящий диск; `/memfs`\u00a0— папка в памяти. `fsync` для файла на диске возвращается, как только данные получила система, не записывая их на диск принудительно.',
    '`m.FS` lives in memory and is gone with the isolate; there is no `/opfs`.':
        '`m.FS` находится в памяти и исчезает вместе с изолятом; `/opfs` нет.',
    "C++ opens real files in the app's sandbox; there is no `m.FS`.":
        'C++ открывает настоящие файлы в изолированной среде приложения; `m.FS` нет.',
    Pitfalls: 'Подводные камни',
    '**No worker, no OPFS.** Mounting `/opfs` on the page thread throws: keep the worker on (the browser default), or write under `/memfs/`.':
        '**Нет worker\u00a0— нет OPFS.** Монтирование `/opfs` в потоке страницы выбрасывает ошибку: оставьте worker включённым (по умолчанию в браузере) или пишите в `/memfs/`.',
    '**OPFS off.** An `/opfs/...` path throws too while OPFS is off, the default in `st` builds or with `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`':
        '**OPFS выключена.** Путь `/opfs/...` тоже выбрасывает ошибку, пока OPFS выключена (по умолчанию в сборках `st` или с `fs: { opfs: false }`): `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`',
    '**A path outside the app folder.** Writes to `/memfs/foo` work but sit outside `/memfs/<app>/`, which is cleaned up on terminate.':
        '**Путь вне папки приложения.** Запись в `/memfs/foo` работает, но оказывается вне `/memfs/<app>/`, которая очищается при завершении.',
    '**Expecting OPFS to cross origins.** It does not: files written by one origin are invisible to another.':
        '**Ожидание, что OPFS работает между источниками.** Не работает: файлы, записанные одним источником, невидимы для другого.',
    Files: 'Файлы',
};
