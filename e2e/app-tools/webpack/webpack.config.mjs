import crossbind from 'crossbind';

const HTML = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>crossbind app, webpack</title></head><body><p id="message">loading</p><script src="main.js"></script></body></html>';

// The page's HTML beside webpack's bundle, which no plugin of the workspace writes for webpack.
class PageHtml {
    apply(compiler) {
        const { Compilation, sources } = compiler.webpack;
        compiler.hooks.thisCompilation.tap('PageHtml', (compilation) => {
            compilation.hooks.processAssets.tap({ name: 'PageHtml', stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL }, () => {
                compilation.emitAsset('index.html', new sources.RawSource(HTML));
            });
        });
    }
}

export default {
    context: import.meta.dirname,
    entry: { main: './src/main.js' },
    plugins: [crossbind(), new PageHtml()],
};
