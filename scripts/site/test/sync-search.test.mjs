import assert from 'node:assert/strict';
import test from 'node:test';
import { changes, synchronize } from '../sync-search.mjs';

const page = { key: 'tr_guide_files.md', lang: 'tr', content: '# Dosyalar' };
const [{ digest }] = changes([page], []);
const current = { key: page.key, status: 'completed', metadata: { lang: page.lang, digest } };

test('skip matching indexed documents, refresh changed, failed or mislabeled ones', () => {
    assert.deepEqual(changes([page], [current]), []);
    assert.equal(changes([{ ...page, content: 'Changed' }], [current]).length, 1);
    assert.equal(changes([page], [{ ...current, status: 'error' }]).length, 1);
    assert.equal(changes([page], [{ ...current, metadata: { lang: 'fr', digest } }]).length, 1);
});

test('read all item pages before sending only changed, language-tagged Markdown', async () => {
    const other = { key: 'de_guide_files.md', content: '# Dateien', lang: 'de' };
    const calls = [];
    const count = await synchronize([page, other], async (path, body) => {
        calls.push(path);
        if (path.endsWith('page=1')) return Array(50).fill({ key: 'different.md' });
        if (path.endsWith('page=2')) return [current];
        assert.equal(body.get('file').name, other.key);
        assert.equal(await body.get('file').text(), other.content);
        assert.deepEqual(JSON.parse(body.get('metadata')), { lang: 'de', digest: changes([other], [])[0].digest });
        return { key: other.key };
    });
    assert.equal(count, 1);
    assert.deepEqual(calls, ['/items?per_page=50&page=1', '/items?per_page=50&page=2', '/items']);
});

test('a rejected upload cannot count as a successful sync', async () => {
    await assert.rejects(
        synchronize([page], async (_, form) => (form ? { key: page.key, error: 'failed' } : [])),
        /Upload failed/,
    );
});
