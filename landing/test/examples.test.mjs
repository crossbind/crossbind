import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import TEMPLATE_MANIFEST from '../../tooling/create-app/src/manifest.json' with { type: 'json' };
import { DEMOS as HOSTED_DEMOS } from '../../scripts/site/build-example-demos.mjs';
import packagesCatalog from '../generated/packages-catalog.js';
import { APP_LIST } from '../src/apps/appList.js';
import { mobileSummaries } from '../src/extensions/mobile.js';
import VR_GUIDE from '../src/guide/pages/virtual-reality.js';
import EXAMPLES_PAGE, {
    APP_GROUPS, commandsFor, DEFAULT_TEMPLATE, examplePages, groupApps, servicesPublished, serviceTemplateFor, TEMPLATE_GROUPS,
} from '../src/pages/examples.js';
import { RELEASE } from '../src/release.js';

const TEMPLATES = TEMPLATE_GROUPS.flatMap((group) => group.templates);
// The words a shell passes on: a quoted run is one word.
const words = (command) => [...command.matchAll(/"([^"]*)"|(\S+)/g)].map(([, quoted, plain]) => quoted ?? plain);

test('the page offers every create-crossbind template once, and opens on one of them', () => {
    assert.deepEqual(TEMPLATES.map((template) => template.key).sort(), TEMPLATE_MANIFEST.map((template) => template.key).sort());
    assert.ok(TEMPLATES.some((template) => template.key === DEFAULT_TEMPLATE));
});

test('each command picks its template the way create-crossbind reads its arguments', () => {
    for (const template of TEMPLATES) {
        const [npm, create, creator, separator, dir, group, first, second, ...rest] = words(template.command);
        assert.deepEqual([npm, create, creator, separator, rest], ['npm', 'create', `crossbind${RELEASE.distTagSuffix}`, '--', []], template.command);
        // <dir> <group> <framework|variant> [<variant>], as create-crossbind's usage puts it.
        const picked = TEMPLATE_MANIFEST.filter((entry) => entry.group === group
            && (entry.framework ?? entry.label) === first
            && (second === undefined || entry.label === second));
        assert.deepEqual(picked.map((entry) => entry.key), [template.key], template.command);
        assert.equal(dir, { lib: 'my-lib', extension: 'my-extension' }[picked[0].kind] ?? 'my-app', template.command);
        assert.ok(template.source.endsWith(`/${picked[0].source}`), template.source);
    }
});

test('WebXR starts from the repository until its generator ships', () => {
    const xr = TEMPLATES.find(template => template.key === 'web-threejs-vr');
    assert.deepEqual(words(xr.command).slice(-2), ['Web', 'WebXR']);
    assert.deepEqual(commandsFor({ ...xr, workspace: true }), ['pnpm --dir examples/web-threejs-vr run dev']);
    assert.deepEqual(commandsFor({ ...xr, workspace: false }), [xr.command]);
    if (xr.workspace) assert.ok(xr.source.endsWith('/tree/main/examples/web-threejs-vr'));
});

test('OpenXR projects use the checkout until their templates ship on the selected channel', () => {
    const { templates } = TEMPLATE_GROUPS.find(group => group.id === 'openxr');
    assert.deepEqual(templates.map(entry => words(entry.command).slice(-2)), [['OpenXR', 'Signal lights'], ['OpenXR', 'Pulse']]);
    for (const entry of templates) {
        const folder = `examples/${entry.key}`;
        const { scripts, homepage } = JSON.parse(readFileSync(new URL(`../../${folder}/package.json`, import.meta.url), 'utf8'));
        assert.equal(entry.workspace, !packagesCatalog.creatorTemplates.includes(entry.key));
        const ref = entry.workspace ? 'main' : 'create-crossbind@' + RELEASE.companions['create-crossbind'].version;
        assert.ok(entry.source.endsWith(`/tree/${ref}/${folder}`));
        assert.ok(VR_GUIDE.blocks.some(block => block.text?.includes(`](${homepage.split('#')[0]})`)));
        const targets = Object.keys(scripts).filter(script => /^build:(android|windows|linux)$/.test(script));
        assert.deepEqual(commandsFor({ ...entry, workspace: true }).sort(), targets.map(script => `pnpm --dir ${folder} run ${script}`).sort());
        assert.deepEqual(commandsFor({ ...entry, workspace: false }), [entry.command]);
    }
});

