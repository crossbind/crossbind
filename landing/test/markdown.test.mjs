import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadLanguages, translate } from '../src/i18n/index.js';
import { fenceLanguage, renderBlocks, shiftHeadings } from '../src/llms/markdown.js';

await loadLanguages();

const absolute = (href) => (href.startsWith('/') ? `https://example.test${href}` : href);

test('maps code block file names to fence languages', () => {
    assert.equal(fenceLanguage('shell'), 'sh');
    assert.equal(fenceLanguage('src/main.js'), 'js');
    assert.equal(fenceLanguage('crossbind.config.mjs'), 'js');
    assert.equal(fenceLanguage('src/native/Matrix.h'), 'cpp');
    assert.equal(fenceLanguage('src/lib.rs'), 'rust');
    assert.equal(fenceLanguage('AGENTS.md'), 'md');
    assert.equal(fenceLanguage('prompt'), 'text');
    assert.equal(fenceLanguage(undefined), 'text');
});

test('renders headings, paragraphs and lists with rewritten links', () => {
    const markdown = renderBlocks([
        { type: 'h2', text: 'Setup' },
        { type: 'p', text: 'See [Browser](/guide/browser/) and `init`.' },
        { type: 'ul', items: ['one', '[two](/guide/two/)'] },
        { type: 'ol', items: ['first', 'second'] },
        { type: 'h3', text: 'Deeper' },
    ], absolute);

    assert.equal(markdown, [
        '## Setup',
        '',
        'See [Browser](https://example.test/guide/browser/) and `init`.',
        '',
        '- one',
        '- [two](https://example.test/guide/two/)',
        '',
        '1. first',
        '2. second',
        '',
        '### Deeper',
    ].join('\n'));
});

test('fences code with its language and labels named files', () => {
    assert.equal(renderBlocks([{ type: 'code', file: 'shell', code: 'npm run build' }]), '```sh\nnpm run build\n```');
    assert.equal(
        renderBlocks([{ type: 'code', file: 'src/main.js', code: 'await initNative();' }]),
        '`src/main.js`:\n\n```js\nawait initNative();\n```',
    );
    assert.equal(renderBlocks([{ type: 'code', file: 'prompt', code: 'Add crossbind.' }]), 'Prompt:\n\n```text\nAdd crossbind.\n```');
});

test('uses a longer fence when the code contains backtick runs', () => {
    const markdown = renderBlocks([{ type: 'code', file: 'AGENTS.md', code: 'text\n```js\nx\n```' }]);
    assert.equal(markdown, '`AGENTS.md`:\n\n````md\ntext\n```js\nx\n```\n````');
});

test('renders callouts as quoted paragraphs with a default title per tone', () => {
    assert.equal(renderBlocks([{ type: 'callout', tone: 'warn', text: 'Careful.' }]), '> **Watch out:** Careful.');
    assert.equal(renderBlocks([{ type: 'callout', tone: 'note', title: 'First build', text: 'Slow once.' }]), '> **First build:** Slow once.');
    assert.equal(renderBlocks([{ type: 'callout', text: 'Plain.' }]), '> **Note:** Plain.');
});

test('renders pipe tables and escapes pipes inside cells', () => {
    const markdown = renderBlocks([{
        type: 'table',
        head: ['Option', 'Type'],
        rows: [['`a`', "'st' | 'mt'"], ['b', 'multi\nline']],
    }]);

    assert.equal(markdown, ['| Option | Type |', '| --- | --- |', "| `a` | 'st' \\| 'mt' |", '| b | multi line |'].join('\n'));
});

test('escapes backslashes in table cells so an escaped pipe cannot split the row', () => {
    const markdown = renderBlocks([{
        type: 'table',
        head: ['Input', 'Path'],
        rows: [[String.raw`a\|b`, String.raw`C:\tmp`]],
    }]);

    assert.equal(markdown.split('\n').at(-1), String.raw`| a\\\|b | C:\\tmp |`);
});

test('renders a comparison\'s marks as words, and its two sides one after the other', () => {
    const versus = {
        type: 'versus',
        tools: ['Ours', 'Theirs'],
        rows: [
            { label: 'Web engine', cells: ['System web view', '[Chromium](/x/)'] },
            { label: 'Auto-update', cells: [{ mark: 'yes' }, { mark: 'yes', text: 'macOS, Windows' }] },
            { label: 'Stable', cells: [{ mark: 'no', text: 'Beta' }, { mark: 'yes' }] },
        ],
    };
    const sides = { type: 'sides', sides: [[{ type: 'h3', text: 'Left' }, { type: 'p', text: 'One.' }], [{ type: 'h3', text: 'Right' }]] };
    assert.equal(renderBlocks([versus, sides], absolute), [
        '|  | Ours | Theirs |',
        '| --- | --- | --- |',
        '| Web engine | System web view | [Chromium](https://example.test/x/) |',
        '| Auto-update | Yes | Yes (macOS, Windows) |',
        '| Stable | No (Beta) | Yes |',
        '',
        '### Left',
        '',
        'One.',
        '',
        '### Right',
    ].join('\n'));
});

test('renders a comparison of many tools with a row for each tool', () => {
    const versus = {
        type: 'versus',
        isByTool: true,
        tools: ['Ours', 'Theirs'],
        rows: [{ label: 'Language', cells: ['JavaScript', 'Go'] }, { label: 'Node.js', cells: [{ mark: 'no' }, { mark: 'yes', text: 'In Bun' }] }],
    };
    assert.equal(renderBlocks([versus]), [
        '| Tool | Language | Node.js |',
        '| --- | --- | --- |',
        '| Ours | JavaScript | No |',
        '| Theirs | Go | Yes (In Bun) |',
    ].join('\n'));
});

