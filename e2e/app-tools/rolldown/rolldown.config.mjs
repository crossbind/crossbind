import crossbind from 'crossbind';
import pageHold from '../hold.mjs';

const HTML = '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><title>crossbind app, Rolldown</title></head>\n<body><p id="message">loading</p><script type="module" src="./main.js"></script></body>\n</html>\n';

// The page's HTML beside Rolldown's bundle, which Rolldown writes none of.
const page = {
    name: 'page',
    generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'index.html', source: HTML });
    },
};

// A function that gives the options, which `rolldown -c` and crossbind app dev's watch both call. Rolldown resolves the
// page's packages itself.
export default async () => ({
    input: 'src/main.js',
    output: { dir: 'dist', format: 'es' },
    plugins: [{ name: 'hold', buildStart: pageHold }, crossbind(), page],
});
