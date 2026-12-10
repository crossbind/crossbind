// The reference's "crossbind licenses" page (src/reference/pages/cli/licenses.js) in French, keyed by its English.
export default {
    'crossbind licenses': 'crossbind licenses',
    licenses: 'licenses',
    'Lists the licenses of the native dependencies, and writes notices and an SBOM.':
        'Liste les licences des dépendances natives, et écrit les mentions de licence et un SBOM.',
    '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.':
        '`crossbind licenses` liste le code natif qu’intègre un build, avec sa licence, et écrit les fichiers de mentions de licence et de SBOM que livre une version publiée.',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Affiche chaque dépendance native embarquée avec sa licence SPDX, sa version native et l’URL de ses sources, et marque d’un `!` celles qui sont sous copyleft. Elle n’écrit un fichier que si une option le demande.',
    'Writes a third-party notices file in Markdown.':
        'Écrit un fichier de mentions de licence des composants tiers, en Markdown.',
    'Writes a CycloneDX SBOM.': 'Écrit un SBOM CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`, ou le chemin indiqué dans `crossbind.provenance.sbom` du paquet',
    'Writes the list with each license text.': 'Écrit la liste avec le texte de chaque licence.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Se termine avec un code non nul quand un champ de licence manque ou n’est pas un SPDX valide. Avec `-e`, aussi quand il manque au binaire une mention qu’exige la licence d’une bibliothèque d’exécution embarquée.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Ajoute ce que le binaire de cette plateforme lie statiquement en dehors du graphe des paquets\u00a0: les copies embarquées et la bibliothèque d’exécution de la toolchain.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Ajoute la bibliothèque d’exécution de crossbind qu’un addon pour `--platform` intègre à la compilation\u202f; sans `--platform`, celle qu’embarque son loader.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Ajoute ce qu’une app embarque en plus de ses paquets\u00a0: la bibliothèque d’exécution de crossbind, Hermes, le fichier `jsi.cpp` de JSI et webview/webview, pour l’app que nomme `--platform`.',
    "Adds musl's libc, which a static musl executable links.":
        'Ajoute la libc de musl, à laquelle est lié un exécutable musl statique.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Avec `-e node`\u00a0: écrit, pour un paquet Node-API, son fichier `LICENSE`, son `sbom.cdx.json` et le champ de licence de son `package.json`.',
};
