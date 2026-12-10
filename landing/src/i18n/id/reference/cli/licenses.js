// The reference's "crossbind licenses" page (src/reference/pages/cli/licenses.js) in Indonesian, keyed by its English.
export default {
    'crossbind licenses': 'crossbind licenses',
    licenses: 'licenses',
    'Lists the licenses of the native dependencies, and writes notices and an SBOM.':
        'Mencantumkan lisensi dependensi native, serta menulis pemberitahuan dan SBOM.',
    '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.':
        '`crossbind licenses` mencantumkan kode native yang dibundel build, beserta lisensinya, serta menulis file pemberitahuan dan SBOM yang disertakan dalam rilis.',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Mencetak setiap dependensi native yang dibundel beserta lisensi SPDX, versi native, dan URL sumbernya, lalu menandai yang berlisensi copyleft dengan `!`. Perintah ini hanya menulis file jika sebuah opsi memintanya.',
    'Writes a third-party notices file in Markdown.': 'Menulis file pemberitahuan pihak ketiga dalam format Markdown.',
    'Writes a CycloneDX SBOM.': 'Menulis SBOM CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`, atau jalur di `crossbind.provenance.sbom` milik paket',
    'Writes the list with each license text.': 'Menulis daftar beserta setiap teks lisensi.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Keluar dengan kode bukan nol jika bidang (field) lisensi tidak ada atau bukan SPDX yang valid. Dengan `-e`, juga jika biner tidak memiliki pemberitahuan yang diminta lisensi runtime yang dibundel.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Menambahkan apa yang ditautkan secara statis oleh biner platform tersebut di luar grafik paket: salinan yang disertakan (vendored) dan runtime toolchain.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Menambahkan runtime crossbind yang dikompilasi ke dalam addon untuk `--platform`; tanpa `--platform`, runtime yang dibundel pemuat addon tersebut.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Menambahkan apa yang dibawa aplikasi selain paketnya: runtime crossbind, Hermes, `jsi.cpp` milik JSI, dan webview/webview, untuk aplikasi yang disebutkan `--platform`.',
    "Adds musl's libc, which a static musl executable links.":
        'Menambahkan libc milik musl, yang ditautkan oleh program musl statis.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Dengan `-e node`: menulis `LICENSE`, `sbom.cdx.json`, dan bidang lisensi di `package.json` milik paket Node-API.',
};
