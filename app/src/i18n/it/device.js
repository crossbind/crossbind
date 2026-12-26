// Learn's steps that use the device (app/src/device.js) in Italian, keyed by its English.
export default {
    'This device': 'Questo dispositivo',
    'A dialog': 'Una finestra di dialogo',
    "Your C++ writes the words, and the app shows them in a dialog of the system's.":
        'Il tuo C++ scrive le parole e l’app le mostra in una finestra di dialogo del sistema.',
    "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes.":
        "`greeting` in `native.cpp` sceglie le parole in base all’ora. `learn.call('dialog.message', { message })` chiede all’app di mostrarle e attende che la finestra si chiuda.",
    'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.':
        'Nella tua app è la pagina a chiamare `dialog.message`. Qui il passaggio chiede prima a te, una volta per esecuzione, e l’app mostra il messaggio e nient’altro di ciò che passi.',
    'Greet yourself, and add the hour to the greeting.': 'Saluta te stesso e aggiungi l’ora al saluto.',
    'The clipboard': 'Gli appunti',
    "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.":
        'Il tuo C++ crea un testo e l’app lo mette negli appunti del sistema, da cui ogni app può incollarlo.',
    "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it.":
        "`slug` in `native.cpp` trasforma un titolo in una parte di indirizzo. `learn.call('clipboard.writeText', { text })` chiede all’app di metterlo negli appunti: incollalo dove vuoi per vederlo.",
    "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both.":
        'Il passaggio scrive negli appunti e non li legge mai, perché il contenuto può essere di chiunque. Nella tua app l’estensione clipboard fa entrambe le cose.',
    'Make the slug of another title, and paste it.': 'Crea lo slug di un altro titolo e incollalo.',
    'The camera': 'La fotocamera',
    'A picture from the camera reaches your C++ as bytes, with no copy through text.':
        'Un’immagine della fotocamera arriva al tuo C++ come byte, senza passare per il testo.',
    '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.':
        '`learn.camera()` scatta un’immagine e ne dà `width`, `height` e `data`, quattro byte per pixel. `writeBuffer` copia i byte nel modulo, come in Puntatori e buffer, e `countBright` in `native.cpp` li scorre.',
    'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.':
        'Nella tua app è la pagina a leggere la fotocamera. Qui il passaggio chiede prima a te, una volta per esecuzione, e consegna al tuo codice una sola immagine, al massimo di 640 per 480.',
    'Count the pixels brighter than 200.': 'Conta i pixel più luminosi di 200.',
    'A form': 'Un form',
    "The system's own form asks for a year, and your C++ writes it in Roman numerals.":
        'Il form del sistema chiede un anno e il tuo C++ lo scrive in numeri romani.',
    "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled.":
        "`learn.call('sheet.present', { title, input })` chiede all’app un form con un campo, a cui `input` dà il nome. Restituisce ciò che è stato scritto, oppure `null` se il form è stato annullato.",
    '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.':
        '`roman` in `native.cpp` riceve l’anno come numero. Se non può scriverlo lancia un’eccezione, che arriva a `main.js` come errore.',
    'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.':
        'Nella tua app è la pagina a chiamare `sheet.present`, con i campi, gli interruttori e i pulsanti che le servono, e può controllare una risposta mentre il form è ancora aperto.',
    'Ask for the year 4000, and catch the error.': 'Chiedi l’anno 4000 e intercetta l’errore.',
    'A menu': 'Un menu',
    "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.":
        'Il tuo C++ fornisce le scelte, il menu del sistema le mostra e il tuo C++ risponde a quella selezionata.',
    "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`.":
        "`planets` restituisce uno `std::vector`, che `toArray` trasforma in un array. `learn.call('actions.show', { title, items })` chiede all’app di mostrarlo e dà la voce scelta, oppure `null`.",
    'In your own app the page calls `actions.show` itself, with an id and a title for each choice.':
        'Nella tua app è la pagina a chiamare `actions.show`, con un id e un titolo per ogni scelta.',
    'Add the moon, whose gravity is 0.166 of the Earth’s.':
        'Aggiungi la Luna, la cui gravità è 0,166 volte quella della Terra.',
    'A rhythm you feel': 'Un ritmo da sentire',
    'Your C++ turns a word into Morse code, and a phone taps it into your hand.':
        'Il tuo C++ trasforma una parola in codice Morse e un telefono te la batte sulla mano.',
    "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last.":
        "`morse` in `native.cpp` cerca ogni lettera in una tabella. `learn.call('haptics.impact', { pattern })` riproduce un tocco leggero per un punto e uno forte per una linea, e attende l’ultimo.",
    "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none.":
        "Nella tua app è la pagina a chiamare `haptics.impact('light')`, quando un elenco si aggancia o si raggiunge un livello. Su un telefono si sente, su un computer no.",
    'Play your own name.': 'Riproduci il tuo nome.',
};
