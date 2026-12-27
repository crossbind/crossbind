// The guide's "Troubleshooting" page (src/guide/pages/troubleshooting.js) in Russian, keyed by its English.
export default {
    Troubleshooting: 'Устранение неполадок',
    'The errors people actually hit, and the standard fix for each.':
        'Ошибки, с которыми действительно сталкиваются, и стандартное исправление для каждой.',
    'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.':
        'У большинства сбоев есть стандартное исправление, не затрагивающее сгенерированные файлы. Прочитайте ошибку, найдите её уровень (сборка, линковка, биндинг, среда выполнения или хостинг) и примените самое маленькое исправление, которое предлагает этот уровень.',
    'Build errors': 'Ошибки сборки',
    'ENOENT: no such file or directory … /dist/…': 'ENOENT: no such file or directory … /dist/…',
    'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.':
        'Зависимость ещё не собрана. Соберите весь граф (`npm install && npm run build`) или сначала эту зависимость: отфильтрованная сборка одного пакета пропускает его зависимости.',
    'undefined symbol: <name>': 'undefined symbol: <name>',
    '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.':
        '**Не хватает библиотеки.** Ни одна библиотека в `extensions` не предоставляет символ, или её пакет для этой платформы не установлен: добавьте её через `crossbind add`, с `-p` для платформы, которую проект не собирает по умолчанию.',
    '**A symbol clash.** When two libraries export the same name, use an `edits` entry in the recipe to rename one set, or change the libraries selected for that platform.':
        '**Конфликт символов.** Когда две библиотеки экспортируют одно и то же имя, используйте запись `edits` в рецепте, чтобы переименовать символы одной из них, или измените библиотеки, выбранные для этой платформы.',
    'cannot find -l<libname>': 'cannot find -l<libname>',
    'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.':
        'Зависимость собралась, но создала `.a` с другим именем, чем ожидалось. Проверьте `export.libName` в этом пакете и убедитесь, что файл есть в его `dist/.../lib/`.',
    'CPU intrinsics that will not compile': 'Встроенные функции процессора, которые не компилируются',
    'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `edits` entry:':
        'У кода оригинального проекта с `__asm__`, `CPL_CPUID` или `<immintrin.h>` нет аналога в wasm. Закройте его за `#ifdef __wasm__` через запись `edits`:',
    'shared-memory is disallowed … not compiled with atomics':
        'shared-memory is disallowed … not compiled with atomics',
    "A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package's wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.":
        'Многопоточная линковка подтянула архив Rust, собранный без atomics,\u00a0— почти всегда это старый готовый архив пакета Rust. Пересоберите wasm-результат этого пакета (после `rustup toolchain install nightly --component rust-src`) или обновитесь до версии, в готовом архиве `mt` которой они есть.',
    'RuntimeError: index out of bounds during the build': 'RuntimeError: index out of bounds во время сборки',
    "Emscripten itself ran out of memory while linking. Raise it with `linkFlags: ['-sINITIAL_MEMORY=512MB']`.":
        "Самому Emscripten не хватило памяти при линковке. Увеличьте её через `linkFlags: ['-sINITIAL_MEMORY=512MB']`.",
    'configure: error: cannot find … (an autotools library)': 'configure: error: cannot find … (библиотека autotools)',
    "A `configure` build of a package cannot find a dependency's header or library. List the dependency, and pass its folders from `getBuildParams`, as `--with-x=${depPaths.x.header}`. Check that the key is the dependency's short name: with a wrong one CMake and configure fall back to the system's headers without a word.":
        'Сборка пакета через `configure` не может найти заголовочный файл или библиотеку зависимости. Укажите зависимость и передайте её папки из `getBuildParams`, например `--with-x=${depPaths.x.header}`. Проверьте, что ключ\u00a0— это короткое имя зависимости: с неправильным ключом CMake и configure молча переходят на системные заголовочные файлы.',
    'Code signing fails on a build utility (iOS)': 'Подпись кода не проходит для утилиты сборки (iOS)',
    "An upstream project builds and signs a tool of its own, and there is no developer certificate. For iOS targets, return `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` and `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` from the recipe's `getBuildParams`, as libjpeg-turbo's does for its SIMD coverage tool.":
        'Оригинальный проект собирает и подписывает собственный инструмент, а сертификата разработчика нет. Для целей iOS возвращайте `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` и `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` из `getBuildParams` рецепта, как это делает рецепт libjpeg-turbo для своего инструмента покрытия SIMD.',
    'Binding errors': 'Ошибки биндингов',
    'Cannot call … due to unbound types': 'Cannot call … due to unbound types',
    'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/cpp/#rules) have the details:':
        'Функция становится доступной, но её сигнатура называет тип, которого мост не знает, поэтому вызов выбрасывает ошибку. Подробности\u00a0— в [правилах биндингов](/guide/cpp/#rules):',
    'A template instantiation such as `Buffer<int>`: put a plain class over it.':
        'Инстанциация шаблона, например `Buffer<int>`: поставьте над ней обычный класс.',
    '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/cpp/#containers) that bind.':
        '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` или `std::variant`: возвращайте структуру или один из доступных [векторов и словарей](/guide/cpp/#containers).',
    'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.':
        'Вектор экземпляров класса по значению: возвращайте `std::vector<std::shared_ptr<MyClass>>`.',
    '… is not a function': '… is not a function',
    'The name is missing from the object or from the module:': 'Имени нет в объекте или в модуле:',
    'A method of a second base class: a class binds with its first base only.':
        'Метод второго базового класса: класс становится доступным только с первым базовым классом.',
    'A template, or a method inherited from one.': 'Шаблон или метод, унаследованный от шаблона.',
    'A private member or an operator.': 'Приватный член или оператор.',
    'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.':
        'Функция или класс, объявленные только в `.cpp` или в анонимном пространстве имён: публичный интерфейс должен быть в заголовочном файле.',
    'A function of a library header that the app does not import by name: see [what a library header binds](/guide/cpp/#imports).':
        'Функция заголовочного файла библиотеки, которую приложение не импортирует по имени: см. [что даёт заголовочный файл библиотеки](/guide/cpp/#imports).',
    'An overload answers with an argument error': 'Перегрузка отвечает ошибкой аргумента',
    'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.':
        'Перегрузки различаются по числу аргументов, поэтому из двух с одинаковым числом доступна только первая объявленная, а вызов, предназначенный для другой, выбрасывает `TypeError`, например `int takes a number, got "…"`. Сборка называет каждую пропущенную перегрузку: дайте ей другое имя.',
    "BindingError: Cannot register public name '<Name>' twice":
        "BindingError: Cannot register public name '<Name>' twice",
    'Two registrations share one name in JavaScript. Every language registers into one namespace, so a C++ `class Counter` in one header and a Rust `pub struct Counter` in a `.rs` import collide, and the page stops as it starts. Rename one side. The other registration is often not where you expect: search every imported header, `.rs` file and `cargo:` crate for the name in the message.':
        'Две регистрации используют одно имя в JavaScript. Все языки регистрируют имена в одном пространстве имён, поэтому `class Counter` на C++ в одном заголовочном файле и `pub struct Counter` на Rust в импорте `.rs` конфликтуют, и страница останавливается при запуске. Переименуйте одну из сторон. Вторая регистрация часто находится не там, где вы ожидаете: ищите имя из сообщения во всех импортированных заголовочных файлах, файлах `.rs` и крейтах `cargo:`.',
    'SWIG fails to generate a binding': 'SWIG не может сгенерировать биндинг',
    'A `%feature` error or `Unable to find …` means the generated interface does not fit the header: write the `.i` file yourself, as [Custom bindings](/guide/custom-bindings/) shows.':
        'Ошибка `%feature` или `Unable to find …` означает, что сгенерированный интерфейс не подходит к заголовочному файлу: напишите файл `.i` сами, как показано в разделе [Собственные биндинги](/guide/custom-bindings/).',
    'Runtime errors': 'Ошибки во время выполнения',
    'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threads/#coop-coep).':
        'Многопоточная сборка на хостинге, который не отправляет заголовки изоляции. Добавьте COOP/COEP; см. [Потоки и worker](/guide/threads/#coop-coep).',
    'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.':
        'Монтирование `/opfs/...` в потоке страницы. Используйте `initNative({ useWorker: true })`.',
    'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.':
        'OPFS выключена: по умолчанию в сборках `st` или при `fs: { opfs: false }`. Включите её через `fs: { opfs: true }` или пишите в `/memfs/...`.',
    'The C++ needed the network, a file under `/opfs`, a timer or a promise where it cannot wait: in a property, in `m.FS`, or in C++ that other C++ calls through JavaScript. Move that work into a function or a method that you `await`; see [C++ that waits](/reference/bindings/cpp/#jspi).':
        'C++ понадобились сеть, файл в `/opfs`, таймер или промис там, где он не может ждать: в свойстве, в `m.FS` или в C++, который другой код C++ вызывает через JavaScript. Перенесите эту работу в функцию или метод, который вы вызываете с `await`; см. [C++, который ждёт](/reference/bindings/cpp/#jspi).',
    'They were written under `/memfs/`, which lasts for the session. Write them under `/opfs/<app>/` to keep them, in a worker with OPFS on; see [Files](/guide/files/).':
        'Они были записаны в `/memfs/`, который живёт только в пределах сеанса. Чтобы сохранить их, записывайте в `/opfs/<app>/` в worker с включённой OPFS; см. [Файлы](/guide/files/).',
    'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.':
        'Куча wasm упёрлась в потолок. Увеличьте `-sINITIAL_MEMORY` или `-sMAXIMUM_MEMORY` либо обрабатывайте входные данные потоком, а не держите их целиком. Память по умолчанию растёт, поэтому обычно это значит, что архитектура держит слишком много сразу.',
    'A [binding rule](/guide/cpp/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.':
        'Нарушено [правило биндингов](/guide/cpp/#rules) или вызов произошёл до завершения `initNative()`. Сначала проверьте правила, затем порядок.',
    "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) needs the `await` everywhere.":
        "В режиме worker создание объекта вернуло промис. Пишите `const c = await new X(...)` и задайте `dts: 'promise'`. Модулю, слинкованному с [`-sJSPI`](/reference/bindings/cpp/#jspi), `await` нужен везде.",
    'Calls hang forever with useWorker: true': 'Вызовы зависают навсегда с useWorker: true',
    'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).':
        'Либо worker так и не запустился (проверьте скрипт worker на вкладке Network), либо C++ в нём застрял в цикле (вкладка Sources показывает worker).',
    'Cross-cutting symptoms': 'Общие симптомы',
    '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.':
        '**Потоковая компиляция не удаётся.** `wasm streaming compile failed` означает, что хостинг отдаёт `.wasm` как `application/octet-stream` вместо `application/wasm` или что смешались сборки `mt` и `st`: после переключения очистите и пересоберите.',
    '**The build succeeds but produces nothing.** Check that `platforms` and `output` select a compatible target and that the command line selects it too.':
        '**Сборка проходит успешно, но ничего не создаёт.** Проверьте, что `platforms` и `output` выбирают совместимую цель и что командная строка тоже её выбирает.',
    '**Hot reload ignores a C++ change.** Restart the dev server, then check where `nativeDir` points: the plugins watch exactly those files.':
        '**Горячая перезагрузка игнорирует изменение в C++.** Перезапустите dev-сервер, затем проверьте, куда указывает `nativeDir`: плагины следят именно за этими файлами.',
    'When nothing above matches': 'Если ничего выше не подходит',
    'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.':
        'Проверьте [требования](/guide/quick-start/#prerequisites): большинство странных сбоев сборки\u00a0— это отсутствующий инструмент.',
    'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.':
        'Перезапустите команду `crossbind` с `DEBUG=1`: сбой выведет полную ошибку, стек и цепочку причин, которая обычно называет неудачный шаг.',
    'Reduce to the smallest reproducer: a fresh project with only the failing dependency.':
        'Сведите проблему к минимальному воспроизведению: новый проект только с проблемной зависимостью.',
    'Search the error text in the source - error messages are unique enough to find where they are thrown.':
        'Поищите текст ошибки в исходниках: сообщения об ошибках достаточно уникальны, чтобы найти место, где они выбрасываются.',
    'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.':
        'Создайте issue, если ошибка исходит от самого тулчейна, а не от вашей конфигурации или библиотеки оригинального проекта.',
};
