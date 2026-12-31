import { after } from 'node:test';
import preact from '@preact/preset-vite';
import { parseHTML } from 'linkedom';
import { createServer } from 'vite';

// The page's own modules, as Vite makes them, over a document without a browser.
const { document, window } = parseHTML('<main class="view"></main>');
Object.assign(globalThis, {
    document, window, matchMedia: () => ({ matches: false, addEventListener() {} }), ResizeObserver: class { observe() {} disconnect() {} },
});
const vite = await createServer({
    root: new URL('..', import.meta.url).pathname,
    configFile: false,
    logLevel: 'error',
    appType: 'custom',
    plugins: [preact()],
    resolve: { dedupe: ['preact'] },
    server: { middlewareMode: true, ws: false, watch: null },
    ssr: { noExternal: true },
    define: { __APP_VERSION__: '"1.0.0"', __CROSSBIND_VERSION__: '"1.0.0"', __APP_E2E__: 'false', __APP_XR__: 'false', __APP_HYBRID_E2E__: 'false', __APP_PROJECTS__: 'true', __APP_GODOT__: 'false' },
});
after(() => vite.close());

export const load = (id) => vite.ssrLoadModule(id);
export const view = document.querySelector('.view');
