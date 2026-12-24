// The guide's "Your first App Store release" page (src/guide/pages/first-app-store-release.js) in Korean, keyed by its
// English.
export default {
    'Your first App Store release': '첫 App Store 릴리스',
    'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.':
        '새 iOS 앱이나 macOS 앱을 첫 업로드부터 App Review까지 진행하는 방법입니다. 먼저 정할 것, crossbind가 보내는 것, 직접 답할 것, 심사에 필요한 것을 다룹니다.',
    'A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.':
        '첫 릴리스에는 이후 릴리스에 없는 단계가 있고, 그중 일부는 App Store Connect에서 직접 해야 합니다. 이 페이지는 그 단계를 순서대로 정리합니다. 모든 명령, 파일, 제한은 [App Store](/guide/app-store/) 페이지에 있습니다.',
    Step: '단계',
    'Who does it': '누가 하나',
    '[Decide what stays](#decide): the app ID and the name': '[바뀌지 않을 것 정하기](#decide): 앱 ID와 이름',
    You: '직접',
    '[Upload a build](#upload) and create the app in App Store Connect':
        '[빌드를 업로드하고](#upload) App Store Connect에서 앱 만들기',
    'crossbind uploads, you fill in one form': 'crossbind가 업로드하고, 양식 하나를 직접 작성',
    '[Write the store page](#store-page)': '[스토어 등록정보 작성하기](#store-page)',
    'You write files, crossbind sends them': '파일은 직접 작성하고, crossbind가 전송',
    "[Answer App Store Connect's questions](#questions): price, privacy, rights":
        '[App Store Connect의 질문에 답하기](#questions): 가격, 개인정보 보호, 권한',
    'You, on its site': 'Apple 사이트에서 직접',
    '[Prepare App Review](#review): a demo account, notes, a recording': '[App Review 준비하기](#review): 데모 계정, 메모, 화면 녹화',
    '[Try the TestFlight build](#try) as the reviewer will': '심사 담당자처럼 [TestFlight 빌드 써 보기](#try)',
    'You, on a real device': '실제 기기에서 직접',
    '[Submit](#submit)': '[제출하기](#submit)',
    'crossbind, when you run the command': '명령을 실행하면 crossbind가 진행',
    'Decide what stays': '바뀌지 않을 것 정하기',
    '**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.':
        '**앱 ID**, `app({ id })`. App Store Connect에서는 한번 정하면 바꿀 수 없습니다. Sign in with Apple과 앱을 여는 링크도 이 ID에 묶이므로, 그것들을 설정하기 전에 정하세요. 소유한 도메인을 거꾸로 써서 만듭니다: `com.example.myapp`.',
    '**The name in the store**, at most 30 characters. No other app may have it in the same language.':
        '**스토어의 이름**, 최대 30자. 같은 언어에서 다른 앱과 같은 이름을 쓸 수 없습니다.',
    '**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.':
        '**아이콘 아래의 이름**, `app({ name })`. iOS는 자리에 맞지 않는 이름을 줄이고 띄어쓰기를 없애기도 합니다. 휴대폰에서 확인하세요.',
    'Then check the app against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Start with these four:':
        '그런 다음 앱을 [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)와 비교하세요. 다음 네 가지부터 시작하세요.',
    'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).':
        '앱이 완성되어 있어야 합니다. 데모, 베타, 임시 텍스트, 끊어진 링크는 안 됩니다(2.1, 2.2).',
    'An app that lets people create an account lets them delete it too, inside the app (5.1.1).':
        '계정을 만들 수 있는 앱은 앱 안에서 계정을 삭제할 수도 있어야 합니다(5.1.1).',
    "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).":
        'Google 등 다른 회사의 계정으로 로그인하는 앱은 Sign in with Apple처럼 이메일 주소를 숨길 수 있는 로그인 방법도 제공해야 합니다(4.8).',
    'The privacy policy is linked in the app as well as on its store page (5.1.1).':
        '개인정보 처리방침 링크가 스토어 등록정보뿐 아니라 앱 안에도 있어야 합니다(5.1.1).',
    'Upload a build and create the app': '빌드를 업로드하고 앱 만들기',
    'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:':
        '먼저 업로드하세요. 업로드가 앱 ID를 Apple에 등록하고, 새 앱 양식에는 등록된 ID만 나타나기 때문입니다.',
    'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.':
        '터미널에서 실행하세요. 앱이 아직 없으므로 명령이 멈추고 App Store Connect를 엽니다. **Apps › + › New App**을 선택하고, iOS와 함께 macOS에도 출시한다면 macOS까지 체크한 다음, 번들 ID로 앱 ID를 고르세요. SKU는 직접 관리하기 위한 이름이며 다른 사람에게는 보이지 않습니다. 앱 ID를 그대로 써도 됩니다. 그런 다음 터미널에서 Enter를 누르면 다시 빌드하지 않고 업로드가 이어집니다.',
    'Write the store page': '스토어 등록정보 작성하기',
    'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.':
        '등록정보는 프로젝트 안의 파일 폴더 `store/app-store`입니다([파일 목록](/guide/app-store/#listing)). 첫 릴리스에는 설명, 키워드, 지원 주소, 개인정보 처리방침 주소, 카테고리, 연령 등급, 저작권 표시, 스크린샷이 필요합니다.',
    "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.":
        '**스크린샷**: 큰 iPhone용(`APP_IPHONE_67`), 13인치 iPad용(`APP_IPAD_PRO_3GEN_129`), Mac용(`APP_DESKTOP`) 한 세트씩입니다. 더 작은 iPhone에는 App Store Connect가 iPhone 세트를 줄여서 씁니다. 해당 탭에는 이미지가 흐리게 보이고 0 of 10이라고 나오지만 정상입니다. 앱을 사용하는 모습을 보여 주세요.',
    '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.':
        '**저작권 표시**: 연도와 앱을 소유한 사람 또는 회사의 이름입니다. 예: `2026 Example Ltd.` © 기호는 Apple이 붙입니다.',
    'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.':
        '그런 다음 App Store Connect에서 페이지를 확인하세요. 마음에 들지 않는 부분은 파일에서 고쳐 다시 보내세요. App Store Connect에 직접 입력한 내용은 다음 전송 때 덮어쓰입니다. 아이콘은 빌드가 연결되면 나타나며, 이 연결은 릴리스할 때 이루어집니다.',
    "Answer App Store Connect's questions": 'App Store Connect의 질문에 답하기',
    'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:':
        'Apple은 이 답변을 자사 사이트에서만 받습니다. crossbind가 모두 확인할 수는 없으므로 목록을 직접 살펴보세요.',
    '**Pricing and Availability**: the price, 0 for a free app, and the countries.':
        '**Pricing and Availability**: 가격(무료 앱은 0)과 출시할 국가.',
    '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.':
        '**App Privacy**: 앱, 서버, 사용하는 코드가 수집하는 모든 데이터 유형. 그런 다음 **Publish** 버튼을 누르세요. 저장만 한 답변은 반영되지 않습니다.',
    "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.":
        '**App Information › Content Rights**: 앱에 다른 사람의 콘텐츠가 있거나 표시되는지, 그리고 그것을 사용할 권리가 있는지.',
    "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.":
        '**Business**: Apple이 동의를 요청하는 계약, 그리고 유럽 연합 법률상 판매자(trader)에 해당하는지 여부. 판매자의 주소, 전화번호, 이메일은 유럽 연합의 스토어 등록정보에 표시됩니다.',
    "**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).":
        '**App Compliance**: 중국 본토의 경우, 앱이 AI로 콘텐츠를 만드는지 또는 보안 평가가 필요한지. 답하지 않으면 그곳에서만 출시가 보류됩니다([Apple 페이지](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).',
    "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.":
        '**App Store Version Release**, 해당 버전의 페이지에서: 승인된 버전이 자동으로 출시될지, 직접 출시할 때까지 기다릴지. 자동을 선택하면 다시 묻지 않습니다.',
    'Prepare App Review': 'App Review 준비하기',
    'A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Everything goes in `store/app-store/review_information/`:':
        'Apple의 담당자는 보내 준 정보만 가지고 앱을 엽니다. 빠진 것이 있는 제출은 거부됩니다([Apple의 목록](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). 모든 것을 `store/app-store/review_information/`에 넣으세요.',
    '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.':
        '**연락처**, `private.json`: 이름, 전화번호, 이메일. 이 파일은 Git에 넣지 마세요.',
    '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.':
        '**데모 계정**, 앱에 로그인이 있다면 역시 `private.json`에 넣습니다. 심사가 끝날 때까지 여러 기기에서 매번 작동해야 합니다. 이메일이나 문자로 보내는 코드는 심사 담당자에게 닿지 않으므로, 이 계정 하나에만 고정 코드를 주고 중요한 것은 넣어 두지 마세요.',
    '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.':
        '**살펴볼 내용**: 그 계정에 예시 콘텐츠를 넣으세요. 모든 기능과 앱이 요청하는 모든 권한에 이를 수 있을 만큼이면 됩니다.',
    '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.':
        '**메모**, `notes.txt`: 어떤 앱인지, 어떻게 로그인하는지, 각 권한을 어디에서 요청하는지, 어떤 서비스를 사용하는지, 어떤 기기에서 테스트했는지.',
    '**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.':
        '**화면 녹화**, `attachments/`: 주요 사용법과 권한 요청을 보여 주는 1분 정도의 영상으로, iOS용과 macOS용 하나씩입니다. Apple은 다른 하드웨어가 필요한 앱에만 영상을 요구하며, 이때는 카메라로 촬영해야 합니다. 그 밖의 앱에서는 앱을 여는 것만으로 주요 사용법을 알기 어려울 때 도움이 됩니다. 위치, 메시지, 알림이 보이지 않는지 확인하세요.',
    '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).':
        '이 파일들도 `crossbind store app-store --send`로 전송됩니다. iOS 앱과 macOS 앱이 다르다면 [각각의 메모와 파일](/reference/app/stores/#store-metadata-files)을 준비하세요.',
    'Try the TestFlight build': 'TestFlight 빌드 써 보기',
    'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:':
        '심사 담당자는 TestFlight에 있는 바로 그 빌드를 받습니다. 시뮬레이터가 아닌 실제 기기에 설치하고, 작성한 메모를 한 줄씩 따라 해 보세요.',
    'Sign out, then sign in with the demo account.': '로그아웃한 다음 데모 계정으로 로그인하세요.',
    'Create a new account, and delete it.': '새 계정을 만들고 삭제하세요.',
    'Allow each permission, then refuse it: the app says what is missing and goes on.':
        '각 권한을 허용해 보고, 거부도 해 보세요. 앱은 무엇이 빠졌는지 알리고 계속 작동해야 합니다.',
    'Open every link of the store page and of the app.': '스토어 등록정보와 앱의 모든 링크를 열어 보세요.',
    'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.':
        '여기에서 찾은 문제는 업로드 한 번이면 해결됩니다. 같은 문제를 심사 담당자가 찾으면 거부됩니다.',
    Submit: '제출하기',
    'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.':
        '이 명령은 최신 TestFlight 빌드를 연결하고, 등록정보를 보내고, 각 버전을 App Review에 넘깁니다. Apple은 iOS와 macOS를 따로 심사하므로 한쪽이 먼저 출시될 수 있습니다. 명령은 실행 전에 확인하지 않습니다. 에이전트에게 작업을 맡겼다면, 이 명령 전에는 반드시 지시를 기다리게 하세요.',
    'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.':
        '버전이 심사를 기다리거나 심사받는 동안에는 빌드와 스크린샷이 그대로 유지됩니다. 두 플랫폼이 함께 쓰는 이름, 부제, 개인정보 처리방침 주소, 카테고리, 연령 등급도 마찬가지입니다. 서버를 계속 켜 두고, 데모 계정과 그 내용은 건드리지 마세요.',
    "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.":
        '철회하려면 App Store Connect의 사이드바에서 **App Review**를 선택하고, 해당 제출을 연 다음 **Cancel Submission**을 선택하세요. 이후에 다시 릴리스하면 심사가 처음부터 시작됩니다.',
    "After Apple's answer": 'Apple의 답변을 받은 뒤',
    '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.':
        '**승인됨**: 버전이 자동으로, 또는 **Release This Version** 버튼을 누르면 출시됩니다. 모든 국가에 표시되기까지 하루 정도 걸릴 수 있습니다. 그런 다음 데모 계정의 고정 코드를 끄고, 사이트에 스토어 링크를 올리세요.',
    '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.':
        '**거부됨, 심사 담당자가 놓친 것이 있는 경우**: App Review 페이지에서 **Reply to App Review**로 답하세요. 어디를 눌러야 하는지 적거나 화면 녹화를 첨부하세요. 새 빌드는 필요 없습니다.',
    '**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.':
        '**거부됨, 텍스트나 이미지가 문제인 경우**: 제출을 취소하고, 파일을 고친 다음 `crossbind release app-store`를 다시 실행하세요.',
    '**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.':
        '**거부됨, 앱이 문제인 경우**: 문제를 고치고, 제출을 취소하고, 새 빌드를 업로드해 써 본 다음 다시 릴리스하세요. 버전 번호는 그대로 두어도 됩니다. 업로드할 때마다 다음 빌드 번호가 붙습니다.',
};
