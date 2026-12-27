export default {
    slug: 'js/module',
    title: 'Module',
    description: 'The object initNative resolves with: its bound names and its helpers.',
    lede: 'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.',
    blocks: [
        {
            type: 'p',
            text: 'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.',
        },

        { type: 'h2', id: 'helpers', text: 'Helpers' },
        {
            type: 'entries',
            items: [
                { name: '`toArray(vector)`', text: 'Returns a bound `std::vector` as an array. Every runtime.' },
                { name: '`toVector(Vector, array)`', text: 'Returns an array as a bound vector; takes the class or its name. Every runtime.' },
                { name: '`FS`', text: 'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.' },
                { name: '`getFileBytes(path)`', text: 'A file as a `Uint8Array`. Browser and Node.js wasm builds.' },
                { name: '`getFileList(start?)`', text: 'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.' },
                { name: '`getDefaultPath()`', text: "`'/opfs'` or `'/memfs'`, as the options say. Browser only." },
                { name: '`getFinalPath(path)`', text: 'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.' },
                { name: '`getRandomPath(start?)`', text: 'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.' },
                {
                    name: '`autoMountFiles(files, parent?)`',
                    text: 'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).',
                },
            ],
        },

        { type: 'h2', id: 'calls', text: 'Calls' },
        {
            type: 'p',
            text: 'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.',
        },
        {
            type: 'p',
            text: 'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.',
        },
        { type: 'p', text: 'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).' },
        {
            type: 'p',
            text: 'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.',
        },
    ],
};
