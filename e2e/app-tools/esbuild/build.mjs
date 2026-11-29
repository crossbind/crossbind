import fs from 'node:fs';
import * as esbuild from 'esbuild';
import crossbind from 'crossbind';

// The page's HTML beside esbuild's bundle, which esbuild writes none of.
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><title>crossbind app, esbuild</title></head>\n<body><p id="message">loading</p><script type="module" src="./main.js"></script></body>\n</html>\n');
await esbuild.build({ entryPoints: ['src/main.js'], bundle: true, format: 'esm', minify: true, outdir: 'dist', plugins: [crossbind()] });
