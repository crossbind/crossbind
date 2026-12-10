// The guide's "Data files" page (src/guide/pages/data-files.js) in Russian, keyed by its English.
export default {
    'Data files': 'Файлы данных',
    'Ship the data files a native library needs, and point it at them on every platform.':
        'Поставляйте файлы данных, которые нужны нативной библиотеке, и указывайте ей на них на каждой платформе.',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `targetSpecs`, and they are copied to the right place on every platform, with matching environment variables.':
        'Многим библиотекам C++ нужны файлы данных: PROJ\u00a0— база систем координат, GDAL\u00a0— таблицы форматов, OpenSSL\u00a0— набор корневых сертификатов. Объявите их один раз в `targetSpecs`, и они будут скопированы в нужное место на каждой платформе вместе с соответствующими переменными окружения.',
    'The shape': 'Структура',
    'In a `targetSpecs` entry ([how entries match](/reference/config/crossbind-config/#target-specs)), `specs.data` copies files and `specs.env` sets environment variables in the running module:':
        'В записи `targetSpecs` ([как совпадают записи](/reference/config/crossbind-config/#target-specs)) `specs.data` копирует файлы, а `specs.env` задаёт переменные окружения в работающем модуле:',
    'How data paths resolve': 'Как разрешаются пути данных',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        'В `data` **ключ**\u00a0— это место файлов в сборке (`share/proj`), а **значение**\u00a0— куда они попадут на целевой платформе.',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        'Значение, начинающееся с `/`,\u00a0— абсолютный путь в виртуальной файловой системе модуля, как `/usr/share/proj` в браузерной записи.',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        'Значение без начального слеша отсчитывается от папки данных платформы, в которую раскрывается `_CROSSBIND_DATA_PATH_`.',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        'Поэтому браузерная запись отличается: в браузере всё находится в виртуальной файловой системе, а у Node.js и мобильных приложений есть настоящая папка данных на диске.',
    'Environment variables': 'Переменные окружения',
    '`specs.env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder. A value can also be a function of `(state, target)` that returns a string, for a path known only at build time.':
        'Значения `specs.env` доходят до работающего модуля, а `_CROSSBIND_DATA_PATH_` в них заменяется папкой данных. Значением может быть и функция от `(state, target)`, возвращающая строку,\u00a0— для пути, известного только во время сборки.',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        '`initNative()` тоже принимает `env`\u00a0— для значений, неизвестных во время сборки ([Runtime API](/reference/js/init-native/#logging)).',
    'Assets that come with a package': 'Ресурсы, которые поставляются с пакетом',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `targetSpecs` only for data of your own, or to change where a dependency's data goes.":
        'Готовый пакет объявляет собственные данные, поэтому установка `@crossbind/extension-proj` приносит с собой базу систем координат и её настройку `PROJ_LIB`. Пишите `targetSpecs` только для собственных данных или чтобы изменить, куда попадают данные зависимости.',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        'Ваша собственная команда WASI получает рядом с собой папку `data/`: передайте `--dir` и `--env` в `wasmtime run` сами ([Исполняемые файлы](/guide/executables/#wasi)). Готовые инструменты командной строки настраивают и то и другое за вас.',
    'What else targetSpecs carries': 'Что ещё содержит targetSpecs',
    'The same entries hold the build settings of each target:': 'Те же записи хранят настройки сборки каждой цели:',
    Key: 'Ключ',
    Effect: 'Действие',
    'extra compiler flags for the sources crossbind compiles itself':
        'дополнительные флаги компилятора для исходников, которые crossbind компилирует сам',
    'extra flags for the emscripten link (wasm only)': 'дополнительные флаги для линковки emscripten (только wasm)',
    'extra flags for the wasi command link': 'дополнительные флаги для линковки команды wasi',
    'environment variables for the build and the running module':
        'переменные окружения для сборки и работающего модуля',
    'data files to ship, as described above': 'файлы данных для поставки, как описано выше',
    'drop a specific `.a` from the link line': 'убрать определённый `.a` из строки линковки',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        'Подробнее\u00a0— в разделе [Конфигурация](/reference/config/crossbind-config/#target-specs).',
};
