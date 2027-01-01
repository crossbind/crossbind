// The reference's "crossbind godot" page (src/reference/pages/cli/godot.js) in Korean, keyed by its English.
export default {
    'crossbind godot': 'crossbind godot',
    godot: 'godot',
    'Run, test and share a Godot game.': 'Godot 게임을 실행하고 테스트하고 공유합니다.',
    'Run, test and share a Godot game. Install [the Godot extension](/extensions/godot/) and run the commands in the folder of `project.godot`. [crossbind build](/reference/cli/build/) exports the game.':
        'Godot 게임을 실행하고 테스트하고 공유합니다. [Godot 확장](/extensions/godot/)을 설치하고 `project.godot`이 있는 폴더에서 명령을 실행하세요. 게임은 [crossbind build](/reference/cli/build/)로 내보냅니다.',
    Commands: '명령',
    'Install the last Android build on the attached phone or headset, open it and show its log until the game ends. On a Quest the log includes the frame rate.':
        '연결된 휴대폰이나 헤드셋에 마지막 Android 빌드를 설치해 열고 게임이 끝날 때까지 로그를 보여 줍니다. Quest에서는 로그에 프레임 속도도 나옵니다.',
    'Install a debug build on the attached phone or headset and show each edit as you save it. It needs Godot 4.4 or later. [The extension](/extensions/godot/) says which edits restart the scene or the game.':
        '연결된 휴대폰이나 헤드셋에 디버그 빌드를 설치하고 저장할 때마다 변경 사항을 보여 줍니다. Godot 4.4 이상이 필요합니다. 씬이나 게임을 다시 시작하는 변경은 [확장](/extensions/godot/)에서 확인하세요.',
    'Write the game to `dist/preview`, to [share it in crossbind Lab on a headset](/guide/virtual-reality/#share-godot). With `outDir` set, the folder is `preview` in it.':
        '게임을 `dist/preview`에 작성해 [헤드셋의 crossbind Lab에서 공유](/guide/virtual-reality/#share-godot)할 수 있게 합니다. `outDir`을 설정했다면 그 안의 `preview` 폴더입니다.',
    "Put a `.gdignore` in `node_modules`, so that Godot's editor does not import the packages in it. A build does it too.":
        '`node_modules`에 `.gdignore`를 넣어 Godot 편집기가 그 안의 패키지를 가져오지 않게 합니다. 빌드도 같은 일을 합니다.',
    'Open the project in Meta XR Simulator on a Mac with Apple silicon. It comes with `@crossbind/extension-openxr`. Arguments after `--` go to the game.':
        'Apple silicon Mac에서 프로젝트를 Meta XR Simulator로 엽니다. `@crossbind/extension-openxr`에 들어 있는 명령입니다. `--` 뒤의 인수는 게임으로 전달됩니다.',
    Options: '옵션',
    'Choose `android`, the only platform of `godot open` and `godot dev`.':
        '`android`를 선택하세요. `godot open`과 `godot dev`가 지원하는 유일한 플랫폼입니다.',
    'Choose the architecture `godot dev` builds for. The default is `arm64`.':
        '`godot dev`가 빌드할 아키텍처를 선택하세요. 기본값은 `arm64`입니다.',
    'Play back a recording of the simulator, such as `test/walk.vrs`. The command fails if the game logs an error.':
        '`test/walk.vrs` 같은 시뮬레이터 녹화를 재생합니다. 게임이 로그에 오류를 남기면 명령이 실패합니다.',
    'What a preview takes': '미리 보기에 필요한 것',
    'A project for Godot 4.8 with a main scene and an Android export preset.':
        '메인 씬과 Android 내보내기 프리셋이 있는 Godot 4.8용 프로젝트.',
    'A game without C++ or other GDExtensions. Godot OpenXR Vendors is the exception, as Lab carries it. Run a game with C++ with `godot dev`.':
        'C++나 다른 GDExtension이 없는 게임. Lab에 들어 있는 Godot OpenXR Vendors만 예외입니다. C++가 있는 게임은 `godot dev`로 실행하세요.',
    "The controllers' actions in `openxr_action_map.tres`, in the project's folder. Lab does not read an action map from another file.":
        '프로젝트 폴더의 `openxr_action_map.tres`에 있는 컨트롤러 액션. Lab은 다른 파일의 액션 맵을 읽지 않습니다.',
};
