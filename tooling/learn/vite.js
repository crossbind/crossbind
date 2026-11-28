import { readFileSync } from 'node:fs';
import { SANDBOX_URL } from './src/sandbox.js';

// The sandbox page the runner frames at SANDBOX_URL, for the caller's Vite: its dev server answers that address with
// the page, and a build puts it there among the caller's files. The page names its policy in a meta of its own.
const SANDBOX_PAGE = new URL('./src/sandbox.html', import.meta.url);

export function sandboxPage() {
    return {
        name: 'crossbind-sandbox-page',
        configureServer(server) {
            server.middlewares.use((request, response, next) => {
                if (request.url?.split('?')[0] !== SANDBOX_URL) return next();
                response.setHeader('Content-Type', 'text/html');
                response.end(readFileSync(SANDBOX_PAGE));
            });
        },
        generateBundle() {
            this.emitFile({ type: 'asset', fileName: SANDBOX_URL.slice(1), source: readFileSync(SANDBOX_PAGE) });
        },
    };
}
