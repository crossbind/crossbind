// The esbuild extension's page, its README (extensions/esbuild/README.md), in Turkish, keyed by its English.
export default {
    esbuild: 'esbuild',
    "`crossbind()` in esbuild's plugin list, and Bun's.": "esbuild'in ve Bun'ın eklenti listesinde `crossbind()`.",
    npm: 'npm',
    Source: 'Kaynak',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind onu bağımlılık olarak içerir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    "The plugin turns header and `.rs` imports into modules and a `cargo:` import or a dependency's header into its file. After each build it puts `crossbind.js` and `crossbind.wasm` beside the build's output, or where `crossbind.config.js` names, and the page loads them from `publicPath`, or from the root. esbuild's own server sends no headers, so a multithreaded page needs a server that isolates it.":
        "Eklenti, başlık dosyası ve `.rs` içe aktarmalarını modüllere, bir `cargo:` içe aktarmasını ya da bir bağımlılığın başlık dosyasını da kendi dosyasına dönüştürür. Her derlemeden sonra `crossbind.js` ve `crossbind.wasm` dosyalarını derlemenin çıktısının yanına ya da `crossbind.config.js` dosyasının adlandırdığı yere koyar; sayfa da onları `publicPath` üzerinden ya da kökten yükler. esbuild'in kendi sunucusu hiçbir başlık göndermez; bu yüzden çok iş parçacıklı bir sayfa, onu yalıtan bir sunucuya ihtiyaç duyar.",
    Replace: 'Değiştirmek',
    'An extension named `esbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js` dosyasının listelediği, kendi entegrasyonu olan `esbuild` adlı bir uzantı onun yerini alır.',
};
