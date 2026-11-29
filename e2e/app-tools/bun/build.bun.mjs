import crossbind from 'crossbind';
import pageHold from '../hold.mjs';

await pageHold();

// The page's HTML beside Bun's bundle, which Bun writes none of here.
await Bun.write('./dist/index.html', '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><title>crossbind app, Bun</title></head>\n<body><p id="message">loading</p><script type="module" src="./main.js"></script></body>\n</html>\n');
const result = await Bun.build({ entrypoints: ['./src/main.js'], outdir: './dist', minify: true, plugins: [crossbind()] });
if (!result.success) {
    console.error(result.logs.join('\n'));
    process.exit(1);
}
