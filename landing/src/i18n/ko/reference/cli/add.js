// The reference's "crossbind add" page (src/reference/pages/cli/add.js) in Korean, keyed by its English.
export default {
    'crossbind add': 'crossbind add',
    add: 'add',
    'Installs an extension and lists it in crossbind.config.js.': '확장을 설치하고 crossbind.config.js에 나열합니다.',
    "`crossbind add` installs an extension's package and lists it in `crossbind.config.js`.":
        '`crossbind add`는 확장의 패키지를 설치하고 `crossbind.config.js`에 나열합니다.',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        '확장 패키지(이름, `name@version` 또는 경로)를 프로젝트의 패키지 관리자로 설치하고 `crossbind.config.js`의 `extensions`에 추가합니다. 라이브러리는 프로젝트가 빌드하는 플랫폼, 또는 `-p`로 지정한 플랫폼용 패키지와 함께 설치됩니다. 같은 패키지로 다시 실행해도 아무것도 바뀌지 않습니다. Windows에서는 이름이나 경로에 공백, 따옴표, 셸이 해석하는 다른 문자를 쓸 수 없습니다.',
    "The platforms to install a library's packages for, as `-p wasm,macos`.": '`-p wasm,macos`처럼 라이브러리의 패키지를 설치할 플랫폼.',
    'the platforms in `crossbind.config.js`. If you omit `platforms`, pass `-p` to `crossbind add`.':
        '`crossbind.config.js`의 플랫폼. `platforms`를 생략하면 `crossbind add`에 `-p`를 전달하세요.',
};
