// Learn's steps that use the device (app/src/device.js) in Turkish, keyed by its English.
export default {
    'This device': 'Bu cihaz',
    'A dialog': 'İletişim kutusu',
    "Your C++ writes the words, and the app shows them in a dialog of the system's.":
        'Sözcükleri C++ kodunuz yazar, uygulama da onları sistemin bir iletişim kutusunda gösterir.',
    "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes.":
        "`native.cpp` içindeki `greeting`, saate uygun sözcükleri seçer. `learn.call('dialog.message', { message })` uygulamadan onları göstermesini ister ve iletişim kutusu kapanana kadar bekler.",
    'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.':
        'Kendi uygulamanızda `dialog.message` çağrısını sayfa yapar. Burada adım, her çalıştırmada bir kez önce size sorar; uygulama da yalnız iletiyi gösterir, verdiğiniz başka hiçbir şeyi göstermez.',
    'Greet yourself, and add the hour to the greeting.': 'Kendinizi selamlayın ve selama saati de ekleyin.',
    'The clipboard': 'Pano',
    "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.":
        'C++ kodunuz bir metin üretir, uygulama da onu sistemin panosuna koyar; oradan her uygulama yapıştırabilir.',
    "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it.":
        "`native.cpp` içindeki `slug`, bir başlığı bir adresin parçasına çevirir. `learn.call('clipboard.writeText', { text })` uygulamadan onu panoya koymasını ister: görmek için istediğiniz yere yapıştırın.",
    "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both.":
        'Adım panoya yazar ama onu hiç okumaz, çünkü panodaki herkesin olabilir. Kendi uygulamanızda pano uzantısı ikisini de yapar.',
    'Make the slug of another title, and paste it.': 'Başka bir başlığı adres parçasına çevirip yapıştırın.',
    'The camera': 'Kamera',
    'A picture from the camera reaches your C++ as bytes, with no copy through text.':
        'Kameradan gelen bir görüntü, metne çevrilip kopyalanmadan C++ kodunuza bayt olarak ulaşır.',
    '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.':
        '`learn.camera()` tek bir görüntü çeker; onun `width`, `height` ve piksel başına dört baytlık `data` değerlerini verir. `writeBuffer`, İşaretçiler ve bellek dersindeki gibi baytları modüle kopyalar; `native.cpp` içindeki `countBright` da onları tek tek dolaşır.',
    'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.':
        'Kendi uygulamanızda kamerayı sayfa okur. Burada adım, her çalıştırmada bir kez önce size sorar ve kodunuza en fazla 640 x 480 boyutunda tek bir görüntü verir.',
    'Count the pixels brighter than 200.': "200'den parlak pikselleri sayın.",
    'A form': 'Form',
    "The system's own form asks for a year, and your C++ writes it in Roman numerals.":
        'Sistemin kendi formu bir yıl sorar, C++ kodunuz da onu Romen rakamlarıyla yazar.',
    "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled.":
        "`learn.call('sheet.present', { title, input })` uygulamadan tek alanlı bir form ister; alanın adını `input` verir. Yazılanı, form iptal edildiyse `null` döndürür.",
    '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.':
        '`native.cpp` içindeki `roman`, yılı sayı olarak alır. Yazamadığı bir sayıda istisna fırlatır; istisna `main.js` dosyasına hata olarak ulaşır.',
    'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.':
        'Kendi uygulamanızda `sheet.present` çağrısını, gereken alanlar, anahtarlar ve düğmelerle sayfa yapar; form açıkken yanıtı denetleyebilir de.',
    'Ask for the year 4000, and catch the error.': '4000 yılını isteyin ve hatayı yakalayın.',
    'A menu': 'Menü',
    "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.":
        'Seçenekleri C++ kodunuz verir, sistemin menüsü gösterir, seçileni de yine C++ kodunuz yanıtlar.',
    "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`.":
        "`planets` bir `std::vector` döndürür, `toArray` onu diziye çevirir. `learn.call('actions.show', { title, items })` uygulamadan diziyi göstermesini ister; seçilen öğeyi ya da `null` döndürür.",
    'In your own app the page calls `actions.show` itself, with an id and a title for each choice.':
        'Kendi uygulamanızda `actions.show` çağrısını, her seçenek için bir kimlik ve bir başlıkla sayfa yapar.',
    'Add the moon, whose gravity is 0.166 of the Earth’s.': "Ay'ı ekleyin: kütle çekimi Dünya'nınkinin 0,166 katıdır.",
    'A rhythm you feel': 'Hissedilen bir ritim',
    'Your C++ turns a word into Morse code, and a phone taps it into your hand.':
        'C++ kodunuz bir sözcüğü Mors alfabesine çevirir, telefon da onu elinize titreşimle vurur.',
    "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last.":
        "`native.cpp` içindeki `morse`, her harfi bir tabloda arar. `learn.call('haptics.impact', { pattern })` nokta için hafif, çizgi için güçlü bir vuruş yapar ve sonuncusuna kadar bekler.",
    "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none.":
        "Kendi uygulamanızda `haptics.impact('light')` çağrısını, bir liste yerine otururken ya da bir seviyeye ulaşıldığında sayfa yapar. Telefonda hissedilir, masaüstünde yoktur.",
    'Play your own name.': 'Kendi adınızı çaldırın.',
};
