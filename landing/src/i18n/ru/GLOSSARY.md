# Russian glossary

How the site speaks Russian. Every Russian string follows it, and a new term is added here before a page uses it.

## Voice

Sources opened for these decisions, 4 Dec 2026: Microsoft's Russian localization style guide (aka.ms/russian-styleguide,
57 pages), the Microsoft Terminology Collection's Russian file (RUSSIAN.tbx), ru.react.dev's translation guide
(TRANSLATION.md, with its glossary) and MDN's Russian pages (developer.mozilla.org/ru: the Web Workers guide, the
glossary's Колбэк-функция, the Playground).

- Russian, with the locale `ru` (Node 25.8, ICU 78.2): a no-break space (U+00A0) between thousands and a decimal comma,
  1 234 and 12 345,6, 65 % with a no-break space, and "30 ноября 2026 г.", as `Intl` writes a date.
- The reader is вы, always in lower case, as ru.react.dev's guide ("Вы и его производные пишите с маленькой буквы") and
  Microsoft's guide write it for a reader the text does not know: "С расширениями вы можете подключать сторонние
  инструменты." An instruction is the imperative of вы: "Добавьте C++ и Rust, если нужно."
- A button, a link, a menu item and a demo's title are the infinitive, as Microsoft labels its controls (Изменить,
  Восстановить) and ru.react.dev its links ("Посмотреть на CodePen"): Запустить, Копировать, Закрыть, Сбросить, Войти,
  Выйти, Начать, Попробовать, "Читать руководство". A state is a word, not a sentence: "Скопировано", "Выполняется…",
  "Загрузка…". Prose names a control in « », as Microsoft's guide does ("Нажмите кнопку «Изменить»"): "Нажмите
  «Запустить» ещё раз."
- Capitals as Russian writes them, as Microsoft's guide (4.1.3) and ru.react.dev's ("Компоненты и пропсы", not
  "Компоненты и Пропсы") ask: a heading, a page's title, a button and a menu item capitalize their first word and proper
  names alone ("Быстрый старт", "Потоки и worker", "Читать руководство").
- People are named without gender where a natural wording exists, as Microsoft's guide (3.1) asks: "те, кто тестирует
  приложение", "участники проекта"; elsewhere the generic masculine (разработчик, пользователь), never a feminine form
  beside it, a slash or a parenthesis. No pronoun stands for a person (он, она): the sentence names the role again or
  speaks to вы.
- The letter ё is always written, as ru.react.dev's guide asks ("Всегда используйте букву ё") and MDN's Russian pages
  write it: всё, ещё, её, приведённый, переведён. Chosen by the maintainer on 4 Dec 2026 over Microsoft's е, so все
  (everyone) and всё (everything) never read alike.
- Code is never translated, its comments and strings included. Commands, file names, package names, API names and config
  keys stay as they are, and so does the hero's terminal. A product's own label stays as the product shows it in
  English, in « », a path's steps joined by ›: «Settings» › «Accounts» › «Manage Certificates». An operating system's
  own places, which Windows and macOS show in Russian, take those names: меню «Пуск», «Параметры», «Системные
  настройки», папка «Программы».
- English terms follow ru.react.dev's glossary, then MDN's Russian pages, chosen by the maintainer on 4 Dec 2026 over
  the Microsoft Terminology Collection: хук, колбэк, бандлер, фреймворк, нативный, кеш, продакшен, промис. Microsoft
  decides a term the two lack (сборка, установщик, рукопожатие), each for its own sense alone: its обработчик is a
  handler, not a hook. Where developers write a term in Latin letters, it stays so: worker, as MDN's Web Workers guide
  keeps it, issue, as GitHub names it. On a page's first use, a Russian term the reader may know only in English takes
  it in parentheses: "изолированная среда (sandbox)". The parentheses go in the first body sentence that uses it, never
  in a heading, a table cell or the page's description.
