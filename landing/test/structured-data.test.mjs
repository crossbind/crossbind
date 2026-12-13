import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BRAND, HERO_HEADLINE, REPO_URL, SITE, SITE_DESCRIPTION } from '../src/data.js';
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

test('is on the home page at the root alone', () => {
    assert.deepEqual(structuredDataOf(`${SITE}/`), [
        { type: 'script', props: { type: 'application/ld+json' }, json: HOME_STRUCTURED_DATA },
    ]);
    assert.deepEqual(structuredDataOf(`${SITE}/tr/`), []);
    assert.deepEqual(structuredDataOf(`${SITE}/guide/quick-start/`), []);
});
