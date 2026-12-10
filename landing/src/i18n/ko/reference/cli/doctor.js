// The reference's "crossbind doctor" page (src/reference/pages/cli/doctor.js) in Korean, keyed by its English.
export default {
    'crossbind doctor': 'crossbind doctor',
    doctor: 'doctor',
    'Checks this machine and the project for what a build needs.': '빌드에 필요한 것이 있는지 이 컴퓨터와 프로젝트를 확인합니다.',
    "`crossbind doctor` checks this machine and the project for what crossbind's builds need.":
        '`crossbind doctor`는 crossbind의 빌드에 필요한 것이 있는지 이 컴퓨터와 프로젝트를 확인합니다.',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'crossbind 빌드에 필요한 것이 이 컴퓨터와 현재 폴더의 프로젝트에 있는지 검사합니다. Node, Docker(또는 `RUNNER=REMOTE`의 러너), Mac에서는 Xcode, CMake, `@crossbind/bridge-tools`, 프로젝트의 설정과 확장이 로드되는지, 앱이라면 그 도구, `adb`, 각 설치 프로그램에 필요한 것을 검사합니다. 확장은 자체 검사를 추가할 수 있습니다. 예를 들어 `@crossbind/extension-conan`은 `PATH`의 `conan`을 검사합니다.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        '검사마다 한 줄을 출력합니다. 통과하면 `✓`, 일부 빌드를 멈추는 경고면 `!`, 빌드를 멈추는 문제면 `✗`이며, 경고와 문제에는 해야 할 일이 함께 나옵니다. 문제가 있으면 종료 코드 1로 종료합니다. 아무것도 묻지 않고 아무것도 바꾸지 않으므로 CI에서도 실행할 수 있으며, 프로젝트 밖에서는 컴퓨터만 검사합니다. 스토어와 앱에 서명하는 키는 `crossbind app store`와 `crossbind app key`를 실행해 확인하세요.',
};
