// The reference's "crossbind licenses" page (src/reference/pages/cli/licenses.js) in Turkish, keyed by its English.
export default {
    'crossbind licenses': 'crossbind licenses',
    licenses: 'licenses',
    'Lists the licenses of the native dependencies, and writes notices and an SBOM.':
        'Native bağımlılıkların lisanslarını listeler, bildirimleri ve bir SBOM yazar.',
    '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.':
        '`crossbind licenses` bir derlemenin paketlediği native kodu lisansıyla birlikte listeler ve bir sürümün birlikte gönderdiği bildirim ve SBOM dosyalarını yazar.',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        "Paketlenen her native bağımlılığı SPDX lisansı, native sürümü ve kaynak URL'siyle yazdırır; copyleft olanları `!` ile işaretler. Yalnızca bir seçenek istediğinde dosya yazar.",
    'Writes a third-party notices file in Markdown.': 'Markdown biçiminde bir üçüncü taraf bildirimleri dosyası yazar.',
    'Writes a CycloneDX SBOM.': "Bir CycloneDX SBOM'u yazar.",
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json` ya da paketin `crossbind.provenance.sbom` alanındaki yol',
    'Writes the list with each license text.': 'Listeyi her lisans metniyle birlikte yazar.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Bir lisans alanı eksikse ya da geçerli bir SPDX değilse sıfırdan farklı bir kodla çıkar. `-e` ile ayrıca ikili, paketlenmiş bir çalışma zamanının lisansının istediği bir bildirimi içermiyorsa da.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'O platformun ikilisinin paket grafiğinin ötesinde statik olarak bağladıklarını ekler: içeri alınmış (vendored) kopyalar ve araç zincirinin çalışma zamanı.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        '`--platform` için bir eklentinin içine derlediği crossbind çalışma zamanını ekler; `--platform` olmadan, yükleyicisinin paketlediğini.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        "`--platform` ile adı verilen uygulama için, bir uygulamanın paketlerinin yanında taşıdıklarını ekler: crossbind'ın çalışma zamanı, Hermes, JSI'ın `jsi.cpp` dosyası ve webview/webview.",
    "Adds musl's libc, which a static musl executable links.":
        "Statik bir musl programının bağladığı musl libc'yi ekler.",
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        '`-e node` ile: bir Node-API paketinin `LICENSE`, `sbom.cdx.json` dosyalarını ve `package.json` dosyasının lisans alanını yazar.',
};
