// The reference's "crossbind licenses" page (src/reference/pages/cli/licenses.js) in Russian, keyed by its English.
export default {
    'crossbind licenses': 'crossbind licenses',
    licenses: 'licenses',
    'Lists the licenses of the native dependencies, and writes notices and an SBOM.':
        'Перечисляет лицензии нативных зависимостей и записывает уведомления и SBOM.',
    '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.':
        '`crossbind licenses` перечисляет нативный код, который включает сборка, с его лицензиями и записывает файлы уведомлений и SBOM, которые поставляет релиз.',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Выводит каждую включённую нативную зависимость с её лицензией SPDX, нативной версией и URL исходников и отмечает копилефт-лицензии знаком `!`. Файл она записывает, только если его просит параметр.',
    'Writes a third-party notices file in Markdown.': 'Записывает файл уведомлений о сторонних компонентах в Markdown.',
    'Writes a CycloneDX SBOM.': 'Записывает SBOM CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json` или путь из `crossbind.provenance.sbom` пакета',
    'Writes the list with each license text.': 'Записывает список с текстом каждой лицензии.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Завершается с ненулевым кодом, если поле лицензии отсутствует или не является допустимым SPDX. С `-e`\u00a0— также если в бинарнике нет уведомления, которого требует лицензия включённого рантайма.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Добавляет то, что бинарник этой платформы линкует статически помимо графа пакетов: включённые в исходники копии и рантайм тулчейна.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Добавляет рантайм crossbind, который в себя компилирует аддон для `--platform`; без `--platform`\u00a0— тот, что включает его загрузчик.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Добавляет то, что приложение несёт помимо своих пакетов: рантайм crossbind, Hermes, `jsi.cpp` из JSI и webview/webview\u00a0— для приложения, которое называет `--platform`.',
    "Adds musl's libc, which a static musl executable links.":
        'Добавляет libc из musl, которую линкует статический исполняемый файл musl.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'С `-e node`: записывает `LICENSE`, `sbom.cdx.json` и поле лицензии в `package.json` пакета Node-API.',
};
