// The guide's "Files" page (src/guide/pages/files.js) in Korean, keyed by its English.
export default {
    'Where files live per runtime (OPFS, memory, the host disk) and how to open the files a user picks.':
        '실행 환경별로 파일이 있는 곳(OPFS, 메모리, 호스트 디스크)과 사용자가 고른 파일을 여는 방법.',
    "C++ wants paths. What a path means depends on where the module runs: the real disk in Node.js, an origin-private store or memory in the browser, and the isolate's memory on the edge.":
        'C++는 경로를 원합니다. 경로의 의미는 모듈이 실행되는 곳에 따라 다릅니다. Node.js에서는 실제 디스크, 브라우저에서는 출처 전용 저장소나 메모리, 에지에서는 isolate의 메모리입니다.',
    'The two browser roots': '브라우저의 두 루트',
    'The Origin Private File System: files survive a reload. It needs `fs.opfs` on (the default in `mt` builds), the module in a worker, and a browser that supports it. An `st` build also needs [`-sJSPI`](/reference/bindings/cpp/#jspi).':
        'Origin Private File System: 파일이 새로 고침 후에도 남습니다. `fs.opfs`가 켜져 있어야 하고(`mt` 빌드의 기본값), 모듈이 워커에 있어야 하며, 브라우저가 이를 지원해야 합니다. `st` 빌드에는 [`-sJSPI`](/reference/bindings/cpp/#jspi)도 필요합니다.',
    "Memory: files last for the tab's session. Always there.": '메모리: 파일이 탭의 세션 동안 유지됩니다. 항상 사용할 수 있습니다.',
    '`<app>` is `name` from `crossbind.config.js`. Browsers give OPFS its synchronous file access only in workers, so:':
        '`<app>`은 `crossbind.config.js`의 `name`입니다. 브라우저는 OPFS의 동기 파일 접근을 워커에서만 허용하므로 다음과 같습니다.',
    'OPFS requires useWorker: true': 'OPFS에는 useWorker: true가 필요합니다',
    'Mounting `/opfs/...` on the page thread throws. Where the browser has no OPFS, blocks it, or lacks the JSPI an `st` build needs, the path falls back to `/memfs/` and the reason is logged: writes keep working but no longer persist.':
        '페이지 스레드에서 `/opfs/...`를 마운트하면 예외가 발생합니다. 브라우저에 OPFS가 없거나, 차단되었거나, `st` 빌드에 필요한 JSPI가 없으면 경로는 `/memfs/`로 대체되고 이유가 기록됩니다. 쓰기는 계속 동작하지만 더 이상 영구 보관되지 않습니다.',
    'Module helpers': '모듈 도우미',
    'The virtual filesystem: `mkdirTree`, `writeFile`, `readFile` and the rest.':
        '가상 파일 시스템: `mkdirTree`, `writeFile`, `readFile` 등.',
    'Returns `/opfs` or `/memfs`, for the current configuration.': '현재 설정에 따라 `/opfs` 또는 `/memfs`를 반환합니다.',
    'Checks a path, falling back when OPFS is unavailable.': '경로를 확인하고, OPFS를 쓸 수 없으면 대체 경로를 씁니다.',
    'Creates `<start>/<app>/automounted/<random>` and returns it.': '`<start>/<app>/automounted/<random>`을 만들고 반환합니다.',
    'Streams `File[]` into the filesystem and returns their paths.': '`File[]`을 파일 시스템으로 스트리밍하고 그 경로를 반환합니다.',
    "A file's contents as a `Uint8Array`.": '파일 내용을 `Uint8Array`로 반환합니다.',
    'A recursive listing as `[{ path, size }]`.': '재귀 목록을 `[{ path, size }]`로 반환합니다.',
    'm.FS exists only after init': 'm.FS는 초기화 후에만 있습니다',
    'Use it after `initNative()` resolves, or in `onRuntimeInitialized`.':
        '`initNative()`가 이행된 후나 `onRuntimeInitialized` 안에서 사용하세요.',
    'Files the user picked': '사용자가 고른 파일',
    'A `File` from an `<input type=file>` has no path your C++ can open. `autoMountFiles` streams it in and returns paths that work, with no size limit beyond storage.':
        '`<input type=file>`에서 얻은 `File`에는 C++가 열 수 있는 경로가 없습니다. `autoMountFiles`는 이를 스트리밍해 들이고 동작하는 경로를 반환하며, 저장 공간 외에는 크기 제한이 없습니다.',
    "Pass a second argument to mount into a known folder instead of a random one: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.":
        "임의의 폴더 대신 정해진 폴더에 마운트하려면 두 번째 인수를 넘기세요: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.",
    'Getting results back to JavaScript': '결과를 JavaScript로 가져오기',
    'C++ writes to a path; JavaScript reads the bytes back:': 'C++는 경로에 쓰고, JavaScript는 그 바이트를 다시 읽습니다.',
    'Per-runtime cheat sheet': '실행 환경별 요약',
    "`/opfs` throws; `/memfs` lasts for the tab's session.": '`/opfs`는 예외를 던지고, `/memfs`는 탭의 세션 동안 유지됩니다.',
    "`/opfs` persists in `mt` builds and in `st` ones with `-sJSPI`, or falls back to `/memfs`; `/memfs` lasts for the tab's session.":
        '`/opfs`는 `mt` 빌드와 `-sJSPI`를 쓴 `st` 빌드에서 영구 보관되거나 `/memfs`로 대체되고, `/memfs`는 탭의 세션 동안 유지됩니다.',
    '`m.FS` reads and writes the real disk; `/memfs` is a folder in memory. `fsync` on a file of the disk returns once the system has the data, without forcing it to disk.':
        '`m.FS`는 실제 디스크를 읽고 쓰며, `/memfs`는 메모리 안의 폴더입니다. 디스크의 파일에 대한 `fsync`는 데이터를 디스크에 강제로 쓰지 않고 시스템이 데이터를 받으면 반환됩니다.',
    '`m.FS` lives in memory and is gone with the isolate; there is no `/opfs`.':
        '`m.FS`는 메모리에 있으며 isolate와 함께 사라집니다. `/opfs`는 없습니다.',
    "C++ opens real files in the app's sandbox; there is no `m.FS`.": 'C++는 앱의 샌드박스에서 실제 파일을 엽니다. `m.FS`는 없습니다.',
    Pitfalls: '함정',
    '**No worker, no OPFS.** Mounting `/opfs` on the page thread throws: keep the worker on (the browser default), or write under `/memfs/`.':
        '**워커가 없으면 OPFS도 없습니다.** 페이지 스레드에서 `/opfs`를 마운트하면 예외가 발생합니다. 워커를 켜 두거나(브라우저 기본값) `/memfs/` 아래에 쓰세요.',
    '**OPFS off.** An `/opfs/...` path throws too while OPFS is off, the default in `st` builds or with `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`':
        '**OPFS가 꺼져 있을 때.** OPFS가 꺼져 있는 동안(`st` 빌드의 기본값이거나 `fs: { opfs: false }`를 설정한 경우)에는 `/opfs/...` 경로도 `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.` 예외를 던집니다.',
    '**A path outside the app folder.** Writes to `/memfs/foo` work but sit outside `/memfs/<app>/`, which is cleaned up on terminate.':
        '**앱 폴더 밖의 경로.** `/memfs/foo`에 쓰는 것은 동작하지만, 종료할 때 정리되는 `/memfs/<app>/` 밖에 남습니다.',
    '**Expecting OPFS to cross origins.** It does not: files written by one origin are invisible to another.':
        '**OPFS가 출처를 넘나들 것이라는 기대.** 그렇지 않습니다. 한 출처가 쓴 파일은 다른 출처에서 보이지 않습니다.',
    Files: '파일',
};
