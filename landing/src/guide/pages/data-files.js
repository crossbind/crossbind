export default {
    slug: 'data-files',
    title: 'Data files',
    description: 'Ship the data files a native library needs, and point it at them on every platform.',
    lede: 'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `data`, and they are copied to the right place on every platform, with matching environment variables.',
    blocks: [
        { type: 'h2', id: 'shape', text: 'The shape' },
        {
            type: 'p',
            text: "Use `data` for the files to copy and `env` for the names your native code reads. Both can be functions of the target.",
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `export default {
    output: ['browser', 'node'],
    platforms: ['wasm'],
    data: ({ output }) => ({ 'share/proj': output === 'browser' ? '/usr/share/proj' : 'proj' }),
    env: ({ output }) => ({ PROJ_LIB: output === 'browser' ? '/usr/share/proj' : '_CROSSBIND_DATA_PATH_/proj' }),
};`,
        },

        { type: 'h2', id: 'data', text: 'How data paths resolve' },
        {
            type: 'p',
            text: 'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.',
        },
        {
            type: 'ul',
            items: [
                'A value starting with `/` is an absolute path in the module\'s virtual filesystem, as `/usr/share/proj` in the browser entry.',
                'A value without a leading slash is relative to the platform\'s data folder, which `_CROSSBIND_DATA_PATH_` expands to.',
            ],
        },
        {
            type: 'p',
            text: 'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.',
        },

        { type: 'h2', id: 'env', text: 'Environment variables' },
        {
            type: 'p',
            text: '`env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder.',
        },
        {
            type: 'p',
            text: '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).',
        },

        { type: 'h2', id: 'packages', text: 'Assets that come with a package' },
        {
            type: 'p',
            text: 'A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `data` only for data of your own, or to change where a dependency\'s data goes.',
        },
        {
            type: 'callout',
            tone: 'note',
            title: 'WASI',
            text: 'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.',
        },

        { type: 'h2', id: 'other-specs', text: 'Other target settings' },
        {
            type: 'p',
            text: 'The same entries hold the build settings of each target:',
        },
        {
            type: 'table',
            head: ['Key', 'Effect'],
            rows: [
                ['`compileFlags`', 'extra compiler flags for the sources crossbind compiles itself'],
                ['`linkFlags`', 'extra flags for the linker on the selected targets'],
                ['`env`', 'environment variables for the build and the running module'],
                ['`data`', 'data files to ship, as described above'],
                ['`without`', 'leave out named extensions'],
            ],
        },
        {
            type: 'p',
            text: 'More in [Configuration](/reference/config/crossbind-config/#target-specs).',
        },
    ],
};
