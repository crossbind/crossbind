// The guide's "Electron" page (src/guide/pages/electron.js) in Turkish, keyed by its English.
export default {
    'Electron':
        'Electron',
    "Load a Node-API addon in Electron's main process, call it from the window, and package the app.":
        "Electron'un ana sürecinde bir Node-API eklentisi yükleyin, onu pencereden çağırın ve uygulamayı paketleyin.",
    "Electron's main process is Node.js, so it loads the same Node-API addon crossbind builds for [Node.js](/guide/node/#addon). The window has no Node.js: a preload script exposes the calls it needs, and the main process answers them over IPC.":
        "Electron'un ana süreci Node.js'tir; bu yüzden crossbind'ın [Node.js](/guide/node/#addon) için derlediği Node-API eklentisinin aynısını yükler. Pencerede Node.js yoktur: bir preload betiği gereken çağrıları açar, ana süreç de bunları IPC üzerinden yanıtlar.",
    'Setup':
        'Kurulum',
    'Start from the template:':
        'Şablondan başlayın:',
    'Or, in an existing app, add this config and build the addon:':
        'Ya da mevcut bir uygulamada şu yapılandırmayı ekleyip eklentiyi derleyin:',
    "C++ goes in `src/native`. The build writes this machine's addons, one per architecture, as `dist/my-app.<platform>-<arch>.node`, and the loader `dist/my-app.native.cjs`, which picks one at run time. `-p darwin,linux,win32` builds all three desktop platforms.":
        'C++ kodu `src/native` içine yazılır. Derleme bu makinenin eklentilerini, mimari başına bir tane olmak üzere `dist/my-app.<platform>-<arch>.node` olarak ve çalışma anında bunlardan birini seçen `dist/my-app.native.cjs` yükleyicisini yazar. `-p darwin,linux,win32` üç masaüstü platformunu da derler.',
    'The addon in the main process':
        'Ana süreçteki eklenti',
    'Load the addon in the main process and answer the window over IPC:':
        'Eklentiyi ana süreçte yükleyin ve pencereye IPC üzerinden yanıt verin:',
    "The page calls `await window.native.sample()` and keeps Electron's sandbox. A prebuilt library works the same way: install its `-standalone-napi` package and import it in the main process, as on [Node.js](/guide/node/#addon).":
        "Sayfa `await window.native.sample()` çağırır ve Electron'un sandbox'ı korunur. Hazır bir kütüphane de aynı şekilde çalışır: [Node.js](/guide/node/#addon) sayfasındaki gibi `-standalone-napi` paketini kurun ve ana süreçte içe aktarın.",
    'Nothing is rebuilt per Electron version: Node-API is ABI-stable, so the same addon loads in Node.js and in Electron, on Windows too, and `electron-rebuild` is not needed.':
        "Electron sürümü başına hiçbir şey yeniden derlenmez: Node-API'nin ABI'si kararlıdır; bu yüzden aynı eklenti Windows dahil Node.js'te de Electron'da da yüklenir ve `electron-rebuild` gerekmez.",
    'Packaging':
        'Paketleme',
    "Keep crossbind's output outside the asar archive: a library's native code reads its data, such as `proj.db`, with file APIs that cannot open a file inside the archive. With electron-builder:":
        "crossbind'ın çıktısını asar arşivinin dışında tutun: bir kütüphanenin native kodu, `proj.db` gibi verilerini arşivin içindeki bir dosyayı açamayan dosya API'leriyle okur. electron-builder ile:",
    "`directories.output` moves electron-builder's output out of `dist`, where crossbind writes, and `dist/prebuilt` (the static archives the addon was linked from) stays out of the app. Package each platform with its addons in `dist`; the loader picks the one for the machine.":
        "`directories.output`, electron-builder'ın çıktısını crossbind'ın yazdığı `dist` klasörünün dışına taşır; `dist/prebuilt` (eklentinin bağlandığı statik arşivler) uygulamanın dışında kalır. Her platformu `dist` içindeki eklentileriyle paketleyin; yükleyici makineye uyanı seçer.",
    "A library's `-standalone-napi` package keeps its data in its own `dist/data`, so unpack `node_modules/@crossbind/**` as well. Electron Forge takes `packagerConfig.asar.unpackDir: 'dist'`, and under pnpm it also wants `node-linker=hoisted`.":
        "Bir kütüphanenin `-standalone-napi` paketi verilerini kendi `dist/data` klasöründe tutar; bu yüzden `node_modules/@crossbind/**` yolunu da arşivin dışına açın. Electron Forge `packagerConfig.asar.unpackDir: 'dist'` alır ve pnpm altında ayrıca `node-linker=hoisted` ister.",
    'Limits':
        'Sınırlar',
    "**macOS addons build only on a Mac** with Xcode's command line tools. Linux and Windows addons build in Docker on any host, a Mac included.":
        "**macOS eklentileri yalnızca bir Mac'te** Xcode komut satırı araçlarıyla derlenir. Linux ve Windows eklentileri, Mac dahil her makinede Docker'da derlenir.",
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker of the main process; `initNative()` there rejects with an error.':
        "**Süreç başına tek bir Node ortamı.** Eklenti ana sürecin bir `worker_threads` worker'ında yeniden yüklenemez; orada `initNative()` bir hatayla reddedilir.",
    '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) is a complete app with electron-builder packaging, and a test that CI runs on macOS, Linux and Windows.':
        "[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron), electron-builder ile paketlenen eksiksiz bir uygulamadır; CI'ın macOS, Linux ve Windows'ta çalıştırdığı bir testi de vardır.",
};
