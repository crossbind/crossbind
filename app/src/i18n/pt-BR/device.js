// Learn's steps that use the device (app/src/device.js) in Brazilian Portuguese, keyed by its English.
export default {
    'This device': 'Este dispositivo',
    'A dialog': 'Um diálogo',
    "Your C++ writes the words, and the app shows them in a dialog of the system's.":
        'Seu C++ escreve as palavras, e o app as mostra em um diálogo do sistema.',
    "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes.":
        "`greeting` em `native.cpp` escolhe as palavras conforme a hora. `learn.call('dialog.message', { message })` pede ao app que as mostre e espera até o diálogo fechar.",
    'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.':
        'No seu próprio app, é a página que chama `dialog.message`. Aqui o passo pergunta a você antes, uma vez por execução, e o app mostra a mensagem e nada mais do que você passar.',
    'Greet yourself, and add the hour to the greeting.': 'Cumprimente a si mesmo e acrescente a hora ao cumprimento.',
    'The clipboard': 'A área de transferência',
    "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.":
        'Seu C++ cria um texto, e o app o coloca na área de transferência do sistema, de onde qualquer app pode colá-lo.',
    "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it.":
        "`slug` em `native.cpp` transforma um título em parte de um endereço. `learn.call('clipboard.writeText', { text })` pede ao app que o coloque na área de transferência: cole-o em qualquer lugar para vê-lo.",
    "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both.":
        'O passo grava na área de transferência e nunca a lê, pois o que há nela pode ser de qualquer pessoa. No seu próprio app, a extensão clipboard faz as duas coisas.',
    'Make the slug of another title, and paste it.': 'Crie o slug de outro título e cole-o.',
    'The camera': 'A câmera',
    'A picture from the camera reaches your C++ as bytes, with no copy through text.':
        'Uma imagem da câmera chega ao seu C++ como bytes, sem cópia por meio de texto.',
    '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.':
        '`learn.camera()` tira uma imagem e fornece `width`, `height` e `data`, quatro bytes por pixel. `writeBuffer` copia os bytes para o módulo, como em Ponteiros e memória, e `countBright` em `native.cpp` os percorre.',
    'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.':
        'No seu próprio app, é a página que lê a câmera. Aqui o passo pergunta a você antes, uma vez por execução, e entrega ao seu código uma única imagem, de no máximo 640 por 480.',
    'Count the pixels brighter than 200.': 'Conte os pixels mais claros que 200.',
    'A form': 'Um formulário',
    "The system's own form asks for a year, and your C++ writes it in Roman numerals.":
        'O formulário do próprio sistema pede um ano, e seu C++ o escreve em algarismos romanos.',
    "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled.":
        "`learn.call('sheet.present', { title, input })` pede ao app um formulário com um campo, ao qual `input` dá nome. Ele devolve o que foi digitado, ou `null` se o formulário foi cancelado.",
    '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.':
        '`roman` em `native.cpp` recebe o ano como número. Um que ele não consegue escrever lança uma exceção, que chega a `main.js` como erro.',
    'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.':
        'No seu próprio app, é a página que chama `sheet.present`, com os campos, interruptores e botões de que precisa, e pode conferir uma resposta enquanto o formulário ainda está aberto.',
    'Ask for the year 4000, and catch the error.': 'Peça o ano 4000 e capture o erro.',
    'A menu': 'Um menu',
    "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.":
        'Seu C++ dá as opções, o menu do sistema as mostra, e seu C++ responde à que foi escolhida.',
    "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`.":
        "`planets` retorna um `std::vector`, que `toArray` transforma em um array. `learn.call('actions.show', { title, items })` pede ao app que o mostre e fornece o item escolhido, ou `null`.",
    'In your own app the page calls `actions.show` itself, with an id and a title for each choice.':
        'No seu próprio app, é a página que chama `actions.show`, com um id e um título para cada opção.',
    'Add the moon, whose gravity is 0.166 of the Earth’s.':
        'Adicione a Lua, cuja gravidade é 0,166 da gravidade da Terra.',
    'A rhythm you feel': 'Um ritmo que você sente',
    'Your C++ turns a word into Morse code, and a phone taps it into your hand.':
        'Seu C++ transforma uma palavra em código Morse, e um celular a toca na sua mão.',
    "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last.":
        "`morse` em `native.cpp` procura cada letra em uma tabela. `learn.call('haptics.impact', { pattern })` dá um toque leve para um ponto e um forte para um traço, e espera até o último.",
    "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none.":
        "No seu próprio app, é a página que chama `haptics.impact('light')`, quando uma lista se encaixa ou um nível é alcançado. No celular dá para sentir; no computador, não.",
    'Play your own name.': 'Toque o seu próprio nome.',
};
