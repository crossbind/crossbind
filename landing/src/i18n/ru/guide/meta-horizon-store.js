// The guide's "Meta Horizon Store" page (src/guide/pages/meta-horizon-store.js) in Russian, keyed by its English.
export default {
    'Meta Horizon Store': 'Meta Horizon Store',
    "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.":
        'Выпустите приложение для Quest в Meta Horizon Store: от подтверждения организации и закрытого тестового канала до проверки Meta.',
    "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.":
        '`crossbind upload meta-horizon-store -p android` собирает APK приложения и помещает его в закрытый тестовый канал Meta Horizon Store. `crossbind release meta-horizon-store -p android` копирует проверенную сборку в собственный канал магазина без новой сборки. Meta проверяет новое приложение, прежде чем оно выйдет для всех.',
    'What it needs': 'Что нужно',
    "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).":
        'Расширение магазина: `crossbind add @crossbind/extension-meta-horizon-store` устанавливает его и добавляет в список. Приложению в окне нужно ещё [`quest()`](/guide/virtual-reality/#quest).',
    "An app in [Meta's dashboard](https://developers.meta.com/vr/manage/). Its App ID is under **Development › API**.":
        'Приложение в [панели Meta](https://developers.meta.com/vr/manage/). Его App ID указан в разделе **Development › API**.',
    "[Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), the program that sends the build.":
        '[Программа `ovr-platform-util` от Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), которая отправляет сборку.',
    'A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) alone.':
        '[Ключ выпуска](/guide/google-play/#upload-key). Сохраните его копию вместе с паролем: Meta принимает каждое обновление, только если оно [подписано ключом первой сборки](https://developers.meta.com/vr/resources/publish-mobile-app-signing/).',
    '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:':
        '`ageGroup` говорит, для кого приложение: `TEENS_AND_ADULTS`, `MIXED_AGES` или `CHILDREN`. Если программы нет в `PATH`, укажите, где она находится:',
    '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.':
        '`crossbind store meta-horizon-store` в любой момент выводит, что осталось сделать, вместе с тем, что сейчас есть в каждом канале.',
    'Verifying your organization': 'Подтверждение организации',
    "Meta publishes no app of [an organization it has not verified](https://developers.meta.com/vr/resources/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) then checks your own photo ID:":
        "Meta не публикует приложения [организации, которую не подтвердила](https://developers.meta.com/vr/resources/publish-organization-verification/), поэтому начните с этого. Если у вас нет зарегистрированной компании, ответьте на вопрос панели **No / I'm not sure**. Тогда [подтверждение администратора](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) проверит ваше собственное удостоверение личности с фотографией:",
    'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.':
        'Имя и дата рождения в вашем аккаунте Meta должны совпадать с удостоверением. Сначала исправьте их: дату можно изменить всего четыре раза, с перерывом в неделю.',
    "Have the ID itself at hand, a passport, a driver's license or an identity card, and a phone with a camera.":
        'Держите под рукой само удостоверение\u00a0— паспорт, водительские права или удостоверение личности\u00a0— и телефон с камерой.',
    'The token': 'Токен',
    "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Meta принимает сборки с токеном вашего аккаунта. Создайте его в панели, в разделе **Account › Account settings › Get Oculus platform utility token**. Первая загрузка в терминале запрашивает его, а системная связка ключей хранит; `crossbind config delete META_HORIZON_STORE_TOKEN` удаляет его. Программа Meta принимает токен в командной строке, где другие пользователи компьютера могут увидеть его, пока она работает.',
    'Testing on a headset': 'Проверка на гарнитуре',
    'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.':
        'Тестовый канал, в который загрузка помещает сборку: `alpha`, `beta`, `rc` или ваш собственный.',
    'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:':
        'Текст из `store/meta-horizon-store/release_notes.txt` отправляется вместе со сборкой как примечания к выпуску. Затем:',
    'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.':
        'В панели, в разделе **Release Channels**, пригласите тестировщиков по электронной почте. Пригласите и свой аккаунт и примите приглашение: Meta показывает канал только его участникам, даже если приложение ваше, а выпуск должен видеть его сборки.',
    "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.":
        'Дождитесь, пока Meta проверит сборку. Результаты находятся на странице сборки в панели.',
    'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.':
        'Удалите приложение с гарнитуры, если его установила туда команда `crossbind app open`. У той сборки другой ключ, поэтому сборка из магазина поверх неё не установится. Вместе с ней удалятся и данные приложения.',
    'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.':
        'Установите приложение из магазина с приглашённым аккаунтом и проверьте его целиком, с контроллерами и руками.',
    "The app's page": 'Страница приложения',
    "Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](https://developers.meta.com/vr/resources/asset-guidelines/)):":
        'Meta принимает страницу только в своей панели, в заявке приложения, поэтому crossbind ничего из неё не отправляет. Название может содержать 40 символов, краткое описание\u00a0— 500, полное\u00a0— 1500. Подготовьте эти изображения в формате PNG ([правила Meta](https://developers.meta.com/vr/resources/asset-guidelines/)):',
    'Store image': 'Изображение для магазина',
    Pixels: 'Пиксели',
    'Hero cover': 'Главная обложка (hero)',
    '3000 × 900': '3000 × 900',
    'Landscape cover': 'Горизонтальная обложка',
    '2560 × 1440': '2560 × 1440',
    'Square cover': 'Квадратная обложка',
    '1440 × 1440': '1440 × 1440',
    'Portrait cover': 'Вертикальная обложка',
    '1008 × 1440': '1008 × 1440',
    Icon: 'Значок',
    '512 × 512': '512 × 512',
    'Logo, transparent': 'Логотип, прозрачный',
    'at most 9000 × 1440': 'не больше 9000 × 1440',
    'Five screenshots': 'Пять снимков экрана',
    "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:":
        'На обложках есть название приложения, на расстоянии от краёв. Снимки показывают пять разных сцен приложения как есть, без добавленного текста и рамок. Ещё две части заявки:',
    "**Age rating**: An app that another store has rated can [use the same IARC certificate](https://developers.meta.com/vr/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.":
        '**Возрастной рейтинг**: Приложение, которое уже оценил другой магазин, может [использовать тот же сертификат IARC](https://developers.meta.com/vr/policy/app-policies/), если его содержимое и функции те же. Play Console показывает номер сертификата в разделе **App content › Content rating**. Если сертификата нет, панель открывает бесплатную анкету IARC.',
    "**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).":
        '**Использование данных**: [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/) нужен только приложению, которое получает данные пользователей через Platform SDK от Meta.',
    "Meta's review": 'Проверка Meta',
    '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:':
        '**Submit for Review** остаётся недоступной, пока в канале Production нет сборки. Скопируйте туда ту, что есть у ваших тестировщиков:',
    'For a new app, [nothing goes out yet](https://developers.meta.com/vr/resources/publish-release-channels/). Fill in the rest of the submission first:':
        'Для нового приложения [пока ничего не выходит](https://developers.meta.com/vr/resources/publish-release-channels/). Сначала заполните остальную часть заявки:',
    'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.':
        'Зачем приложению каждое разрешение, которое перечисляет панель, например камера, микрофон или местоположение. Назовите функцию, которая его использует.',
    'Whether the app shows ads.': 'Показывает ли приложение рекламу.',
    'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.':
        'Для приложения со входом\u00a0— тестовый аккаунт, в котором есть что посмотреть. Создайте его только для проверки: проверяющий может его удалить.',
    "A contact address you read: Meta's questions go there.":
        'Контактный адрес, который вы читаете: туда приходят вопросы Meta.',
    'Then press **Submit for Review**, [at least two weeks](https://developers.meta.com/vr/resources/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.':
        'Затем нажмите **Submit for Review**, [не позднее чем за две недели](https://developers.meta.com/vr/resources/publish-submit/) до дня, когда приложение должно выйти. Дату выпуска вы задаёте после того, как Meta одобрит приложение.',
    Updates: 'Обновления',
    'Once Meta has approved the app, `crossbind release meta-horizon-store` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](https://developers.meta.com/vr/resources/publish-phased-releases/) in the dashboard: the command takes no `--rollout`.':
        'Когда Meta одобрит приложение, `crossbind release meta-horizon-store` сразу выпускает самую новую проверенную сборку для всех. Чтобы начать с части пользователей, настройте в панели [поэтапный выпуск](https://developers.meta.com/vr/resources/publish-phased-releases/): команда не принимает `--rollout`.',
    'From CI': 'Из CI',
    "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.":
        'CI ничего не спрашивает, поэтому берёт токен из секрета `CROSSBIND_META_HORIZON_STORE_TOKEN`. Программа Meta должна быть там в `PATH`. Ключ выпуска передаётся так же, как для [Google Play](/guide/google-play/#ci). Свою программу для Linux Meta называет экспериментальной.',
    'The [meta-horizon-store](/extensions/meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'Этот публикатор\u00a0— расширение [meta-horizon-store](/extensions/meta-horizon-store/); ваше расширение с этим именем заменяет его ([Расширения](/guide/using-extensions/#replace)). Полный справочник: [Магазины](/reference/app/stores/).',
};
