// The guide's "Your first App Store release" page (src/guide/pages/first-app-store-release.js) in Brazilian Portuguese, keyed by its
// English.
export default {
    'Your first App Store release': 'Sua primeira publicação na App Store',
    'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.':
        'Leve um app novo de iOS ou macOS do primeiro envio até o App Review: o que decidir primeiro, o que o crossbind envia, o que você mesmo responde e do que a revisão precisa.',
    'A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.':
        'Uma primeira publicação tem etapas que nenhuma outra tem, e algumas só você pode fazer, no App Store Connect. Esta página as coloca em ordem. A página [App Store](/guide/app-store/) traz cada comando, arquivo e limite.',
    Step: 'Etapa',
    'Who does it': 'Quem faz',
    '[Decide what stays](#decide): the app ID and the name': '[Decidir o que fica](#decide): o ID do app e o nome',
    You: 'Você',
    '[Upload a build](#upload) and create the app in App Store Connect':
        '[Enviar uma compilação](#upload) e criar o app no App Store Connect',
    'crossbind uploads, you fill in one form': 'O crossbind envia, você preenche um formulário',
    '[Write the store page](#store-page)': '[Escrever a página da loja](#store-page)',
    'You write files, crossbind sends them': 'Você escreve os arquivos, o crossbind envia',
    "[Answer App Store Connect's questions](#questions): price, privacy, rights":
        '[Responder às perguntas do App Store Connect](#questions): preço, privacidade, direitos',
    'You, on its site': 'Você, no site da Apple',
    '[Prepare App Review](#review): a demo account, notes, a recording':
        '[Preparar o App Review](#review): uma conta de demonstração, notas, uma gravação',
    '[Try the TestFlight build](#try) as the reviewer will':
        '[Testar a compilação do TestFlight](#try) como a revisão vai testar',
    'You, on a real device': 'Você, em um dispositivo real',
    '[Submit](#submit)': '[Enviar para revisão](#submit)',
    'crossbind, when you run the command': 'O crossbind, quando você executa o comando',
    'Decide what stays': 'Decidir o que fica',
    '**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.':
        '**O ID do app**, `app({ id })`. O App Store Connect o mantém para sempre. O Sign in with Apple e os links que abrem seu app também dependem dele, então defina-o antes de configurar os dois. Use um domínio seu, ao contrário: `com.example.myapp`.',
    '**The name in the store**, at most 30 characters. No other app may have it in the same language.':
        '**O nome na loja**, com no máximo 30 caracteres. Nenhum outro app pode ter esse nome no mesmo idioma.',
    '**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.':
        '**O nome sob o ícone**, `app({ name })`. O iOS encurta um nome que não cabe e pode tirar o espaço dele. Veja como fica em um celular.',
    'Then check the app against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Start with these four:':
        'Depois compare o app com as [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Comece por estas quatro:',
    'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).':
        'O app está pronto: nada de demo, beta, texto provisório ou link quebrado (2.1, 2.2).',
    'An app that lets people create an account lets them delete it too, inside the app (5.1.1).':
        'Um app que permite criar uma conta também permite excluí-la, dentro do próprio app (5.1.1).',
    "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).":
        'Um app em que se entra com uma conta do Google ou de outra empresa também oferece uma forma de entrar que permite ocultar o endereço de e-mail, como o Sign in with Apple (4.8).',
    'The privacy policy is linked in the app as well as on its store page (5.1.1).':
        'A política de privacidade tem um link no app, além de na página da loja (5.1.1).',
    'Upload a build and create the app': 'Enviar uma compilação e criar o app',
    'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:':
        'Envie primeiro, pois é o envio que registra o ID do app na Apple, e o formulário de um app novo só lista os registrados:',
    'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.':
        'Execute o comando em um terminal. Ele para porque o app não existe e abre o App Store Connect. Escolha **Apps › + › New App**, marque iOS, e macOS se o app também for para lá, e escolha o ID do seu app como bundle ID. O SKU é um nome para os seus próprios registros, que ninguém mais vê: o ID do app serve. Depois pressione Enter no terminal, e o envio continua sem compilar de novo.',
    'Write the store page': 'Escrever a página da loja',
    'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.':
        'A página é uma pasta de arquivos no seu projeto, `store/app-store` ([os arquivos dela](/guide/app-store/#listing)). Uma primeira publicação precisa de uma descrição, palavras-chave, um endereço de suporte, o endereço da política de privacidade, uma categoria, a classificação etária, uma linha de copyright e capturas de tela.',
    "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.":
        '**Capturas de tela**: um conjunto para o iPhone grande (`APP_IPHONE_67`), um para o iPad de 13 polegadas (`APP_IPAD_PRO_3GEN_129`) e um para o Mac (`APP_DESKTOP`). O App Store Connect reduz o do iPhone para os menores: as abas deles mostram as imagens esmaecidas, com 0 of 10, e isso é normal. Mostre o app em uso.',
    '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.':
        '**Copyright**: o ano e a pessoa ou empresa dona do app, como `2026 Example Ltd.` A Apple acrescenta o sinal ©.',
    'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.':
        'Depois veja a página no App Store Connect. O que não agradar, mude nos arquivos e envie de novo: o envio seguinte substitui o que você digita lá. O ícone aparece quando há uma compilação associada, o que a publicação faz.',
    "Answer App Store Connect's questions": 'Responder às perguntas do App Store Connect',
    'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:':
        'A Apple só recebe estas respostas no site dela. O crossbind não consegue ver todas, então percorra a lista:',
    '**Pricing and Availability**: the price, 0 for a free app, and the countries.':
        '**Pricing and Availability**: o preço, 0 para um app gratuito, e os países.',
    '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.':
        '**App Privacy**: cada tipo de dado que o app, o seu servidor e o código que você usa coletam. Depois clique em **Publish**: respostas apenas salvas não contam.',
    "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.":
        '**App Information › Content Rights**: se o app contém ou mostra conteúdo de outras pessoas, e que você pode usá-lo.',
    "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.":
        '**Business**: os contratos que a Apple pede para você aceitar, e se você é comerciante (trader) segundo a lei da União Europeia. O endereço, o telefone e o e-mail de um comerciante aparecem lá na página da loja.',
    "**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).":
        '**App Compliance**: para a China continental, se o app gera conteúdo com IA ou precisa de uma avaliação de segurança. Uma resposta pendente retém o app só lá ([página da Apple](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).',
    "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.":
        '**App Store Version Release**, na página da própria versão: se uma versão aprovada sai sozinha ou espera por você. Sozinha significa que ninguém pergunta de novo.',
    'Prepare App Review': 'Preparar o App Review',
    'A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Everything goes in `store/app-store/review_information/`:':
        'Uma pessoa da Apple abre o app só com o que você envia. A Apple rejeita um envio em que falta alguma coisa ([a lista dela](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Tudo fica em `store/app-store/review_information/`:',
    '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.':
        '**Seus dados de contato**, em `private.json`: nome, telefone e e-mail. Mantenha este arquivo fora do Git.',
    '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.':
        '**Uma conta de demonstração**, também em `private.json`, se o app pede para entrar. Ela precisa funcionar sempre, em vários dispositivos, até a revisão terminar. Um código enviado por e-mail ou SMS nunca chega a quem revisa, então dê um código fixo a esta única conta e não guarde nada de valor nela.',
    '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.':
        '**Algo para ver**: coloque conteúdo de exemplo nessa conta, o bastante para chegar a cada recurso e a cada permissão que o app pede.',
    '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.':
        '**Notas**, em `notes.txt`: o que é o app, como entrar, onde cada permissão é pedida, que serviços ele usa e em que você o testou.',
    '**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.':
        '**Uma gravação de tela**, em `attachments/`: um minuto que mostre o uso principal e as permissões, uma para iOS e outra para macOS. A Apple só exige vídeo de um app que precisa de outro hardware, e filmado com uma câmera. Para qualquer outro app, uma gravação ajuda quando o uso principal exige mais do que abri-lo. Confira se a sua localização, as suas mensagens e as suas notificações não aparecem nela.',
    '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).':
        '`crossbind store app-store --send` também envia estes arquivos. Se os apps de iOS e macOS forem diferentes, dê a cada um [as suas próprias notas e arquivos](/reference/app/stores/#store-metadata-files).',
    'Try the TestFlight build': 'Testar a compilação do TestFlight',
    'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:':
        'A compilação que está no TestFlight é a que será revisada. Instale-a em um dispositivo real, não em um simulador, e siga as suas próprias notas linha por linha:',
    'Sign out, then sign in with the demo account.': 'Saia da conta e entre com a conta de demonstração.',
    'Create a new account, and delete it.': 'Crie uma conta nova e exclua-a.',
    'Allow each permission, then refuse it: the app says what is missing and goes on.':
        'Conceda cada permissão e depois negue: o app diz o que falta e continua.',
    'Open every link of the store page and of the app.': 'Abra cada link da página da loja e do app.',
    'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.':
        'Uma falha encontrada aqui custa um envio. A mesma falha custa uma rejeição se for encontrada na revisão.',
    Submit: 'Enviar para revisão',
    'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.':
        'O comando associa a compilação mais recente do TestFlight, envia a página e entrega cada versão ao App Review. A Apple revisa iOS e macOS separadamente, então uma pode sair antes da outra. Ele não pergunta nada antes: se um agente trabalha para você, faça-o esperar a sua ordem antes deste comando.',
    'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.':
        'Enquanto uma versão espera ou está em revisão, a compilação e as capturas de tela dela ficam como estão, assim como o nome, o subtítulo, o endereço da política de privacidade, as categorias e a classificação etária, que as duas plataformas compartilham. Mantenha o seu servidor no ar e não mexa na conta de demonstração nem no conteúdo dela.',
    "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.":
        'Para retirá-la, escolha **App Review** na barra lateral do App Store Connect, depois o envio e depois **Cancel Submission**. Uma publicação posterior recomeça a revisão.',
    "After Apple's answer": 'Depois da resposta da Apple',
    '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.':
        '**Aprovada**: a versão sai sozinha, ou quando você clica em **Release This Version**. Conte com um dia até ela aparecer em todos os países. Depois desative o código fixo da conta de demonstração e coloque o link da loja no seu site.',
    '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.':
        '**Rejeitada, mas a revisão deixou passar algo**: responda com **Reply to App Review**, na página App Review. Diga onde tocar ou anexe uma gravação. Não é preciso uma compilação nova.',
    '**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.':
        '**Rejeitada por causa de um texto ou de uma imagem**: cancele o envio, corrija os arquivos e execute `crossbind release app-store` de novo.',
    '**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.':
        '**Rejeitada por uma falha do app**: corrija-a, cancele o envio, envie uma compilação nova, teste-a e publique de novo. O número da versão pode continuar igual: cada envio recebe o próximo número de compilação.',
};
