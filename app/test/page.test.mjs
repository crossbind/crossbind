import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { SAMPLE_LIST } from '@crossbind/learn/src/sampleList.js';
import { setLanguage } from '../src/i18n/index.js';
import { APP_NAME } from '../src/name.js';
import {
    ABOUT, COMPILE_OFF, CONFIG, PROTOCOLS, appPrebuilt, areasOf, browserLanguage, createCommandOf, filesOf, followTheme, protocolLine, sectionsOf, siteUrl, stepsOf,
} from '../src/parts.js';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const SOURCES = readdirSync(new URL('../src/', import.meta.url)).filter((name) => name !== 'i18n').map((name) => ({ name, text: read(`../src/${name}`) }));

test('the window title matches the app display name', () => {
    assert.ok(read('../index.html').includes(`<title>${APP_NAME}</title>`));
});

test('the page has Learn first, then the Playground, Projects and Settings, and a build without Projects the three others', () => {
    assert.deepEqual(areasOf(true), ['Learn', 'Playground', 'Projects', 'Settings']);
    assert.deepEqual(areasOf(false), ['Learn', 'Playground', 'Settings']);
});

test('the browser follows supported languages and offers the lessons that run without an app host', () => {
    assert.equal(browserLanguage(['xx', 'tr-TR']).current, 'tr');
    assert.equal(browserLanguage(['zh-Hant']).current, 'zh-TW');
    assert.equal(browserLanguage(['tr-TR'], 'de').current, 'de');
    assert.equal(browserLanguage(['xx']).current, 'en');
    const steps = stepsOf('1.0.0', false);
    assert.deepEqual(sectionsOf(steps).map(({ label }) => label), ['Start', 'C++', 'Rust', 'Libraries', 'Runtime']);
    assert.ok(steps.every(({ sample }) => appPrebuilt(sample)));
});

test("every sample's prebuilt module comes from the app's own files, and nothing else does", () => {
    for (const { id } of SAMPLE_LIST) {
        assert.deepEqual(appPrebuilt(id), { script: `/samples/${id}/sample.js`, wasm: `/samples/${id}/sample.wasm`, imports: `/samples/${id}/imports.json` });
    }
    assert.equal(appPrebuilt('../index'), null);
    assert.equal(appPrebuilt('missing'), null);
});

test("every step of Learn runs a sample the app carries, in the page's language, and its links lead to the site's own pages in it", async () => {
    const linksOf = (step) => [...JSON.stringify(step).matchAll(/\]\(([^)\s]+)\)/g)].map(([, target]) => target);
    const read = async (code) => {
        await setLanguage(code);
        return stepsOf('2.0.0-beta.83');
    };
    const [english, turkish] = [await read('en'), await read('tr')];
    assert.equal(siteUrl('/privacy/'), 'https://crossbind.dev/tr/privacy/');
    await setLanguage('en');
    assert.equal(siteUrl('/privacy/'), 'https://crossbind.dev/privacy/');
    assert.deepEqual(sectionsOf(english).map((section) => section.label), ['Start', 'C++', 'Rust', 'Libraries', 'Runtime', 'This device']);
    assert.equal(sectionsOf(turkish).at(-1).label, 'Bu cihaz');
    assert.ok(english.flatMap(linksOf).length > 0);
    english.forEach((step, at) => {
        assert.ok(appPrebuilt(step.sample), `${step.sample} is carried`);
        const own = turkish[at];
        for (const link of linksOf(step)) assert.match(link, /^https:\/\/crossbind\.dev\/(guide|reference|tutorial|extensions|playground)\//, `${step.sample}: ${link}`);
        assert.deepEqual(linksOf(own).sort(), linksOf(step).map((link) => link.replace('.dev/', '.dev/tr/')).sort(), step.sample);
        assert.notEqual(own.lede, step.lede, `${step.sample} is told in English`);
        assert.deepEqual(own.blocks.map(({ text }) => text && text === step.blocks[own.blocks.findIndex((block) => block.text === text)]?.text), own.blocks.map(({ text }) => text && false), step.sample);
    });
});

test('the command that starts a project installs from the channel of the crossbind the app was built with', () => {
    assert.equal(createCommandOf('2.0.0-beta.83'), 'npm create crossbind@beta');
    assert.equal(createCommandOf('2.0.0-rc.1'), 'npm create crossbind@next');
    assert.equal(createCommandOf('2.0.0'), 'npm create crossbind');
});

