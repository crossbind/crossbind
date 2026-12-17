import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';

const { state, collectLicenseRows } = vi.hoisted(() => ({ state: { config: {}, targets: [] }, collectLicenseRows: vi.fn() }));

vi.mock('../src/actions/licenses.js', async (importOriginal) => ({ ...(await importOriginal()), default: collectLicenseRows }));

const { default: pageLicensesAsset } = await import('../src/actions/pageLicenses.js');

let root;

const write = (file, content) => {
    const full = upath.join(root, file);
    fs.mkdirSync(upath.dirname(full), { recursive: true });
    fs.writeFileSync(full, typeof content === 'string' ? content : JSON.stringify(content));
    return full;
};
// The module of crossbind/licenses that reads the list, which a page that reads its licenses holds, as a tool names it.
const helper = () => {
    write('node_modules/crossbind/package.json', { name: 'crossbind', version: '9.9.9', license: 'MIT' });
    return write('node_modules/crossbind/src/licenses/core.js', 'export async function licensesAt() {}');
};
const listOf = async (files, options = {}) => JSON.parse((await pageLicensesAsset(state.config, files, { platform: 'wasm', ...options })).source);
const others = (list) => list.filter((entry) => entry.name !== 'crossbind');

beforeEach(() => {
    root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-page-licenses-')));
    state.config = { paths: { project: root } };
    write('package.json', { name: 'my-app', version: '1.0.0', private: true });
    collectLicenseRows.mockReset().mockResolvedValue([]);
});

afterEach(() => {
    fs.rmSync(root, { recursive: true, force: true });
});

