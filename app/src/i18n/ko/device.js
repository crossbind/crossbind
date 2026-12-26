// Learn's steps that use the device (app/src/device.js) in Korean, keyed by its English.
export default {
    'This device': '이 기기',
    'A dialog': '대화 상자',
    "Your C++ writes the words, and the app shows them in a dialog of the system's.":
        'C++가 문구를 만들고, 앱이 시스템의 대화 상자에 표시합니다.',
    "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes.":
        "`native.cpp`의 `greeting`이 시각에 맞는 문구를 고릅니다. `learn.call('dialog.message', { message })`는 앱에 표시를 요청하고 대화 상자가 닫힐 때까지 기다립니다.",
    'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.':
        '직접 만든 앱에서는 페이지가 `dialog.message`를 바로 호출합니다. 여기서는 단계가 실행할 때마다 한 번씩 먼저 묻고, 앱은 메시지만 표시할 뿐 함께 전달한 다른 값은 쓰지 않습니다.',
    'Greet yourself, and add the hour to the greeting.': '자신에게 인사하고, 인사말에 시각을 추가해 보세요.',
    'The clipboard': '클립보드',
    "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.":
        'C++가 텍스트를 만들고, 앱이 시스템 클립보드에 넣습니다. 그러면 어느 앱에서나 붙여넣을 수 있습니다.',
    "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it.":
        "`native.cpp`의 `slug`가 제목을 주소의 일부로 바꿉니다. `learn.call('clipboard.writeText', { text })`는 앱에 클립보드에 넣도록 요청합니다. 아무 곳에나 붙여넣어 확인하세요.",
    "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both.":
        '이 단계는 클립보드에 쓰기만 하고 읽지 않습니다. 클립보드의 내용은 누구의 것일지 모르기 때문입니다. 직접 만든 앱에서는 clipboard 확장이 두 가지를 모두 합니다.',
    'Make the slug of another title, and paste it.': '다른 제목으로 slug를 만들어 붙여넣어 보세요.',
    'The camera': '카메라',
    'A picture from the camera reaches your C++ as bytes, with no copy through text.':
        '카메라의 이미지가 텍스트를 거치지 않고 바이트 그대로 C++에 전달됩니다.',
    '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.':
        '`learn.camera()`는 이미지 한 장을 찍어 `width`, `height`와 픽셀당 4바이트인 `data`를 줍니다. 「포인터와 메모리」에서처럼 `writeBuffer`가 바이트를 모듈로 복사하고, `native.cpp`의 `countBright`가 이를 훑습니다.',
    'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.':
        '직접 만든 앱에서는 페이지가 카메라를 바로 읽습니다. 여기서는 단계가 실행할 때마다 한 번씩 먼저 묻고, 코드에 최대 640 x 480 크기의 이미지 한 장을 건넵니다.',
    'Count the pixels brighter than 200.': '200보다 밝은 픽셀을 세어 보세요.',
    'A form': '양식',
    "The system's own form asks for a year, and your C++ writes it in Roman numerals.":
        '시스템의 양식이 연도를 묻고, C++가 이를 로마 숫자로 씁니다.',
    "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled.":
        "`learn.call('sheet.present', { title, input })`는 앱에 입력란이 하나인 양식을 요청하며, `input`이 그 이름을 정합니다. 입력한 값이 반환되고, 양식을 취소하면 `null`이 반환됩니다.",
    '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.':
        '`native.cpp`의 `roman`은 연도를 숫자로 받습니다. 쓸 수 없는 숫자라면 예외를 던지고, 이 예외는 `main.js`에 오류로 전달됩니다.',
    'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.':
        '직접 만든 앱에서는 페이지가 필요한 입력란, 스위치, 버튼과 함께 `sheet.present`를 바로 호출하며, 양식이 열려 있는 동안 답을 검사할 수 있습니다.',
    'Ask for the year 4000, and catch the error.': '4000년을 요청하고 오류를 잡아 보세요.',
    'A menu': '메뉴',
    "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.":
        'C++가 선택지를 주고, 시스템의 메뉴가 이를 표시하면, 선택된 항목에 C++가 답합니다.',
    "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`.":
        "`planets`는 `std::vector`를 반환하고, `toArray`가 이를 배열로 바꿉니다. `learn.call('actions.show', { title, items })`는 앱에 표시를 요청하고, 선택된 항목이나 `null`을 줍니다.",
    'In your own app the page calls `actions.show` itself, with an id and a title for each choice.':
        '직접 만든 앱에서는 페이지가 선택지마다 id와 제목을 붙여 `actions.show`를 바로 호출합니다.',
    'Add the moon, whose gravity is 0.166 of the Earth’s.': '중력이 지구의 0.166배인 달을 추가해 보세요.',
    'A rhythm you feel': '손으로 느끼는 리듬',
    'Your C++ turns a word into Morse code, and a phone taps it into your hand.':
        'C++가 단어를 모스 부호로 바꾸고, 휴대폰이 이를 손에 두드려 줍니다.',
    "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last.":
        "`native.cpp`의 `morse`가 글자마다 표에서 찾습니다. `learn.call('haptics.impact', { pattern })`는 점은 가볍게, 선은 강하게 두드리고 마지막까지 기다립니다.",
    "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none.":
        "직접 만든 앱에서는 목록이 제자리에 맞춰지거나 단계에 도달했을 때 페이지가 `haptics.impact('light')`를 바로 호출합니다. 휴대폰에서는 손으로 느껴지고, 데스크톱에는 이 기능이 없습니다.",
    'Play your own name.': '자신의 이름을 재생해 보세요.',
};
