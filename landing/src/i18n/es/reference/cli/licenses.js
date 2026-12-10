// The reference's "crossbind licenses" page (src/reference/pages/cli/licenses.js) in Spanish, keyed by its English.
export default {
    'crossbind licenses': 'crossbind licenses',
    licenses: 'licenses',
    'Lists the licenses of the native dependencies, and writes notices and an SBOM.':
        'Enumera las licencias de las dependencias nativas, y escribe avisos y un SBOM.',
    '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.':
        '`crossbind licenses` enumera el código nativo que incluye una compilación, con su licencia, y escribe los archivos de avisos y de SBOM que acompañan a una versión.',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Imprime cada dependencia nativa incluida con su licencia SPDX, su versión nativa y la URL de su código fuente, y marca las copyleft con `!`. Solo escribe un archivo cuando una opción lo pide.',
    'Writes a third-party notices file in Markdown.': 'Escribe un archivo de avisos de terceros en Markdown.',
    'Writes a CycloneDX SBOM.': 'Escribe un SBOM CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`, o la ruta de `crossbind.provenance.sbom` del paquete',
    'Writes the list with each license text.': 'Escribe la lista con el texto de cada licencia.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Termina con un código distinto de cero cuando falta un campo de licencia o no es SPDX válido. Con `-e`, también cuando al binario le falta un aviso que exige la licencia de un tiempo de ejecución incluido.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Añade lo que el binario de esa plataforma enlaza estáticamente más allá del grafo de paquetes: copias incorporadas y el tiempo de ejecución de la cadena de herramientas.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Añade el tiempo de ejecución de crossbind que incorpora un complemento para `--platform`; sin `--platform`, el que incluye su cargador.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Añade lo que lleva una app junto a sus paquetes: el tiempo de ejecución de crossbind, Hermes, el `jsi.cpp` de JSI y webview/webview, para la app que nombra `--platform`.',
    "Adds musl's libc, which a static musl executable links.":
        'Añade la libc de musl, que enlaza un ejecutable musl estático.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Con `-e node`: escribe el `LICENSE`, el `sbom.cdx.json` y el campo de licencia del `package.json` de un paquete de Node-API.',
};
