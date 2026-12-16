import { documentKey } from '../../landing/src/guide/search-documents.js';

// Only the public search text. Keep section order and a stable key per page.
export function documents(entries, lang) {
    const pages = new Map();
    for (const entry of entries) {
        const href = entry.href.split('#')[0];
        const key = documentKey(entry, lang);
        if (key) {
            pages.set(href, { key, lang, href, content: '# ' + entry.title + '\n\n' + entry.sub + '\n', entries: [] });
        }
        const page = pages.get(href);
        if (!page) continue;
        page.entries.push(entry);
        if (href !== entry.href) page.content += '\n## ' + entry.title + '\n';
        page.content += '\n' + entry.text + '\n';
    }
    return [...pages.values()];
}