- A Latin word takes no Russian ending and no apostrophe (never "worker'а", "Rust'а"): the sentence puts a noun before
  it that takes the case, "в потоке worker", "у библиотеки zlib", "на языке Rust", "в режиме worker", or keeps it where
  no ending is needed. A name, inline code and a placeholder take none either: "библиотека {name}", "функция
  `initNative`", "файл `crossbind.config.js`", never "{name}а". A compound with a Latin name takes a hyphen, as Russian
  writes it: C++-библиотека, npm-пакет, React-приложение, Wasm-модуль, HTTP-заголовок.
- A sentence with release data in it (a version, a count, the npm tag, a row only a published package brings) is a
  template in the page's source, `fill('…', values)`, and the catalog keys the template: translate the template, keep
  every placeholder, and translate the sentence a stable release shows as well as the beta one.
- A count the page does not mark takes a wording in which no word agrees with it: "Готовые библиотеки: {count}", "Все
  библиотеки ({count}) →", "Максимум файлов в проекте: {count}."
- A count's noun takes the form CLDR's rule for `ru` gives its number, each with its number: 1 файл, 2 файла, 5 файлов
  and 1,5 файла (one: 1, 21, 101; few: 2–4, 22–24; many: 0, 5–20, 25; other: a fraction). The catalog holds the four
  forms under the English plural (`PLURAL_FORMS` in src/i18n/index.js), and 0 takes many: "0 файлов". An adjective
  beside the noun takes the form too: "1 готовая библиотека", "3 готовые библиотеки", "16 готовых библиотек".
- Numbers and units: the `ru` locale's (1 234, 12 345,6, 65 %). A version keeps its points (2.0.0-beta.85), and a year,
  a port or an EPSG code is not grouped. A size or a time keeps the Latin units the demos' code prints, after a space,
  so a catalog's sentence and a result beside it agree: "19,6 KB", "1,2 s", "12 ms". A coordinate pair is "{x}; {y}", as
  each number takes a decimal comma. A size in pixels is written as the English writes it: 1024 × 768, 4032×3024.
- Punctuation and quotation marks are Russian's: « » with „ “ inside them; an em dash with a no-break space before it
  and a space after it, where the sentence's grammar asks for one ("Файл — это…"), as Microsoft's guide (Dashes and
  hyphens) has it, and a range keeps the en dash, unspaced (2024–2026); no comma before the и or или that closes a list
  ("Web, Android и iOS"). Where the code joins what it shows, Russian writes as English does: ", " between a list's
  items and a description's parts, "; " where English puts a semicolon, ": " between a label and its value, ". " after a
  sentence and a space between words (`separatorsOf` in src/i18n/index.js).
- The headline reads "Кроссплатформенный набор\nинструментов для JavaScript".
- The three claims are "Ваш стек", "C++ и Rust без обвязки" and "Публикация в магазинах".
- The home page's source and target cards are tight: "Headers in src/native" is "Файлы .h в src/native" and "Native
  executables" "Нативные программы", there and in the guide's heading, as "Заголовочные файлы в src/native" and
  "Нативные исполняемые файлы" ran 34 px and 9 px past their cards at 1280 px.
- A comparison's title keeps "crossbind vs <tool>", as developers write and search it, and a reason to pick a tool is a
  whole sentence to вы: "Вы хотите писать ядро приложения на Rust."
- Upper case through the page's language (`toLocaleUpperCase('ru')`): an English label in capitals is in Russian
  capitals, ё included (ЕЩЁ).
- Place names in sample data take their Russian names: Пекин, Токио, Мумбаи, Нью-Йорк.
- Privacy, Terms and License are translated for information, the English being binding, which each page says: "Этот
  перевод приведён для информации; юридическую силу имеет текст на английском языке."

## Terms

Every term Turkish decided, and the ones the Russian pages added.

