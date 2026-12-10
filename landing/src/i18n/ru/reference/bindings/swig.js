// The reference's "SWIG directives" page (src/reference/pages/bindings/swig.js) in Russian, keyed by its English.
export default {
    'SWIG directives': 'Директивы SWIG',
    'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.':
        'Как crossbind генерирует интерфейс SWIG для каждого заголовочного файла и подводные камни при его написании вручную.',
    'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.':
        'crossbind генерирует файл интерфейса SWIG `.i` для каждого заголовочного файла. Эта страница описывает, как это происходит и что должен сохранять файл, написанный вручную.',
    'How auto-generation works': 'Как работает автоматическая генерация',
    "For each header in cpp's `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:":
        'Для каждого заголовочного файла в `paths.header` расширения cpp (по умолчанию `paths.native`, а он по умолчанию `src/native`) crossbind генерирует файл `.i` со следующим содержимым:',
    'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.':
        'Заголовочный файл включается как есть, поддержка `shared_ptr` включена, а модуль называется по имени файла. Это подходит почти для любого заголовочного файла.',
    Caveats: 'Оговорки',
    '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.':
        '**Ручной `.i` полностью заменяет автоматическую генерацию.** За `%feature("shared_ptr")` и остальное отвечаете вы. Если забыть о них, возвращаемые `shared_ptr` станут в JS непрозрачными указателями.',
    '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).':
        '**Именно `%include "myheader.h"` сообщает SWIG о ваших символах.** Без него `.i` пуст даже с блоком `%{ #include ... %}` (тот только вставляет код в сгенерированную обёртку, а не в таблицу символов SWIG).',
    '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.':
        '**`.i` входит в кеш сборки.** Измените только его, и следующая сборка заново создаст его мост; заголовочный файл менять не нужно.',
};
