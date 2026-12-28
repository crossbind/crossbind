import cpp from '../../../extensions/cpp/index.js';
import rust from '../../../extensions/rust/index.js';
import { localPage } from '../page.mjs';

const offline = localPage({
    name: 'offline',
    root: import.meta.dirname,
    files: ['crossbind.js', 'crossbind.wasm'],
});

// Bind both imports through the page API. The host loads the resulting bundle directly,
// since the browser's per-import startup code expects a document.
offline.integration = {
    wraps: config => config?.offline === true,
    async wrap(api) {
        const directory = api.page.into('web-page');
        await api.ready();
        const { release } = api.targets;
        if (release.arch !== 'wasm32' || release.runtime !== 'st') throw new Error('The offline page needs wasm32/st.');
        await api.prepare(release);
        for (const file of ['echo.h', 'echo.rs']) {
            api.transform(import.meta.dirname + '/src/native/' + file, release);
        }
        await api.link(release);
        api.writeOutputs(release, directory);
        api.page.written(directory);
    },
};

export default {
    platforms: ['wasm'],
    output: 'offline',
    arch: 'wasm32',
    page: [process.execPath, 'build.mjs'],
    extensions: [cpp(), rust(), offline],
};
