// Learn's steps that use the device (app/src/device.js) in Chinese (Taiwan), keyed by its English.
export default {
    'This device': '這部裝置',
    'A dialog': '對話框',
    "Your C++ writes the words, and the app shows them in a dialog of the system's.": '你的 C++ 寫出文字，應用程式在系統本身的對話框中顯示。',
    "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes.":
        "`native.cpp` 中的 `greeting` 會依時間選擇文字。`learn.call('dialog.message', { message })` 請應用程式顯示這段文字，並等到對話框關閉。",
    'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.':
        '在你自己的應用程式中，頁面會直接呼叫 `dialog.message`。在這裡，步驟會先詢問你，每次執行詢問一次；應用程式只顯示訊息，不使用你傳入的其他內容。',
    'Greet yourself, and add the hour to the greeting.': '向自己問好，並在問候語中加上時間。',
    'The clipboard': '剪貼簿',
    "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.":
        '你的 C++ 產生一段文字，應用程式把它放到系統的剪貼簿，任何應用程式都可以貼上。',
    "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it.":
        "`native.cpp` 中的 `slug` 把標題變成網址的一部分。`learn.call('clipboard.writeText', { text })` 請應用程式把它放到剪貼簿：貼到任何地方就能看到。",
    "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both.":
        '這個步驟只寫入剪貼簿，從不讀取，因為裡面的內容可能屬於任何人。在你自己的應用程式中，clipboard 擴充功能兩者都能做到。',
    'Make the slug of another title, and paste it.': '用另一個標題產生 slug，然後貼上。',
    'The camera': '相機',
    'A picture from the camera reaches your C++ as bytes, with no copy through text.':
        '相機的一張畫面以位元組的形式送達你的 C++，不必經過文字複製。',
    '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.':
        '`learn.camera()` 拍攝一張畫面，並提供它的 `width`、`height` 和 `data`，每個像素四個位元組。`writeBuffer` 把這些位元組複製到模組中，就像「指標與記憶體」那一課，`native.cpp` 中的 `countBright` 再逐一處理。',
    'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.':
        '在你自己的應用程式中，頁面會直接讀取相機。在這裡，步驟會先詢問你，每次執行詢問一次，並只交給你的程式碼一張畫面，最大為 640 x 480。',
    'Count the pixels brighter than 200.': '計算亮度高於 200 的像素。',
    'A form': '表單',
    "The system's own form asks for a year, and your C++ writes it in Roman numerals.":
        '系統本身的表單詢問一個年份，你的 C++ 用羅馬數字寫出來。',
    "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled.":
        "`learn.call('sheet.present', { title, input })` 請應用程式顯示一個只有一個欄位的表單，欄位名稱由 `input` 指定。它會傳回輸入的內容；如果表單被取消，則傳回 `null`。",
    '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.':
        '`native.cpp` 中的 `roman` 以數字接收年份。遇到無法寫出的數字時，它會拋出例外，並以錯誤的形式送達 `main.js`。',
    'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.':
        '在你自己的應用程式中，頁面會直接呼叫 `sheet.present`，帶上所需的欄位、開關和按鈕，還可以在表單仍開啟時檢查答案。',
    'Ask for the year 4000, and catch the error.': '要求 4000 年，並捕捉錯誤。',
    'A menu': '選單',
    "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.":
        '你的 C++ 提供選項，系統的選單顯示它們，你的 C++ 再回應選取的那一項。',
    "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`.":
        "`planets` 傳回一個 `std::vector`，由 `toArray` 轉換為陣列。`learn.call('actions.show', { title, items })` 請應用程式顯示它，並提供選取的項目或 `null`。",
    'In your own app the page calls `actions.show` itself, with an id and a title for each choice.':
        '在你自己的應用程式中，頁面會直接呼叫 `actions.show`，並為每個選項提供 id 和標題。',
    'Add the moon, whose gravity is 0.166 of the Earth’s.': '加入月球，它的重力是地球的 0.166 倍。',
    'A rhythm you feel': '感受得到的節奏',
    'Your C++ turns a word into Morse code, and a phone taps it into your hand.': '你的 C++ 把一個單字變成摩斯電碼，手機再把它敲在你的手中。',
    "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last.":
        "`native.cpp` 中的 `morse` 在表格中查詢每個字母。`learn.call('haptics.impact', { pattern })` 用輕敲表示點，用重敲表示劃，並等到最後一下。",
    "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none.":
        "在你自己的應用程式中，當清單對齊定位或達到某個關卡時，頁面會直接呼叫 `haptics.impact('light')`。手機上感受得到，桌面裝置則沒有這項功能。",
    'Play your own name.': '播放你自己的名字。',
};
