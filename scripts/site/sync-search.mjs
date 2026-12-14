// Run after publishing a verified landing build. An indexing delay never blocks
// Pages, and a removed page immediately drops out of the site's document map.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { setTimeout as wait } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import { SEARCH_INSTANCE } from '../../landing/src/guide/search-documents.js';
import { LANGUAGES } from '../../landing/src/i18n/index.js';
import { assertDeployableSnapshot } from '../release/resolve-site-release.mjs';
import { documents } from './search-documents.mjs';

export function changes(pages, items) {
    const existing = new Map(items.map((item) => [item.key, item]));
    return pages.flatMap(({ key, content, lang }) => {
        const digest = createHash('sha256').update(content).digest('hex');
        const item = existing.get(key);
        if (item?.status === 'completed' && item.metadata?.lang === lang && item.metadata.digest === digest) return [];
        return [{ key, content, lang, digest }];
    });
}

export async function synchronize(pages, api) {
    const items = [];
    for (let page = 1; ; page++) {
        const batch = await api('/items?per_page=50&page=' + page);
        items.push(...batch);
        if (batch.length < 50) break;
    }
    const updates = changes(pages, items);
    for (const { key, content, lang, digest } of updates) {
        const form = new FormData();
        form.set('file', new Blob([content], { type: 'text/markdown' }), key);
        form.set('metadata', JSON.stringify({ lang, digest }));
        const item = await api('/items', form);
        if (item.key !== key || item.error) throw new Error('Upload failed for ' + key);
        if (updates.length > 1) await wait(300);
    }
    return updates.length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const read = (name) => JSON.parse(readFileSync(new URL('../../landing/dist/' + name + '.json', import.meta.url), 'utf8'));
    assertDeployableSnapshot(read('release-snapshot'));
    const pages = LANGUAGES.flatMap(({ code }) => documents(read('search-index/' + code).entries, code));
    const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token } = process.env;
    if (!/^[a-f0-9]{32}$/.test(account) || !token) throw new Error('Supply a Cloudflare account ID and an AI Search Edit token.');
    const base = 'https://api.cloudflare.com/client/v4/accounts/' + account + '/ai-search/namespaces/default/instances/' + SEARCH_INSTANCE;
    const count = await synchronize(pages, async (path, body) => {
        const response = await fetch(base + path, {
            method: body ? 'POST' : 'GET',
            redirect: 'error',
            signal: AbortSignal.timeout(30000),
            headers: { Authorization: 'Bearer ' + token },
            body,
        });
        if (!response.ok) throw new Error('AI Search sync returned HTTP ' + response.status + '. Check AI Search Edit access.');
        const { success, result } = await response.json();
        if (!success) throw new Error('AI Search sync failed');
        return result;
    });
    console.log('AI Search queued ' + count + ' of ' + pages.length + ' documents.');
}
