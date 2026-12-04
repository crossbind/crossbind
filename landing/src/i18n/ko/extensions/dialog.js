// The dialog extension's page, its README (extensions/dialog/README.md), in Korean, keyed by its English.
export default {
    dialog: 'dialog',
    'Open and message dialogs everywhere, save dialogs on the desktop.':
        '열기 대화 상자와 메시지 대화 상자는 모든 곳에서, 저장 대화 상자는 데스크톱에서.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    "`dialog.open` and `dialog.save` resolve with what the user picked, or `null` when they cancel; `dialog.message` with the index of the button clicked. A file a dialog picked is one the page's `shell` functions may reach during this run. One dialog shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.":
        '`dialog.open`과 `dialog.save`는 사용자가 고른 것으로, 사용자가 취소하면 `null`로 이행되며, `dialog.message`는 클릭한 버튼의 인덱스로 이행됩니다. 대화 상자로 고른 파일은 이번 실행 동안 페이지의 `shell` 함수가 닿을 수 있는 파일이 됩니다. 대화 상자는 한 번에 하나만 표시되며, 표시되는 동안 다른 대화 상자는 거부됩니다. 단, 호출이 취소된 메시지 대화 상자가 아직 닫히는 중일 때 요청한 대화 상자는 그것을 기다렸다가 표시됩니다.',
    Platforms: '플랫폼',
    '`dialog.open` and `dialog.message` on macOS, Linux, Windows, iOS and Android; `dialog.save` on macOS, Linux and Windows.':
        '`dialog.open`과 `dialog.message`는 macOS, Linux, Windows, iOS, Android에서, `dialog.save`는 macOS, Linux, Windows에서 쓸 수 있습니다.',
    "On a phone, `dialog.open` shows the system's document picker, without a title, and gives copies of the picked files in a temporary folder the system may empty. With `directory: true` an iOS app gets the folder itself, which it reaches while it runs; Android picks files only. Android filters by type where it knows an extension's type, and offers any file otherwise. A phone saves the page's files as downloads: the export sheet on iOS, the save picker on Android.":
        '휴대폰에서 `dialog.open`은 제목 없이 시스템의 문서 선택기를 표시하고, 시스템이 비울 수 있는 임시 폴더에 고른 파일의 사본을 줍니다. `directory: true`를 쓰면 iOS 앱은 폴더 자체를 받아 실행되는 동안 접근할 수 있으며, Android는 파일만 고릅니다. Android는 확장자의 유형을 아는 경우 유형으로 거르고, 그렇지 않으면 모든 파일을 보여 줍니다. 휴대폰은 페이지의 파일을 다운로드로 저장합니다. iOS에서는 내보내기 시트로, Android에서는 저장 선택기로 저장합니다.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `dialog`. An extension with `replaces: 'dialog'` takes it; `app: { without: ['dialog'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`dialog` 역할을 맡습니다. `replaces: 'dialog'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `app: { without: ['dialog'] }` 설정으로 이 확장을 뺄 수 있습니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has every option.':
        '모든 옵션은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions)에 있습니다.',
};
