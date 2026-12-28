import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import upath from 'upath';
import { expect, onTestFinished, test, vi } from 'vitest';
import { checkFiles, copyPage, embedWasm, localPage } from 'crossbind/kit';

const wasm = Buffer.from('0061736d01000000', 'hex');
const marker = '/* crossbind.wasm */';
const template = `new Uint8Array([${marker}]);`;

function fixture(content = template) {
    const work = fs.mkdtempSync(upath.join(import.meta.dirname, 'kit-page-'));
    onTestFinished(() => fs.rmSync(work, { recursive: true, force: true }));
    const page = upath.join(work, 'assets');
    fs.mkdirSync(page);
    const file = upath.join(page, 'main.js');
    fs.writeFileSync(file, content);
    return { work, page, file };
}

test('discovering a page does not load a bundler or its native addons', () => {
    const probe = `import { localPage } from 'crossbind/kit';
        const { outputs } = localPage({ name: 'viewer', source: 'src', files: ['index.html'] });
        if (!outputs.viewer.page) throw new Error('Missing page');`;
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e', probe], { cwd: import.meta.dirname });
});

test('a static page names the runner shipped with the kit and copies only selected files', () => {
    const { page: source, work } = fixture();
    fs.writeFileSync(upath.join(source, 'private.js'), 'not selected');
    const { integration } = localPage({ name: 'viewer', source, files: ['main.js'] });
    const [node, runner, name] = integration.tool.build();
    expect(node).toBe(process.execPath);
    expect(fs.statSync(runner).isFile()).toBe(true);
    expect(integration.wraps({ localPage: name })).toBe(true);
    const written = vi.fn();
    const output = upath.join(work, 'built');
    integration.wrap({ page: { into: () => output, written } });
    expect(written).toHaveBeenCalledWith(output);
    expect(fs.readdirSync(output)).toEqual(['main.js']);
});

test('an external page can name its output folder at assembly and prepare the staged file', async () => {
    const { page, work, file } = fixture();
    const { integration, outputs } = localPage({
        name: 'viewer', root: work, files: ['main.js'],
        folder: context => upath.basename(context.page) + '-prepared',
        prepare: directory => embedWasm(upath.join(directory, 'main.js'), async () => wasm),
    });
    expect(integration).toBeUndefined();
    expect(await outputs.viewer.assemble({ work, page })).toEqual({
        'assets-prepared': { name: 'assets-prepared', form: 'viewer' },
    });
    const staged = upath.join(work, 'assets-prepared/main.js');
    expect(fs.readFileSync(staged, 'utf8')).toBe('new Uint8Array([0,97,115,109,1,0,0,0]);');
    expect(fs.readFileSync(file, 'utf8')).toBe(template);
});

test('validate the derived folder and every selected path before copying', async () => {
    const { page, work } = fixture();
    const { outputs } = localPage({ name: 'viewer', root: work, files: ['main.js'], folder: () => '../outside' });
    await expect(outputs.viewer.assemble({ work, page })).rejects.toThrow(/Invalid page name/);
    expect(() => checkFiles(page, ['main.js', 'MAIN.JS'])).toThrow(/Duplicate page path/);
    const output = upath.join(work, 'copy');
    expect(() => copyPage(page, output, ['main.js', '../private.js'])).toThrow(/Invalid page path/);
    expect(fs.existsSync(output)).toBe(false);
});

test('embedding accepts raw module bytes or leaves an already complete file alone', async () => {
    const { file } = fixture();
    await embedWasm(file, new Uint8Array(wasm));
    await embedWasm(file);
    expect(fs.readFileSync(file, 'utf8')).toBe('new Uint8Array([0,97,115,109,1,0,0,0]);');
});

test('reject missing and duplicate slots before invoking a producer', async () => {
    const produce = vi.fn(() => wasm);
    await expect(embedWasm(fixture('none').file, produce)).rejects.toThrow(/Missing Wasm slot/);
    await expect(embedWasm(fixture(template + template).file, produce)).rejects.toThrow(/Duplicate Wasm slot/);
    expect(produce).not.toHaveBeenCalled();
});

test('a marker requires valid Wasm even when a producer supplies the bytes', async () => {
    const { file } = fixture();
    for (const bytes of [undefined, [...wasm], () => wasm.subarray(1)]) {
        await expect(embedWasm(file, bytes)).rejects.toThrow(/Invalid Wasm module/);
    }
    expect(fs.readFileSync(file, 'utf8')).toBe(template);
});

test('a producer cannot redirect the write to another file', async () => {
    const { file, page } = fixture();
    await expect(embedWasm(page, wasm)).rejects.toThrow(/unsafe Wasm template/);
    await expect(embedWasm(file, () => {
        fs.renameSync(file, file + '.original');
        fs.writeFileSync(file, 'replacement');
        return wasm;
    })).rejects.toThrow(/Replaced Wasm template/);
    expect(fs.readFileSync(file, 'utf8')).toBe('replacement');
});
