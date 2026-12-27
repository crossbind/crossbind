// The guide's "Files" page (src/guide/pages/files.js) in Japanese, keyed by its English.
export default {
    'Where files live per runtime (OPFS, memory, the host disk) and how to open the files a user picks.':
        'ランタイムごとにファイルが置かれる場所（OPFS、メモリ、ホストのディスク）と、ユーザーが選んだファイルを開く方法。',
    "C++ wants paths. What a path means depends on where the module runs: the real disk in Node.js, an origin-private store or memory in the browser, and the isolate's memory on the edge.":
        'C++ はパスを必要とします。パスが何を指すかは、モジュールが動く場所によって変わります：Node.js では実際のディスク、ブラウザーではオリジンごとのプライベートなストレージかメモリ、エッジでは isolate のメモリです。',
    'The two browser roots': 'ブラウザーの 2 つのルート',
    'The Origin Private File System: files survive a reload. It needs `fs.opfs` on (the default in `mt` builds), the module in a worker, and a browser that supports it. An `st` build also needs [`-sJSPI`](/reference/bindings/cpp/#jspi).':
        'オリジンプライベートファイルシステム：ファイルは再読み込みしても残ります。`fs.opfs` が有効であること（`mt` ビルドでは既定）、モジュールがワーカーで動くこと、対応しているブラウザーが必要です。`st` ビルドでは、さらに [`-sJSPI`](/reference/bindings/cpp/#jspi) が必要です。',
    "Memory: files last for the tab's session. Always there.": 'メモリ：ファイルはタブのセッションの間だけ残ります。常に使えます。',
    '`<app>` is `name` from `crossbind.config.js`. Browsers give OPFS its synchronous file access only in workers, so:':
        '`<app>` は `crossbind.config.js` の `name` です。ブラウザーが OPFS に同期的なファイルアクセスを許すのはワーカーの中だけなので、次のようになります：',
    'OPFS requires useWorker: true': 'OPFS には useWorker: true が必要',
    'Mounting `/opfs/...` on the page thread throws. Where the browser has no OPFS, blocks it, or lacks the JSPI an `st` build needs, the path falls back to `/memfs/` and the reason is logged: writes keep working but no longer persist.':
        'ページのスレッドで `/opfs/...` をマウントすると、例外が投げられます。ブラウザーに OPFS がない場合、ブロックされている場合、または `st` ビルドに必要な JSPI がない場合、パスは `/memfs/` にフォールバックし、その理由がログに記録されます。書き込みは引き続き動きますが、永続化されなくなります。',
    'Module helpers': 'モジュールのヘルパー',
    'The virtual filesystem: `mkdirTree`, `writeFile`, `readFile` and the rest.':
        '仮想ファイルシステム：`mkdirTree`、`writeFile`、`readFile` など。',
    'Returns `/opfs` or `/memfs`, for the current configuration.': '現在の設定に応じて `/opfs` か `/memfs` を返します。',
    'Checks a path, falling back when OPFS is unavailable.': 'パスを確認し、OPFS が使えない場合はフォールバックします。',
    'Creates `<start>/<app>/automounted/<random>` and returns it.': '`<start>/<app>/automounted/<random>` を作成して返します。',
    'Streams `File[]` into the filesystem and returns their paths.': '`File[]` をファイルシステムにストリーミングし、そのパスを返します。',
    "A file's contents as a `Uint8Array`.": '`Uint8Array` としてのファイルの内容。',
    'A recursive listing as `[{ path, size }]`.': '`[{ path, size }]` 形式の再帰的な一覧。',
    'm.FS exists only after init': 'm.FS は初期化の後にだけ存在する',
    'Use it after `initNative()` resolves, or in `onRuntimeInitialized`.':
        '`initNative()` が解決された後か、`onRuntimeInitialized` の中で使ってください。',
    'Files the user picked': 'ユーザーが選んだファイル',
    'A `File` from an `<input type=file>` has no path your C++ can open. `autoMountFiles` streams it in and returns paths that work, with no size limit beyond storage.':
        '`<input type=file>` から得た `File` には、C++ が開けるパスがありません。`autoMountFiles` はそれをストリーミングで取り込み、使えるパスを返します。ストレージの容量以外にサイズの制限はありません。',
    "Pass a second argument to mount into a known folder instead of a random one: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.":
        "ランダムなフォルダーではなく決まったフォルダーにマウントするには、2 番目の引数を渡します：`await m.autoMountFiles(files, '/opfs/myapp/uploads')`。",
    'Getting results back to JavaScript': '結果を JavaScript に戻す',
    'C++ writes to a path; JavaScript reads the bytes back:': 'C++ がパスに書き込み、JavaScript がそのバイトを読み戻します：',
    'Per-runtime cheat sheet': 'ランタイムごとの早見表',
    "`/opfs` throws; `/memfs` lasts for the tab's session.": '`/opfs` では例外が投げられます。`/memfs` はタブのセッションの間だけ残ります。',
    "`/opfs` persists in `mt` builds and in `st` ones with `-sJSPI`, or falls back to `/memfs`; `/memfs` lasts for the tab's session.":
        '`/opfs` は `mt` ビルドと、`-sJSPI` を付けた `st` ビルドでは永続化され、それ以外では `/memfs` にフォールバックします。`/memfs` はタブのセッションの間だけ残ります。',
    '`m.FS` reads and writes the real disk; `/memfs` is a folder in memory. `fsync` on a file of the disk returns once the system has the data, without forcing it to disk.':
        '`m.FS` は実際のディスクを読み書きします。`/memfs` はメモリ上のフォルダーです。ディスク上のファイルに対する `fsync` は、システムがデータを受け取った時点で戻り、ディスクへの書き込みを強制しません。',
    '`m.FS` lives in memory and is gone with the isolate; there is no `/opfs`.':
        '`m.FS` はメモリにあり、isolate とともに消えます。`/opfs` はありません。',
    "C++ opens real files in the app's sandbox; there is no `m.FS`.": 'C++ はアプリのサンドボックス内の実際のファイルを開きます。`m.FS` はありません。',
    Pitfalls: '注意点',
    '**No worker, no OPFS.** Mounting `/opfs` on the page thread throws: keep the worker on (the browser default), or write under `/memfs/`.':
        '**ワーカーがなければ OPFS もない。** ページのスレッドで `/opfs` をマウントすると、例外が投げられます：ワーカーを有効のままにする（ブラウザーでの既定）か、`/memfs/` の下に書き込んでください。',
    '**OPFS off.** An `/opfs/...` path throws too while OPFS is off, the default in `st` builds or with `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`':
        '**OPFS が無効。** OPFS が無効な間（`st` ビルドでの既定、または `fs: { opfs: false }` を指定した場合）は、`/opfs/...` のパスでも例外が投げられます：`OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`',
    '**A path outside the app folder.** Writes to `/memfs/foo` work but sit outside `/memfs/<app>/`, which is cleaned up on terminate.':
        '**アプリのフォルダーの外のパス。** `/memfs/foo` への書き込みは動きますが、終了時にクリーンアップされる `/memfs/<app>/` の外に置かれます。',
    '**Expecting OPFS to cross origins.** It does not: files written by one origin are invisible to another.':
        '**OPFS がオリジンをまたぐと期待する。** またぎません：あるオリジンが書いたファイルは、別のオリジンからは見えません。',
    Files: 'ファイル',
};
