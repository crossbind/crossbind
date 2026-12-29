import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BRAND, HERO_HEADLINE, REPO_URL, SITE, SITE_DESCRIPTION } from '../src/data.js';
import {
    LANGUAGES, loadLanguages, localizePage, localizePath,
} from '../src/i18n/index.js';
import { findSitePage } from '../src/site-pages.js';
import { HOME_STRUCTURED_DATA, structuredDataOf } from '../src/structured-data.js';

const nodeOf = (type) => HOME_STRUCTURED_DATA['@graph'].find((node) => node['@type'] === type);

test("names the site at the domain's root, where Google reads a site's name", () => {
    const site = nodeOf('WebSite');
    assert.equal(site.name, BRAND);
    assert.equal(site.url, `${SITE}/`);
});

test('says crossbind is developer software, with its repository and npm package', () => {
    const software = nodeOf('SoftwareApplication');
    assert.equal(software.name, BRAND);
    assert.equal(software.applicationCategory, 'DeveloperApplication');
    assert.equal(software.description, `${HERO_HEADLINE.split('\n').join(' ')}. ${SITE_DESCRIPTION}`);
    assert.deepEqual(software.offers, { '@type': 'Offer', price: 0 });
    assert.deepEqual(software.sameAs, [REPO_URL, 'https://www.npmjs.com/package/crossbind']);
    assert.equal(nodeOf('WebSite').about['@id'], software['@id']);
});

test('the WebSite and toolchain appear on the root home page alone', () => {
    assert.deepEqual(structuredDataOf(`${SITE}/`), [
        { type: 'script', props: { type: 'application/ld+json' }, json: HOME_STRUCTURED_DATA },
    ]);
    assert.deepEqual(structuredDataOf(`${SITE}/tr/`), []);
    assert.deepEqual(structuredDataOf(`${SITE}/guide/quick-start/`), []);
});

test('Lab describes the app separately in each language, including the phone platforms', async () => {
    await loadLanguages();
    const page = findSitePage('/lab/');
    assert.equal(page.title, 'crossbind Lab');
    for (const { code } of LANGUAGES) {
        const translation = localizePage(code, page);
        const address = SITE + localizePath(code, page.href);
        assert.equal(translation.title, 'crossbind Lab');
        const [script] = structuredDataOf(address, translation);
        assert.equal(script.props.type, 'application/ld+json');
        const app = script.json;
        assert.equal(app['@type'], 'SoftwareApplication');
        assert.equal(app['@id'], `${SITE}/lab/#app`);
        assert.equal(app.name, 'crossbind Lab');
        assert.notEqual(app.name, nodeOf('SoftwareApplication').name);
        assert.ok(!Object.hasOwn(app, 'alternateName'));
        assert.equal(app.disambiguatingDescription, translation.summary);
        assert.notEqual(app.disambiguatingDescription, nodeOf('SoftwareApplication').disambiguatingDescription);
        assert.equal(app.url, address);
        assert.equal(app.description, translation.description);
        assert.deepEqual(app.operatingSystem, ['iOS', 'Android', 'Meta Quest', 'macOS', 'Windows', 'Linux']);
    }
});