describe('pageLicensesAsset', () => {
    test('writes nothing for a page that does not read its licenses', async () => {
        const main = write('src/main.js', '');
        write('node_modules/crossbind/src/licenses/index.js', '');

        expect(await pageLicensesAsset(state.config, [main, upath.join(root, 'node_modules/crossbind/src/licenses/index.js')], { platform: 'wasm' })).toBeNull();
        expect(collectLicenseRows).not.toHaveBeenCalled();
    });

    test('lists what the module links and the app carries as crossbind-licenses.json, by the version of the code it holds', async () => {
        collectLicenseRows.mockResolvedValue([
            {
                name: 'libjpeg-turbo',
                version: '2.0.0-beta.72',
                nativeVersion: '3.2.1',
                license: 'IJG AND BSD-3-Clause AND Zlib',
                sourceUrl: 'https://example.org/libjpeg-turbo-3.2.1.tar.gz',
                licenseText: '=== LICENSE.md ===\n\nlibjpeg-turbo license',
            },
            { name: 'hermes', version: '250829098.0.17', nativeVersion: null, license: 'MIT', sourceUrl: null, licenseText: null },
        ]);

        const { fileName, source } = await pageLicensesAsset(state.config, [helper()], { platform: 'ios', hasHost: true });

        expect(fileName).toBe('crossbind-licenses.json');
        expect(collectLicenseRows).toHaveBeenCalledWith(state.config, 'ios', { hasHost: true });
        expect(others(JSON.parse(source))).toEqual([
            { name: 'hermes', version: '250829098.0.17', license: 'MIT', source: null, text: null },
            {
                name: 'libjpeg-turbo',
                version: '3.2.1',
                license: 'IJG AND BSD-3-Clause AND Zlib',
                source: 'https://example.org/libjpeg-turbo-3.2.1.tar.gz',
                text: '=== LICENSE.md ===\n\nlibjpeg-turbo license',
            },
        ]);
    });

    test("lists every npm package whose files the page's output holds once, with the license texts it carries", async () => {
        const runtime = write('node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js', '');
        const shared = write('node_modules/@vue/runtime-dom/dist/shared.js', '');
        write('node_modules/@vue/runtime-dom/package.json', {
            name: '@vue/runtime-dom', version: '3.5.0', license: 'MIT', repository: { type: 'git', url: 'git+https://github.com/vuejs/core.git' },
        });
        write('node_modules/@vue/runtime-dom/LICENSE', 'MIT License of Vue');
        // A package's subfolder can hold a package.json that names no package.
        write('node_modules/@vue/runtime-dom/dist/package.json', { type: 'module' });
        write('node_modules/font-pkg/package.json', { name: 'font-pkg', version: '0.4.1', license: 'MIT AND OFL-1.1', homepage: 'https://example.org/font-pkg' });
        write('node_modules/font-pkg/LICENSE', 'MIT License of the package');
        write('node_modules/font-pkg/LICENSE_FONT', 'SIL Open Font License');
        // A stylesheet's url() brings the font, which no script of the page holds.
        const font = write('node_modules/font-pkg/400Regular/Font_400Regular.ttf', '');

        const list = await listOf([helper(), runtime, shared, font]);

        expect(others(list)).toEqual([
            { name: '@vue/runtime-dom', version: '3.5.0', license: 'MIT', source: 'https://github.com/vuejs/core', text: '=== LICENSE ===\n\nMIT License of Vue' },
            {
                name: 'font-pkg',
                version: '0.4.1',
                license: 'MIT AND OFL-1.1',
                source: 'https://example.org/font-pkg',
                text: '=== LICENSE ===\n\nMIT License of the package\n\n=== LICENSE_FONT ===\n\nSIL Open Font License',
            },
        ]);
    });

    test('reads each file past the query or the fragment a tool gives it', async () => {
        write('node_modules/icons/package.json', { name: 'icons', version: '2.0.0', license: 'ISC' });
        const icon = write('node_modules/icons/svg/close.svg', '');
        write('node_modules/hashed/package.json', { name: 'hashed', version: '1.0.0', license: 'MIT' });
        const hashed = write('node_modules/hashed/index.js', '');
        write('node_modules/#scoped-dir/package.json', { name: 'in-a-hash-folder', version: '1.0.0', license: 'MIT' });
        const inHashFolder = write('node_modules/#scoped-dir/index.js', '');

        const list = await listOf([`${helper()}?v=4f2a`, `${icon}?url=/svg/close.svg`, `${hashed}#main`, inHashFolder]);

        expect(others(list).map(({ name, version }) => `${name}@${version}`)).toEqual(['hashed@1.0.0', 'icons@2.0.0', 'in-a-hash-folder@1.0.0']);
    });

    test("leaves out the project's own code, private packages and modules no file holds", async () => {
        write('package.json', { name: 'my-lib', version: '1.0.0', license: 'MIT' });
        const main = write('src/main.js', '');
        write('packages/ui/package.json', { name: '@my/ui', private: true });
        const button = write('packages/ui/button.js', '');

        const list = await listOf([helper(), main, button, '\0vite/preload-helper.js', 'virtual:pwa-register', 'index.html']);

        expect(list.map((entry) => entry.name)).toEqual(['crossbind']);
    });

    test('lists a component the module links and the page holds once', async () => {
        collectLicenseRows.mockResolvedValue([{
            name: 'crossbind', version: '9.9.9', nativeVersion: null, license: 'MIT', sourceUrl: 'https://github.com/crossbind/crossbind', licenseText: 'crossbind license',
        }]);

        const list = await listOf([helper()]);

        expect(list).toEqual([{ name: 'crossbind', version: '9.9.9', license: 'MIT', source: 'https://github.com/crossbind/crossbind', text: 'crossbind license' }]);
    });

    test('names a package.json that holds no JSON', async () => {
        write('node_modules/broken/package.json', '{ name: ');
        const broken = write('node_modules/broken/index.js', '');

        await expect(pageLicensesAsset(state.config, [helper(), broken], { platform: 'wasm' })).rejects.toThrow(/node_modules[\\/]broken[\\/]package\.json/);
    });
});
