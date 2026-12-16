export default {
    slug: 'cli/add',
    title: 'crossbind add',
    label: 'add',
    description: 'Installs an extension and lists it in crossbind.config.js.',
    lede: '`crossbind add` installs an extension\'s package and lists it in `crossbind.config.js`.',
    blocks: [
        {
            type: 'code',
            file: 'shell',
            code: `crossbind add @crossbind/extension-clipboard
crossbind add @crossbind/extension-gdal -p wasm,macos
crossbind add ./crossbind-extension-greeter-0.1.0.tgz`,
        },
        {
            type: 'p',
            text: 'Installs an extension package (a name, `name@version` or a path) with your project\'s package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.',
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`-p, --platform <platform>`',
                    text: 'The platforms to install a library\'s packages for, as `-p wasm,macos`.',
                    default: 'the platforms in `crossbind.config.js`. If you omit `platforms`, pass `-p` to `crossbind add`.',
                },
            ],
        },
    ],
};
