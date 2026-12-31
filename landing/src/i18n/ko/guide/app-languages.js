// The guide's "App languages" page (src/guide/pages/app-languages.js) in Korean, keyed by its English.
export default {
    'App languages': '앱의 언어',
    "Show a crossbind app in its user's language, and let them choose another in the app.":
        'crossbind 앱을 사용자의 언어로 표시하고, 앱에서 다른 언어를 고를 수 있게 합니다.',
    "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.":
        '페이지가 지원하는 언어를 나열하세요. 앱은 사용자의 시스템이 선호하는 언어로 열리고, 페이지에서 나머지 언어를 제공할 수 있습니다.',
    'List the languages': '언어 나열하기',
    "Add `languages` to `app()`, the default first. Give each device's reason in every one of them.":
        '`app()`에 `languages`를 추가하고 기본 언어를 맨 앞에 두세요. 장치마다 사용하는 이유를 모든 언어로 적으세요.',
    "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use.":
        '이제 시스템이 앱의 언어로 이 언어들을 보여 주고, 시스템의 대화 상자와 macOS 앱의 메뉴를 사용 중인 언어로 표시합니다.',
    'Show the page in it': '그 언어로 페이지 표시하기',
    "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language.":
        '`language.read()`는 표시할 언어를 반환합니다. 페이지의 문구는 직접 관리합니다. 원하는 i18n 라이브러리로 불러오거나 언어마다 파일을 하나씩 두고 불러오세요.',
    "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile.":
        '`active` 이벤트는 앱이 다시 앞으로 올 때 발생합니다. 그사이 사용자가 시스템 설정에서 언어를 바꾸었을 수 있습니다.',
    'Let the user choose': '사용자가 고르게 하기',
    '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.':
        '`language.choose()`는 이 앱의 언어를 저장하고, `null`이면 다시 시스템을 따릅니다. `read()`와 같은 값을 반환하므로 페이지가 바로 바뀝니다.',
    "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself.":
        'iOS, macOS, Android 13 이상에서는 이 선택이 시스템에 있는 앱별 설정이므로 앱과 시스템 설정이 늘 일치합니다. Android 12, Windows, Linux에는 그런 설정이 없어 앱이 선택을 직접 저장합니다.',
    "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings).":
        'macOS 앱의 메뉴처럼 시스템이 그리는 것은 앱을 다음에 시작할 때 새 언어로 바뀝니다. [함수](/reference/js/app/#language)와 [설정](/reference/app/window/#settings)을 참고하세요.',
    'Right-to-left languages': '오른쪽에서 왼쪽으로 쓰는 언어',
    'Set `dir="rtl"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`.':
        '아랍어, 히브리어, 페르시아어에서는 페이지에 `dir="rtl"`을 지정하고, 스타일은 `margin-inline-start` 같은 논리적 속성으로 작성하세요.',
};
