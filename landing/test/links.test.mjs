import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createLinkResolver, rewriteDocLinks } from '../src/llms/links.js';

const resolve = createLinkResolver({
    site: 'https://example.test',
    repoUrl: 'https://github.com/o/r',
    pagePaths: ['/guide', '/guide/quick-start', '/ports/gdal'],
});

test('points site pages at their Markdown twins and keeps anchors', () => {
    assert.equal(resolve('/guide/quick-start/'), 'https://example.test/guide/quick-start.md');
    assert.equal(resolve('/guide/quick-start/#first-call'), 'https://example.test/guide/quick-start.md#first-call');
    assert.equal(resolve('/guide/'), 'https://example.test/guide.md');
    assert.equal(resolve('/'), 'https://example.test/index.md');
    assert.equal(resolve('#install'), '#install');
});

test('makes other site paths absolute and leaves external links alone', () => {
    assert.equal(resolve('/examples/web-react-vite/'), 'https://example.test/examples/web-react-vite/');
    assert.equal(resolve('/llms.txt'), 'https://example.test/llms.txt');
    assert.equal(resolve('https://npmjs.com/x'), 'https://npmjs.com/x');
    assert.equal(resolve('https://github.com/o/r/discussions'), 'https://github.com/o/r/discussions');
});

test("points a translated page at its twin in the language, a language's home page included", () => {
    const translated = createLinkResolver({
        site: 'https://example.test',
        repoUrl: 'https://github.com/o/r',
        pagePaths: ['/guide', '/guide/quick-start'],
        languages: ['tr', 'zh-CN'],
    });
    assert.equal(translated('/tr/guide/quick-start/#first-call'), 'https://example.test/tr/guide/quick-start.md#first-call');
    assert.equal(translated('/zh-CN/guide/'), 'https://example.test/zh-CN/guide.md');
    assert.equal(translated('/guide/quick-start/'), 'https://example.test/guide/quick-start.md');
    assert.equal(translated('/'), 'https://example.test/index.md');
    assert.equal(translated('/tr/'), 'https://example.test/tr.md');
    assert.equal(translated('/tr/examples/web-react-vite/'), 'https://example.test/tr/examples/web-react-vite/');
    assert.equal(translated('/trail/'), 'https://example.test/trail/');
});

test('maps repository API documents to their served copies', () => {
    assert.equal(resolve('https://github.com/o/r/blob/main/docs/api/init.md'), 'https://example.test/api/init.md');
});

test('rewrites a document\'s parent-relative links to the repository', () => {
    const markdown = 'See [ADR](../adr/0003-x.md), [ports](../../ports/README.md) and [init](./init.md).';

    assert.equal(
        rewriteDocLinks(markdown, { repoUrl: 'https://github.com/o/r', docsDir: 'docs/api' }),
        'See [ADR](https://github.com/o/r/blob/main/docs/adr/0003-x.md), '
            + '[ports](https://github.com/o/r/blob/main/ports/README.md) and [init](./init.md).',
    );
});
