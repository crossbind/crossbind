import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_LANGUAGE, LANGUAGES } from '../src/i18n/index.js';
import { PORTS } from '../src/ports/catalog.js';
import { PORT_PAGES } from '../src/ports/pages.js';

const published = new Set(
    PORTS.flatMap((port) => [port.published ? port.npm : null, ...port.targets.filter((target) => target.published).map((target) => target.package)]).filter(Boolean),
);

const flatten = (blocks) =>
    blocks.flatMap((block) => (block.type === 'tabs' ? block.tabs.flatMap((tab) => flatten(tab.blocks)) : block.type === 'details' ? flatten(block.blocks) : [block]));

const textOf = (block) => block.code ?? block.text ?? (block.rows ?? []).flat().join(' ');

test('every library package the install tabs name is published on the release channel, and a library not on it yet has no tabs', () => {
    for (const page of PORT_PAGES) {
        const install = page.blocks.filter((block) => block.type === 'tabs');
        if (!page.port.published) {
            assert.deepEqual(install, [], `${page.title}: install tabs for a library that is not published`);
            continue;
        }
        // The tabs also name crossbind's other extensions, as the React Native one; only the library's packages count here.
        const named = (flatten(install).map(textOf).join('\n').match(/@crossbind\/extension-[a-z0-9-]+/g) ?? []).filter((name) => name === page.port.npm || name.startsWith(`${page.port.npm}-`));
        assert.ok(named.length, `${page.title}: the install tabs name no package`);
        for (const name of named) assert.ok(published.has(name), `${page.title}: ${name} is not published`);
    }
});

test("every library's page is at /extensions/<family>/, and its old /ports/ address goes there in every language", () => {
    const rules = readFileSync(new URL('../public/_redirects', import.meta.url), 'utf8').split('\n');
    for (const page of PORT_PAGES) assert.equal(page.href, `/extensions/${page.slug}/`);
    const prefixes = ['', ...LANGUAGES.filter(({ code }) => code !== DEFAULT_LANGUAGE).map(({ code }) => `/${code}`)];
    for (const prefix of prefixes) {
        for (const rule of [`${prefix}/ports/* ${prefix}/extensions/:splat 301`, `${prefix}/ports/ ${prefix}/extensions/ 301`, `${prefix}/ports ${prefix}/extensions/ 301`]) {
            assert.ok(rules.includes(rule), rule);
        }
    }
    assert.deepEqual(rules.filter((rule) => / \/ports\//.test(rule)), [], 'no rule leads to an old /ports/ address');
    // Cloudflare Pages applies a redirect before a page, and a placeholder first segment matches any: /:lang/x/ is /guide/x/ too.
    assert.deepEqual(rules.filter((rule) => rule.startsWith('/:')), [], 'no rule starts with a placeholder');
});
