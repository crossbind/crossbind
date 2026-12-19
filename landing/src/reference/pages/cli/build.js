export default {
    slug: 'cli/build',
    title: 'crossbind build',
    label: 'build',
    description: 'Build the outputs and platforms selected by the command or the project.',
    lede: 'Build the outputs and platforms selected by the command or the project. The [configuration](/reference/config/crossbind-config/) sets the output folder and the project defaults.',
    blocks: [
        { type: 'code', file: 'shell', code: 'crossbind build -o browser,node -p wasm -a wasm32 -t st -b release\ncrossbind build -o app -p macos -- --mode staging' },
        {
            type: 'entries',
            items: [
                { name: '`-p, --platform`', text: 'Choose platforms, separated by commas. `host` selects this machine.' },
                { name: '`-o, --output`', text: 'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.' },
                { name: '`-a, --arch`', text: 'Choose architectures, such as `arm64` or `x64`.' },
                { name: '`-t, --threading`', text: 'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.' },
                { name: '`-b, --build-type`', text: 'Select `debug` or `release`.' },
                { name: '`--stage-package <directory>`', text: 'Save a release in a new directory without uploading. Set `CROSSBIND_BUILD_NUMBER` and choose `-p android` or `-p ios`.' },
                { name: '`--rebuild-deps`', text: 'Build dependencies from source. [Clear these builds](/reference/cli/clean-deps/) to use prebuilt archives again.' },
                { name: '`--bind-imports`', text: 'Include JavaScript imports in a browser build when the page resolves them itself. Node always includes imports.' },
            ],
        },
        { type: 'p', text: 'For an output with a page, put the bundler’s arguments after `--`. The bundler builds the page first. The output then assembles the application.' },
    ],
};
