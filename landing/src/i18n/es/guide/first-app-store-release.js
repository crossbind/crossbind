// The guide's "Your first App Store release" page (src/guide/pages/first-app-store-release.js) in Spanish, keyed by its
// English.
export default {
    'Your first App Store release': 'Tu primera publicación en el App Store',
    'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.':
        'Lleva una app nueva de iOS o macOS desde su primera subida hasta App Review: qué decidir primero, qué envía crossbind, qué respondes tú y qué necesita quien la revisa.',
    'A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.':
        'Una primera publicación tiene pasos que ninguna posterior tiene, y algunos solo puedes darlos tú, en App Store Connect. Esta página los pone en orden. La página [App Store](/guide/app-store/) tiene cada comando, archivo y límite.',
    Step: 'Paso',
    'Who does it': 'Quién lo hace',
    '[Decide what stays](#decide): the app ID and the name':
        '[Decidir lo que se queda](#decide): el ID de la app y el nombre',
    You: 'Tú',
    '[Upload a build](#upload) and create the app in App Store Connect':
        '[Subir una compilación](#upload) y crear la app en App Store Connect',
    'crossbind uploads, you fill in one form': 'crossbind sube, tú rellenas un formulario',
    '[Write the store page](#store-page)': '[Escribir la ficha de la tienda](#store-page)',
    'You write files, crossbind sends them': 'Tú escribes los archivos, crossbind los envía',
    "[Answer App Store Connect's questions](#questions): price, privacy, rights":
        '[Responder a las preguntas de App Store Connect](#questions): precio, privacidad, derechos',
    'You, on its site': 'Tú, en el sitio de Apple',
    '[Prepare App Review](#review): a demo account, notes, a recording':
        '[Preparar App Review](#review): una cuenta de prueba, notas, una grabación',
    '[Try the TestFlight build](#try) as the reviewer will':
        '[Probar la compilación de TestFlight](#try) como lo hará quien la revise',
    'You, on a real device': 'Tú, en un dispositivo real',
    '[Submit](#submit)': '[Enviar a revisión](#submit)',
    'crossbind, when you run the command': 'crossbind, cuando ejecutas el comando',
    'Decide what stays': 'Decidir lo que se queda',
    '**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.':
        '**El ID de la app**, `app({ id })`. App Store Connect lo conserva para siempre. Sign in with Apple y los enlaces que abren tu app también dependen de él, así que decídelo antes de configurarlos. Usa un dominio tuyo, al revés: `com.example.myapp`.',
    '**The name in the store**, at most 30 characters. No other app may have it in the same language.':
        '**El nombre en la tienda**, de 30 caracteres como máximo. Ninguna otra app puede tenerlo en el mismo idioma.',
    '**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.':
        '**El nombre bajo el icono**, `app({ name })`. iOS acorta el que no cabe y puede quitarle el espacio. Míralo en un teléfono.',
    'Then check the app against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Start with these four:':
        'Después compara la app con las [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Empieza por estas cuatro:',
    'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).':
        'La app está terminada: ni demo, ni beta, ni texto de relleno, ni enlaces rotos (2.1, 2.2).',
    'An app that lets people create an account lets them delete it too, inside the app (5.1.1).':
        'Una app que permite crear una cuenta también permite eliminarla, dentro de la propia app (5.1.1).',
    "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).":
        'Una app en la que se inicia sesión con una cuenta de Google o de otra empresa ofrece también un método de inicio de sesión que permite ocultar la dirección de correo, como Sign in with Apple (4.8).',
    'The privacy policy is linked in the app as well as on its store page (5.1.1).':
        'La política de privacidad está enlazada en la app, además de en la ficha de la tienda (5.1.1).',
    'Upload a build and create the app': 'Subir una compilación y crear la app',
    'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:':
        'Sube primero, porque la subida registra el ID de la app en Apple y el formulario de una app nueva solo muestra los registrados:',
    'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.':
        'Ejecútalo en un terminal. Se detiene porque falta la app y abre App Store Connect. Elige **Apps › + › New App**, marca iOS, y macOS si la app también va allí, y elige el ID de tu app como bundle ID. El SKU es un nombre para tus propios registros que nadie más ve: sirve el ID de la app. Después pulsa Intro en el terminal, y la subida continúa sin volver a compilar.',
    'Write the store page': 'Escribir la ficha de la tienda',
    'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.':
        'La ficha es una carpeta de archivos de tu proyecto, `store/app-store` ([sus archivos](/guide/app-store/#listing)). Una primera publicación necesita una descripción, palabras clave, una dirección de soporte, la dirección de la política de privacidad, una categoría, la clasificación por edad, una línea de copyright y capturas de pantalla.',
    "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.":
        '**Capturas de pantalla**: un juego para el iPhone grande (`APP_IPHONE_67`), otro para el iPad de 13 pulgadas (`APP_IPAD_PRO_3GEN_129`) y otro para el Mac (`APP_DESKTOP`). App Store Connect reduce el del iPhone para los más pequeños: sus pestañas muestran las imágenes atenuadas, con 0 of 10, y es normal. Muestra la app en uso.',
    '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.':
        '**Copyright**: el año y la persona o empresa dueña de la app, como `2026 Example Ltd.` Apple añade el signo ©.',
    'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.':
        'Después mira la ficha en App Store Connect. Lo que no te guste, cámbialo en los archivos y vuelve a enviarlos: el siguiente envío sustituye lo que escribas allí. El icono aparece cuando la ficha tiene una compilación asociada, y de eso se encarga la publicación.',
    "Answer App Store Connect's questions": 'Responder a las preguntas de App Store Connect',
    'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:':
        'Apple solo acepta estas respuestas en su sitio. crossbind no puede verlas todas, así que repasa la lista:',
    '**Pricing and Availability**: the price, 0 for a free app, and the countries.':
        '**Pricing and Availability**: el precio, 0 para una app gratuita, y los países.',
    '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.':
        '**App Privacy**: cada tipo de datos que recopilan la app, tu servidor y el código que usas. Después pulsa **Publish**: las respuestas que solo están guardadas no cuentan.',
    "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.":
        '**App Information › Content Rights**: si la app contiene o muestra contenido de otras personas, y que tienes derecho a usarlo.',
    "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.":
        '**Business**: los contratos que Apple te pide aceptar, y si eres comerciante (trader) según la legislación de la Unión Europea. La dirección, el teléfono y el correo de un comerciante aparecen allí en la ficha.',
    "**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).":
        '**App Compliance**: para China continental, si la app genera contenido con IA o necesita una evaluación de seguridad. Una respuesta pendiente retiene la app solo allí ([página de Apple](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).',
    "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.":
        '**App Store Version Release**, en la página de la propia versión: si una versión aprobada sale sola o te espera. Que salga sola significa que nadie vuelve a preguntarte.',
    'Prepare App Review': 'Preparar App Review',
    'A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Everything goes in `store/app-store/review_information/`:':
        'Una persona de Apple abre la app sin más que lo que tú envías. Apple rechaza los envíos a los que les falta algo ([su lista](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Todo va en `store/app-store/review_information/`:',
    '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.':
        '**Tus datos de contacto**, en `private.json`: nombre, teléfono y correo. No subas este archivo a Git.',
    '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.':
        '**Una cuenta de prueba**, también en `private.json`, si en la app se inicia sesión. Tiene que funcionar siempre, en varios dispositivos, hasta que termine la revisión. Un código enviado por correo o SMS nunca llega a quien revisa, así que da a esta única cuenta un código fijo y no guardes en ella nada de valor.',
    '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.':
        '**Algo que ver**: pon contenido de ejemplo en esa cuenta, suficiente para llegar a cada función y a cada permiso que pide la app.',
    '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.':
        '**Notas**, en `notes.txt`: qué es la app, cómo se inicia sesión, dónde se pide cada permiso, qué servicios usa y en qué la has probado.',
    '**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.':
        '**Una grabación de pantalla**, en `attachments/`: un minuto que muestre el uso principal y los permisos, una para iOS y otra para macOS. Apple solo exige un vídeo a las apps que necesitan otro hardware, y grabado con una cámara. En cualquier otra app, una grabación ayuda cuando el uso principal exige algo más que abrirla. Comprueba que no se vean tu ubicación, tus mensajes ni tus notificaciones.',
    '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).':
        '`crossbind store app-store --send` también los envía. Si las apps de iOS y macOS son distintas, da a cada una [sus propias notas y archivos](/reference/app/stores/#store-metadata-files).',
    'Try the TestFlight build': 'Probar la compilación de TestFlight',
    'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:':
        'Quien revisa recibe la misma compilación que tiene TestFlight. Instálala en un dispositivo real, no en un simulador, y sigue tus propias notas línea por línea:',
    'Sign out, then sign in with the demo account.': 'Cierra sesión y luego iníciala con la cuenta de prueba.',
    'Create a new account, and delete it.': 'Crea una cuenta nueva y elimínala.',
    'Allow each permission, then refuse it: the app says what is missing and goes on.':
        'Concede cada permiso y luego deniégalo: la app dice qué falta y sigue funcionando.',
    'Open every link of the store page and of the app.': 'Abre todos los enlaces de la ficha y de la app.',
    'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.':
        'Un fallo que encuentres aquí te cuesta una subida. El mismo fallo cuesta un rechazo si lo encuentra quien revisa.',
    Submit: 'Enviar a revisión',
    'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.':
        'El comando asocia la compilación más reciente de TestFlight, envía la ficha y entrega cada versión a App Review. Apple revisa iOS y macOS por separado, así que una puede salir antes que la otra. No pregunta nada antes: si un agente trabaja para ti, haz que espere tu orden antes de este comando.',
    'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.':
        'Mientras una versión espera o está en revisión, su compilación y sus capturas se quedan como están, igual que el nombre, el subtítulo, la dirección de la política de privacidad, las categorías y la clasificación por edad, que comparten las dos plataformas. Mantén tu servidor en marcha y no toques la cuenta de prueba ni su contenido.',
    "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.":
        'Para retirarla, elige **App Review** en la barra lateral de App Store Connect, luego el envío y luego **Cancel Submission**. Una publicación posterior empieza la revisión de nuevo.',
    "After Apple's answer": 'Después de la respuesta de Apple',
    '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.':
        '**Aprobada**: la versión sale sola, o cuando pulsas **Release This Version**. Cuenta con un día hasta que aparezca en todos los países. Después desactiva el código fijo de la cuenta de prueba y pon el enlace de la tienda en tu sitio.',
    '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.':
        '**Rechazada, y a quien revisó se le pasó algo**: contesta con **Reply to App Review**, en la página App Review. Di dónde hay que tocar o adjunta una grabación. No hace falta una compilación nueva.',
    '**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.':
        '**Rechazada por un texto o una imagen**: cancela el envío, corrige los archivos y ejecuta `crossbind release app-store` otra vez.',
    '**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.':
        '**Rechazada por un fallo de la app**: corrígelo, cancela el envío, sube una compilación nueva, pruébala y publica otra vez. El número de versión puede quedarse igual: cada subida toma el siguiente número de compilación.',
};
