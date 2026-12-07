// The cpp extension's page, its README (extensions/cpp/README.md), in Korean, keyed by its English.
export default {
    cpp: 'cpp',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.':
        'crossbind가 SWIG로 JavaScript에 노출하는 C와 C++ 헤더 파일과, 라이브러리가 자기 헤더 파일에 주는 설정.',
    npm: 'npm',
    Source: '소스',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the project's headers are and what it binds:":
        '이 명령은 프로젝트의 패키지 관리자로 설치하고 `crossbind.config.js`에 나열하며, 거기서 프로젝트 헤더 파일의 위치와 노출할 대상을 받습니다:',
    "A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.":
        '헤더 파일을 포함한 라이브러리는 자체 `crossbind.extension.js`에서 SWIG가 그 헤더 파일을 읽는 데 필요한 것과 함께 이를 가져오며, 이는 그 라이브러리의 헤더 파일에만 적용됩니다. 라이브러리의 헤더 파일만 가져오는 프로젝트는 아무것도 설치하지 않습니다.',
    Use: '사용',
    "The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.":
        '프로젝트 자체의 헤더 파일은 모든 함수와 클래스를, 라이브러리의 헤더 파일은 앱이 그 파일에서 가져오는 것을, 헤더 파일 옆의 SWIG 모듈(`.i`)은 모듈에 적힌 것을 노출합니다. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers)에 모든 설정이, [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md)에 무엇이 노출되는지가 있습니다.',
    Platforms: '플랫폼',
    "Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.":
        'crossbind가 빌드하는 모든 플랫폼. Mac에서는 `@crossbind/bridge-tools`가 Android를 제외한 모든 브리지에 대해 SWIG와 전처리기를 실행하고, 나머지는 툴체인 이미지가 실행합니다. `crossbind doctor`는 브리지 도구가 로드되는지 확인합니다.',
};
