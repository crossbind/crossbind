// The reference's "crossbind licenses" page (src/reference/pages/cli/licenses.js) in Brazilian Portuguese, keyed by its English.
export default {
    'crossbind licenses': 'crossbind licenses',
    licenses: 'licenses',
    'Lists the licenses of the native dependencies, and writes notices and an SBOM.':
        'Lista as licenças das dependências nativas e escreve os avisos e um SBOM.',
    '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.':
        '`crossbind licenses` lista o código nativo que uma compilação inclui, com a licença dele, e escreve os arquivos de avisos e de SBOM que uma versão publicada leva.',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Imprime cada dependência nativa incluída com a licença SPDX, a versão nativa e a URL do código-fonte dela, e marca as copyleft com `!`. Só escreve um arquivo quando uma opção pede.',
    'Writes a third-party notices file in Markdown.': 'Escreve um arquivo de avisos de terceiros em Markdown.',
    'Writes a CycloneDX SBOM.': 'Escreve um SBOM CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`, ou o caminho em `crossbind.provenance.sbom` do pacote',
    'Writes the list with each license text.': 'Escreve a lista com o texto de cada licença.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Sai com código diferente de zero quando um campo de licença falta ou não é SPDX válido. Com `-e`, também quando falta no binário um aviso que a licença de um tempo de execução incluído exige.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Adiciona o que o binário dessa plataforma vincula estaticamente além do grafo de pacotes: cópias embutidas e o tempo de execução da toolchain.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Adiciona o tempo de execução do crossbind que um addon para `--platform` compila junto; sem `--platform`, o que o carregador dele inclui.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Adiciona o que um app traz além dos pacotes: o tempo de execução do crossbind, o Hermes, o `jsi.cpp` do JSI e o webview/webview, para o app que `--platform` indica.',
    "Adds musl's libc, which a static musl executable links.":
        'Adiciona a libc do musl, que um executável musl estático vincula.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Com `-e node`: escreve o `LICENSE`, o `sbom.cdx.json` e o campo de licença do `package.json` de um pacote de Node-API.',
};
