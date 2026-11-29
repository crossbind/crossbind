import resolve from '@rollup/plugin-node-resolve';
import crossbind from 'crossbind';
import pageHold from '../hold.mjs';

const HTML = '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><title>crossbind app, Rollup</title></head>\n<body><p id="message">loading</p><script type="module" src="./main.js"></script></body>\n</html>\n';

// The page's HTML beside Rollup's bundle, which Rollup writes none of.
const page = {
    name: 'page',
    generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'index.html', source: HTML });
    },
};

export default {
    input: 'src/main.js',
    output: { dir: 'dist', format: 'es' },
    plugins: [{ name: 'hold', buildStart: pageHold }, crossbind(), resolve(), page],
};