test('the VR guide points both bundles at the release selected for the site', () => {
    const downloads = VR_GUIDE.blocks.find(block => block.text?.includes('Crossbind-Quest-Pico-Test.zip'));
    assert.ok(downloads.text.includes('Crossbind-VR.zip'));
    assert.ok(downloads.text.includes(`](${RELEASE.githubReleaseUrl})`));
});

test('all service pages share one mobile template', () => {
    const demo = serviceTemplateFor('haptics');
    for (const name of Object.keys(mobileSummaries)) assert.equal(serviceTemplateFor(name), demo);
    assert.equal(demo.key, 'mobile-services');
    assert.deepEqual(words(demo.command).slice(-2), ['Mobile', 'Services']);
    if (demo.workspace) {
        assert.deepEqual(commandsFor(demo), ['ios', 'android'].map(platform => 'pnpm --dir examples/mobile-services run ' + platform));
        assert.ok(demo.source.endsWith('/tree/main/examples/mobile-services'));
    } else assert.deepEqual(commandsFor(demo), [demo.command]);
    assert.equal(serviceTemplateFor('desktop-app'), undefined);
});

test('npm creation needs the template and all its service packages', () => {
    const creatorTemplates = ['mobile-services'];
    const packages = ['app', ...Object.keys(mobileSummaries)].map(name => ({ name: '@crossbind/extension-' + name, version: '2.0.0' }));
    assert.equal(servicesPublished({ creatorTemplates, packages }), true);
    assert.equal(servicesPublished({ creatorTemplates: [], packages }), false);
    assert.equal(servicesPublished({ creatorTemplates, packages: packages.slice(1) }), false);
    assert.equal(servicesPublished({ creatorTemplates, packages: packages.slice(0, -1) }), false);
});

test('every library app is in exactly one category', () => {
    const grouped = groupApps(APP_LIST).flatMap((group) => group.apps.map((app) => app.id));
    assert.deepEqual([...grouped].sort(), APP_LIST.map((app) => app.id).sort());
});

test('an app card leads to the page of its own', () => {
    const hrefs = groupApps(APP_LIST).flatMap((group) => group.apps.map((app) => [app.id, app.href]));
    assert.deepEqual(hrefs.filter(([id, href]) => href !== `/examples/${id}/`), []);
});

test('every library app has a page of its own under /examples/, which names the library it runs', () => {
    const pages = examplePages(APP_LIST);
    assert.deepEqual(pages.map((page) => page.href), APP_LIST.map((app) => `/examples/${app.id}/`));
    for (const [index, page] of pages.entries()) {
        const app = APP_LIST[index];
        assert.deepEqual([page.kind, page.slug, page.title, page.path, page.demo], ['example', app.id, app.title, `/examples/${app.id}`, `lib-${app.family}`]);
        assert.ok(page.lede.includes(`](/extensions/${app.family}/)`), page.lede);
    }
});

// The demo build hosts the web templates' and the library modules' builds at /examples/<id>/ too.
test("no app page takes the address of a demo the site hosts, or of the apps' pictures", () => {
    const hosted = new Set([...HOSTED_DEMOS.map((demo) => demo.id), 'apps']);
    assert.deepEqual(APP_LIST.filter((app) => hosted.has(app.id)).map((app) => app.id), []);
});

// A card shows only where its library's demo was built, which CI's site has none of, so check-site-links.mjs never
// sees its link there: /es/examples/ has to lead to /es/examples/curl-url-lab/, not to the English page.
test("an app card links to its app in the page's language", () => {
    const tile = readFileSync(new URL('../src/apps/AppTile.jsx', import.meta.url), 'utf8');
    assert.match(tile, /<a id=\{id\} href=\{href\(app\.href\)\} className="example-card"/);
});

test('a template is named once outside its tab, even where its group has no other', () => {
    const titles = TEMPLATES.map((template) => template.title);
    assert.ok(titles.includes('Executable'), titles.join(', '));
    assert.ok(titles.includes('Web · React · Vite'), titles.join(', '));
});

test('every section of the page has an anchor of its own', () => {
    const anchors = EXAMPLES_PAGE.blocks.filter((block) => block.type === 'h2').map((block) => block.id);
    assert.equal(new Set(anchors).size, anchors.length);
    assert.equal(anchors.length, APP_GROUPS.length + 1);
});
