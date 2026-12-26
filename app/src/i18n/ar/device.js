// Learn's steps that use the device (app/src/device.js) in Arabic, keyed by its English.
export default {
    'This device': 'هذا الجهاز',
    'A dialog': 'مربع حوار',
    "Your C++ writes the words, and the app shows them in a dialog of the system's.":
        'تكتب شيفرة C++\u200e الكلمات، ويعرضها التطبيق في مربع حوار من النظام نفسه.',
    "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes.":
        "تختار `greeting` في `native.cpp` الكلمات بحسب الساعة. ويطلب `learn.call('dialog.message', { message })` من التطبيق عرضها، ثم ينتظر إغلاق مربع الحوار.",
    'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.':
        'في تطبيقك الخاص، تستدعي الصفحة `dialog.message` بنفسها. أما هنا فتطلب الخطوة موافقتك أولًا، مرة واحدة في كل تشغيل، ولا يعرض التطبيق إلا الرسالة دون أي شيء آخر مما يُمرَّر.',
    'Greet yourself, and add the hour to the greeting.': 'التمرين: توجيه التحية إلى اسمك وإضافة الساعة إليها.',
    'The clipboard': 'الحافظة',
    "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.":
        'تُنشئ شيفرة C++\u200e نصًا، ويضعه التطبيق في حافظة النظام، حيث يمكن لأي تطبيق لصقه.',
    "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it.":
        "تحوّل `slug` في `native.cpp` العنوان إلى جزء من عنوان ويب. ويطلب `learn.call('clipboard.writeText', { text })` من التطبيق وضعه في الحافظة: يكفي لصقه في أي مكان لرؤيته.",
    "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both.":
        'تكتب الخطوة في الحافظة ولا تقرؤها أبدًا، لأن محتواها قد يخص أي شخص. وفي تطبيقك الخاص، يقوم ملحق clipboard بالأمرين معًا.',
    'Make the slug of another title, and paste it.': 'التمرين: إنشاء slug من عنوان آخر ثم لصقه.',
    'The camera': 'الكاميرا',
    'A picture from the camera reaches your C++ as bytes, with no copy through text.':
        'تصل صورة من الكاميرا إلى شيفرة C++\u200e على هيئة بايتات، دون نسخها عبر نص.',
    '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.':
        'تلتقط `learn.camera()` صورة واحدة وتقدّم `width` و`height` و`data` الخاصة بها، بأربعة بايتات لكل بكسل. وتنسخ `writeBuffer` البايتات إلى الوحدة، كما في درس المؤشرات والذاكرة، وتمر عليها `countBright` في `native.cpp`.',
    'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.':
        'في تطبيقك الخاص، تقرأ الصفحة الكاميرا بنفسها. أما هنا فتطلب الخطوة موافقتك أولًا، مرة واحدة في كل تشغيل، وتسلّم شيفرتك صورة واحدة، بحجم 640 في 480 على الأكثر.',
    'Count the pixels brighter than 200.': 'التمرين: عدّ وحدات البكسل الأسطع من 200.',
    'A form': 'نموذج',
    "The system's own form asks for a year, and your C++ writes it in Roman numerals.":
        'يسأل نموذج النظام نفسه عن سنة، وتكتبها شيفرة C++\u200e بالأرقام الرومانية.',
    "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled.":
        "يطلب `learn.call('sheet.present', { title, input })` من التطبيق نموذجًا فيه حقل واحد يسمّيه `input`. ويعيد ما كُتب فيه، أو `null` إذا أُلغي النموذج.",
    '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.':
        'تأخذ `roman` في `native.cpp` السنة على هيئة رقم. والرقم الذي لا يمكنها كتابته يرمي استثناءً يصل إلى `main.js` على هيئة خطأ.',
    'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.':
        'في تطبيقك الخاص، تستدعي الصفحة `sheet.present` بنفسها، بما تحتاج إليه من حقول ومفاتيح تبديل وأزرار، ويمكنها التحقق من الإجابة والنموذج لا يزال مفتوحًا.',
    'Ask for the year 4000, and catch the error.': 'التمرين: طلب السنة 4000 والتقاط الخطأ.',
    'A menu': 'قائمة',
    "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.":
        'تقدّم شيفرة C++\u200e الخيارات، وتعرضها قائمة النظام، ثم تجيب شيفرة C++\u200e عن الخيار المحدد.',
    "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`.":
        "تعيد `planets` كائن `std::vector`، وتحوّله `toArray` إلى مصفوفة. ويطلب `learn.call('actions.show', { title, items })` من التطبيق عرضها، ويقدّم العنصر المختار أو `null`.",
    'In your own app the page calls `actions.show` itself, with an id and a title for each choice.':
        'في تطبيقك الخاص، تستدعي الصفحة `actions.show` بنفسها، بمعرّف وعنوان لكل خيار.',
    'Add the moon, whose gravity is 0.166 of the Earth’s.': 'التمرين: إضافة القمر، وجاذبيته 0.166 من جاذبية الأرض.',
    'A rhythm you feel': 'إيقاع محسوس',
    'Your C++ turns a word into Morse code, and a phone taps it into your hand.':
        'تحوّل شيفرة C++\u200e كلمة إلى شيفرة مورس، وينقرها الهاتف في يدك.',
    "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last.":
        "تبحث `morse` في `native.cpp` عن كل حرف في جدول. ويشغّل `learn.call('haptics.impact', { pattern })` نقرة خفيفة للنقطة ونقرة قوية للشرطة، وينتظر حتى آخر نقرة.",
    "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none.":
        "في تطبيقك الخاص، تستدعي الصفحة `haptics.impact('light')` بنفسها، حين تستقر قائمة في مكانها أو يُبلَغ مستوى جديد. وهذا محسوس على الهاتف، ولا يتوفر على سطح المكتب.",
    'Play your own name.': 'التمرين: تشغيل اسمك أنت.',
};
