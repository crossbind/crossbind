// Learn's steps that use the device (app/src/device.js) in Chinese (China), keyed by its English.
export default {
    'This device': '此设备',
    'A dialog': '对话框',
    "Your C++ writes the words, and the app shows them in a dialog of the system's.": '你的 C++ 写出文字，应用在系统自己的对话框中显示它。',
    "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes.":
        "`native.cpp` 中的 `greeting` 会根据时间选择文字。`learn.call('dialog.message', { message })` 请应用显示这段文字，并等到对话框关闭。",
    'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.':
        '在你自己的应用中，页面会直接调用 `dialog.message`。在这里，步骤会先询问你，每次运行询问一次；应用只显示消息，不使用你传入的其他内容。',
    'Greet yourself, and add the hour to the greeting.': '向自己问好，并在问候语中加上时间。',
    'The clipboard': '剪贴板',
    "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.":
        '你的 C++ 生成一段文本，应用把它放到系统的剪贴板上，任何应用都可以粘贴。',
    "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it.":
        "`native.cpp` 中的 `slug` 把标题变成地址的一部分。`learn.call('clipboard.writeText', { text })` 请应用把它放到剪贴板上：粘贴到任意位置就能看到。",
    "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both.":
        '此步骤只写入剪贴板，从不读取，因为里面的内容可能属于任何人。在你自己的应用中，clipboard 扩展两者都能做到。',
    'Make the slug of another title, and paste it.': '用另一个标题生成 slug，然后粘贴它。',
    'The camera': '相机',
    'A picture from the camera reaches your C++ as bytes, with no copy through text.':
        '相机的一张画面以字节的形式到达你的 C++，无需经过文本复制。',
    '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.':
        '`learn.camera()` 拍摄一张画面，并给出它的 `width`、`height` 和 `data`，每个像素四个字节。`writeBuffer` 把这些字节复制到模块中，就像“指针与内存”一课那样，`native.cpp` 中的 `countBright` 再逐个处理。',
    'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.':
        '在你自己的应用中，页面会直接读取相机。在这里，步骤会先询问你，每次运行询问一次，并只交给你的代码一张画面，最大为 640 x 480。',
    'Count the pixels brighter than 200.': '统计亮度高于 200 的像素。',
    'A form': '表单',
    "The system's own form asks for a year, and your C++ writes it in Roman numerals.":
        '系统自己的表单询问一个年份，你的 C++ 用罗马数字写出它。',
    "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled.":
        "`learn.call('sheet.present', { title, input })` 请应用显示一个只有一个字段的表单，字段名称由 `input` 指定。它返回输入的内容；如果表单被取消，则返回 `null`。",
    '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.':
        '`native.cpp` 中的 `roman` 以数字形式接收年份。遇到无法写出的数字时，它会抛出异常，并以错误的形式到达 `main.js`。',
    'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.':
        '在你自己的应用中，页面会直接调用 `sheet.present`，带上所需的字段、开关和按钮，还可以在表单仍打开时检查答案。',
    'Ask for the year 4000, and catch the error.': '请求 4000 年，并捕获错误。',
    'A menu': '菜单',
    "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.":
        '你的 C++ 给出选项，系统的菜单显示它们，你的 C++ 再对选中的一项作出回应。',
    "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`.":
        "`planets` 返回一个 `std::vector`，由 `toArray` 转换为数组。`learn.call('actions.show', { title, items })` 请应用显示它，并给出选中的项或 `null`。",
    'In your own app the page calls `actions.show` itself, with an id and a title for each choice.':
        '在你自己的应用中，页面会直接调用 `actions.show`，并为每个选项提供 id 和标题。',
    'Add the moon, whose gravity is 0.166 of the Earth’s.': '添加月球，它的重力是地球的 0.166 倍。',
    'A rhythm you feel': '可以感受到的节奏',
    'Your C++ turns a word into Morse code, and a phone taps it into your hand.': '你的 C++ 把一个单词变成摩尔斯电码，手机再把它敲在你的手中。',
    "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last.":
        "`native.cpp` 中的 `morse` 在表中查找每个字母。`learn.call('haptics.impact', { pattern })` 用轻敲表示点，用重敲表示划，并等到最后一下。",
    "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none.":
        "在你自己的应用中，当列表对齐到位或达到某个关卡时，页面会直接调用 `haptics.impact('light')`。手机上可以感受到，桌面设备则没有这项功能。",
    'Play your own name.': '播放你自己的名字。',
};
