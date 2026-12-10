// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Korean, keyed by its English.
export default {
    'Publishers, installers, commands and keys': '게시자, 설치 프로그램, 명령, 키',
    'How an extension adds a store, an installer, commands of crossbind app and keys.':
        '확장이 스토어, 설치 프로그램, crossbind app의 명령, 키를 추가하는 방법.',
    'What an extension adds to shipping an app: a store it publishes to, an installer, commands of `crossbind app` and the keys they use.':
        '확장이 앱 배포에 추가하는 것: 게시하는 스토어, 설치 프로그램, `crossbind app`의 명령, 그리고 이들이 쓰는 키입니다.',
    Publishers: '게시자',
    "An extension's `publisher` sends the app to a store: `crossbind app upload <name>` runs it, with the extension's name, to the store's testers, and `crossbind app release <name>` puts out to everyone what they have. crossbind's own `google-play`, `app-store`, `microsoft-store` and `github` are publishers of this kind, which use the same [`api`](/reference/extension-api/api/#the-api) alone, and an extension `extensions` lists under one of their names, with a publisher, replaces it; one with an `app` alone leaves it as it is.":
        '확장의 `publisher`는 앱을 스토어로 보냅니다. `crossbind app upload <name>`은 확장의 이름으로 게시자를 실행해 스토어의 테스터에게 보내고, `crossbind app release <name>`은 테스터가 가진 것을 모두에게 출시합니다. crossbind 자체의 `google-play`, `app-store`, `microsoft-store`, `github`도 같은 [`api`](/reference/extension-api/api/#the-api)만 쓰는 이런 종류의 게시자이며, `extensions`가 그중 한 이름으로 나열한 확장이 게시자를 가지면 그 게시자를 대체합니다. `app`만 가진 확장은 그대로 둡니다.',
    'The platform of the apps it takes: `android`, `ios`, `macos`, `linux`, `windows`, or `desktop` for the last three; or a list of them.':
        '받는 앱의 플랫폼: `android`, `ios`, `macos`, `linux`, `windows`, 또는 마지막 셋을 뜻하는 `desktop`, 또는 이들의 목록.',
    "True for the store an upload of its platforms goes to where it names none, or the list of those of them it does: the last that says so, an app's after crossbind's, whose `google-play` does for Android and `app-store`, `['ios']`, for iOS alone of its two.":
        "업로드가 스토어를 지정하지 않을 때 그 플랫폼의 업로드가 가는 스토어이면 true, 또는 그런 플랫폼의 목록. 마지막으로 그렇게 밝힌 것이 우선하며, 앱의 확장이 crossbind 자체 확장보다 나중입니다. crossbind의 `google-play`는 Android에 대해, `app-store`는 두 플랫폼 중 iOS에 대해서만 `['ios']`로 그렇게 밝힙니다.",
    "The name the store goes by in crossbind's messages; the extension's name without it.":
        'crossbind 메시지에서 스토어를 부르는 이름. 없으면 확장의 이름입니다.',
    "The options it takes after its name, by camelCase names the command line writes in `--kebab-case`: `{ help }` for a flag, which is true or false, and `{ help, value, default }` for one that takes a value, which `value` names as `'<channel>'`. `platform`, `help` and `version` are the command's own, and those of the Vite build the upload runs, as `mode` and `debug`, are Vite's, so no publisher takes their names; two publishers of one upload take an option of one name alike.":
        "이름 뒤에 받는 옵션으로, 명령줄에서는 `--kebab-case`로 쓰는 camelCase 이름입니다. true나 false인 플래그는 `{ help }`, 값을 받는 옵션은 `{ help, value, default }`이며, `value`는 `'<channel>'`처럼 값의 이름을 정합니다. `platform`, `help`, `version`은 명령 자체의 옵션이고, `mode`와 `debug`처럼 업로드가 실행하는 Vite 빌드의 옵션은 Vite의 것이므로, 어떤 게시자도 이 이름을 쓸 수 없습니다. 한 업로드의 두 게시자는 같은 이름의 옵션을 똑같이 받습니다.",
    'The publisher it comes after: the upload runs that one first, from the same build. A publisher after another takes no `build`, `buildNumber` or `buildEnv`, and asks for no other build.':
        '이 게시자보다 먼저 실행되는 게시자. 업로드는 같은 빌드에서 그 게시자를 먼저 실행합니다. 다른 게시자 뒤에 오는 게시자는 `build`, `buildNumber`, `buildEnv`를 받지 않으며 다른 빌드를 요청하지 않습니다.',
    'True where its `release` reaches a share of the users at first, as `--rollout` asks. A release with `--rollout` below 100 stops before any store releases where one of its stores has none.':
        '`--rollout`이 요청하듯 `release`가 처음에 사용자 일부에게만 닿으면 true. `--rollout`이 100 미만인 릴리스는 스토어 중 하나에 이 기능이 없으면 어떤 스토어도 출시하기 전에 멈춥니다.',
    "The changes the upload's build makes to `crossbind.config.js`, the app's other builds keeping it as it is: a JSON merge patch of its export, in which objects merge, `null` removes a key and any other value takes the place of the one there. `{ app: { updater: null } }` builds the app without its updater, as a store that updates apps itself takes it, and signs no update whatever `CROSSBIND_UPDATER_PRIVATE_KEY` holds.":
        '업로드의 빌드가 `crossbind.config.js`에 하는 변경으로, 앱의 다른 빌드는 설정을 그대로 씁니다. 내보내기에 대한 JSON 병합 패치로, 객체는 병합되고, `null`은 키를 제거하며, 그 밖의 값은 기존 값을 대체합니다. `{ app: { updater: null } }`는 앱을 직접 업데이트하는 스토어가 받듯 업데이터 없이 앱을 빌드하며, `CROSSBIND_UPDATER_PRIVATE_KEY`에 무엇이 있든 업데이트에 서명하지 않습니다.',
    'All the store needs, before the build: `{ missing }` lists what is not there, and `{ session }` is what the steps after it get. On a terminal, `api.isGuided`, it may ask for what is missing and set it up.':
        '빌드 전에 스토어에 필요한 모든 것. `{ missing }`은 없는 것을 나열하고, `{ session }`은 이후 단계가 받는 것입니다. 터미널에서(`api.isGuided`)는 없는 것을 묻고 설정할 수 있습니다.',
    "The build number, a whole number from 1 to 2100000000, as both stores take, which the build gets as `CROSSBIND_APP_BUILD_NUMBER`, or null for the app's own.":
        '두 스토어가 모두 받는 1부터 2100000000까지의 정수인 빌드 번호로, 빌드는 이를 `CROSSBIND_APP_BUILD_NUMBER`로 받습니다. 앱 자체의 빌드 번호를 쓰려면 null입니다.',
    "Variables the build runs with beside crossbind's; one set to `undefined` is left out.":
        'crossbind의 변수와 함께 빌드가 쓰는 변수. `undefined`로 설정한 변수는 제외됩니다.',
    "Sends what the build made to the store's testers, changing nothing its users see. It returns `{ isRebuildAsked: true }` for another build, after which it runs again, four builds in all at most, or `{ published }`: what it put out, which a publisher after it gets as `published`.":
        '빌드가 만든 것을 스토어의 테스터에게 보내며, 사용자가 보는 것은 바꾸지 않습니다. 다른 빌드가 필요하면 `{ isRebuildAsked: true }`를 반환하고, 그 빌드 뒤에 다시 실행됩니다(빌드는 모두 합쳐 최대 네 번). 그렇지 않으면 내보낸 것인 `{ published }`를 반환하며, 뒤에 오는 게시자가 이를 `published`로 받습니다.',
    "Puts out to everyone what the store's testers have, with no build, and the page `store/` holds with it, as `crossbind app release` runs it for each platform the publisher takes, or the one `-p` names. `api.options.rollout` is the share of the users it reaches at first, a percent below 100, or null for all of them. It returns `{ missing }` as `send` does.":
        '빌드 없이 스토어의 테스터가 가진 것을 `store/`에 있는 페이지와 함께 모두에게 출시합니다. `crossbind app release`가 게시자가 받는 각 플랫폼, 또는 `-p`가 지정한 플랫폼에 대해 이를 실행합니다. `api.options.rollout`은 처음에 닿는 사용자 비율로 100 미만의 백분율이며, 전체이면 null입니다. `send`처럼 `{ missing }`을 반환합니다.',
    "Sends the store's page, the listing, screenshots and settings the project's `store/` folder holds, with no build, as `crossbind app store --send` runs it for each platform the publisher takes, or the one `-p` names. It returns `{ missing }` for what is not there, which the command names with every other store's at once, and asks for it and sets it up on a terminal, `api.isGuided`, as `check` does.":
        '빌드 없이 프로젝트의 `store/` 폴더에 있는 스토어 페이지, 즉 스토어 등록정보, 스크린샷, 설정을 보냅니다. `crossbind app store --send`가 게시자가 받는 각 플랫폼, 또는 `-p`가 지정한 플랫폼에 대해 이를 실행합니다. 없는 것에 대해 `{ missing }`을 반환하며, 명령은 이를 다른 모든 스토어의 것과 함께 한 번에 알립니다. `check`처럼 터미널에서(`api.isGuided`)는 없는 것을 묻고 설정합니다.',
    'What the store has of the app now, as lines `crossbind app store` writes under its guide: it asks for nothing, and tells with the credentials an upload takes where they are at hand, or how to see it where they are not. A failure is written as a line of its own.':
        '스토어에 지금 있는 앱의 정보로, `crossbind app store`가 안내 아래에 쓰는 줄입니다. 아무것도 묻지 않으며, 업로드가 쓰는 자격 증명이 있으면 그것으로 알리고, 없으면 확인하는 방법을 알립니다. 실패는 별도의 줄로 씁니다.',
    "What `crossbind app store` says of the store, with no build and no credentials: `{ uploads, sends, releases, problems, where, steps }`, the lines of what an upload sends, of what `--send` sends and of what a release puts out, every problem the store would refuse of the project's files, where the steps are done, and the steps only the store's own site takes, once for the app, each `{ text, url, details }`, its details a list of lines. A store whose publisher has none is left out of `crossbind app store`.":
        '빌드와 자격 증명 없이 `crossbind app store`가 스토어에 대해 알리는 것: `{ uploads, sends, releases, problems, where, steps }`. 업로드가 보내는 것, `--send`가 보내는 것, 릴리스가 출시하는 것의 줄, 스토어가 거부할 프로젝트 파일의 모든 문제, 단계를 하는 곳, 그리고 앱마다 한 번 스토어 자체 사이트에서만 하는 단계로, 각 단계는 `{ text, url, details }`이며 details는 줄의 목록입니다. 게시자에 이것이 없는 스토어는 `crossbind app store`에서 빠집니다.',
    "All but `platform` and `upload` are optional. A step that fails with a message not crossbind's own stops the upload with one that names the publisher and the step, as `demo-store's check failed: …`.":
        "`platform`과 `upload`를 제외한 모든 것은 선택 사항입니다. crossbind 자체 메시지가 아닌 메시지로 실패한 단계는 `demo-store's check failed: …`처럼 게시자와 단계를 알리는 메시지와 함께 업로드를 멈춥니다.",
    'An upload': '업로드',
    '`crossbind app upload demo-store --channel stable --mode staging`:':
        '`crossbind app upload demo-store --channel stable --mode staging`은 다음 순서로 진행합니다.',
    "finds the publisher, after those it comes after, and says so of one an extension lists in the place of crossbind's own;":
        '게시자와 그보다 먼저 실행되는 게시자를 찾고, crossbind 자체 게시자 대신 확장이 나열한 게시자는 그 사실을 알립니다.',
    "builds for the platform `-p` names, else the publisher's only one, else `CROSSBIND_APP_PLATFORM`'s, else this machine's desktop one for a store of desktop apps alone, else each one it takes, one after the other, as `app-store`'s iOS, then macOS;":
        '`-p`가 지정한 플랫폼, 없으면 게시자의 유일한 플랫폼, 없으면 `CROSSBIND_APP_PLATFORM`의 플랫폼, 없으면 데스크톱 앱 전용 스토어에서는 이 컴퓨터의 데스크톱 플랫폼, 그것도 아니면 `app-store`의 iOS 다음 macOS처럼 게시자가 받는 각 플랫폼을 차례로 빌드합니다.',
    "takes each publisher's options from the command line, after the store's name: one of another store's is refused, naming whose it is, and any other goes on to Vite, as `--mode` does;":
        '스토어 이름 뒤의 명령줄에서 각 게시자의 옵션을 받습니다. 다른 스토어의 옵션은 누구의 것인지 알리며 거부하고, 그 밖의 옵션은 `--mode`처럼 Vite로 넘깁니다.',
    "runs the first publisher's `build`, then every `check`, for each platform before the first build: without a terminal, as in CI, every missing piece is named at once;":
        '첫 빌드 전에 각 플랫폼에 대해 첫 게시자의 `build`를, 그다음 모든 `check`를 실행합니다. CI처럼 터미널이 없으면 없는 것을 모두 한 번에 알립니다.',
    "builds each platform's app once, with the first publisher's changes, build number and environment;":
        '첫 게시자의 변경, 빌드 번호, 환경으로 각 플랫폼의 앱을 한 번 빌드합니다.',
    "hands the build's output to each `upload` in turn. Where a platform fails after another went to the store, the error says which went and the `-p` that publishes the rest.":
        '빌드의 출력을 각 `upload`에 차례로 넘깁니다. 한 플랫폼이 스토어로 간 뒤 다른 플랫폼이 실패하면, 오류는 어느 플랫폼이 갔는지와 나머지를 게시하는 `-p`를 알립니다.',
    "Without a name, `-p android` publishes to `google-play` and `-p ios` to `app-store`. `crossbind app upload --help` lists the app's stores, crossbind's own and its extensions', with their options. Without a name, an upload goes to each store `app({ stores })` names, as a release does.":
        '이름이 없으면 `-p android`는 `google-play`에, `-p ios`는 `app-store`에 게시합니다. `crossbind app upload --help`는 crossbind 자체 스토어와 확장의 스토어를 포함한 앱의 스토어를 옵션과 함께 나열합니다. 이름이 없으면 업로드는 릴리스처럼 `app({ stores })`가 지정한 각 스토어로 갑니다.',
    'What the build made': '빌드가 만든 것',
    '`{ project, apk, bundle, symbols }`: the Gradle project, and beside it the APK, the bundle and the zip of the native debug symbols, each null where the build made none, as the bundle without an upload key.':
        '`{ project, apk, bundle, symbols }`: Gradle 프로젝트, 그리고 그 옆의 APK, 번들, 네이티브 디버그 심벌 zip. 업로드 키가 없을 때의 번들처럼 빌드가 만들지 않은 것은 null입니다.',
    '`{ project }`: the Xcode project, which a store archives.': '`{ project }`: 스토어가 아카이브하는 Xcode 프로젝트.',
    "`{ apps }`, one `{ app, arch, installers }` for each arch: the app, and what each installer that made any made, as `[{ name: 'dmg', files: ['…/demo.dmg'] }]`, in the order they ran. Where `updater()` and its key made an update, `updater`'s files are its file and its manifest, the file one that an installer before it made on Linux and Windows.":
        "`{ apps }`: 아키텍처마다 `{ app, arch, installers }` 하나. 앱, 그리고 무언가를 만든 각 설치 프로그램이 만든 것을 실행 순서대로 `[{ name: 'dmg', files: ['…/demo.dmg'] }]`처럼 나타냅니다. `updater()`와 그 키가 업데이트를 만들었으면, `updater`의 파일은 업데이트 파일과 매니페스트이며, Linux와 Windows에서 업데이트 파일은 앞서 실행된 설치 프로그램이 만든 파일입니다.",
    Installers: '설치 프로그램',
    "An extension's `installer` makes what installs a desktop app, beside it, in each build of the app. crossbind's own `dmg` on macOS, `deb` and `tar-gz` on Linux, and `nsis`, `zip` and `msix` on Windows are installers of this kind, which use the same [`api`](/reference/extension-api/api/#the-api) alone, and an extension `extensions` lists under one of their names, with an installer, replaces it. So is `updater`, which makes a desktop app's update after them, and whose place an extension takes with `replaces`.":
        '확장의 `installer`는 앱을 빌드할 때마다 데스크톱 앱을 설치하는 파일을 앱 옆에 만듭니다. crossbind 자체의 macOS용 `dmg`, Linux용 `deb`와 `tar-gz`, Windows용 `nsis`, `zip`, `msix`도 같은 [`api`](/reference/extension-api/api/#the-api)만 쓰는 이런 종류의 설치 프로그램이며, `extensions`가 그중 한 이름으로 나열한 확장이 설치 프로그램을 가지면 그것을 대체합니다. 이들 다음에 데스크톱 앱의 업데이트를 만드는 `updater`도 그렇고, 확장은 `replaces`로 그 자리를 대신합니다.',
    'The platform of the apps it makes what installs: `macos`, `linux`, `windows`, or `desktop` for the three; or a list of them.':
        '설치 파일을 만드는 앱의 플랫폼: `macos`, `linux`, `windows`, 또는 셋을 뜻하는 `desktop`, 또는 이들의 목록.',
    'True for one that runs after every other, whatever `app({ installers })` names, as `updater` does.':
        '`updater`처럼 `app({ installers })`가 무엇을 지정하든 다른 모든 설치 프로그램 다음에 실행되면 true.',
    "The code of others what it makes carries, as `app.licenses` lists it, which the app's license report lists where it runs.":
        '만드는 것에 포함되는 다른 사람의 코드로, `app.licenses`와 같은 형식이며, 설치 프로그램이 실행되는 곳에서 앱의 라이선스 보고서가 나열합니다.',
    'What it takes, checked before anything compiles: what it throws stops the build. `installers` names those that run.':
        '받는 것을 무엇이든 컴파일하기 전에 확인합니다. 던지는 예외는 빌드를 멈춥니다. `installers`는 실행되는 설치 프로그램을 지정합니다.',
    "Makes what installs the app, once every app of the build has its page: `app` is the app's bundle on macOS and its folder on Linux and Windows, beside which it writes, and `arch` is `x64` or `arm64`. A Linux or Windows app's folder holds its executable, named as `general.name`, with `.exe` on Windows, and its resources in `resources/`, a Linux app's icon as `resources/icon.png`. `made` is what those before it made, as `[{ name, files }]`. It returns the paths of the files it made, a relative one beside the app, or none.":
        '빌드의 모든 앱에 페이지가 들어간 뒤 앱을 설치하는 파일을 만듭니다. `app`은 macOS에서는 앱의 번들, Linux와 Windows에서는 앱의 폴더로, 설치 프로그램은 그 옆에 씁니다. `arch`는 `x64` 또는 `arm64`입니다. Linux나 Windows 앱의 폴더에는 `general.name`으로 이름 붙인 실행 파일(Windows에서는 `.exe` 포함)과 `resources/`의 리소스가 있으며, Linux 앱의 아이콘은 `resources/icon.png`입니다. `made`는 앞선 설치 프로그램이 만든 것으로 `[{ name, files }]` 형식입니다. 만든 파일의 경로(상대 경로는 앱 옆 기준)를 반환하거나, 아무것도 반환하지 않습니다.',
    "`make` alone is required. A step that fails with a message not crossbind's own stops the build with one that names the installer and the step, as a publisher's does.":
        '`make`만 필수입니다. crossbind 자체 메시지가 아닌 메시지로 실패한 단계는 게시자의 경우처럼 설치 프로그램과 단계를 알리는 메시지와 함께 빌드를 멈춥니다.',
    "A desktop build runs every installer of its platform: crossbind's, then those of the extensions `extensions` lists, in its order, and says so of one listed in the place of crossbind's own. `app({ installers })` names those alone that run, as `installers: ['deb']` builds a Linux app without its tar.gz, and a publisher's `build` may narrow them for its own build, as `{ app: { installers: ['pkg'] } }` would for a store that takes a package. Those with `isLast` run after the others, whatever it names. A name that is no installer stops the build. The build's output gives each one's files to the publishers, in the order they ran.":
        "데스크톱 빌드는 그 플랫폼의 모든 설치 프로그램을 실행합니다. crossbind 자체 설치 프로그램, 그다음 `extensions`가 나열한 확장의 설치 프로그램을 그 순서대로 실행하며, crossbind 자체 설치 프로그램 대신 나열된 것은 그 사실을 알립니다. `app({ installers })`는 실행할 설치 프로그램만 지정하며, 예를 들어 `installers: ['deb']`는 tar.gz 없이 Linux 앱을 빌드합니다. 게시자의 `build`는 자체 빌드에 대해 이를 좁힐 수 있으며, 패키지를 받는 스토어라면 `{ app: { installers: ['pkg'] } }`처럼 씁니다. `isLast`가 있는 설치 프로그램은 지정과 관계없이 다른 것 다음에 실행됩니다. 설치 프로그램이 아닌 이름은 빌드를 멈춥니다. 빌드의 출력은 각 설치 프로그램의 파일을 실행 순서대로 게시자에게 줍니다.",
    "A Linux or Windows app that lists `updater()` updates itself from an installer's first file: a Linux app from `tar-gz`'s, which it unpacks with tar, and a Windows app from `nsis`'s, a setup program it runs with `/S /UPDATE /D=<its folder>`. Its build takes that installer: one where `app({ installers })` leaves it out stops, naming it; an extension's installer in its place makes a file of the same kind. A macOS app's update is a zip of its own. `updater` makes the update last, with the key `CROSSBIND_UPDATER_PRIVATE_KEY` gives, beside the app: its file, and `<name>-<platform>-<arch>.update.json`, the manifest that signs it. Without the key it makes none.":
        '`updater()`를 나열한 Linux나 Windows 앱은 설치 프로그램의 첫 파일로 자신을 업데이트합니다. Linux 앱은 tar로 푸는 `tar-gz`의 파일로, Windows 앱은 `/S /UPDATE /D=<its folder>`로 실행하는 설치 실행 파일인 `nsis`의 파일로 업데이트합니다. 빌드는 그 설치 프로그램을 받습니다. `app({ installers })`가 이를 빼면 그 이름을 알리며 빌드가 멈추고, 그 자리를 대신하는 확장의 설치 프로그램은 같은 종류의 파일을 만듭니다. macOS 앱의 업데이트는 별도의 zip입니다. `updater`는 `CROSSBIND_UPDATER_PRIVATE_KEY`가 주는 키로 마지막에 앱 옆에 업데이트를 만듭니다. 업데이트 파일과, 이를 서명하는 매니페스트 `<name>-<platform>-<arch>.update.json`입니다. 키가 없으면 아무것도 만들지 않습니다.',
    Commands: '명령',
    "An extension's `commands` add commands under `crossbind app`, which run in crossbind's process with the [`api`](/reference/extension-api/api/#the-api).":
        '확장의 `commands`는 `crossbind app` 아래에 명령을 추가하며, 명령은 [`api`](/reference/extension-api/api/#the-api)와 함께 crossbind 프로세스에서 실행됩니다.',
    'Its line in `crossbind app --help`.': '`crossbind app --help`에 표시되는 명령의 한 줄 설명.',
    "The options it takes, as a publisher's are: by camelCase names the command line writes in `--kebab-case`, `{ help }` for a flag and `{ help, value, default }` for one that takes a value.":
        '게시자의 옵션처럼 받는 옵션. 명령줄에서는 `--kebab-case`로 쓰는 camelCase 이름이며, 플래그는 `{ help }`, 값을 받는 옵션은 `{ help, value, default }`입니다.',
    "Does its work, with the options in `api.options`. A failure with a message not crossbind's own stops the command with one that names the extension and the command.":
        '`api.options`의 옵션으로 작업을 합니다. crossbind 자체 메시지가 아닌 메시지로 실패하면 확장과 명령을 알리는 메시지와 함께 명령을 멈춥니다.',
    "A command has no platform, so its `api.platform` is null and `api.run`, an installer's, refuses it. It is there only in a project whose `target.runtimeEnv` names no environment but `app`. A name that `crossbind app` has already, of crossbind's or of another extension's, stops `crossbind app` in the project, naming both; an extension that takes the place of one of crossbind's own, by its name or with `replaces`, takes the place of that one's commands too.":
        '명령에는 플랫폼이 없으므로 `api.platform`은 null이며, 설치 프로그램용인 `api.run`은 명령을 거부합니다. 명령은 `target.runtimeEnv`가 `app` 외의 환경을 지정하지 않는 프로젝트에만 있습니다. crossbind나 다른 확장의 명령처럼 `crossbind app`에 이미 있는 이름은 둘 다 알리며 그 프로젝트의 `crossbind app`을 멈춥니다. 이름이나 `replaces`로 crossbind 자체 확장을 대신하는 확장은 그 확장의 명령도 대신합니다.',
    Keys: '키',
    "An extension's `keys` add the keys it signs with under `crossbind app key`, which makes one by its name and, with no name, says where each is kept, beside this machine's upload key. crossbind's own `updater` gives `crossbind app key updater` this way.":
        '확장의 `keys`는 확장이 서명에 쓰는 키를 `crossbind app key` 아래에 추가합니다. 이 명령은 이름으로 키를 만들고, 이름이 없으면 이 컴퓨터의 업로드 키와 함께 각 키가 보관된 곳을 알립니다. crossbind 자체의 `updater`는 이렇게 `crossbind app key updater`를 줍니다.',
    "`help`, `options` and `run(api)`: As a command's, its line in `crossbind app key --help` and the step that makes the key.":
        '`help`, `options`, `run(api)`: 명령의 것처럼, `crossbind app key --help`에 표시되는 한 줄 설명과 키를 만드는 단계.',
    '`state(api)`: Optional: lines of where the key is kept, which `crossbind app key` writes after its name, with no question; without it, the line says that `crossbind app key <name>` makes it.':
        '`state(api)`: 선택 사항. 키가 보관된 곳을 알리는 줄로, `crossbind app key`가 묻지 않고 키 이름 뒤에 씁니다. 없으면 `crossbind app key <name>`이 키를 만든다는 줄을 씁니다.',
    "A name `crossbind app key` has already, `upload` or another extension's, stops `crossbind app` in the project, naming both, and an extension that takes the place of one of crossbind's own takes the place of its keys too.":
        '`upload`나 다른 확장의 키처럼 `crossbind app key`에 이미 있는 이름은 둘 다 알리며 그 프로젝트의 `crossbind app`을 멈추고, crossbind 자체 확장을 대신하는 확장은 그 키도 대신합니다.',
};
