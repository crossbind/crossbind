// The godot extension's page, its README (extensions/godot/README.md), in Korean, keyed by its English.
export default {
    godot: 'godot',
    "A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and crossbind hands it to its installers and stores.":
        'Godot 프로젝트의 앱과, GDExtension인 그 C++입니다. Godot 에디터가 프로젝트의 내보내기 프리셋으로 앱을 내보내고, crossbind가 이를 설치 프로그램과 스토어에 넘깁니다.',
    npm: 'npm',
    Source: '소스',
    Install: '설치',
    "After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does not import the packages' files or load a GDExtension it finds there. A build writes it too.":
        '설치할 때마다 `node_modules`에 `.gdignore`를 둡니다. 그래서 첫 빌드 전에 연 Godot 에디터가 패키지의 파일을 가져오거나 거기서 찾은 GDExtension을 불러오지 않습니다. 빌드도 이 파일을 씁니다.',
    Use: '사용',
    "The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates: the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where nothing changed, nothing is exported again.":
        "빌드는 이 머신의 Godot 에디터로, 프로젝트의 Godot 버전과 그 내보내기 템플릿을 써서 내보냅니다. 에디터는 `crossbind config set GODOT /path/to/Godot.app`가 가리키는 것, 없으면 PATH의 `godot`, 그것도 없으면 `/Applications/Godot.app`입니다. 플랫폼의 내보내기 프리셋이 하나뿐이면 그것으로 내보내고, 여럿이면 `godot({ presets: { macos: 'Name' } })`로 하나를 지정합니다. 아무것도 바뀌지 않았으면 아무것도 다시 내보내지 않습니다.",
    "`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its log until the game ends. On a Quest the log also has the frame rate: as the game starts, and for each second with late frames. Ctrl+C ends the game too.":
        "`npx crossbind godot open -p android`는 연결된 휴대폰이나 헤드셋에 마지막 빌드를 설치해 열고 게임이 끝날 때까지 로그를 보여 줍니다. Quest에서는 게임이 시작될 때와 늦은 프레임이 있는 1초마다 프레임 속도도 로그에 나옵니다. Ctrl+C를 누르면 게임도 종료됩니다.",
    "`npx crossbind godot dev -p android` installs a debug build and hands it the project's edits as it runs. An edited script, material, shader or texture shows while the game goes on. An edited scene starts the current scene over. For edited C++ or project settings the game opens anew, without another install. It needs Godot 4.4 or later.":
        "`npx crossbind godot dev -p android`는 디버그 빌드를 설치하고 게임이 실행되는 동안 프로젝트의 변경 사항을 전달합니다. 스크립트, 머티리얼, 셰이더, 텍스처를 바꾸면 게임이 계속되는 가운데 반영됩니다. 씬을 바꾸면 현재 씬이 처음부터 다시 시작됩니다. C++나 프로젝트 설정을 바꾸면 다시 설치하지 않고 게임을 새로 엽니다. Godot 4.4 이상이 필요합니다.",
    "Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.":
        '내보내기 전에 빌드는 프로젝트의 `addons/crossbind`를 씁니다. crossbind의 플러그인과, C++가 있는 게임이라면 그 라이브러리가 `bin/`에 들어가며, 그곳의 `.gitignore`가 이를 git에서 뺍니다. crossbind가 프리셋 위에 설정하는 것, 즉 빌드 번호와 스토어가 앱에 요구하는 것은 플러그인이 Godot에 넘깁니다. 플러그인의 파일을 커밋하고 Godot의 Project > Project Settings > Plugins에서 crossbind를 켜세요. Godot 에디터는 클론에 없는 켜진 플러그인을 끕니다.',
    "On Android the export makes what the preset names, an APK or an app bundle, and the bundle for a store that takes one, as [Google Play](/guide/google-play/) does. A bundle needs the Android build template and Use Gradle Build in the preset, or the stock template and `godot({ androidBundle: true })`. A release is signed with the key that Godot's preset or environment names, else with crossbind's [upload key](/guide/google-play/#upload-key).":
        "Android에서는 프리셋이 지정한 APK 또는 앱 번들을 내보내고, [Google Play](/guide/google-play/)처럼 번들을 요구하는 스토어용으로는 번들을 내보냅니다. 번들에는 Android 빌드 템플릿과 프리셋의 Use Gradle Build가 필요합니다. 기본 템플릿을 쓰려면 `godot({ androidBundle: true })`를 지정합니다. 릴리스는 Godot의 프리셋이나 환경 변수가 지정한 키로 서명하고, 없으면 crossbind의 [업로드 키](/guide/google-play/#upload-key)로 서명합니다.",
    'C++': 'C++',
    "The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from `SCENE` up:":
        '`src/native`나 `nativeDir`가 가리키는 폴더에 있는 프로젝트의 C++는 이 패키지의 godot-cpp, 그리고 프로젝트가 의존하는 crossbind 패키지와 함께 GDExtension이 됩니다. crossbind의 진입점은 `SCENE`부터 위로 각 레벨에서 프로젝트의 두 함수를 호출합니다.',
    "`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need, instead of all of them. The path is from the project's folder, and the file names the classes:":
        "`godot({ buildProfile: 'profile.json' })`은 모든 엔진 클래스 대신 프로젝트의 C++가 쓰는 클래스와 그 클래스에 필요한 것만 컴파일합니다. 경로는 프로젝트 폴더를 기준으로 하며, 파일에는 클래스 이름을 적습니다.",
    "A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.":
        'Mac용 빌드는 이 머신의 CMake와 Xcode를 쓰고, godot-cpp는 Python 3.4 이상으로 바인딩을 생성합니다. 프로젝트의 Godot는 4.3 이상입니다. Godot 에디터가 열려 있는 동안 디버그 빌드는 에디터 안의 라이브러리를 다시 불러옵니다.',
    Platforms: '플랫폼',
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        '[Godot 내보내기 옵션](/reference/config/crossbind-config/#godot)을 참고하세요.',
    '`npx crossbind godot preview` writes a game without C++ as a preview to [share in crossbind Lab on a headset](/guide/virtual-reality/#share-godot), with no APK to install. [crossbind godot](/reference/cli/godot/) lists every command.':
        '`npx crossbind godot preview`는 C++가 없는 게임을 미리 보기로 작성해, APK를 설치하지 않고 [헤드셋의 crossbind Lab에서 공유](/guide/virtual-reality/#share-godot)할 수 있게 합니다. 모든 명령은 [crossbind godot](/reference/cli/godot/)에 있습니다.',
};
