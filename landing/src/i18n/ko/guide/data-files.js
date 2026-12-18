// The guide's "Data files" page (src/guide/pages/data-files.js) in Korean, keyed by its English.
export default {
    'Data files': '데이터 파일',
    'Ship the data files a native library needs, and point it at them on every platform.':
        '네이티브 라이브러리에 필요한 데이터 파일을 함께 배포하고, 모든 플랫폼에서 라이브러리가 그 파일을 가리키게 하세요.',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `data`, and they are copied to the right place on every platform, with matching environment variables.':
        '많은 C++ 라이브러리에는 데이터 파일이 필요합니다. PROJ에는 좌표 데이터베이스, GDAL에는 형식 테이블, OpenSSL에는 CA 번들이 필요합니다. `data`에 한 번 선언하면 모든 플랫폼에서 알맞은 곳에 복사되고, 그에 맞는 환경 변수도 설정됩니다.',
    'The shape': '형태',
    'Use `data` for the files to copy and `env` for the names your native code reads. Both can be functions of the target.':
        '복사할 파일에는 `data`를, 네이티브 코드가 읽는 이름에는 `env`를 쓰세요. 둘 다 타깃의 함수가 될 수 있습니다.',
    'How data paths resolve': '데이터 경로가 해석되는 방법',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        '`data`에서 **키**는 빌드에서 파일이 있는 곳(`share/proj`)이고, **값**은 대상 플랫폼에서 파일이 놓이는 곳입니다.',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        '`/`로 시작하는 값은 브라우저 항목의 `/usr/share/proj`처럼 모듈의 가상 파일 시스템에 있는 절대 경로입니다.',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        '앞에 슬래시가 없는 값은 플랫폼의 데이터 폴더를 기준으로 하며, `_CROSSBIND_DATA_PATH_`가 그 폴더로 확장됩니다.',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        '그래서 브라우저 항목은 다릅니다. 브라우저에서는 모든 것이 가상 파일 시스템에 있고, Node.js와 모바일 앱에는 디스크에 실제 데이터 폴더가 있습니다.',
    'Environment variables': '환경 변수',
    '`env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder.':
        '`env` 값은 실행 중인 모듈에 전달되며, `_CROSSBIND_DATA_PATH_`는 데이터 폴더로 바뀝니다.',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        '빌드 시점에 알 수 없는 값을 위해 `initNative()`도 `env`를 받습니다([Runtime API](/reference/js/init-native/#logging)).',
    'Assets that come with a package': '패키지와 함께 오는 에셋',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `data` only for data of your own, or to change where a dependency's data goes.":
        '미리 빌드된 패키지는 자체 데이터를 선언하므로, `@crossbind/extension-proj`를 설치하면 좌표 데이터베이스와 `PROJ_LIB` 설정이 함께 옵니다. `data`는 내 데이터가 있거나 의존성의 데이터가 놓이는 곳을 바꿀 때만 작성하세요.',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        '직접 만든 WASI 명령은 옆에 `data/` 폴더를 받습니다. `wasmtime run`에 `--dir`과 `--env`를 직접 넘기세요([실행 파일](/guide/executables/#wasi)). 미리 빌드된 명령줄 도구는 둘 다 알아서 설정합니다.',
    'Other target settings': '기타 타깃 설정',
    'The same entries hold the build settings of each target:': '같은 항목에 각 타깃의 빌드 설정도 들어갑니다.',
    Key: '키',
    Effect: '효과',
    'extra compiler flags for the sources crossbind compiles itself': 'crossbind가 직접 컴파일하는 소스에 쓰는 추가 컴파일러 플래그',
    'extra flags for the linker on the selected targets': '선택한 타깃에서 링커에 쓰는 추가 플래그',
    'environment variables for the build and the running module': '빌드와 실행 중인 모듈에 쓰는 환경 변수',
    'data files to ship, as described above': '위에서 설명한, 함께 배포할 데이터 파일',
    'leave out named extensions': '지정한 확장 제외',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        '자세한 내용은 [설정](/reference/config/crossbind-config/#target-specs)에 있습니다.',
};
