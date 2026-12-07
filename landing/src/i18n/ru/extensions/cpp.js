// The cpp extension's page, its README (extensions/cpp/README.md), in Russian, keyed by its English.
export default {
    cpp: 'cpp',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.':
        'Заголовочные файлы C и C++, как crossbind делает их доступными в JavaScript через SWIG, с настройками, которые библиотека задаёт своим.',
    npm: 'npm',
    Source: 'Исходный код',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the project's headers are and what it binds:":
        'Это устанавливает его менеджером пакетов проекта и добавляет в список в `crossbind.config.js`, где он получает, где лежат заголовочные файлы проекта и что тот делает доступным:',
    "A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.":
        'Библиотека, поставляющая заголовочные файлы, приносит его из своего `crossbind.extension.js` вместе с тем, что нужно SWIG для их чтения, и это касается только заголовочных файлов этой библиотеки: проект, который импортирует только заголовочные файлы своих библиотек, ничего не устанавливает.',
    Use: 'Использование',
    "The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.":
        'Собственные заголовочные файлы проекта делают доступными каждую функцию и класс, заголовочный файл библиотеки — то, что приложение из него импортирует, а модуль SWIG (`.i`) рядом с заголовочным файлом — то, что в нём сказано. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) перечисляет все настройки, а [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) — что становится доступным.',
    Platforms: 'Платформы',
    "Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.":
        'Все платформы, для которых собирает crossbind. На Mac `@crossbind/bridge-tools` запускает SWIG и препроцессор для каждого моста, кроме моста Android, а для остальных их запускают образы тулчейна. `crossbind doctor` проверяет, что инструменты мостов загружаются.',
};
