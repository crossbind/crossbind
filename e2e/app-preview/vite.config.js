import { defineConfig } from 'vite';
import crossbind from 'crossbind';

// A plugin before crossbind's, as a project's own mock of an API would be, whose middleware answers a path of its own.
function earlyAnswer() {
    return {
        name: 'e2e-early-answer',
        enforce: 'pre',
        configureServer(server) {
            server.middlewares.use('/__e2e/early', (req, res) => res.end('early'));
        },
    };
}

// What the crossbind app's own run (app/e2e/run.mjs) asks of the page, where it previews this project: the names of the
// app's functions the page calls. Nothing where no run asks.
function appRun() {
    return {
        name: 'e2e-app-run',
        enforce: 'pre',
        configureServer(server) {
            server.middlewares.use('/__e2e/app-run', (req, res) => {
                const asked = process.env.CROSSBIND_E2E_APP_RUN;
                res.statusCode = asked ? 200 : 404;
                res.setHeader('content-type', 'application/json');
                res.end(asked ?? '');
            });
        },
    };
}

// The extension's page module comes from the workspace, which Vite serves as a source of its own unless asked to
// optimize it, as it does a package of node_modules.
export default defineConfig({
    plugins: [earlyAnswer(), appRun(), crossbind()],
    optimizeDeps: { include: ['@crossbind/extension-clipboard/page'] },
});
