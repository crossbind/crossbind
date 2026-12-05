import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import viteTool from '../../../extensions/vite/src/tool.js';
import vitePlugin from '../../../extensions/vite/src/plugin.js';
import isPreviewSocket from '../../../extensions/vite/src/previewSocket.js';

const TOOL = new URL('../../../extensions/vite/src/tool.js', import.meta.url).href;

let dir;
beforeEach(() => {
    dir = upath.normalize(fs.realpathSync(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-vite-preview-'))));
});
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

// A project whose vite resolves to a package of this name and version.
function projectWithVite(name, version) {
    const vite = upath.join(dir, 'node_modules', 'vite');
    fs.mkdirSync(vite, { recursive: true });
    fs.writeFileSync(upath.join(vite, 'package.json'), JSON.stringify({ name, version, bin: { vite: 'bin/vite.js' } }));
}

describe("a preview on Vite's dev server", () => {
    test('takes Vite 8.1 and later, which it names, and builds into a folder emptied first', () => {
        for (const version of ['8.1.0', '9.0.0-beta.1']) {
            projectWithVite('vite', version);
            const { name, buildArgs } = viteTool.previews({ project: dir });
            expect(name).toBe(`Vite ${version}`);
            expect(buildArgs('/p/.crossbind/build/snapshot')).toEqual(['--outDir', '/p/.crossbind/build/snapshot', '--emptyOutDir']);
        }
    });

    test('stops at an older Vite, or another package vite resolves to, naming its version', () => {
        projectWithVite('vite', '7.3.1');
        expect(() => viteTool.previews({ project: dir })).toThrow('crossbind: crossbind app preview needs Vite 8.1 or later, and this project has 7.3.1: update vite.');
        projectWithVite('vite-plus-core', '0.1.0');
        expect(() => viteTool.previews({ project: dir })).toThrow('this project has vite-plus-core 0.1.0');
    });

    test('stops at a project without vite, saying so', () => {
        // In a child without NODE_PATH, which pnpm's command shims point at its store, where a bare folder finds a vite.
        const { NODE_PATH, ...env } = process.env;
        const code = `import tool from ${JSON.stringify(TOOL)};
try { tool.previews({ project: process.argv[1] }); } catch (error) { console.log(error.message); }`;
        const run = spawnSync(process.execPath, ['--input-type=module', '-e', code, dir], { encoding: 'utf8', env });
        expect(run.stdout.trim()).toBe("crossbind: crossbind app preview runs the project's Vite, which the project does not have: add vite to it.");
    });
});

describe("Vite's socket in a preview", () => {
    const viteToken = 'vite-token-1';
    // Whether a socket opens, by Vite's resolved config: its token, its base and its socket's own options.
    const opens = (url, protocol = 'vite-hmr', { base = '/', ws = {} } = {}) => isPreviewSocket(
        { url, headers: { 'sec-websocket-protocol': protocol } },
        { webSocketToken: viteToken, base, server: { ws } },
    );

    test("opens with Vite's token alone, which only a page through the gate holds", () => {
        expect(opens(`/?token=${viteToken}`)).toBe(true);
        for (const url of ['/', '/?token=', '/?token=vite-token-2']) expect(opens(url), url).toBe(false);
    });

    test("lets Vite's ping through on Vite's own socket path alone, where it closes at once and carries nothing", () => {
        expect(opens('/', 'vite-ping')).toBe(true);
        expect(opens('/app/', 'vite-ping', { base: '/app/' })).toBe(true);
        expect(opens('/hmr', 'vite-ping', { ws: { path: 'hmr' } })).toBe(true);
        for (const [url, options] of [['/other', {}], ['/other?x=/', {}], ['/', { base: '/app/' }], ['/', { ws: { path: 'hmr' } }]]) {
            expect(opens(url, 'vite-ping', options), url).toBe(false);
        }
        expect(opens('/other', 'vite-hmr')).toBe(false);
        expect(opens(`/other?token=${viteToken}`)).toBe(true);
    });

    test('refuses a socket whose target no URL reads', () => {
        expect(opens('http://[/', 'vite-ping')).toBe(false);
    });

    test("guards a preview's server with that rule, over Vite's resolved config", async () => {
        const guard = vi.fn();
        const preview = { moduleId: '/@crossbind/preview', pageApiPath: '/__crossbind/app.js', guard };
        const api = {
            ready: async () => api,
            app: null,
            preview,
            pageApi: () => null,
            dirs: { cache: '/project/.crossbind', build: '/project/.crossbind/build' },
            targets: { release: {}, debug: {} },
            isolationHeaders: {},
        };
        const plugin = vitePlugin(api);
        await plugin.config.call({}, {}, { command: 'build', mode: 'production' });
        const config = {
            logger: { warn: vi.fn() }, webSocketToken: viteToken, base: '/', server: { ws: {} },
        };
        const httpServer = {};
        await plugin.configureServer.handler({ httpServer, config });

        expect(guard).toHaveBeenCalledWith(httpServer, { logger: config.logger, isSocketAllowed: expect.any(Function) });
        const [[, { isSocketAllowed }]] = guard.mock.calls;
        expect(isSocketAllowed({ url: `/?token=${viteToken}`, headers: {} })).toBe(true);
        expect(isSocketAllowed({ url: '/', headers: {} })).toBe(false);
    });
});
