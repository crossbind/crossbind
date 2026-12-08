// The guide's "Electron" page (src/guide/pages/electron.js) in Japanese, keyed by its English.
export default {
    Electron: 'Electron',
    "Load a Node-API addon in Electron's main process, call it from the window, and package the app.":
        'Electron のメインプロセスで Node-API アドオンを読み込み、ウィンドウから呼び出して、アプリをパッケージ化します。',
    "Electron's main process is Node.js, so it loads the same Node-API addon crossbind builds for [Node.js](/guide/node/#addon). The window has no Node.js: a preload script exposes the calls it needs, and the main process answers them over IPC.":
        'Electron のメインプロセスは Node.js なので、crossbind が [Node.js](/guide/node/#addon) 向けにビルドするのと同じ Node-API アドオンを読み込みます。ウィンドウには Node.js がありません。プリロードスクリプトが必要な呼び出しを公開し、メインプロセスが IPC でそれに応えます。',
    Setup: 'セットアップ',
    'Start from the template:': 'テンプレートから始めます：',
    'Or, in an existing app, add this config and build the addon:': 'または、既存のアプリに次の設定を加えて、アドオンをビルドします：',
    "C++ goes in `src/native`. The build writes this machine's addons, one per architecture, as `dist/my-app.<platform>-<arch>.node`, and the loader `dist/my-app.native.cjs`, which picks one at run time. `-p darwin,linux,win32` builds all three desktop platforms.":
        'C++ は `src/native` に置きます。ビルドは、このマシン向けのアドオンをアーキテクチャごとに 1 つずつ `dist/my-app.<platform>-<arch>.node` として書き出し、実行時にその中から 1 つを選ぶローダー `dist/my-app.native.cjs` も書き出します。`-p darwin,linux,win32` は 3 つのデスクトッププラットフォームすべてをビルドします。',
    'The addon in the main process': 'メインプロセスのアドオン',
    'Load the addon in the main process and answer the window over IPC:': 'メインプロセスでアドオンを読み込み、IPC でウィンドウに応えます：',
    "The page calls `await window.native.sample()` and keeps Electron's sandbox. A prebuilt library works the same way: install its `-standalone-napi` package and import it in the main process, as on [Node.js](/guide/node/#addon).":
        'ページは `await window.native.sample()` を呼び出し、Electron のサンドボックスはそのまま保たれます。ビルド済みのライブラリも同じように使えます。[Node.js](/guide/node/#addon) と同じように、その `-standalone-napi` パッケージをインストールし、メインプロセスでインポートします。',
    'Nothing is rebuilt per Electron version: Node-API is ABI-stable, so the same addon loads in Node.js and in Electron, on Windows too, and `electron-rebuild` is not needed.':
        'Electron のバージョンごとの再ビルドはありません。Node-API は ABI が安定しているので、同じアドオンが Windows でも Node.js と Electron の両方で読み込まれ、`electron-rebuild` は必要ありません。',
    Packaging: 'パッケージ化',
    "Keep crossbind's output outside the asar archive: a library's native code reads its data, such as `proj.db`, with file APIs that cannot open a file inside the archive. With electron-builder:":
        'crossbind の出力は asar アーカイブの外に置いてください。ライブラリのネイティブコードは、`proj.db` のようなデータを、アーカイブ内のファイルを開けないファイル API で読むからです。electron-builder の場合：',
    "`directories.output` moves electron-builder's output out of `dist`, where crossbind writes, and `dist/prebuilt` (the static archives the addon was linked from) stays out of the app. Package each platform with its addons in `dist`; the loader picks the one for the machine.":
        '`directories.output` は electron-builder の出力を crossbind が書き込む `dist` の外に移し、`dist/prebuilt`（アドオンのリンク元である静的アーカイブ）はアプリに含めないようにします。各プラットフォームを、`dist` にあるそのアドオンとともにパッケージ化してください。ローダーがマシンに合うものを選びます。',
    "A library's `-standalone-napi` package keeps its data in its own `dist/data`, so unpack `node_modules/@crossbind/**` as well. Electron Forge takes `packagerConfig.asar.unpackDir: 'dist'`, and under pnpm it also wants `node-linker=hoisted`.":
        "ライブラリの `-standalone-napi` パッケージはデータを自分の `dist/data` に持つので、`node_modules/@crossbind/**` も asar の外に展開してください。Electron Forge では `packagerConfig.asar.unpackDir: 'dist'` を指定し、pnpm ではさらに `node-linker=hoisted` も必要です。",
    Limits: '制限',
    "**macOS addons build only on a Mac** with Xcode's command line tools. Linux and Windows addons build in Docker on any host, a Mac included.":
        '**macOS のアドオンは Mac でしかビルドできない**（Xcode のコマンドラインツールが必要）。Linux と Windows のアドオンは、Mac を含む任意のホストの Docker でビルドできます。',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker of the main process; `initNative()` there rejects with an error.':
        '**1 つのプロセスに 1 つの Node 環境。** アドオンはメインプロセスの `worker_threads` のワーカーで再度読み込むことはできず、そこでの `initNative()` はエラーで拒否されます。',
    '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) is a complete app with electron-builder packaging, and a test that CI runs on macOS, Linux and Windows.':
        '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) は、electron-builder によるパッケージ化と、CI が macOS、Linux、Windows で実行するテストを備えた完全なアプリです。',
};
