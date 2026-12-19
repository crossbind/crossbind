export default {
    slug: 'native-functions',
    title: 'Native functions and events',
    description: 'Call what an app\'s host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.',
    lede: 'An app\'s page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.',
    blocks: [
        { type: 'h2', id: 'call', text: 'Call the host' },
        {
            type: 'p',
            text: 'Import the host\'s functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app\'s own folders:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `import { app, dialog, shell } from '@crossbind/extension-app/page';

const file = await dialog.save({ defaultName: 'report.csv', filters: [{ name: 'CSV', extensions: ['csv'] }] });
if (file) await Native.exportReport(file);
const { data, cache, logs } = await app.paths();`,
        },
        {
            type: 'p',
            text: 'Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app\'s build finds, with `CROSSBIND_APP` defined:',
        },
        {
            type: 'code',
            file: 'src/native/notes.cpp',
            code: `#ifdef CROSSBIND_APP
#include <crossbind/app.h>

std::string databasePath() { return crossbind::app::paths().data + "/notes.sqlite"; }
#endif`,
        },
        {
            type: 'p',
            text: 'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `const choice = await dialog.message({
    message: 'Save changes to report.csv?',
    detail: "Your changes are lost if you don't save them.",
    kind: 'warning',
    buttons: ['Save', "Don't Save", 'Cancel'],
});
if (choice === 0) await Native.saveReport();`,
        },
        {
            type: 'p',
            text: 'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).',
        },

        { type: 'h2', id: 'extensions', text: 'More functions from extensions' },
        {
            type: 'p',
            text: 'An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app\'s host builds their native code in. `crossbind add <package>` installs one and lists it:',
        },
        { type: 'code', file: 'shell', code: 'npx crossbind add @crossbind/extension-clipboard' },
        {
            type: 'p',
            text: '[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard\'s text on every platform. An extension\'s package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke(\'clipboard.readText\')`, and the page imports the package\'s own functions:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: "import { readText, writeText } from '@crossbind/extension-clipboard';\n\nawait writeText('Copied from the app');\nconst text = await readText();",
        },
        { type: 'p', text: 'Writing one: [Writing an extension](/guide/writing-an-extension/).' },

        { type: 'h2', id: 'callbacks', text: 'Progress through a callback' },
        {
            type: 'p',
            text: 'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: 'await Native.exportReport(file, (done) => { progress.value = done; });',
        },
        {
            type: 'p',
            text: 'Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module\'s thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).',
        },

        { type: 'h2', id: 'events', text: 'Events from C++' },
        {
            type: 'p',
            text: 'An event the app\'s C++ emits reaches every page\'s listeners of its name, with the value its JSON text holds. Any thread may emit one:',
        },
        {
            type: 'code',
            file: 'src/native/export.cpp',
            code: 'crossbind::app::emitEvent("progress", "{\\"done\\":0.5}");',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `import { events } from '@crossbind/extension-app/page';

const stop = events.on('progress', ({ done }) => { progress.value = done; });`,
        },
        { type: 'p', text: '`events.on` returns at once the function that stops it.' },
        { type: 'h3', id: 'held', text: 'Events a page must not miss' },
        {
            type: 'p',
            text: 'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:',
        },
        {
            type: 'code',
            file: 'src/native/notify.cpp',
            code: 'crossbind::app::holdEvent("tapped", "{\\"id\\":7}");',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `const stop = events.on('tapped', open);
for (const tap of await events.held('tapped')) open(tap);`,
        },
        {
            type: 'p',
            text: 'Each held event reaches one page once. How long the host keeps them, and which page each of the host\'s own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).',
        },
    ],
};
