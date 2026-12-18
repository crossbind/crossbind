// The guide's "Data files" page (src/guide/pages/data-files.js) in Russian, keyed by its English.
export default {
    'Data files': 'Файлы данных',
    'Ship the data files a native library needs, and point it at them on every platform.':
        'Поставляйте файлы данных, которые нужны нативной библиотеке, и указывайте ей на них на каждой платформе.',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `data`, and they are copied to the right place on every platform, with matching environment variables.':
        'Многим библиотекам C++ нужны файлы данных: PROJ\u00a0— база систем координат, GDAL\u00a0— таблицы форматов, OpenSSL\u00a0— набор корневых сертификатов. Объявите их один раз в `data`, и они будут скопированы в нужное место на каждой платформе вместе с соответствующими переменными окружения.',
    'The shape': 'Структура',
    'Use `data` for the files to copy and `env` for the names your native code reads. Both can be functions of the target.':
        'Используйте `data` для файлов, которые нужно скопировать, и `env` для имён, которые читает ваш нативный код. Оба могут быть функциями от цели.',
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
    '`env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder.':
        'Значения `env` попадают в работающий модуль, а `_CROSSBIND_DATA_PATH_` заменяется папкой данных.',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        '`initNative()` тоже принимает `env`\u00a0— для значений, неизвестных во время сборки ([Runtime API](/reference/js/init-native/#logging)).',
    'Assets that come with a package': 'Ресурсы, которые поставляются с пакетом',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `data` only for data of your own, or to change where a dependency's data goes.":
        'Готовый пакет объявляет собственные данные, поэтому установка `@crossbind/extension-proj` приносит с собой базу систем координат и её настройку `PROJ_LIB`. Пишите `data` только для собственных данных или чтобы изменить, куда попадают данные зависимости.',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        'Ваша собственная команда WASI получает рядом с собой папку `data/`: передайте `--dir` и `--env` в `wasmtime run` сами ([Исполняемые файлы](/guide/executables/#wasi)). Готовые инструменты командной строки настраивают и то и другое за вас.',
    'Other target settings': 'Другие настройки цели',
    'The same entries hold the build settings of each target:': 'Те же записи хранят настройки сборки каждой цели:',
    Key: 'Ключ',
    Effect: 'Действие',
    'extra compiler flags for the sources crossbind compiles itself':
        'дополнительные флаги компилятора для исходников, которые crossbind компилирует сам',
    'extra flags for the linker on the selected targets': 'дополнительные флаги линкера для выбранных целей',
    'environment variables for the build and the running module':
        'переменные окружения для сборки и работающего модуля',
    'data files to ship, as described above': 'файлы данных для поставки, как описано выше',
    'leave out named extensions': 'исключение расширений по имени',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        'Подробнее\u00a0— в разделе [Конфигурация](/reference/config/crossbind-config/#target-specs).',
};
