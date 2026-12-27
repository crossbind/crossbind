// The guide's "Files" page (src/guide/pages/files.js) in Chinese (China), keyed by its English.
export default {
    'Where files live per runtime (OPFS, memory, the host disk) and how to open the files a user picks.':
        '在各运行环境中文件存放在哪里（OPFS、内存、主机磁盘），以及如何打开用户选择的文件。',
    "C++ wants paths. What a path means depends on where the module runs: the real disk in Node.js, an origin-private store or memory in the browser, and the isolate's memory on the edge.":
        'C++ 需要路径。路径的含义取决于模块在哪里运行：在 Node.js 中是真实的磁盘，在浏览器中是源私有存储或内存，在边缘运行环境中则是隔离环境的内存。',
    'The two browser roots': '浏览器中的两个根目录',
    'The Origin Private File System: files survive a reload. It needs `fs.opfs` on (the default in `mt` builds), the module in a worker, and a browser that supports it. An `st` build also needs [`-sJSPI`](/reference/bindings/cpp/#jspi).':
        '源私有文件系统（Origin Private File System）：文件在页面重新加载后依然保留。它需要开启 `fs.opfs`（`mt` 构建中默认开启）、模块在 worker 中运行，以及支持它的浏览器。`st` 构建还需要 [`-sJSPI`](/reference/bindings/cpp/#jspi)。',
    "Memory: files last for the tab's session. Always there.": '内存：文件在标签页的会话期间保留。始终可用。',
    '`<app>` is `name` from `crossbind.config.js`. Browsers give OPFS its synchronous file access only in workers, so:':
        '`<app>` 是 `crossbind.config.js` 中的 `name`。浏览器只在 worker 中为 OPFS 提供同步文件访问，因此：',
    'OPFS requires useWorker: true': 'OPFS 需要 useWorker: true',
    'Mounting `/opfs/...` on the page thread throws. Where the browser has no OPFS, blocks it, or lacks the JSPI an `st` build needs, the path falls back to `/memfs/` and the reason is logged: writes keep working but no longer persist.':
        '在页面线程上挂载 `/opfs/...` 会抛出异常。如果浏览器没有 OPFS、阻止了它，或者缺少 `st` 构建所需的 JSPI，路径会回退到 `/memfs/`，并记录原因：写入仍然可以进行，但不再持久保存。',
    'Module helpers': '模块辅助函数',
    'The virtual filesystem: `mkdirTree`, `writeFile`, `readFile` and the rest.':
        '虚拟文件系统：`mkdirTree`、`writeFile`、`readFile` 等。',
    'Returns `/opfs` or `/memfs`, for the current configuration.': '根据当前配置返回 `/opfs` 或 `/memfs`。',
    'Checks a path, falling back when OPFS is unavailable.': '检查路径，在 OPFS 不可用时回退。',
    'Creates `<start>/<app>/automounted/<random>` and returns it.': '创建 `<start>/<app>/automounted/<random>` 并返回它。',
    'Streams `File[]` into the filesystem and returns their paths.': '把 `File[]` 以流的方式写入文件系统，并返回它们的路径。',
    "A file's contents as a `Uint8Array`.": '以 `Uint8Array` 形式返回文件内容。',
    'A recursive listing as `[{ path, size }]`.': '以 `[{ path, size }]` 形式返回递归列表。',
    'm.FS exists only after init': 'm.FS 只在初始化之后存在',
    'Use it after `initNative()` resolves, or in `onRuntimeInitialized`.':
        '请在 `initNative()` 完成之后或在 `onRuntimeInitialized` 中使用它。',
    'Files the user picked': '用户选择的文件',
    'A `File` from an `<input type=file>` has no path your C++ can open. `autoMountFiles` streams it in and returns paths that work, with no size limit beyond storage.':
        '来自 `<input type=file>` 的 `File` 没有可供你的 C++ 打开的路径。`autoMountFiles` 会把它以流的方式写入，并返回可用的路径，除存储空间外没有大小限制。',
    "Pass a second argument to mount into a known folder instead of a random one: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.":
        "传入第二个参数，即可挂载到指定的文件夹，而不是随机文件夹：`await m.autoMountFiles(files, '/opfs/myapp/uploads')`。",
    'Getting results back to JavaScript': '把结果传回 JavaScript',
    'C++ writes to a path; JavaScript reads the bytes back:': 'C++ 写入一个路径；JavaScript 读回字节：',
    'Per-runtime cheat sheet': '各运行环境速查表',
    "`/opfs` throws; `/memfs` lasts for the tab's session.": '`/opfs` 会抛出异常；`/memfs` 在标签页的会话期间保留。',
    "`/opfs` persists in `mt` builds and in `st` ones with `-sJSPI`, or falls back to `/memfs`; `/memfs` lasts for the tab's session.":
        '`/opfs` 在 `mt` 构建和使用 `-sJSPI` 的 `st` 构建中持久保存，否则回退到 `/memfs`；`/memfs` 在标签页的会话期间保留。',
    '`m.FS` reads and writes the real disk; `/memfs` is a folder in memory. `fsync` on a file of the disk returns once the system has the data, without forcing it to disk.':
        '`m.FS` 读写真实的磁盘；`/memfs` 是内存中的一个文件夹。对磁盘上的文件调用 `fsync` 时，系统一收到数据就会返回，而不会强制写入磁盘。',
    '`m.FS` lives in memory and is gone with the isolate; there is no `/opfs`.': '`m.FS` 位于内存中，随隔离环境一起消失；没有 `/opfs`。',
    "C++ opens real files in the app's sandbox; there is no `m.FS`.": 'C++ 打开的是应用沙盒中的真实文件；没有 `m.FS`。',
    Pitfalls: '常见陷阱',
    '**No worker, no OPFS.** Mounting `/opfs` on the page thread throws: keep the worker on (the browser default), or write under `/memfs/`.':
        '**没有 worker，就没有 OPFS。**在页面线程上挂载 `/opfs` 会抛出异常：请保持 worker 开启（浏览器的默认设置），或写到 `/memfs/` 下。',
    '**OPFS off.** An `/opfs/...` path throws too while OPFS is off, the default in `st` builds or with `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`':
        '**OPFS 已关闭。**OPFS 关闭时（`st` 构建的默认设置，或设置了 `fs: { opfs: false }`），`/opfs/...` 路径同样会抛出异常：`OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`',
    '**A path outside the app folder.** Writes to `/memfs/foo` work but sit outside `/memfs/<app>/`, which is cleaned up on terminate.':
        '**应用文件夹之外的路径。**写入 `/memfs/foo` 可以成功，但它位于会在终止时被清理的 `/memfs/<app>/` 之外。',
    '**Expecting OPFS to cross origins.** It does not: files written by one origin are invisible to another.':
        '**以为 OPFS 可以跨源。**它不能：一个源写入的文件对另一个源不可见。',
    Files: '文件',
};