| English | Russian |
|---|---|
| accelerator (a menu item's) | сочетание клавиш |
| access key (a storage's) | ключ доступа |
| accessor (a binding's) | метод доступа: "методы доступа" |
| action sheet (Apple) | action sheet, as Apple names it |
| activity (Android) | activity (ж.), as Android names it; a trampoline activity: промежуточная activity |
| addon (Node-API) | аддон: "нативный аддон Node-API" |
| agent (coding) | агент; ИИ-агент where agent alone could read as a person |
| ambient module (TypeScript) | окружающий модуль |
| amplification (XML entities) | усиление: "предел усиления" |
| app | приложение |
| app (a platform's: "an iOS app") | приложение для iOS, приложение для Android, never "приложение iOS": "расширения приложений для iOS" |
| App Review, TestFlight | as Apple names them: "после App Review", "через TestFlight" |
| Apple Account | Аккаунт Apple, as Apple names it in Russian |
| area of use (a CRS's) | область применения |
| as is (a license's) | «как есть» |
| asset catalog (Xcode) | каталог ресурсов |
| attack names (billion laughs, quadratic blowup) | as written: "атака billion laughs" |
| attribute (Rust; a GIS feature's; XML) | атрибут |
| Back (Android's) | «Назад», as Android labels it in Russian |
| balloon (a Windows tray icon's) | всплывающая подсказка: "всплывающая подсказка значка в трее" |
| band (a raster's) | канал: "канал растра" |
| bind, bound (a C++ or Rust name) | сделать доступным в JavaScript; доступный в JavaScript. привязать stays for link and mount |
| binding | биндинг (м.), биндинги: "сгенерированные биндинги"; Microsoft's привязка names the act of linking |
| blob | Blob, as MDN writes it |
| bootstrapper (Windows) | начальный загрузчик |
| bridge (generated) | мост: "сгенерированный мост" |
| browser engine, web engine | браузерный движок, веб-движок |
| bucket (R2's) | бакет |
| budget (an error budget) | допустимая погрешность |
| buffer (memory) | буфер |
| build (verb) | собирать, собрать |
| build (noun) | сборка |
| bundle (a bundler's output), bundle id (Apple) | бандл; Bundle ID, as Apple names it |
| bundler | бандлер (ru.react.dev) |
| cache | кеш (ru.react.dev), кешировать |
| callback | колбэк (ru.react.dev, MDN) |
| Changelog | Список изменений |
| certificate, certificate signing request (CSR) | сертификат, запрос на подпись сертификата (CSR) |
| channel (an extension's: `app:part`, opened by the app) | канал (м.): "канал `app:part`" |
| check (one `crossbind doctor` runs); it passes | проверка; пройдена (VS Code, GitHub Docs) |
| checksum | контрольная сумма |
| chroma subsampling | субдискретизация цветности |
| client component (React) | клиентский компонент |
| compile (noun), compiler | компиляция, компилятор |
| config (a tool's) | конфигурация; its file is файл конфигурации |
| conformal, equal-area (projections) | равноугольная, равновеликая |
| conformance suite | набор проверки соответствия |
| console | консоль |
| constructor | конструктор |
| consumer (a project that uses a library) | проект, использующий библиотеку |
| container | контейнер |
| contour lines | изолинии |
| contribution (to a channel) | вклад (м.), вклады |
| copyright notice, permission notice | уведомление об авторских правах, уведомление о разрешении |
| coverage (GEOS, polygons that share borders) | покрытие |
| crate | крейт (м.), крейты |
| data files (assets) | файлы данных |
| declarer (of a package, a crate) | объявивший: "каждый, кто её объявил" |
| decompress | распаковывать |
| descriptor (an extension's) | дескриптор |
| desktop file (Linux's .desktop) | файл .desktop |
| destructor | деструктор |
| dev server | dev-сервер |
| digest (a hash function's output) | дайджест |
| dictionary (compression) | словарь |
| direct mode | прямой режим |
| Docs | Документация |
| edge runtime | edge-среда |
| effect (React) | эффект (ru.react.dev) |
| element (XML) | элемент |
| encoding (text), code page | кодировка, кодовая страница |
| entitlements (Apple) | entitlements, as Apple names them |
| entity (XML) | сущность |
| entry (a package's) | точка входа |
| enum | перечисление (enum) |
| exception | исключение |
| executable | исполняемый файл |
| exit code | код выхода (VS Code) |
| extension | расширение |
| feature (a GIS vector record) | объект |
| feature (Cargo's; a library's) | Cargo's stay in Latin with no ending, as Cargo.toml writes them: "со всеми features", "за выключенной feature"; a library's (crossbind's) is фича: "фича `jpeg2000` у `gdal`" |
| fingerprint (a key's, a certificate's) | отпечаток |
| flag (compiler) | флаг |
| flat ABI (the bindings') | плоский ABI биндингов |
| frame (zstd) | фрейм |
| framework | фреймворк (ru.react.dev) |
| free (a license's: "free under the MIT license") | бесплатно и свободно: "можно бесплатно и свободно использовать по лицензии MIT"; beside open source, бесплатный alone |
| free (a price: a Free plan, a free Personal Team) | бесплатный |
| free (memory) | освобождать |
| free function | свободная функция |
| function-like macro | функциональный макрос |
| garbage collector | сборщик мусора |
| geodesic, rhumb line | ортодромия (геодезическая линия), локсодромия |
| global shortcut | глобальное сочетание клавиш |
| glue code | связующий код |
| graticule | градусная сетка |
| Guide | Руководство |
| handle (a native object's) | дескриптор |
| handler (a parser's callback) | обработчик |
| handshake (TLS) | рукопожатие: "рукопожатие TLS" |
| hash | хеш, хешировать |
| header (a file format's: JPEG, gzip, a blob's) | заголовок: "заголовок JPEG" |
| header (C, C++) | заголовочный файл, always with файл |
| header (HTTP) | HTTP-заголовок; named ones: заголовки COOP/COEP |
| heap (memory) | куча |
| held (an event the host holds) | удерживаемое событие; to hold: удерживать |
| helper (a binding's) | вспомогательная функция |
| hillshade | отмывка рельефа |
| holder (a role's) | держатель; тот, кто держит роль |
| hook | хук (ru.react.dev) |
| idempotent | идемпотентный |
| identifier (Apple's) | идентификатор; the portal's label stays: «Identifiers» |
| identity (an app's, an MSIX package's) | удостоверение, as Microsoft writes it: "удостоверение пакета" |
| image (a container's) | образ |
| host (the app's native side) | хост: "нативный хост" |
| host (a server that serves the site) | сервер, хостинг |
| hot reload | горячая перезагрузка (hot reload) |
| import (verb) | импортировать |
| installer | установщик |
| instantiation (a C++ template's) | инстанциация |
| intent filter (Android) | intent filter, as Android names it |
| issue (GitHub) | issue (ср.), as GitHub names it: "откройте issue" |
| keychain | связка ключей, as macOS names it in Russian |
| launch (an app's) | запуск |
| launcher (a program that starts another) | средство запуска (Microsoft) |
| layer (GIS) | слой |
| legacy provider (OpenSSL) | провайдер legacy |
| lesson, step (the tutorial's) | урок, шаг |
| liability, liable | ответственность, нести ответственность |
| library | библиотека |
| link (native code), linker | линковать, линковка, линкер |
| listing (a store's) | страница в магазине: "страница приложения в Google Play" |
| loader (JavaScript) | загрузчик |
| log (what a program writes) | лог |
| macro | макрос |
| main export (a package's) | основной экспорт |
| main process (a desktop app's) | главный процесс |
| menu bar (macOS) | строка меню |
| metadata | метаданные |
| mixed content | смешанное содержимое |
| mount | монтировать, монтирование (ru.react.dev) |
| multithreaded, single-threaded | многопоточный, однопоточный |
| mutex | мьютекс (m) |
| namespace (XML) | пространство имён |
| native | нативный (ru.react.dev) |
| native view | нативный компонент |
| notarize (Apple) | нотаризация, пройти нотаризацию |
| notices (the license texts an app carries) | уведомления о лицензиях |
| notification area (Windows) | область уведомлений |
| notification service (iOS) | служба уведомлений |
| optional (`std::optional`) | `std::optional`, as written |
| origin (a page's) | источник: "источник, который обслуживает расширение" |
| out-parameter | выходной параметр |
| output (a run's) | вывод |
| overlay (GEOS: intersection, union, difference) | наложение (overlay) |
| overload | перегрузка |
| override (`overrides`) | переопределение: "не требуют переопределения" |
| overview (a raster's) | обзорный уровень |
| package | пакет |
| packager (an extension's: it makes a form, as a `.dmg` or an MSIX package, from an output) | упаковщик (м.) |
| page thread | поток страницы |
| page update, update of the page | обновление страницы |
| panic (Rust) | паника |
| parse, parser | разбирать, разбор; парсер |
| part (an app's, `app:part`) | часть (ж.): "нативная часть приложения" |
| passcode (iOS) | код-пароль, as iOS names it in Russian |
| plain Rust | обычный Rust |
| platform tags (a function's) | (все платформы), (десктоп) |
| playground | песочница, chosen by the maintainer on 4 Dec 2026 (ru.react.dev's онлайн-песочница): the page's name and the navbar's label «Песочница», "в песочнице" in a sentence; its address stays /ru/playground/. The sandbox is изолированная среда |
| playbook (docs/playbooks) | плейбук |
| plugin | плагин |
| pointer | указатель |
| port (a crossbind port) | Not used since ADR-0021 (8 Dec 2026): библиотека, библиотеки; «библиотеки crossbind» where it must be told from another's. The guide page "Prebuilt libraries" is «Готовые библиотеки». |
| post-quantum | постквантовый |
| prebuilt | готовый: "готовые библиотеки"; предсобранный where the build is the point; a library's prebuilt, as a noun: готовая сборка |
| predictor (compression) | предиктор |
| prerelease | предварительная версия |
| privacy manifest (Apple) | манифест конфиденциальности |
| private key, public key | закрытый ключ, открытый ключ |
| probe extension | расширение-проба |
| production | продакшен (ru.react.dev): "сборка для продакшена" |
| progressive, baseline (JPEG) | прогрессивный, базовый (baseline) |
| projection, projected CRS | проекция, система координат в проекции |
| promise | промис |
| prompt (the line a reader pastes into their agent) | промпт; the prompt itself speaks to the agent with ты, as a reader writes to their agent |
| provenance (npm) | происхождение: "аттестация происхождения" |
| publish (to an app store) | публиковать, опубликовать |
| public (a package's headers or API) | публичный |
| publisher | публикатор for crossbind's (an extension that publishes); издатель for a certificate's issuer, Windows's publisher and npm's trusted publisher (доверенный издатель) |
| quick action (iOS) | быстрое действие |
| recipe | рецепт |
| registry (npm, crates.io, container images) | реестр: "реестр npm" |
| release (a version) | релиз |
| release (putting one out), GitHub release | выпуск, выпустить; релиз на GitHub |
| release notes (a store's) | заметки о выпуске |
| release train | релизный поезд |
| relief, shaded relief | рельеф, отмывка рельефа |
| relink kit | комплект для перелинковки |
| renderer process (Android's WebView) | процесс отрисовки |
| repository | репозиторий |
| reproject, reprojection | перепроецировать, перепроецирование |
| rollout, staged rollout | развёртывание, поэтапное развёртывание, as Google Play Console writes it |
| round trip (to the worker) | путь туда и обратно |
| runner | раннер (CI) |
| runtime (where code runs: a browser, Node.js) | среда выполнения |
| runtime (the layer, run time) | рантайм; время выполнения |
| Runtime API (the page) | Runtime API |
| sample (the playground's) | пример |
| sandbox | изолированная среда (sandbox), as the playground takes песочница; App Sandbox as Apple names it; APNs' sandbox: тестовая среда APNs (sandbox) |
| SBOM | SBOM (м.), не склоняется |
| screenshot | снимок экрана, never скриншот |
| secret (CI) | секрет |
| second (a run's time) | s, the SI symbol the demos print: "1,2 s" |
| security advisory | бюллетень безопасности |
| self-signed | самоподписанный |
| service account | сервисный аккаунт |
| share extension, share sheet (Apple) | расширение «Поделиться», меню «Поделиться» |
| sheet (Apple's) | лист |
| ship | выпускать; for files a package carries, включать |
| sign in, sign out | войти, выйти |
| sign-in (a way to sign in: GitHub, Apple) | вход: "вход через GitHub" |
| Simulator (Apple's) | iOS Simulator, as Apple names the app: "в iOS Simulator", "iPad в Simulator"; a simulated device: симулятор |
| skill | навык: "навык crossbind" |
| slice (Rust) | срез |
| sliver (a thin gap or overlap) | тонкий зазор или нахлёст (sliver) |
| slot (a pointer's, a module's) | слот |
| snapshot (a preview's web build) | снимок |
| spatial index, spatial filter | пространственный индекс, пространственный фильтр |
| spec (a Nitro Module's) | спецификация: "спецификация TypeScript" |
| specifier (an import's) | путь импорта |
| stack (memory) | стек |
| standalone | автономный |
| start at login | запуск при входе в систему |
| static export (Next.js) | статический экспорт |
| store review | проверка в магазине |
| stream (data) | поток данных; to stream: обрабатывать потоком, потоковый. A thread is поток alone |
| streaming compile (wasm) | потоковая компиляция (streaming compile) |
| string | строка |
| struct (C, C++) | структура |
| sublicense | сублицензировать |
| submission (a store's), certification | отправка, as Partner Center and App Store Connect name it: "первая отправка приложения", "в App Review нет другой отправки"; to submit one is подать: "подаёт её на сертификацию"; the act alone: отправка на проверку. Certification (Microsoft Store): сертификация |
| system tray, status tray | системный трей |
| tarball | tarball |
| target | цель; a platform: целевая платформа |
| template (C++) | шаблон |
| template (create-crossbind) | шаблон |
| tester | тестировщик; "те, кто тестирует приложение" where it reads naturally |
| third-party | сторонний |
| thread, main thread | поток, основной поток (MDN) |
| tiepoint (GeoTIFF) | точка привязки |
| tile (an image's, a map's) | тайл |
| token | токен |
| tool (a project's: Vite, Rsbuild, webpack…) | инструмент: "инструмент проекта" |
| toolchain | тулчейн |
| tooltip | подсказка |
| track (Google Play) | трек, as Google Play Console writes it: трек тестирования, рабочий трек |
| track (GPS, GPX) | трек; a route is маршрут, a waypoint путевая точка |
| transliterate | транслитерировать |
| tray | трей: "значок в трее" |
| Try it (the tutorial's) | Попробовать |
| Tutorial | Учебник |
| union (C) | объединение (union) |
| upload, upload key | загружать, ключ загрузки |
| updater | модуль обновления |
| upstream | оригинальный проект (upstream); "оригинальная библиотека" |
| URL scheme | схема URL, never URL-схема |
| user activity (Handoff) | пользовательская активность |
| variadic | с переменным числом аргументов |
| variant (a library's) | вариант |
| viewshed | зона видимости |
| warning; problem (what a check finds) | предупреждение; проблема (VS Code) |
| warranty | гарантия |
| webview (the system's) | webview (м.): "системный webview" |
| well-formed (XML) | правильно сформированный |
| worker, worker mode | worker (м.), in Latin and with no ending, as MDN's Web Workers guide writes it: "в потоке worker", "режим worker" |
| workflow, job, action (GitHub Actions) | рабочий процесс, задание, действие, as GitHub Docs write them in Russian; a CI workflow: рабочий процесс CI |
| workspace (npm, pnpm) | рабочее пространство |
| workspace root | корень рабочего пространства |

## Release notes

| English | Russian |
|---|---|
| Highlights | Главное |
| Breaking changes | Несовместимые изменения |
| Migration notes | Заметки о переходе |
| Fixes | Исправления |
| Known limitations | Известные ограничения |
| None. / None known. | Нет. / Не выявлены. |
| What is in it, Upgrading (entries before the notes) | Что вошло, Обновление |
