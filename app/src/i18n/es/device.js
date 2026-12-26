// Learn's steps that use the device (app/src/device.js) in Spanish, keyed by its English.
export default {
    'This device': 'Este dispositivo',
    'A dialog': 'Un diálogo',
    "Your C++ writes the words, and the app shows them in a dialog of the system's.":
        'Tu C++ escribe las palabras y la app las muestra en un diálogo del sistema.',
    "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes.":
        "`greeting`, en `native.cpp`, elige las palabras según la hora. `learn.call('dialog.message', { message })` pide a la app que las muestre y espera hasta que el diálogo se cierra.",
    'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.':
        'En tu propia app, es la página la que llama a `dialog.message`. Aquí el paso te pregunta antes, una vez por ejecución, y la app muestra el mensaje y nada más de lo que le pases.',
    'Greet yourself, and add the hour to the greeting.': 'Salúdate y añade la hora al saludo.',
    'The clipboard': 'El portapapeles',
    "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.":
        'Tu C++ crea un texto y la app lo pone en el portapapeles del sistema, desde donde cualquier app puede pegarlo.',
    "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it.":
        "`slug`, en `native.cpp`, convierte un título en parte de una dirección. `learn.call('clipboard.writeText', { text })` pide a la app que lo ponga en el portapapeles: pégalo donde quieras para verlo.",
    "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both.":
        'El paso escribe en el portapapeles y nunca lo lee, porque lo que contiene puede ser de cualquiera. En tu propia app, la extensión clipboard hace ambas cosas.',
    'Make the slug of another title, and paste it.': 'Crea el slug de otro título y pégalo.',
    'The camera': 'La cámara',
    'A picture from the camera reaches your C++ as bytes, with no copy through text.':
        'Una imagen de la cámara llega a tu C++ como bytes, sin copiarse a través de texto.',
    '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.':
        '`learn.camera()` toma una imagen y da su `width`, su `height` y su `data`, cuatro bytes por píxel. `writeBuffer` copia los bytes en el módulo, como en Punteros y memoria, y `countBright`, en `native.cpp`, los recorre.',
    'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.':
        'En tu propia app, la página lee la cámara directamente. Aquí el paso te pregunta antes, una vez por ejecución, y entrega a tu código una sola imagen, de 640 por 480 como máximo.',
    'Count the pixels brighter than 200.': 'Cuenta los píxeles más brillantes que 200.',
    'A form': 'Un formulario',
    "The system's own form asks for a year, and your C++ writes it in Roman numerals.":
        'El formulario del propio sistema pide un año y tu C++ lo escribe en números romanos.',
    "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled.":
        "`learn.call('sheet.present', { title, input })` pide a la app un formulario con un campo, al que `input` da nombre. Devuelve lo que se escribió, o `null` si se canceló el formulario.",
    '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.':
        '`roman`, en `native.cpp`, recibe el año como número. Uno que no puede escribir lanza una excepción, que llega a `main.js` como un error.',
    'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.':
        'En tu propia app, es la página la que llama a `sheet.present`, con los campos, interruptores y botones que necesita, y puede comprobar una respuesta mientras el formulario sigue abierto.',
    'Ask for the year 4000, and catch the error.': 'Pide el año 4000 y captura el error.',
    'A menu': 'Un menú',
    "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.":
        'Tu C++ da las opciones, el menú del sistema las muestra y tu C++ responde a la elegida.',
    "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`.":
        "`planets` devuelve un `std::vector`, que `toArray` convierte en un array. `learn.call('actions.show', { title, items })` pide a la app que lo muestre y da el elemento elegido, o `null`.",
    'In your own app the page calls `actions.show` itself, with an id and a title for each choice.':
        'En tu propia app, es la página la que llama a `actions.show`, con un id y un título para cada opción.',
    'Add the moon, whose gravity is 0.166 of the Earth’s.':
        'Añade la Luna, cuya gravedad es 0,166 veces la de la Tierra.',
    'A rhythm you feel': 'Un ritmo que se siente',
    'Your C++ turns a word into Morse code, and a phone taps it into your hand.':
        'Tu C++ convierte una palabra en código morse y un teléfono te la marca en la mano.',
    "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last.":
        "`morse`, en `native.cpp`, busca cada letra en una tabla. `learn.call('haptics.impact', { pattern })` da un toque ligero por cada punto y uno fuerte por cada raya, y espera hasta el último.",
    "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none.":
        "En tu propia app, es la página la que llama a `haptics.impact('light')`, cuando una lista encaja en su sitio o se alcanza un nivel. En un teléfono se siente; un ordenador no lo tiene.",
    'Play your own name.': 'Reproduce tu propio nombre.',
};
