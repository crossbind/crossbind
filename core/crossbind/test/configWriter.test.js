import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import { describe, expect, test } from 'vitest';
import {
    callOption, withCallOption, withExtension, writeCallOption, writeExtension,
} from '../src/utils/configWriter.js';

// The app host's import, and a config that lists it as `call` with `rest` before it, as crossbind add writes them.
const HOST = '@crossbind/extension-app/crossbind.extension.js';
const hosted = (call, rest = '') => `import app from '${HOST}';\n\nexport default {\n${rest}    extensions: [\n        ${call},\n    ],\n};\n`;

describe("an option written into the options of an extension's call", () => {
    test('goes first in its options, at the indentation of their keys', () => {
        expect(withCallOption(hosted("app({\n            name: 'Demo',\n        })", "    general: { name: 'demo' },\n"), HOST, ['id'], 'com.example.demo'))
            .toBe(hosted("app({\n            id: 'com.example.demo',\n            name: 'Demo',\n        })", "    general: { name: 'demo' },\n"));
        expect(withCallOption(hosted("app({ name: 'Demo' })"), HOST, ['id'], 'com.example.demo'))
            .toBe(hosted("app({ id: 'com.example.demo', name: 'Demo' })"));
    });

    test('makes the options of a call that has none', () => {
        expect(withCallOption(hosted('app()'), HOST, ['encryption'], false)).toBe(hosted('app({ encryption: false })'));
        expect(withCallOption(hosted('app()'), HOST, ['window', 'width'], 800)).toBe(hosted('app({ window: { width: 800 } })'));
    });

    test('is written as JavaScript, as one would write it by hand', () => {
        expect(withCallOption(hosted("app({ name: 'Demo' })"), HOST, ['privacy'], { fileTimestamp: ['C617.1'], diskSpace: ['E174.1', '85F4.1'] }))
            .toBe(hosted("app({ privacy: { fileTimestamp: ['C617.1'], diskSpace: ['E174.1', '85F4.1'] }, name: 'Demo' })"));
    });

    test('is not written where it cannot be placed safely, or is set already', () => {
        expect(withCallOption(`import app from '${HOST}';\nexport default makeConfig({ extensions: [app()] });\n`, HOST, ['id'], 'x')).toBeNull();
        expect(withCallOption(`import app from '${HOST}';\nconst extensions = [app()];\nexport default { extensions };\n`, HOST, ['id'], 'x')).toBeNull();
        expect(withCallOption(`import app from '${HOST}';\nconst settings = {};\nexport default { extensions: [app(settings)] };\n`, HOST, ['id'], 'x')).toBeNull();
        expect(withCallOption(`import app from '${HOST}';\nexport default { extensions: [app(), app()] };\n`, HOST, ['id'], 'x')).toBeNull();
        expect(withCallOption("export default { extensions: [app()] };\n", HOST, ['id'], 'x')).toBeNull();
        expect(withCallOption(hosted("app({ id: 'old' })"), HOST, ['id'], 'x')).toBeNull();
        // A spread may carry the key, and would win over one written before it.
        expect(withCallOption(hosted("app({ ...shared, name: 'Demo' })"), HOST, ['privacy'], {})).toBeNull();
        expect(withCallOption(hosted("app({ window: 'wide' })"), HOST, ['window', 'width'], 800)).toBeNull();
    });

    test('reads back as it is: what would end a string escaped, and a key that is no name quoted', () => {
        const value = { 'release-notes': "Fixes:\n- one\r\n- it's\t done\u0007", plain: 'a\\b' };
        const changed = withCallOption(hosted("app({ name: 'Demo' })"), HOST, ['store'], value);
        expect(changed).toContain("store: { 'release-notes': 'Fixes:\\n- one\\r\\n- it\\'s\\t\\u2028done\\u0007', plain: 'a\\\\b' }");
        const options = new Function(changed.replace(/^import[^\n]*\n/, 'const app = (options) => options;').replace('export default', 'return'))();
        expect(options.extensions[0]).toEqual({ store: value, name: 'Demo' });
    });

    test('makes each object of its path the options lack', () => {
        expect(withCallOption(hosted("app({ name: 'Demo' })"), HOST, ['window', 'width'], 800))
            .toBe(hosted("app({ window: { width: 800 }, name: 'Demo' })"));
        expect(withCallOption(hosted("app({\n            window: { height: 600 },\n        })"), HOST, ['window', 'width'], 800))
            .toBe(hosted("app({\n            window: { width: 800, height: 600 },\n        })"));
    });

    test("lands in the project's config file, which is changed only when it can be", () => {
        const project = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-config-writer-'));
        expect(writeCallOption(project, HOST, ['id'], 'com.example.demo')).toBe(false);
        fs.writeFileSync(upath.join(project, 'crossbind.config.mjs'), hosted("app({ name: 'Demo' })"));
        expect(writeCallOption(project, HOST, ['id'], 'com.example.demo')).toBe(true);
        expect(fs.readFileSync(upath.join(project, 'crossbind.config.mjs'), 'utf8')).toBe(hosted("app({ id: 'com.example.demo', name: 'Demo' })"));
        fs.rmSync(project, { recursive: true, force: true });
    });

    test('is named in a message as the call takes it', () => {
        expect(callOption('app', ['id'], 'com.example.demo')).toBe("app({ id: 'com.example.demo' })");
        expect(callOption('app', ['window', 'width'], 800)).toBe('app({ window: { width: 800 } })');
    });
});

const GREETER = 'crossbind-extension-greeter/crossbind.extension.js';

