import { SAMPLE_LIST } from '@crossbind/learn/src/sampleList.js';
import { DEFAULT_LANGUAGE, LANGUAGES } from '@crossbind/learn/src/i18n/languages.js';
import { matchedLanguage } from '../../extensions/language/match.js';
import { tutorialSections } from '@crossbind/learn/src/sections.js';
import { tutorialSteps } from '@crossbind/learn/src/tutorial.js';
import { hasHeaders, hasRustSource } from '../../tooling/playground/compiler/packages.js';
import { DEVICE_STEPS } from './device.js';
import { i18n, msg, t } from './i18n/index.js';

// What the app's page is made of besides its markup: its areas, the lessons and where their links lead, the samples it
// carries, the colours @crossbind/learn's editor and console take, and what About says. Plain data, so Node tests it.

// A build without Projects has the three others, from its first paint.
const AREAS = Object.freeze([msg('Learn'), msg('Playground'), msg('Projects'), msg('Settings')]);
export const areasOf = (hasProjects) => (hasProjects ? AREAS : AREAS.filter((name) => name !== 'Projects'));

// The browser has no app language service. Follow the browser's preferences
// until the reader picks a language for this page.
const languages = LANGUAGES.map(({ code }) => code);
export function browserLanguage(preferred, chosen = null) {
    const current = chosen ?? matchedLanguage(languages, preferred) ?? DEFAULT_LANGUAGE;
    return { current, chosen, languages };
}

// A page of the site in the language the app shows.
export const siteUrl = (path) => `https://crossbind.dev${i18n.lang === 'en' ? '' : `/${i18n.lang}`}${path}`;

// A prerelease of crossbind installs from its channel's dist-tag, as the site's own command does.
const CHANNEL_TAGS = Object.freeze({ beta: '@beta', rc: '@next' });
export const createCommandOf = (version) => `npm create crossbind${CHANNEL_TAGS[/-([a-z]+)\./.exec(version)?.[1]] ?? ''}`;

// A step in the page's language, its links to the site's own pages, which open outside as a link its user clicks. A
// sentence is keyed as the site has it, its links from the site's root.
const read = (text) => t(text).replaceAll('](/', `](${siteUrl('/')}`);
const stepIn = (step) => ({
    ...step,
    path: step.sample,
    part: t(step.part),
    title: t(step.title),
    lede: read(step.lede),
    blocks: step.blocks.map(({ title, text, items, ...block }) => ({
        ...block, ...(title && { title: t(title) }), ...(text && { text: read(text) }), ...(items && { items: items.map(read) }),
    })),
});

// Learn's steps in the page's language: the tutorial's, then the app's own that use the device.
export function stepsOf(crossbindVersion, includeDevice = true) {
    const steps = tutorialSteps({
        lesson: (sample) => `/tutorial/${sample}/`,
        guide: (slug = '') => (slug ? `/guide/${slug}/` : '/guide/'),
        reference: (slug) => `/reference/${slug}/`,
        libraries: '/extensions/#libraries',
        playground: '/playground/',
        createCommand: createCommandOf(crossbindVersion),
        fill: t,
    });
    return (includeDevice ? [...steps, ...DEVICE_STEPS] : steps).map(stepIn);
}

export const sectionsOf = (steps) => tutorialSections(steps);

// Where a sample's or a device step's module built ahead of time lies among the app's own files (scripts/samples.mjs).
const CARRIED = new Set([...SAMPLE_LIST.map(({ id }) => id), ...DEVICE_STEPS.map(({ sample }) => sample)]);
// Only the public demo has this catalogue. It has no account or device services.
const siteSamples = globalThis.__crossbind_site_samples ?? null;
export const SITE_DEMO = siteSamples !== null;
export function appPrebuilt(id) {
    if (!CARRIED.has(id)) return null;
    if (SITE_DEMO) return siteSamples[id] ?? null;
    return { script: `/samples/${id}/sample.js`, wasm: `/samples/${id}/sample.wasm`, imports: `/samples/${id}/imports.json` };
}

// Why Run is off where a project needs a compile and no account is signed in: the app compiles nothing of its user's own
// without one.
export const COMPILE_OFF = Object.freeze({
    learn: msg('Sign in to compile your own C++ and Rust. The step runs as it is.'),
    playground: msg('Sign in to compile your own C++ and Rust. The samples run as they are.'),
});

// @crossbind/learn's editor, console and lessons take their colours as values: the page's own variables, which
// [data-theme] keys, so that they follow the theme with no state of their own.
export const TOKENS = Object.freeze({
    sans: 'var(--sans)',
    mono: 'var(--mono)',
    text: 'var(--text)',
    textDim: 'var(--dim)',
    accent: 'var(--accent)',
    accentText: 'var(--accent)',
    warn: 'var(--warn)',
    border: 'transparent',
    codeSurface: 'var(--panel)',
    codeBg: 'var(--code-bg)',
    codeText: 'var(--code)',
    codeMuted: 'var(--code-muted)',
    codeStr: 'var(--code-str)',
    codeKey: 'var(--code-key)',
    codeAccent: 'var(--code-num)',
});

export const ABOUT = msg('crossbind Lab is an educational developer tool for learning to build with C++, Rust and JavaScript.');
// The session protocols the app takes: LEAST_PROTOCOL and MOST_PROTOCOL in extensions/preview/native/preview.h.
export const PROTOCOLS = Object.freeze({ least: 1, most: 1 });
export const protocolLine = ({ least, most }) => (least === most ? t('Preview protocol {least}', { least }) : t('Preview protocols {least} to {most}', { least, most }));

// A bench's files in the order of its tabs: the native files, headers first, main.js, the project's other scripts, and
// the config the compiler writes, for a project with packages or Rust of its own.
export const MAIN = 'main.js';
export const CONFIG = 'crossbind.config.js';
const isHeader = (name) => /\.(?:h|hh|hpp|hxx)$/.test(name);
export function filesOf(project) {
    const names = Object.keys(project.files);
    const natives = names.filter((name) => name.startsWith('native/'))
        .sort((a, b) => Number(isHeader(b)) - Number(isHeader(a)) || a.localeCompare(b));
    const scripts = names.filter((name) => name !== MAIN && !name.startsWith('native/')).sort();
    const hasConfig = project.packages.length > 0 || hasRustSource(names) || hasHeaders(names);
    return [...natives, ...(MAIN in project.files ? [MAIN] : []), ...scripts, ...(hasConfig ? [CONFIG] : [])];
}
export const shortName = (name) => name.replace(/^native\//, '');

// The theme follows the system's: [data-theme] on the root, on which the styles key their variables.
export function followTheme(root, media) {
    const apply = () => {
        root.dataset.theme = media.matches ? 'dark' : 'light';
    };
    apply();
    media.addEventListener('change', apply);
}
