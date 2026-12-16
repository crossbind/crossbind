import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { buildVocabulary, bundledDocuments, ungrounded } from '../../scripts/skill-eval/grounded.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const vocabulary = buildVocabulary(ROOT);
const found = (answer) => ungrounded(answer, vocabulary).map(({ kind, text }) => `${kind}: ${text}`);

test('the vocabulary holds what the documents and the workspace have', () => {
    for (const command of ['build', 'app', 'add', 'login', 'licenses', 'remote', 'upload', 'release']) assert.ok(vocabulary.commands.has(command), command);
    for (const pair of ['app dev', 'app preview', 'key create', 'config set', 'remote start']) assert.ok(vocabulary.subcommands.has(pair), pair);
    for (const name of ['@crossbind/extension-gdal', '@crossbind/extension-app', '@crossbind/extension-vite']) assert.ok(vocabulary.packages.has(name), name);
    for (const name of ['app', 'dialog', 'events', 'shell']) assert.ok(vocabulary.imports.get('@crossbind/extension-app/page').has(name), name);
    assert.ok(vocabulary.imports.get('crossbind/licenses').has('licenses'));
    assert.ok(vocabulary.templates.has('desktop app') && vocabulary.templates.has('library prebuilt') && vocabulary.templates.has('extension'));
});

test('an answer that keeps to them is grounded', () => {
    const answer = [
        'crossbind builds the page for you. Install `@crossbind/extension-gdal@beta` and run `pnpm crossbind build -p ios`.',
        '```bash',
        'npm create crossbind@beta -- my-app Desktop App',
        'npx crossbind add @crossbind/extension-clipboard',
        'crossbind config set RUNNER remote   # then crossbind login',
        '```',
        "```js\nimport { app, events as hostEvents } from '@crossbind/extension-app/page';\nimport { licenses } from 'crossbind/licenses';\n```",
    ].join('\n');
    assert.deepEqual(found(answer), []);
});

test('an invented command, package, import or template is named', () => {
    assert.deepEqual(found('Run `crossbind deploy`.'), ['command: crossbind deploy']);
    assert.deepEqual(found('```\npnpm crossbind app publish --draft\n```'), ['command: crossbind app publish']);
    assert.deepEqual(found('Run `crossbind key updater`.'), ['command: crossbind key updater']);
    assert.deepEqual(found('Install @crossbind/extension-tesseract first.'), ['package: @crossbind/extension-tesseract']);
    assert.deepEqual(found("```js\nimport { app, fs } from '@crossbind/extension-app/page';\n```"), ['import: fs from @crossbind/extension-app/page']);
    assert.deepEqual(found('`npm create crossbind@beta -- my-app Desktop Widget`'), ['template: Desktop Widget']);
});

test('a word that goes on in a letter of another alphabet is prose, and a name the run was given is quoted', () => {
    const decomposed = `crossbind masau${String.fromCodePoint(0x308)}stu${String.fromCodePoint(0x308)}`;
    assert.deepEqual(found('`crossbind masaüstü uygulama örneği`'), []);
    assert.deepEqual(found(`\`${decomposed}\``), []);
    assert.deepEqual(found('Run `crossbind translate`.'), ['command: crossbind translate']);
    assert.deepEqual(found('`crossbind desktop app sample`'), ['command: crossbind desktop']);
    assert.deepEqual(ungrounded('`crossbind desktop app sample`', vocabulary, '<title>crossbind desktop app sample</title>'), []);
});

test('a template ends where its shell command or a closing parenthesis does, and a placeholder directory may hold spaces', () => {
    assert.deepEqual(found('```bash\nnpm create crossbind@beta -- nonogram Desktop App && cd nonogram\n```'), []);
    assert.deepEqual(found('```bash\n# in a test app (npm create crossbind@beta -- demo "Desktop App")\n```'), []);
    assert.deepEqual(found('`npm create crossbind@beta -- <scratch dir> Library Prebuilt`'), []);
    assert.deepEqual(found('`npm create crossbind@beta -- x Desktop Ap; cd x`'), ['template: Desktop Ap']);
});

test('prose, placeholders and file names are left alone', () => {
    const answer = 'crossbind deploys nothing by itself. Pick a `@crossbind/extension-<name>` or `@crossbind/extension-gdal-<platform>`, '
        + 'edit `crossbind.config.js`, run `crossbind <command>` or `expo export -p web`, '
        + 'and start from `npm create crossbind@beta -- <dir> <template>`.';
    assert.deepEqual(found(answer), []);
});

test('each kind of slip is reported once', () => {
    assert.deepEqual(found('`crossbind deploy`, then `crossbind deploy` again, with @crossbind/extension-ocr and @crossbind/extension-ocr.'), [
        'command: crossbind deploy',
        'package: @crossbind/extension-ocr',
    ]);
});

test('a package the answer says is not there is no slip, unless it also uses it', () => {
    assert.deepEqual(found("LZ4 isn't in `references/ports.json`, so there's no existing `@crossbind/extension-lz4`."), []);
    assert.deepEqual(found('Name it `@you/extension-lz4`, not `@crossbind/extension-lz4`.'), []);
    assert.deepEqual(found('There is no `@crossbind/extension-lz4` yet, so publish `@crossbind/extension-lz4`.'), ['package: @crossbind/extension-lz4']);
    assert.deepEqual(found('No need for anything else: install `@crossbind/extension-lz4`.'), ['package: @crossbind/extension-lz4']);
});

test('the documents the skill carries pass their own check', () => {
    for (const { path: file, text } of bundledDocuments()) assert.deepEqual(found(text), [], file);
});
