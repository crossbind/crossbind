// The guide's "Your first App Store release" page (src/guide/pages/first-app-store-release.js) in Russian, keyed by its
// English.
export default {
    'Your first App Store release': 'Первый релиз в App Store',
    'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.':
        'Проведите новое приложение для iOS или macOS от первой загрузки до App Review: что решить сначала, что отправляет crossbind, на что вы отвечаете сами и что нужно для проверки.',
    'A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.':
        'В первом релизе есть шаги, которых не будет в следующих, и некоторые из них можете сделать только вы, в App Store Connect. Эта страница расставляет их по порядку. Все команды, файлы и ограничения описаны на странице [App Store](/guide/app-store/).',
    Step: 'Шаг',
    'Who does it': 'Кто выполняет',
    '[Decide what stays](#decide): the app ID and the name':
        '[Решить, что останется навсегда](#decide): идентификатор приложения и название',
    You: 'Вы',
    '[Upload a build](#upload) and create the app in App Store Connect':
        '[Загрузить сборку](#upload) и создать приложение в App Store Connect',
    'crossbind uploads, you fill in one form': 'crossbind загружает, вы заполняете одну форму',
    '[Write the store page](#store-page)': '[Подготовить страницу в магазине](#store-page)',
    'You write files, crossbind sends them': 'Вы пишете файлы, crossbind их отправляет',
    "[Answer App Store Connect's questions](#questions): price, privacy, rights":
        '[Ответить на вопросы App Store Connect](#questions): цена, конфиденциальность, права',
    'You, on its site': 'Вы, на сайте Apple',
    '[Prepare App Review](#review): a demo account, notes, a recording':
        '[Подготовиться к App Review](#review): демонстрационный аккаунт, заметки, запись экрана',
    '[Try the TestFlight build](#try) as the reviewer will':
        '[Попробовать сборку из TestFlight](#try) так, как это сделают при проверке',
    'You, on a real device': 'Вы, на настоящем устройстве',
    '[Submit](#submit)': '[Отправить на проверку](#submit)',
    'crossbind, when you run the command': 'crossbind, когда вы запускаете команду',
    'Decide what stays': 'Решить, что останется навсегда',
    '**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.':
        '**Идентификатор приложения**, `app({ id })`. App Store Connect хранит его навсегда. С ним связаны также Sign in with Apple и ссылки, которые открывают приложение, поэтому определитесь с ним до их настройки. Возьмите свой домен и запишите его в обратном порядке: `com.example.myapp`.',
    '**The name in the store**, at most 30 characters. No other app may have it in the same language.':
        '**Название в магазине**, не длиннее 30 символов. Ни у какого другого приложения не может быть такого же названия на том же языке.',
    '**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.':
        '**Название под значком**, `app({ name })`. iOS сокращает то, что не помещается, и может убрать пробел. Посмотрите, как оно выглядит на телефоне.',
    'Then check the app against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Start with these four:':
        'Затем сверьте приложение с [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Начните с этих четырёх пунктов:',
    'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).':
        'Приложение закончено: это не демо и не бета, в нём нет текста-заглушки и нерабочих ссылок (2.1, 2.2).',
    'An app that lets people create an account lets them delete it too, inside the app (5.1.1).':
        'Если в приложении можно создать аккаунт, в нём же можно его и удалить (5.1.1).',
    "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).":
        'Если в приложение входят через аккаунт Google или другой компании, в нём есть и способ входа, который позволяет скрыть адрес электронной почты, например Sign in with Apple (4.8).',
    'The privacy policy is linked in the app as well as on its store page (5.1.1).':
        'Ссылка на политику конфиденциальности есть не только на странице в магазине, но и в самом приложении (5.1.1).',
    'Upload a build and create the app': 'Загрузить сборку и создать приложение',
    'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:':
        'Начните с загрузки: она регистрирует идентификатор приложения в Apple, а форма нового приложения показывает только зарегистрированные:',
    'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.':
        'Запустите команду в терминале. Она остановится, потому что приложения ещё нет, и откроет App Store Connect. Выберите **Apps › + › New App**, отметьте iOS, а если приложение выйдет и на macOS, то и её, и укажите идентификатор приложения как Bundle ID. SKU — это название для вашего собственного учёта, которое больше никто не видит: подойдёт идентификатор приложения. Затем нажмите Enter в терминале, и загрузка продолжится без повторной сборки.',
    'Write the store page': 'Подготовить страницу в магазине',
    'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.':
        'Страница в магазине — это папка с файлами в вашем проекте, `store/app-store` ([её файлы](/guide/app-store/#listing)). Для первого релиза нужны описание, ключевые слова, адрес поддержки, адрес политики конфиденциальности, категория, возрастной рейтинг, строка об авторских правах и снимки экрана.',
    "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.":
        '**Снимки экрана**: один набор для большого iPhone (`APP_IPHONE_67`), один для 13-дюймового iPad (`APP_IPAD_PRO_3GEN_129`) и один для Mac (`APP_DESKTOP`). Для iPhone меньшего размера App Store Connect уменьшает набор большого: на их вкладках изображения бледные и стоит 0 of 10, и это нормально. Покажите приложение в работе.',
    '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.':
        '**Авторские права**: год и человек или компания, которым принадлежит приложение, например `2026 Example Ltd.` Знак © добавляет Apple.',
    'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.':
        'Затем посмотрите на страницу в App Store Connect. То, что вам не нравится, измените в файлах и отправьте их снова: следующая отправка заменит то, что вы введёте там. Значок появится, когда к странице будет прикреплена сборка, а это делает релиз.',
    "Answer App Store Connect's questions": 'Ответить на вопросы App Store Connect',
    'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:':
        'Эти ответы Apple принимает только на своём сайте. crossbind видит не все из них, поэтому пройдите список сами:',
    '**Pricing and Availability**: the price, 0 for a free app, and the countries.':
        '**Pricing and Availability**: цена, 0 для бесплатного приложения, и страны.',
    '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.':
        '**App Privacy**: каждый вид данных, которые собирают приложение, ваш сервер и используемый код. Затем нажмите **Publish**: ответы, которые только сохранены, не считаются.',
    "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.":
        '**App Information › Content Rights**: есть ли в приложении чужие материалы или показывает ли оно их, и есть ли у вас право их использовать.',
    "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.":
        '**Business**: соглашения, которые Apple просит принять, и являетесь ли вы продавцом (trader) по законам Европейского союза. Адрес, телефон и электронная почта продавца видны там на странице в магазине.',
    "**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).":
        '**App Compliance**: для материкового Китая — создаёт ли приложение материалы с помощью ИИ и нужна ли ему оценка безопасности. Без ответа приложение задержится только там ([страница Apple](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).',
    "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.":
        '**App Store Version Release**, на странице самой версии: выходит ли одобренная версия сама или ждёт вас. Сама — значит, вас больше ни о чём не спросят.',
    'Prepare App Review': 'Подготовиться к App Review',
    'A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Everything goes in `store/app-store/review_information/`:':
        'В Apple приложение открывает человек, у которого есть только то, что вы отправили. Заявку, в которой чего-то не хватает, Apple отклоняет ([её список](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Всё это лежит в `store/app-store/review_information/`:',
    '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.':
        '**Ваши контактные данные**, в `private.json`: имя, телефон и электронная почта. Не добавляйте этот файл в Git.',
    '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.':
        '**Демонстрационный аккаунт**, тоже в `private.json`, если в приложении есть вход. Он должен работать каждый раз, на нескольких устройствах, до конца проверки. Код из письма или SMS до проверяющего не дойдёт, поэтому задайте этому единственному аккаунту постоянный код и не храните в нём ничего ценного.',
    '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.':
        '**Что посмотреть**: добавьте в этот аккаунт примеры материалов, чтобы можно было добраться до каждой функции и каждого разрешения, которое запрашивает приложение.',
    '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.':
        '**Заметки**, в `notes.txt`: что это за приложение, как войти, где запрашивается каждое разрешение, какими сервисами оно пользуется и на чём вы его проверяли.',
    '**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.':
        '**Запись экрана**, в `attachments/`: минута, которая показывает основное применение и разрешения, одна для iOS и одна для macOS. Apple требует видео только для приложений, которым нужно другое оборудование, и снятое на камеру. Для любого другого приложения запись полезна, если для основного применения мало просто открыть его. Проверьте, не видны ли на ней ваше местоположение, сообщения и уведомления.',
    '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).':
        '`crossbind store app-store --send` отправляет и эти файлы. Если приложения для iOS и macOS различаются, дайте каждому [свои заметки и файлы](/reference/app/stores/#store-metadata-files).',
    'Try the TestFlight build': 'Попробовать сборку из TestFlight',
    'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:':
        'На проверку попадает та же сборка, что и в TestFlight. Установите её на настоящее устройство, а не в симулятор, и пройдите по своим заметкам строка за строкой:',
    'Sign out, then sign in with the demo account.': 'Выйдите из аккаунта и войдите с демонстрационным.',
    'Create a new account, and delete it.': 'Создайте новый аккаунт и удалите его.',
    'Allow each permission, then refuse it: the app says what is missing and goes on.':
        'Дайте каждое разрешение, затем откажите в нём: приложение говорит, чего не хватает, и продолжает работать.',
    'Open every link of the store page and of the app.':
        'Откройте каждую ссылку на странице в магазине и в приложении.',
    'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.':
        'Ошибка, найденная здесь, стоит одной загрузки. Та же ошибка, найденная при проверке, стоит отказа.',
    Submit: 'Отправить на проверку',
    'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.':
        'Команда прикрепляет последнюю сборку из TestFlight, отправляет страницу и передаёт каждую версию в App Review. Apple проверяет iOS и macOS отдельно, поэтому одна может выйти раньше другой. Команда ни о чём не спрашивает заранее: если за вас работает агент, велите ему дождаться вашего слова перед этой командой.',
    'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.':
        'Пока версия ждёт проверки или проходит её, сборка и снимки экрана остаются как есть, как и название, подзаголовок, адрес политики конфиденциальности, категории и возрастной рейтинг, общие для обеих платформ. Не выключайте сервер и не трогайте демонстрационный аккаунт и его содержимое.',
    "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.":
        'Чтобы отозвать её, выберите **App Review** на боковой панели App Store Connect, затем заявку, затем **Cancel Submission**. Следующий релиз начнёт проверку заново.',
    "After Apple's answer": 'После ответа Apple',
    '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.':
        '**Одобрено**: версия выходит сама или когда вы нажмёте **Release This Version**. Подождите день, чтобы она появилась во всех странах. Затем отключите постоянный код демонстрационного аккаунта и разместите ссылку на магазин на своём сайте.',
    '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.':
        '**Отклонено, потому что при проверке что-то упустили**: ответьте через **Reply to App Review** на странице App Review. Напишите, куда нажать, или приложите запись экрана. Новая сборка не нужна.',
    '**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.':
        '**Отклонено из-за текста или изображения**: отмените заявку, исправьте файлы и снова запустите `crossbind release app-store`.',
    '**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.':
        '**Отклонено из-за ошибки в приложении**: исправьте её, отмените заявку, загрузите новую сборку, попробуйте её и выпустите снова. Номер версии можно не менять: каждая загрузка получает следующий номер сборки.',
};
