// The /privacy/ page (src/pages/privacy.js) in Korean, keyed by its English. The English text is the binding one.
export default {
    Privacy: '개인정보 처리방침',
    'What crossbind.dev, the playground and crossbind cloud keep about you, for how long, how to delete it, and where a Google sign-in for publishing stays.':
        'crossbind.dev, 플레이그라운드, crossbind cloud가 사용자에 관해 무엇을 얼마 동안 보관하는지, 이를 삭제하는 방법, 그리고 게시용 Google 로그인 정보가 어디에 남는지 설명합니다.',
    "crossbind.dev has no analytics and sets no tracking cookies. The playground and crossbind cloud keep what they need to run and to stop abuse: your email address, your GitHub id and name, or Apple's or Google's id for you, once you sign in, how much you used, the apps you make with an assistant, and a project's web build that you upload as a snapshot. No GitHub or Google token, nothing to pay with. Apple's token is kept encrypted, only to end your Sign in with Apple. The CLI's Google sign-in for publishing to Google Play stays on your machine; an upload from a chat uses its own once, and crossbind cloud does not keep it. Last changed 29 December 2026.":
        'crossbind.dev는 분석 도구를 쓰지 않으며 추적 쿠키를 설정하지 않습니다. 플레이그라운드와 crossbind cloud는 서비스 운영과 악용 방지에 필요한 것만 보관합니다. 로그인하면 이메일 주소, GitHub ID와 이름 또는 Apple이나 Google이 발급한 사용자 식별자, 사용량, 어시스턴트로 만든 앱, 그리고 스냅샷으로 업로드한 프로젝트의 웹 빌드입니다. GitHub 또는 Google 토큰, 결제 수단은 보관하지 않습니다. Apple 토큰은 암호화하여 보관하며, Apple 로그인을 종료하는 데만 사용합니다. CLI가 Google Play에 게시할 때 쓰는 Google 로그인 정보는 사용자의 컴퓨터에만 남습니다. 채팅에서 하는 업로드는 별도의 로그인을 한 번만 사용하며, crossbind cloud는 이를 보관하지 않습니다. 최종 변경일: 2026년 12월 29일.',
    'This site': '이 사이트',
    'The pages are static files served by Cloudflare. Your browser keeps your theme and your edits to the samples in the playground and the tutorial in its local storage; none of it leaves your browser.':
        '페이지는 Cloudflare가 제공하는 정적 파일입니다. 테마 설정과 플레이그라운드 및 자습서의 샘플에 한 수정 내용은 브라우저의 로컬 저장소에 보관되며, 브라우저 밖으로 나가지 않습니다.',
    'The playground': '플레이그라운드',
    'An unedited sample runs a module built along with this site and sends nothing. Once its native files, packages or imports change, Run sends the project to the playground compiler: `main.js`, the files under `native/` and the names of its packages. It builds them in a sandbox without network access, reads `main.js` only for its imports, and deletes them afterwards. The result, the module with its build log, is cached under a hash of the project for up to a week, or ten minutes when the build failed, so the same code compiles once.':
        '수정하지 않은 샘플은 이 사이트와 함께 빌드된 모듈을 실행하며 아무것도 보내지 않습니다. 네이티브 파일, 패키지, import가 바뀌면 실행 버튼이 프로젝트를 플레이그라운드 컴파일러로 보냅니다. 보내는 것은 `main.js`, `native/` 아래의 파일, 패키지 이름입니다. 컴파일러는 네트워크 접근이 없는 샌드박스에서 이를 빌드하고, `main.js`는 import를 확인하는 데만 읽으며, 끝나면 삭제합니다. 결과물인 모듈과 빌드 로그는 프로젝트의 해시를 키로 최대 일주일 동안, 빌드에 실패한 경우에는 10분 동안 캐시되므로 같은 코드는 한 번만 컴파일됩니다.',
    'Compiles count per network (your IP address, or the /64 an IPv6 address belongs to) or per account, for the day. Without an account, Cloudflare Turnstile checks your browser before a compile.':
        '컴파일 횟수는 하루 단위로 네트워크(IP 주소, 또는 IPv6 주소가 속한 /64)별이나 계정별로 집계됩니다. 계정이 없으면 컴파일 전에 Cloudflare Turnstile이 브라우저를 확인합니다.',
    "Signing in, with Apple, Google or GitHub, asks for your email address alone. It records that address, your GitHub id and name, and when GitHub made a GitHub account younger than 30 days, or Apple's or Google's id for you, and sets a cookie that keeps you signed in for 30 days or until you sign out.":
        'Apple, Google 또는 GitHub로 로그인할 때는 이메일 주소만 요청합니다. 그 주소, GitHub ID와 이름, 그리고 GitHub 계정이 만들어진 지 30일이 안 된 경우 그 생성 시점, 또는 Apple이나 Google이 발급한 사용자 식별자를 기록하고, 30일 동안 또는 로그아웃할 때까지 로그인 상태를 유지하는 쿠키를 설정합니다.',
    'An account with no GitHub account linked, one made by signing in with Apple, Google or an email code, compiles 20 a day of its own, with no browser check, and has no cloud build minutes for its first 30 days, or until it links a GitHub account at least 30 days old. An account that a GitHub account younger than 30 days made, or was linked to, has the same until that GitHub account is 30 days old.':
        'GitHub 계정이 연결되지 않은 계정, 즉 Apple, Google 또는 이메일 코드로 로그인해 만든 계정은 브라우저 확인 없이 하루 20회까지 자체 한도로 컴파일할 수 있으며, 처음 30일 동안 또는 만들어진 지 30일 이상 된 GitHub 계정을 연결할 때까지 클라우드 빌드 시간이 주어지지 않습니다. 만들어진 지 30일이 안 된 GitHub 계정으로 만들었거나 그런 GitHub 계정이 연결된 계정도 그 GitHub 계정이 30일이 될 때까지 같은 제한을 받습니다.',
    '`main.js` runs only in your browser, in a sandboxed frame.': '`main.js`는 브라우저 안의 샌드박스 프레임에서만 실행됩니다.',
    'crossbind cloud': 'crossbind cloud',
    "`crossbind login` signs in as a device does, below: with a code you approve on crossbind cloud's device page, signed in there with Apple, Google or GitHub. crossbind cloud gives your machine a token of its own, which it keeps only as a hash and your machine keeps in `~/.crossbind/credentials.json`.":
        '`crossbind login`은 아래에 설명한 기기와 같은 방식으로 로그인합니다. Apple, Google 또는 GitHub로 로그인한 상태에서 crossbind cloud의 기기 페이지에서 승인한 코드를 사용합니다. crossbind cloud는 사용자의 컴퓨터에 전용 토큰을 발급하며, crossbind cloud는 이 토큰을 해시로만 보관하고 컴퓨터는 `~/.crossbind/credentials.json`에 보관합니다.',
    'A cloud build sends your native sources and build files to a runner of your own, a virtual machine that only your builds use. It reaches crates.io, ConanCenter and GitHub, and only to download. It is stopped and wiped a minute after your last step; the files a step produces come back to your machine.':
        '클라우드 빌드는 네이티브 소스와 빌드 파일을 사용자 전용 러너로 보냅니다. 러너는 사용자의 빌드만 사용하는 가상 머신입니다. 러너는 crates.io, ConanCenter, GitHub에만, 그것도 다운로드할 때만 접속합니다. 마지막 단계가 끝나고 1분 후 러너는 중지되고 지워지며, 각 단계에서 만들어진 파일은 사용자의 컴퓨터로 돌아옵니다.',
    'crossbind cloud records how long your runners were up, per month and toolchain image, against your monthly minutes; `crossbind usage` shows it.':
        'crossbind cloud는 러너가 실행된 시간을 월별, 툴체인 이미지별로 기록해 월간 사용 한도에서 차감하며, `crossbind usage`로 확인할 수 있습니다.',
    "While `crossbind app preview` runs, crossbind cloud keeps its session on your account's list, for your own devices: the project's name, an id made from its name and folder, the dev server's address on your network, and the key that pairs a device with it. Only the crossbind app signed in to your account reads them. Stopping the preview deletes its session; one that ends without stopping, as when its machine sleeps, leaves your devices' list within ten minutes, and is deleted within a day.":
        '`crossbind app preview`가 실행되는 동안 crossbind cloud는 사용자의 기기에서 쓸 수 있도록 그 세션을 계정의 목록에 보관합니다. 프로젝트 이름, 이름과 폴더로 만든 ID, 네트워크상의 개발 서버 주소, 기기를 연결하는 키입니다. 이 정보는 사용자의 계정에 로그인한 crossbind 앱만 읽습니다. 미리 보기를 중지하면 세션이 삭제됩니다. 컴퓨터가 잠자기 상태가 되는 경우처럼 중지하지 않고 끝난 세션은 10분 안에 기기 목록에서 사라지고, 하루 안에 삭제됩니다.',
    "`crossbind app preview --cloud` uploads your project's web build to crossbind cloud as a snapshot, which the crossbind app signed in to your account opens from anywhere: its files, kept at Cloudflare (R2), with the project's name, an id made from its name and folder, and the key that pairs a device with it. Only the crossbind app signed in to your account reads them. A snapshot is kept for 30 days after its last upload; a new upload replaces it, and removing it, in the crossbind app or with `crossbind app preview --cloud --remove`, or deleting your account, deletes it at once. Its files are looked at only to answer a report of abuse.":
        '`crossbind app preview --cloud`는 프로젝트의 웹 빌드를 스냅샷으로 crossbind cloud에 업로드하며, 사용자의 계정에 로그인한 crossbind 앱은 어디서든 이를 열 수 있습니다. 스냅샷은 Cloudflare(R2)에 보관되는 파일과 프로젝트 이름, 이름과 폴더로 만든 ID, 기기를 연결하는 키로 이루어집니다. 이 정보는 사용자의 계정에 로그인한 crossbind 앱만 읽습니다. 스냅샷은 마지막 업로드 후 30일 동안 보관됩니다. 새로 업로드하면 기존 스냅샷을 대체하며, crossbind 앱에서 또는 `crossbind app preview --cloud --remove`로 스냅샷을 제거하거나 계정을 삭제하면 즉시 삭제됩니다. 스냅샷의 파일은 악용 신고에 대응할 때만 열람합니다.',
    "Each time it starts, the crossbind app asks crossbind's server at Cloudflare whether there is an update of its page. The question names the platform and the app's build, not you or your account; as with any request, Cloudflare sees your IP address.":
        'crossbind 앱은 시작할 때마다 페이지 업데이트가 있는지 Cloudflare에 있는 crossbind 서버에 묻습니다. 이 요청에는 플랫폼과 앱의 빌드만 담기고 사용자나 계정에 관한 정보는 담기지 않습니다. 다른 모든 요청과 마찬가지로 Cloudflare는 사용자의 IP 주소를 볼 수 있습니다.',
    "An app that you make with an assistant connected to crossbind cloud, or on crossbind cloud's own pages, is kept there: the source of every version you save, its name, its store texts and a note of what changed, with who saved each version and when. It is kept until the app, or the account that owns its workspace, is deleted. The members of that workspace can read it, and so can an assistant you let read it.":
        'crossbind cloud에 연결한 어시스턴트로 만들거나 crossbind cloud 페이지에서 직접 만든 앱은 crossbind cloud에 보관됩니다. 저장한 모든 버전의 소스 코드, 앱 이름, 스토어용 문구, 변경 내용 메모와 함께 각 버전을 누가 언제 저장했는지가 보관됩니다. 앱이 삭제되거나 해당 워크스페이스를 소유한 계정이 삭제될 때까지 보관됩니다. 그 워크스페이스의 구성원과 읽기를 허용한 어시스턴트가 읽을 수 있습니다.',
    "A connected assistant reads or changes only what you allow. crossbind cloud keeps which assistant it is, what you allowed and its tokens, as hashes, until you disconnect it or the connection ends, 30 days after you made it. What the assistant reads from your apps, their source included, also reaches the company that runs it, under that company's own privacy policy.":
        '연결된 어시스턴트는 허용한 것만 읽거나 변경합니다. crossbind cloud는 어떤 어시스턴트인지, 무엇을 허용했는지, 그리고 해시로 바꾼 토큰을 연결을 끊거나 연결한 지 30일이 지나 연결이 끝날 때까지 보관합니다. 어시스턴트가 앱에서 읽은 내용은 소스 코드를 포함해 어시스턴트를 운영하는 회사에도 전달되며, 그 회사의 개인정보 처리방침이 적용됩니다.',
    'No link opens the app to someone who is signed out. A version you open in the crossbind app is kept as a snapshot is, for your account alone, and deleting the app deletes it too.':
        '로그인하지 않은 사람은 어떤 링크로도 앱을 열 수 없습니다. crossbind 앱에서 연 버전은 스냅샷처럼 사용자의 계정만을 위해 보관되며, 앱을 삭제하면 함께 삭제됩니다.',
    "Your account's sign-ins": '계정의 로그인 방법',
    "Your account is crossbind's own. You sign in to it, on its page at [api.crossbind.dev/login](https://api.crossbind.dev/login), with an Apple ID, a Google account, a GitHub account or more than one of them: one of each can be linked to it, and one unlinked as long as another is left. A passkey you add, or a code sent to your email address, signs in too.":
        '계정은 crossbind 자체 계정입니다. [api.crossbind.dev/login](https://api.crossbind.dev/login)의 계정 페이지에서 Apple ID, Google 계정, GitHub 계정 중 하나 또는 여러 개로 로그인합니다. 각각 하나씩 연결할 수 있으며, 다른 하나가 남아 있는 한 하나의 연결을 해제할 수 있습니다. 추가한 패스키나 이메일 주소로 보낸 코드로도 로그인할 수 있습니다.',
    'A first sign-in with an Apple ID, a Google account or a GitHub account that crossbind does not know makes no account until you say so on that page. What the sign-in confirmed waits in your browser alone, for ten minutes.':
        'crossbind가 모르는 Apple ID, Google 계정 또는 GitHub 계정으로 처음 로그인하면, 그 페이지에서 사용자가 원한다고 답할 때까지 계정이 만들어지지 않습니다. 로그인으로 확인된 정보는 10분 동안 사용자의 브라우저에만 머뭅니다.',
    "Sign in with Apple asks Apple for your email address, and for no name. Hide My Email gives crossbind an address of Apple's that forwards to yours. crossbind keeps Apple's id for you, which Apple makes for crossbind alone, and the token of your last sign-in, encrypted, only to end crossbind's access at Apple. To end it, unlink the Apple ID on your account's page or delete the account: crossbind then revokes the token, and Apple may email you about it.":
        'Apple로 로그인은 Apple에 이메일 주소를 요청하며 이름은 요청하지 않습니다. 나의 이메일 가리기를 선택하면 crossbind는 사용자의 주소로 메일을 전달하는 Apple의 주소를 받습니다. crossbind는 Apple이 crossbind 전용으로 발급한 사용자 식별자와 마지막 로그인의 토큰을 보관합니다. 토큰은 암호화되며, Apple에서 crossbind의 접근을 종료하는 데만 사용합니다. 이를 끝내려면 계정 페이지에서 Apple ID 연결을 해제하거나 계정을 삭제하십시오. 그러면 crossbind가 토큰을 폐기하며, Apple이 이메일로 알릴 수 있습니다.',
    "Sign in with Google asks Google for your email address, and for no name. crossbind keeps Google's id for you and no Google token: the one a sign-in gives goes unused and expires within the hour. To end it, unlink the Google account on your account's page or delete the account; to also remove crossbind from your Google Account, remove it under Your connections to third-party apps & services, on its Security page.":
        'Google로 로그인은 Google에 이메일 주소를 요청하며 이름은 요청하지 않습니다. crossbind는 Google이 발급한 사용자 식별자를 보관하며, Google 토큰은 보관하지 않습니다. 로그인할 때 받은 토큰은 사용하지 않으며 한 시간 안에 만료됩니다. 이를 끝내려면 계정 페이지에서 Google 계정 연결을 해제하거나 계정을 삭제하십시오. Google 계정에서도 crossbind를 제거하려면 그 Google 계정의 Security 페이지에 있는 Your connections to third-party apps & services에서 crossbind를 삭제하십시오.',
    'A sign-in unlinked from an account that has used cloud build minutes this month stays with that account until the month ends, so that it cannot start a fresh month of minutes elsewhere: until then it signs in to nothing, and can be linked back. Unlinked from an account without them, it is deleted at once.':
        '이번 달에 클라우드 빌드 시간을 사용한 계정에서 연결을 해제한 로그인 방법은, 다른 곳에서 새로운 한 달 치 빌드 시간을 시작할 수 없도록 그 달이 끝날 때까지 그 계정에 남습니다. 그때까지 이 로그인 방법으로는 어디에도 로그인할 수 없으며, 다시 연결할 수 있습니다. 빌드 시간을 사용하지 않은 계정에서 연결을 해제하면 즉시 삭제됩니다.',
    "A device that runs `crossbind login` signs in with a code. You enter the code on [api.crossbind.dev/device](https://api.crossbind.dev/device), signed in there, and approve it. The page shows what asked (the CLI and its version) and the country it asked from, as Cloudflare reads it from the device's address, and once you approve, a number that you type on the device. The code works for ten minutes, and what it recorded, what asked and its country among it, is deleted within a day.":
        '`crossbind login`을 실행하는 기기는 코드로 로그인합니다. [api.crossbind.dev/device](https://api.crossbind.dev/device)에 로그인한 상태에서 코드를 입력하고 승인하십시오. 이 페이지에는 요청한 주체(CLI와 그 버전)와 Cloudflare가 기기의 주소로 파악한 요청 국가가 표시되며, 승인하면 기기에 입력할 숫자가 표시됩니다. 코드는 10분 동안 유효하며, 요청한 주체와 국가를 포함해 기록된 정보는 하루 안에 삭제됩니다.',
    "The crossbind app signs in through your system's browser: you sign in on crossbind cloud's page there, or continue as the account that browser is signed in to, and the browser hands the app a code that the app trades for a token of its own. What the app asked waits in your browser alone, for half an hour; the code works once and for two minutes, is kept only as a hash, and is deleted within a day.":
        'crossbind 앱은 시스템의 브라우저를 통해 로그인합니다. 그 브라우저에서 crossbind cloud의 페이지에 로그인하거나, 그 브라우저가 로그인한 계정으로 계속하면, 브라우저가 앱에 코드를 넘겨주고 앱은 이를 자체 토큰으로 교환합니다. 앱이 요청한 내용은 30분 동안 사용자의 브라우저에만 남습니다. 코드는 한 번만, 2분 동안 유효하며, 해시로만 보관되고 하루 안에 삭제됩니다.',
    'On a TV, which has no browser to sign in with, the crossbind app shows a code and its QR code. You approve it on your phone, in the crossbind app or on the page above, which show what asked and its country in the same way. Of the network the TV asked from, crossbind keeps only a keyed hash, never the address, so that a phone on the same network needs no number. It is deleted with the code, within a day.':
        '로그인에 사용할 브라우저가 없는 TV에서는 crossbind 앱이 코드와 그 QR 코드를 표시합니다. 휴대폰의 crossbind 앱이나 위 페이지에서 승인하며, 두 곳 모두 요청한 주체와 국가를 같은 방식으로 표시합니다. TV가 요청을 보낸 네트워크에 대해 crossbind는 키를 사용한 해시만 보관하고 주소는 보관하지 않으며, 이 덕분에 같은 네트워크에 있는 휴대폰에서는 숫자가 필요하지 않습니다. 이 해시는 코드와 함께 하루 안에 삭제됩니다.',
    "Your account's page lists the devices signed in to it, each machine of `crossbind login` and each crossbind app, by what asked and when each signed in and was last used: Sign out ends one, and Sign out everywhere ends them all, every browser included.":
        '계정 페이지에는 계정에 로그인한 기기, 즉 `crossbind login`을 실행한 각 컴퓨터와 각 crossbind 앱이 요청한 주체, 로그인한 시각, 마지막으로 사용한 시각과 함께 나열됩니다. Sign out 버튼은 하나를, Sign out everywhere 버튼은 모든 브라우저를 포함해 전부를 로그아웃합니다.',
    'Publishing to the app stores': '앱 스토어에 게시하기',
    '`crossbind upload` and `crossbind release` send your app from your machine, or from your CI, straight to Google Play, App Store Connect, the Microsoft Store, the Meta Horizon Store, the Snap Store or GitHub Releases, with your own accounts. None of it passes through crossbind.dev or crossbind cloud, and crossbind runs no server for it.':
        '`crossbind upload`와 `crossbind release`는 사용자 본인의 계정으로 사용자의 컴퓨터나 CI에서 Google Play, App Store Connect, Microsoft Store, Meta Horizon Store, Snap Store, GitHub Releases로 앱을 바로 보냅니다. 이 과정에서 어떤 것도 crossbind.dev나 crossbind cloud를 거치지 않으며, crossbind는 이를 위한 서버를 운영하지 않습니다.',
    "To publish to Google Play, the CLI can sign in with your Google account, in your browser, on Google's own page. It asks for one permission alone, to view and manage your Google Play Developer account (`androidpublisher`): not your email, your profile or anything else. Google sends your browser back to your own machine, and the CLI takes its tokens from Google directly.":
        'Google Play에 게시할 때 CLI는 브라우저에서 Google 자체 페이지를 통해 Google 계정으로 로그인할 수 있습니다. 요청하는 권한은 Google Play 개발자 계정을 보고 관리하는 권한(`androidpublisher`) 하나뿐이며, 이메일, 프로필 등 다른 것은 요청하지 않습니다. Google은 브라우저를 사용자의 컴퓨터로 돌려보내고, CLI는 Google에서 직접 토큰을 받습니다.',
    'Your machine keeps that sign-in in its own keychain: the macOS Keychain, a file only your Windows account can decrypt, or the Secret Service on Linux. An upload keeps the short-lived token it makes from it in memory alone.':
        '이 로그인 정보는 컴퓨터 자체의 키체인에 보관됩니다. macOS 키체인, 사용자의 Windows 계정만 복호화할 수 있는 파일, Linux의 Secret Service입니다. 업로드할 때 여기서 만드는 수명이 짧은 토큰은 메모리에만 보관됩니다.',
    "The CLI uses the sign-in only for an upload you run: to read the version codes your app's tracks hold, upload the bundle and its native debug symbols, put the release on the track you name, and update your app's store listing from the files your project holds for it. It shares it with no one and uses it for nothing else.":
        'CLI는 사용자가 실행한 업로드에만 이 로그인 정보를 사용합니다. 앱의 트랙에 있는 버전 코드를 읽고, 번들과 네이티브 디버그 기호를 업로드하고, 지정한 트랙에 릴리스를 올리고, 프로젝트에 있는 파일로 앱의 스토어 등록정보를 업데이트하는 데 씁니다. 누구와도 공유하지 않으며 다른 용도로 쓰지 않습니다.',
    'To end it, remove crossbind under Your connections to third-party apps & services, on the Security page of your Google Account, or run `crossbind config delete GOOGLE_PLAY_SIGN_IN` in a project that uses Google Play to remove the stored sign-in from this machine. Earlier versions used the keychain entries `crossbind google-play` and `crossbind google play`. Delete those entries too if you have them.':
        '이를 끝내려면 Google 계정의 Security 페이지에 있는 Your connections to third-party apps & services에서 crossbind를 삭제하거나, Google Play를 쓰는 프로젝트에서 `crossbind config delete GOOGLE_PLAY_SIGN_IN`을 실행해 저장된 로그인 정보를 이 컴퓨터에서 삭제하십시오. 이전 버전은 키체인 항목 `crossbind google-play`와 `crossbind google play`를 썼습니다. 이 항목이 있으면 함께 삭제하십시오.',
    'To publish to App Store Connect, the CLI uses the account Xcode is signed in to, or an App Store Connect API key you give it, which stays on your machine.':
        'App Store Connect에 게시할 때 CLI는 Xcode에 로그인된 계정이나 사용자가 제공한 App Store Connect API 키를 사용하며, 이 키는 사용자의 컴퓨터에만 남습니다.',
    "To publish to the Microsoft Store, the CLI uses the Microsoft Entra ID application you give it. The application's key stays in your machine's keychain, and its tenant and client ids in crossbind's settings on your machine: `crossbind config delete MICROSOFT_STORE_CLIENT_SECRET` in a project that uses the Microsoft Store removes the key. With the key the CLI takes a short-lived token from Microsoft, which it keeps in memory alone.":
        'Microsoft Store에 게시할 때 CLI는 사용자가 제공한 Microsoft Entra ID 애플리케이션을 사용합니다. 애플리케이션의 키는 컴퓨터의 키체인에, 테넌트 ID와 클라이언트 ID는 컴퓨터에 있는 crossbind 설정에 보관됩니다. Microsoft Store를 사용하는 프로젝트에서 `crossbind config delete MICROSOFT_STORE_CLIENT_SECRET`을 실행하면 키가 제거됩니다. CLI는 이 키로 Microsoft에서 수명이 짧은 토큰을 받아 메모리에만 둡니다.',
    "To publish to the Meta Horizon Store, the CLI uses the token you make in Meta's dashboard, and keeps it in your machine's keychain: `crossbind config delete META_HORIZON_STORE_TOKEN` in a project that uses the Meta Horizon Store removes it. It gives the token to Meta's own upload program on its command line, where other users of your machine can see it while the program runs.":
        'Meta Horizon Store에 게시할 때 CLI는 사용자가 Meta 대시보드에서 만든 토큰을 사용하고 컴퓨터의 키체인에 보관합니다. Meta Horizon Store를 사용하는 프로젝트에서 `crossbind config delete META_HORIZON_STORE_TOKEN`을 실행하면 제거됩니다. CLI는 토큰을 Meta의 업로드 프로그램에 명령줄로 넘기므로, 프로그램이 실행되는 동안 같은 컴퓨터의 다른 사용자가 볼 수 있습니다.',
    "To publish to the Snap Store, the CLI signs in with your Ubuntu One account, in your browser, on Ubuntu One's own page, and never sees your password. The sign-in it gets carries your account's name and e-mail address, lasts a year and stays in your machine's keychain, as Google's does: `crossbind config delete SNAP_STORE_CREDENTIALS` in a project that uses the Snap Store removes it.":
        'Snap Store에 게시할 때 CLI는 브라우저에서 Ubuntu One 자체 페이지를 통해 Ubuntu One 계정으로 로그인하며 비밀번호를 볼 수 없습니다. 받은 로그인에는 계정의 이름과 이메일 주소가 들어 있고, 1년 동안 유효하며 Google의 로그인처럼 컴퓨터의 키체인에 보관됩니다. Snap Store를 사용하는 프로젝트에서 `crossbind config delete SNAP_STORE_CREDENTIALS`를 실행하면 제거됩니다.',
    "To publish to GitHub Releases, the CLI uses the token you give it in `GH_TOKEN` or `GITHUB_TOKEN`, or the sign-in of the GitHub CLI, only for a release you publish: to find or make the release of your app's version, upload its files and put it out. It keeps no token of its own and passes none to your app's build.":
        'GitHub Releases에 게시할 때 CLI는 `GH_TOKEN` 또는 `GITHUB_TOKEN`으로 제공한 토큰이나 GitHub CLI의 로그인 정보를 사용자가 게시하는 릴리스에만 사용합니다. 앱 버전의 릴리스를 찾거나 만들고, 파일을 업로드하고, 릴리스를 공개하는 데 씁니다. 자체 토큰은 보관하지 않으며 앱 빌드에 토큰을 넘기지도 않습니다.',
    "You can also send an app that you made with an assistant connected to crossbind cloud to Google Play from the chat, through crossbind cloud. You sign in with your Google account on Google's own page, which asks for the same one permission. crossbind cloud uses the token it gets for that upload alone, to put the bundle on your app's internal testing track. It never stores the token and asks for no lasting access; the token expires within the hour.":
        'crossbind cloud에 연결된 어시스턴트로 만든 앱은 채팅에서 crossbind cloud를 통해 Google Play로 보낼 수도 있습니다. Google 자체 페이지에서 Google 계정으로 로그인하며, 이 페이지는 위와 같은 권한 하나만 요청합니다. crossbind cloud는 받은 토큰을 그 업로드에만 사용하여 앱의 내부 테스트 트랙에 번들을 올립니다. 토큰을 저장하지 않고 지속적인 접근 권한도 요청하지 않으며, 토큰은 한 시간 안에 만료됩니다.',
    "crossbind cloud makes such an app's upload key and signs with it. It keeps the key encrypted, to sign the next versions you send. You can download the key or remove it on the app's Publish page, and deleting the app or your account deletes it.":
        'crossbind cloud는 이러한 앱의 업로드 키를 만들고 그 키로 서명합니다. 이후에 보내는 버전에도 서명할 수 있도록 키를 암호화하여 보관합니다. 키는 앱의 Publish 페이지에서 내려받거나 삭제할 수 있으며, 앱이나 계정을 삭제하면 키도 삭제됩니다.',
    'How long it stays': '보관 기간',
    What: '항목',
    Kept: '보관',
    'Playground sources': '플레이그라운드 소스',
    'Until the compile ends': '컴파일이 끝날 때까지',
    'Compile results and build logs': '컴파일 결과와 빌드 로그',
    'Up to a week, under a hash of the sources': '소스의 해시를 키로 최대 일주일',
    'Compile counts per network and per account': '네트워크별, 계정별 컴파일 횟수',
    'A day or two': '하루 또는 이틀',
    'Your GitHub id, name and sign-in times, and when GitHub made a GitHub account younger than 30 days':
        'GitHub ID, 이름, 로그인 시각, 그리고 만들어진 지 30일이 안 된 GitHub 계정의 생성 시점',
    'Until you delete your account': '계정을 삭제할 때까지',
    "Apple's id for you": 'Apple이 발급한 사용자 식별자',
    'Until you unlink it or delete your account': '연결을 해제하거나 계정을 삭제할 때까지',
    "Google's id for you": 'Google이 발급한 사용자 식별자',
    'A sign-in unlinked from an account with build minutes this month': '이번 달 빌드 시간을 사용한 계정에서 연결을 해제한 로그인 방법',
    'Until the month ends': '그 달이 끝날 때까지',
    'A first sign-in waiting for your answer': '사용자의 답을 기다리는 첫 로그인',
    'Ten minutes, in your browser alone': '10분, 사용자의 브라우저에만',
    "Apple's token of your last sign-in, encrypted": '마지막 로그인의 Apple 토큰(암호화)',
    "Google's tokens": 'Google 토큰',
    'None: each expires within the hour': '보관하지 않음: 한 시간 안에 만료',
    "A device's sign-in code, with what asked and its country": '기기의 로그인 코드와 요청한 주체 및 국가',
    'It works ten minutes, and is deleted within a day': '10분 동안 유효하며 하루 안에 삭제',
    'What the crossbind app asked, while you sign it in': '로그인하는 동안 crossbind 앱이 요청한 내용',
    'Half an hour, in your browser alone': '30분, 사용자의 브라우저에만',
    "The crossbind app's sign-in code, as a hash": 'crossbind 앱의 로그인 코드, 해시로',
    'It works two minutes and once, and is deleted within a day': '2분 동안 한 번만 유효하며 하루 안에 삭제',
    'Tokens of the CLI and the crossbind app, as hashes': 'CLI와 crossbind 앱의 토큰(해시로 보관)',
    'Until you sign out, or 90 days unused': '로그아웃할 때까지, 또는 90일 동안 사용하지 않을 때까지',
    "A preview's session: the project's name and id, the dev server's address, the key that pairs a device":
        '미리 보기 세션: 프로젝트 이름과 ID, 개발 서버 주소, 기기를 연결하는 키',
    'Until the preview stops; within ten minutes if it ends without stopping, and deleted within a day':
        '미리 보기를 중지할 때까지. 중지하지 않고 끝나면 10분 안에 목록에서 사라지고 하루 안에 삭제',
    "A snapshot: your project's web build, its name and id, the key that pairs a device":
        '스냅샷: 프로젝트의 웹 빌드, 이름과 ID, 기기를 연결하는 키',
    'An app you make with an assistant: the source of each version, its name, store texts and notes':
        '어시스턴트로 만든 앱: 각 버전의 소스 코드, 이름, 스토어용 문구, 메모',
    'Until the app, or the account that owns its workspace, is deleted': '앱이나 해당 워크스페이스를 소유한 계정이 삭제될 때까지',
    'An assistant you connect: which one, what you allowed, and its tokens as hashes': '연결한 어시스턴트: 어떤 어시스턴트인지, 허용한 내용, 토큰(해시로 보관)',
    'Until you disconnect it, or 30 days': '연결을 끊을 때까지, 또는 30일',
    "A workspace's activity: who did what, and when": '워크스페이스 활동: 누가 언제 무엇을 했는지',
    '90 days': '90일',
    '30 days after its last upload, or until a new upload replaces it or you remove it':
        '마지막 업로드 후 30일, 또는 새 업로드로 대체되거나 제거할 때까지',
    "The CLI's Google sign-in for Google Play": 'CLI의 Google Play용 Google 로그인 정보',
    "In your machine's keychain alone, until you end it": '사용자 컴퓨터의 키체인에만, 끝낼 때까지',
    'The upload key of an app you send to Google Play from a chat, encrypted': '채팅에서 Google Play로 보내는 앱의 업로드 키(암호화)',
    'Until you remove it, or delete the app or your account': '키를 삭제하거나, 앱 또는 계정을 삭제할 때까지',
    "What you sent to Google Play from a chat: the app's ID and version, when, and how it ended":
        '채팅에서 Google Play로 보낸 내역: 앱 ID와 버전, 시각, 결과',
    'Until you delete the app or your account': '앱 또는 계정을 삭제할 때까지',
    'Cloud build minutes per month and image': '월별, 이미지별 클라우드 빌드 시간',
    'The current month and the three before it': '이번 달과 그 이전 3개월',
    'Files on your cloud runner': '클라우드 러너의 파일',
    'Until it stops, a minute after your last step': '마지막 단계 1분 후 러너가 중지될 때까지',
    'Service logs: what happened, with your account id or network': '서비스 로그: 일어난 일과 계정 ID 또는 네트워크',
    'Seven days, at Cloudflare': 'Cloudflare에서 7일',
    'Totals for everyone together, which name no one, are kept to cap what a day and a month may cost.':
        '누구도 식별하지 않는 전체 사용자 합계는 하루와 한 달 비용의 상한을 정하기 위해 보관합니다.',
    'Delete your account': '계정 삭제',
    "Sign in on [your account's page](https://api.crossbind.dev/login) and choose Delete account. In the crossbind app, open Settings, press Delete account… and type `delete`. From a machine signed in with `crossbind login`, run:":
        '[계정 페이지](https://api.crossbind.dev/login)에 로그인해 Delete account를 선택하십시오. crossbind 앱에서는 Settings를 열고 Delete account…를 누른 다음 `delete`를 입력하십시오. `crossbind login`으로 로그인한 컴퓨터에서는 다음 명령을 실행하십시오.',
    "Each of these deletes your account, with the sessions of its previews and its snapshots, and signs out every machine at once. Two things stay after it, under your account's id with its email address and the Apple ID, Google account or GitHub account it signed in with: this month's build minutes, until the month ends, so that signing in again does not bring a fresh month; and, for an account blocked for abuse, the block. To also remove crossbind from your GitHub account, revoke it under Settings, Applications, Authorized OAuth Apps.":
        '어느 방법이든 미리 보기 세션과 스냅샷을 포함해 계정을 삭제하고, 모든 컴퓨터에서 즉시 로그아웃합니다. 삭제 후에도 계정 ID와 계정의 이메일 주소, 로그인에 쓴 Apple ID, Google 계정 또는 GitHub 계정에 연결된 두 가지가 남습니다. 하나는 다시 로그인해도 새로운 한 달이 시작되지 않도록 그 달이 끝날 때까지 남는 이번 달 빌드 시간이고, 다른 하나는 악용으로 차단된 계정의 차단 기록입니다. GitHub 계정에서도 crossbind를 제거하려면 Settings, Applications, Authorized OAuth Apps에서 권한을 취소하십시오.',
    'Who runs it': '운영 주체',
    'crossbind and crossbind cloud are run by the crossbind open-source project, on Cloudflare (hosting, the compiler and the runners, email, Turnstile, logs) with Apple, Google and GitHub for signing in; each handles what passes through it under its own privacy policy. For anything about your data, write to [privacy@crossbind.dev](mailto:privacy@crossbind.dev). General questions go to [GitHub Discussions](https://github.com/crossbind/crossbind/discussions), without personal details there.':
        'crossbind와 crossbind cloud는 crossbind 오픈 소스 프로젝트가 운영하며, Cloudflare(호스팅, 컴파일러와 러너, 이메일, Turnstile, 로그)를 사용하고 로그인에는 Apple, Google, GitHub를 사용합니다. 각 서비스는 자신을 거치는 정보를 자체 개인정보 처리방침에 따라 처리합니다. 데이터에 관한 문의는 [privacy@crossbind.dev](mailto:privacy@crossbind.dev)로 보내십시오. 일반적인 질문은 개인 정보를 적지 말고 [GitHub Discussions](https://github.com/crossbind/crossbind/discussions)에 남겨 주십시오.',
    "Every account has one email address, which has to be verified: the one Apple, Google or GitHub gives when you sign in, or one you verify with a code. An account made without one takes it at its next sign-in with one of them. crossbind uses it to sign you in with a code and to write to you about your account, so whoever reads its mail can sign in to the account. You can change it on your account's page, not remove it; the one it replaces is handled as an unlinked sign-in is, below.":
        '모든 계정에는 확인된 이메일 주소가 하나 있습니다. 로그인할 때 Apple, Google 또는 GitHub가 알려 주는 주소이거나 코드로 확인한 주소입니다. 주소 없이 만들어진 계정은 다음에 이 중 하나로 로그인할 때 주소를 받습니다. crossbind는 이 주소를 코드로 로그인하는 데와 계정에 관해 연락하는 데 사용하므로, 이 주소의 메일을 읽을 수 있는 사람은 계정에 로그인할 수 있습니다. 주소는 계정 페이지에서 바꿀 수 있지만 삭제할 수는 없습니다. 바뀌기 전의 주소는 아래에 설명한 연결 해제된 로그인 수단과 같이 처리됩니다.',
    "No sign-in asks for a name; you can give your account one on its page. The members of an organization you join see your email address, and that name once you give it, and so does a person you invite. Anyone else, such as a person you share a preview with, sees that name, or without one your GitHub name or the last four digits of your account's id, and never your email address.":
        '어떤 로그인도 이름을 요청하지 않으며, 이름은 계정 페이지에서 붙일 수 있습니다. 가입한 조직의 구성원은 이메일 주소와, 이름을 붙인 경우 그 이름을 봅니다. 초대받은 사람도 마찬가지입니다. 미리 보기를 공유받은 사람처럼 그 밖의 사람은 그 이름을 보며, 이름이 없으면 GitHub 이름이나 계정 ID의 마지막 네 자리를 봅니다. 이메일 주소는 볼 수 없습니다.',
    "Sign in with GitHub asks GitHub for permission to read your email addresses. crossbind keeps the primary one alone, beside your GitHub id and name, and no GitHub token: the one a sign-in gives is used for that sign-in alone. To end it, unlink the GitHub account on your account's page or delete the account.":
        'GitHub로 로그인은 GitHub에 이메일 주소를 읽을 권한을 요청합니다. crossbind는 GitHub ID와 이름 외에 기본 주소만 보관하며, GitHub 토큰은 보관하지 않습니다. 로그인할 때 받은 토큰은 그 로그인에만 사용합니다. 이를 끝내려면 계정 페이지에서 GitHub 계정 연결을 해제하거나 계정을 삭제하십시오.',
    'A passkey you add to your account is a key pair that stays on your device or in your password manager. crossbind keeps its public key, its name and when you added and last used it, and nothing that could sign in as you.':
        '계정에 추가하는 패스키는 기기나 비밀번호 관리자에 남아 있는 키 쌍입니다. crossbind는 패스키의 공개 키, 이름, 추가한 시점과 마지막으로 사용한 시점을 보관하며, 사용자를 대신해 로그인할 수 있는 정보는 보관하지 않습니다.',
    'Your email address': '이메일 주소',
    'The name you give your account': '계정에 직접 붙인 이름',
    'A code sent to your email address, as a hash, with the address': '이메일 주소로 보낸 코드(해시로, 주소와 함께)',
    'How many emails an address got and a network asked for, under a hash': '주소가 받은 이메일과 네트워크가 요청한 이메일의 수(해시로 기록)',
    'Up to 31 days': '최대 31일',
    "A passkey's public key, name and times": '패스키의 공개 키, 이름, 시점',
    'Until you change it or delete your account': '변경하거나 계정을 삭제할 때까지',
    'Until you remove it or delete your account': '제거하거나 계정을 삭제할 때까지',
    'An email address that a team invites': '팀이 초대한 이메일 주소',
    'Up to two days; if the invitation is accepted, until a day after the member leaves the team':
        '최대 2일. 초대를 수락한 경우에는 구성원이 팀을 떠난 뒤 하루까지',
};