describe("an extension written into crossbind.config.js's extensions", () => {
    test('is imported after the last import and goes first in the list, as its entries are written', () => {
        const source = "import clipboard from '@crossbind/extension-clipboard/crossbind.extension.js';\n\nexport default {\n    target: { runtimeEnv: 'app' },\n    extensions: [clipboard()],\n};\n";
        expect(withExtension(source, GREETER, 'greeter')).toEqual({
            source: `import clipboard from '@crossbind/extension-clipboard/crossbind.extension.js';\nimport greeter from '${GREETER}';\n\nexport default {\n    target: { runtimeEnv: 'app' },\n    extensions: [greeter(), clipboard()],\n};\n`,
            identifier: 'greeter',
            isListed: false,
        });
        expect(withExtension("import a from 'a';\nexport default {\n    extensions: [\n        a(),\n    ],\n};\n", GREETER, 'greeter').source)
            .toBe(`import a from 'a';\nimport greeter from '${GREETER}';\nexport default {\n    extensions: [\n        greeter(),\n        a(),\n    ],\n};\n`);
        expect(withExtension("import a from 'a';\nexport default { extensions: [] };\n", GREETER, 'greeter').source)
            .toBe(`import a from 'a';\nimport greeter from '${GREETER}';\nexport default { extensions: [greeter()] };\n`);
    });

    test('makes the list where there is none, and the import first in a config that has none', () => {
        expect(withExtension("export default {\n    target: { runtimeEnv: 'app' },\n};\n", GREETER, 'greeter').source)
            .toBe(`import greeter from '${GREETER}';\n\nexport default {\n    extensions: [greeter()],\n    target: { runtimeEnv: 'app' },\n};\n`);
        expect(withExtension("export default { target: { runtimeEnv: 'app' } };\n", GREETER, 'greeter').source)
            .toBe(`import greeter from '${GREETER}';\n\nexport default { extensions: [greeter()], target: { runtimeEnv: 'app' } };\n`);
    });

    test('takes another name where the config has the one it would take', () => {
        const source = "import greeter from './greeter.js';\nexport default { general: { name: greeter.name }, extensions: [] };\n";
        expect(withExtension(source, GREETER, 'greeter')).toMatchObject({ identifier: 'greeterExtension' });
        expect(withExtension("export default { general: { name: process.env.NAME } };\n", GREETER, 'process'))
            .toMatchObject({ identifier: 'processExtension' });
        expect(withExtension("import greeter from './a.js';\nimport greeterExtension from './b.js';\nexport default {};\n", GREETER, 'greeter'))
            .toMatchObject({ identifier: 'greeterExtension2' });
    });

    test('goes after the hashbang and the line comments that open a config, and keeps its line ends', () => {
        expect(withExtension("#!/usr/bin/env node\n// @ts-check\nexport default { target: {} };\n", GREETER, 'greeter').source)
            .toBe(`#!/usr/bin/env node\n// @ts-check\nimport greeter from '${GREETER}';\n\nexport default { extensions: [greeter()], target: {} };\n`);
        expect(withExtension('// @ts-check\n\nexport default { target: {} };\n', GREETER, 'greeter').source)
            .toBe(`// @ts-check\nimport greeter from '${GREETER}';\n\nexport default { extensions: [greeter()], target: {} };\n`);
        expect(withExtension("import a from 'a';\r\nexport default {\r\n    extensions: [\r\n        a(),\r\n    ],\r\n};\r\n", GREETER, 'greeter').source)
            .toBe(`import a from 'a';\r\nimport greeter from '${GREETER}';\r\nexport default {\r\n    extensions: [\r\n        greeter(),\r\n        a(),\r\n    ],\r\n};\r\n`);
    });

    test('lists an extension the config imports under its import, and leaves one it lists as it is', () => {
        const imported = `import greet from '${GREETER}';\nexport default { extensions: [] };\n`;
        expect(withExtension(imported, GREETER, 'greeter')).toEqual({
            source: `import greet from '${GREETER}';\nexport default { extensions: [greet()] };\n`,
            identifier: 'greet',
            isListed: false,
        });
        const listed = `import greet from '${GREETER}';\nexport default { extensions: [greet({ loud: true })] };\n`;
        expect(withExtension(listed, GREETER, 'greeter')).toEqual({ source: listed, identifier: 'greet', isListed: true });
    });

    test('is not written where it cannot be placed safely', () => {
        expect(withExtension('export default makeConfig({ extensions: [] });\n', GREETER, 'greeter')).toBeNull();
        expect(withExtension('const extensions = [];\nexport default { extensions };\n', GREETER, 'greeter')).toBeNull();
        // A spread may carry an extensions list, and would win over one written before it.
        expect(withExtension('export default { ...base };\n', GREETER, 'greeter')).toBeNull();
        expect(withExtension('export default { extensions: [], ...base };\n', GREETER, 'greeter')).toBeNull();
        expect(withExtension('export default { ...base, extensions: [] };\n', GREETER, 'greeter')).toMatchObject({ identifier: 'greeter' });
        expect(withExtension('module.exports = { extensions: [] };\n', GREETER, 'greeter')).toBeNull();
    });

    test("lands in the project's config file, which is changed only when it can be", () => {
        const project = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-config-writer-'));
        expect(writeExtension(project, GREETER, 'greeter')).toBeNull();
        const file = path.join(project, 'crossbind.config.js');
        fs.writeFileSync(file, "export default { target: { runtimeEnv: 'app' } };\n");
        expect(writeExtension(project, GREETER, 'greeter')).toEqual({ file, identifier: 'greeter', isListed: false });
        expect(fs.readFileSync(file, 'utf8')).toBe(`import greeter from '${GREETER}';\n\nexport default { extensions: [greeter()], target: { runtimeEnv: 'app' } };\n`);
        expect(writeExtension(project, GREETER, 'greeter')).toEqual({ file, identifier: 'greeter', isListed: true });
        fs.rmSync(project, { recursive: true, force: true });
    });
});