test('renders entries as list items with their type, and a default on a line of its own', () => {
    const markdown = renderBlocks([{
        type: 'entries',
        items: [
            { name: '`useWorker`', type: 'boolean', text: 'Runs the module in a [worker](/guide/threads/).', default: '`true` in browsers' },
            { name: '`paths.native`', text: 'Where the headers are.' },
        ],
    }], absolute);

    assert.equal(markdown, [
        '- `useWorker` (`boolean`): Runs the module in a [worker](https://example.test/guide/threads/).',
        '  Default: `true` in browsers',
        '- `paths.native`: Where the headers are.',
    ].join('\n'));
});

test('demotes a page under a prefixed section title without touching code fences', () => {
    const page = [
        '# Quick start',
        '',
        '> Prerequisites.',
        '',
        '## Prerequisites',
        '',
        '```sh',
        '# not a heading',
        'docker --version',
        '```',
        '',
        '### iOS',
        '',
        '#pragma once is prose here',
    ].join('\n');

    assert.equal(shiftHeadings(page, 'Guide: Quick start'), [
        '## Guide: Quick start',
        '',
        '> Prerequisites.',
        '',
        '### Prerequisites',
        '',
        '```sh',
        '# not a heading',
        'docker --version',
        '```',
        '',
        '#### iOS',
        '',
        '#pragma once is prose here',
    ].join('\n'));
});

test('renders release rows and skips unknown blocks', () => {
    const markdown = renderBlocks([
        { type: 'mystery' },
        {
            type: 'release',
            release: {
                channel: 'beta',
                prerelease: true,
                publishedAt: '2026-09-09T10:00:00.000Z',
                npmUrl: 'https://npm.test/p',
                githubReleaseUrl: 'https://gh.test/r',
            },
        },
    ], absolute);

    assert.equal(markdown, [
        'Beta · prerelease · Published 9 September 2026 · [npm](https://npm.test/p) · [GitHub Release](https://gh.test/r)',
    ].join('\n'));
});

test('renders a usage example and, where the page has one, its JavaScript-only version', () => {
    const code = (file, text) => renderBlocks([{ type: 'code', file, code: text }]);
    const item = {
        title: 'Compress',
        summary: 'Two calls.',
        native: 'codec.h',
        nativeSource: '#pragma once',
        usage: "import { initNative, Codec } from './native/codec.h';",
        expected: ['1.5.7'],
    };
    const cpp = ['### Compress', 'Two calls.', code('src/native/codec.h', '#pragma once'), code('main.js', item.usage), code('output', '1.5.7')].join('\n\n');
    assert.equal(renderBlocks([{ type: 'example', example: item, direct: null }], absolute), cpp);

    const direct = { demo: 'lib-codec-direct', init: null };
    const usage = "import { initNative, CODEC_version } from '@crossbind/extension-codec/codec.h';";
    const runs = { ...item, direct: { usage, webOnly: false, note: 'No C++.', expected: ['1.5.7'] } };
    assert.equal(
        renderBlocks([{ type: 'example', example: runs, direct }], absolute),
        [cpp, '#### JavaScript only', 'No C++.', code('main.js', usage), code('output', '1.5.7')].join('\n\n'),
    );
    const blocked = { ...item, direct: { impossible: 'The struct has no fields.' } };
    assert.equal(
        renderBlocks([{ type: 'example', example: blocked, direct }], absolute),
        [cpp, '#### JavaScript only', 'Not possible from JavaScript alone: The struct has no fields.'].join('\n\n'),
    );
});

// A twin in another language: the renderer's own words read as the page says them.
test("renders a callout's default title, a default, a release and the JavaScript-only heading in the blocks' language", () => {
    const tr = (text, values) => translate('tr', text, values);
    assert.equal(renderBlocks([{ type: 'callout', text: 'Düz.' }], absolute, 'tr'), `> **${tr('Note')}:** Düz.`);
    assert.equal(renderBlocks([{ type: 'callout', tone: 'warn', text: 'Dikkatli.' }], absolute, 'tr'), `> **${tr('Watch out')}:** Dikkatli.`);
    assert.equal(
        renderBlocks([{ type: 'entries', items: [{ name: '`x`', text: 'Bir.', default: '`1`' }] }], absolute, 'tr'),
        `- \`x\`: Bir.\n  ${tr('Default')}: \`1\``,
    );
    const release = { channel: 'beta', prerelease: true, publishedAt: '2026-09-09T10:00:00.000Z', npmUrl: 'https://npm.test/p', githubReleaseUrl: 'https://gh.test/r' };
    assert.equal(
        renderBlocks([{ type: 'release', release }], absolute, 'tr'),
        `${tr('{channel} · prerelease', { channel: tr('Beta') })} · ${tr('Published {date}', { date: '9 Eylül 2026' })} · [npm](https://npm.test/p) · [GitHub Release](https://gh.test/r)`,
    );
    const blocked = { title: 'X', summary: 'Y.', native: 'x.h', nativeSource: '', usage: '', expected: [], direct: { impossible: 'Alanı yok.' } };
    const markdown = renderBlocks([{ type: 'example', example: blocked, direct: {} }], absolute, 'tr');
    assert.ok(markdown.endsWith(`#### ${tr('JavaScript only')}\n\n${tr('Not possible from JavaScript alone')}: Alanı yok.`), markdown);
    assert.notEqual(tr('Note'), 'Note');
});
