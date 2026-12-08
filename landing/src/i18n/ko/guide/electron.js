// The guide's "Electron" page (src/guide/pages/electron.js) in Korean, keyed by its English.
export default {
    Electron: 'Electron',
    "Load a Node-API addon in Electron's main process, call it from the window, and package the app.":
        'Electron의 메인 프로세스에서 Node-API 애드온을 불러오고, 창에서 호출하고, 앱을 패키징하세요.',
    "Electron's main process is Node.js, so it loads the same Node-API addon crossbind builds for [Node.js](/guide/node/#addon). The window has no Node.js: a preload script exposes the calls it needs, and the main process answers them over IPC.":
        'Electron의 메인 프로세스는 Node.js이므로 crossbind가 [Node.js](/guide/node/#addon)용으로 빌드하는 것과 같은 Node-API 애드온을 불러옵니다. 창에는 Node.js가 없습니다. preload 스크립트가 창에 필요한 호출을 노출하고, 메인 프로세스가 IPC로 응답합니다.',
    Setup: '설정',
    'Start from the template:': '템플릿에서 시작하세요.',
    'Or, in an existing app, add this config and build the addon:': '또는 기존 앱에 다음 설정을 추가하고 애드온을 빌드하세요.',
    "C++ goes in `src/native`. The build writes this machine's addons, one per architecture, as `dist/my-app.<platform>-<arch>.node`, and the loader `dist/my-app.native.cjs`, which picks one at run time. `-p darwin,linux,win32` builds all three desktop platforms.":
        'C++ 코드는 `src/native`에 둡니다. 빌드는 이 컴퓨터용 애드온을 아키텍처마다 하나씩 `dist/my-app.<platform>-<arch>.node`로 작성하고, 실행 시점에 그중 하나를 고르는 로더 `dist/my-app.native.cjs`를 작성합니다. `-p darwin,linux,win32`는 세 데스크톱 플랫폼을 모두 빌드합니다.',
    'The addon in the main process': '메인 프로세스의 애드온',
    'Load the addon in the main process and answer the window over IPC:': '메인 프로세스에서 애드온을 불러오고 IPC로 창에 응답하세요.',
    "The page calls `await window.native.sample()` and keeps Electron's sandbox. A prebuilt library works the same way: install its `-standalone-napi` package and import it in the main process, as on [Node.js](/guide/node/#addon).":
        '페이지는 `await window.native.sample()`을 호출하며 Electron의 샌드박스를 유지합니다. 미리 빌드된 라이브러리도 같은 방식으로 동작합니다. [Node.js](/guide/node/#addon)에서처럼 `-standalone-napi` 패키지를 설치하고 메인 프로세스에서 가져오세요.',
    'Nothing is rebuilt per Electron version: Node-API is ABI-stable, so the same addon loads in Node.js and in Electron, on Windows too, and `electron-rebuild` is not needed.':
        'Electron 버전마다 다시 빌드할 것이 없습니다. Node-API는 ABI가 안정적이므로 같은 애드온이 Windows를 포함해 Node.js와 Electron 모두에서 불러와지며, `electron-rebuild`가 필요 없습니다.',
    Packaging: '패키징',
    "Keep crossbind's output outside the asar archive: a library's native code reads its data, such as `proj.db`, with file APIs that cannot open a file inside the archive. With electron-builder:":
        'crossbind의 출력은 asar 아카이브 밖에 두세요. 라이브러리의 네이티브 코드는 `proj.db` 같은 데이터를 파일 API로 읽는데, 이 API로는 아카이브 안의 파일을 열 수 없습니다. electron-builder에서는 다음과 같이 설정합니다.',
    "`directories.output` moves electron-builder's output out of `dist`, where crossbind writes, and `dist/prebuilt` (the static archives the addon was linked from) stays out of the app. Package each platform with its addons in `dist`; the loader picks the one for the machine.":
        '`directories.output`은 electron-builder의 출력을 crossbind가 쓰는 `dist` 밖으로 옮기고, `dist/prebuilt`(애드온을 링크할 때 쓴 정적 아카이브)는 앱에 들어가지 않습니다. 각 플랫폼은 `dist`의 애드온과 함께 패키징하세요. 로더가 해당 컴퓨터용 애드온을 고릅니다.',
    "A library's `-standalone-napi` package keeps its data in its own `dist/data`, so unpack `node_modules/@crossbind/**` as well. Electron Forge takes `packagerConfig.asar.unpackDir: 'dist'`, and under pnpm it also wants `node-linker=hoisted`.":
        "라이브러리의 `-standalone-napi` 패키지는 데이터를 자체 `dist/data`에 두므로 `node_modules/@crossbind/**`도 압축 해제 대상에 넣으세요. Electron Forge는 `packagerConfig.asar.unpackDir: 'dist'`를 받으며, pnpm에서는 `node-linker=hoisted`도 필요합니다.",
    Limits: '제한',
    "**macOS addons build only on a Mac** with Xcode's command line tools. Linux and Windows addons build in Docker on any host, a Mac included.":
        '**macOS 애드온은 Mac에서만 빌드됩니다.** Xcode 명령줄 도구가 필요합니다. Linux와 Windows 애드온은 Mac을 포함한 모든 호스트에서 Docker로 빌드됩니다.',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker of the main process; `initNative()` there rejects with an error.':
        '**프로세스당 Node 환경 하나.** 애드온은 메인 프로세스의 `worker_threads` 워커에서 다시 불러올 수 없으며, 그곳에서 `initNative()`는 오류와 함께 거부됩니다.',
    '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) is a complete app with electron-builder packaging, and a test that CI runs on macOS, Linux and Windows.':
        '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron)은 electron-builder 패키징과 CI가 macOS, Linux, Windows에서 실행하는 테스트를 갖춘 완성된 앱입니다.',
};