test("a bench's tabs are the native files, headers first, then main.js, its scripts and the config, for packages, Rust or headers", () => {
    const project = {
        files: {
            'main.js': '', 'catalog.js': '', 'native/native.cpp': '', 'native/native.h': '', 'native/units.rs': '',
        },
        packages: ['port:sqlite3'],
    };
    assert.deepEqual(filesOf(project), ['native/native.h', 'native/native.cpp', 'native/units.rs', 'main.js', 'catalog.js', CONFIG]);
    assert.deepEqual(filesOf({ ...project, packages: [] }).at(-1), CONFIG);
    const cpp = Object.fromEntries(Object.entries(project.files).filter(([name]) => !name.endsWith('.rs')));
    assert.deepEqual(filesOf({ ...project, files: cpp, packages: [] }).at(-1), CONFIG);
    const sources = Object.fromEntries(Object.entries(cpp).filter(([name]) => !name.endsWith('.h')));
    assert.deepEqual(filesOf({ ...project, files: sources, packages: [] }).at(-1), 'catalog.js');
});

test("About names the preview protocols the extension takes, as its header has them", () => {
    const header = readFileSync(new URL('../../extensions/preview/native/preview.h', import.meta.url), 'utf8');
    assert.equal(PROTOCOLS.least, Number(/LEAST_PROTOCOL = (\d+);/.exec(header)[1]));
    assert.equal(PROTOCOLS.most, Number(/MOST_PROTOCOL = (\d+);/.exec(header)[1]));
    assert.equal(protocolLine({ least: 1, most: 1 }), 'Preview protocol 1');
    assert.equal(protocolLine({ least: 1, most: 2 }), 'Preview protocols 1 to 2');
});

test("the theme is the system's, as [data-theme], and follows it", () => {
    const root = { dataset: {} };
    const listeners = [];
    const media = { matches: true, addEventListener: (event, listener) => listeners.push([event, listener]) };
    followTheme(root, media);
    assert.equal(root.dataset.theme, 'dark');
    media.matches = false;
    listeners.forEach(([event, listener]) => event === 'change' && listener());
    assert.equal(root.dataset.theme, 'light');
});

// Of its history the page makes nothing and hears nothing, as its layers take Back with back.take; of its address it
// reads nothing, and sends itself to one alone, the preview preview.open answered.
const OPEN_ONLY = { 'Projects.jsx': /location\.assign\(url\);/ };
test('the page keeps no history of its own, takes nothing from its own address and never sets its window full screen', () => {
    for (const { name, text } of SOURCES) {
        assert.doesNotMatch(text, /\bhistory\.|popstate/, `${name} keeps a history of its own`);
        const code = text.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '');
        const rest = OPEN_ONLY[name] ? code.replace(OPEN_ONLY[name], '') : code;
        assert.doesNotMatch(rest, /(?<!['"])\blocation\b(?!['"])|document\.URL|URLSearchParams|\.state\b/, `${name} reads the page's address`);
        assert.doesNotMatch(text, /requestFullscreen|fullScreen|windows\.set/, `${name} asks for full screen`);
    }
    assert.equal(SOURCES.filter(({ text }) => /location\.assign\(/.test(text)).length, 1, 'the page sends itself to more than the preview');
});

test('nothing on the page writes markup from a value: what the list, the cloud and the extension give is text', () => {
    for (const { name, text } of SOURCES) {
        assert.doesNotMatch(text, /innerHTML|outerHTML|dangerouslySetInnerHTML|insertAdjacentHTML|document\.write|createContextualFragment/, `${name} writes markup`);
    }
});

// R1: the app says of itself that it is an educational developer tool, and nowhere that it builds, ships or publishes
// apps, in its own words, the lessons' and the samples'.
test("the page's words lead with learning and speak of no app making", () => {
    assert.equal(ABOUT, 'crossbind Lab is an educational developer tool for learning to build with C++, Rust and JavaScript.');
    const samples = ['../../tooling/learn/src/samples/', '../../tooling/learn/src/device/'].flatMap((folder) => readdirSync(new URL(folder, import.meta.url), { recursive: true })
        .filter((name) => /\.(js|h|cpp|rs)$/.test(name))
        .map((name) => read(`${folder}${name}`)));
    const words = [
        ...SOURCES.map(({ text }) => text), JSON.stringify(stepsOf('2.0.0-beta.83')), JSON.stringify(SAMPLE_LIST), JSON.stringify(COMPILE_OFF), ...samples,
    ].join('\n');
    const said = [...words.matchAll(/.{0,40}(build(ing)? an app|\bship(s|ped|ping)?\b|\bpublish(es|ed|ing)?\b|no app store).{0,40}/gi)].map((found) => found[0]);
    assert.deepEqual(said, []);
});
