import fs from 'node:fs';
import * as esbuild from 'esbuild';
import crossbind from 'crossbind';
import pageHold from '../hold.mjs';

await pageHold();

// The page's HTML beside esbuild's bundle, which esbuild writes none of, in a folder no build tool names.
fs.mkdirSync('www', { recursive: true });
fs.writeFileSync('www/index.html', '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><title>crossbind app, esbuild</title><link rel="stylesheet" href="./style.css"></head>\n<body><p id="message">loading</p><script type="module" src="./main.js"></script></body>\n</html>\n');
// The page's stylesheet, as written, beside it.
fs.copyFileSync('src/style.css', 'www/style.css');
await esbuild.build({ entryPoints: ['src/main.js'], bundle: true, format: 'esm', minify: true, outdir: 'www', plugins: [crossbind()] });
