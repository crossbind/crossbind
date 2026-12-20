import { SAMPLE_LIST } from '@crossbind/learn/src/sampleList.js';
import { tutorialSections } from '@crossbind/learn/src/sections.js';
import { tutorialSteps } from '@crossbind/learn/src/tutorial.js';
import { hasHeaders, hasRustSource } from '../../tooling/playground/compiler/packages.js';
import { DEVICE_STEPS } from './device.js';
import { APP_NAME } from './name.js';

// What the app's page is made of besides its markup: its areas, the lessons and where their links lead, the samples it
// carries, the colours @crossbind/learn's editor and console take, and what About says. Plain data, so Node tests it.

// A build without Projects has the three others, from its first paint.
const AREAS = Object.freeze(['Learn', 'Playground', 'Projects', 'Settings']);
export const areasOf = (hasProjects) => (hasProjects ? AREAS : AREAS.filter((name) => name !== 'Projects'));

const SITE = 'https://crossbind.dev';
export const PRIVACY_URL = `${SITE}/privacy/`;

// A prerelease of crossbind installs from its channel's dist-tag, as the site's own command does.
const CHANNEL_TAGS = Object.freeze({ beta: '@beta', rc: '@next' });
export const createCommandOf = (version) => `npm create crossbind${CHANNEL_TAGS[/-([a-z]+)\./.exec(version)?.[1]] ?? ''}`;

// The tutorial's steps, whose links lead to the site's own pages, which open outside as a link its user clicks.
export function stepsOf(crossbindVersion) {
    const steps = tutorialSteps({
        lesson: (sample) => `${SITE}/tutorial/${sample}/`,
        guide: (slug = '') => (slug ? `${SITE}/guide/${slug}/` : `${SITE}/guide/`),
        reference: (slug) => `${SITE}/reference/${slug}/`,
        libraries: `${SITE}/ports/`,
        playground: `${SITE}/playground/`,
        createCommand: createCommandOf(crossbindVersion),
    });
    return steps.map((step) => ({ ...step, path: step.sample }));
}

export const sectionsOf = (steps) => tutorialSections(steps);

// Where a sample's or a device step's module built ahead of time lies among the app's own files (scripts/samples.mjs).
const CARRIED = new Set([...SAMPLE_LIST.map(({ id }) => id), ...DEVICE_STEPS.map(({ sample }) => sample)]);
export const appPrebuilt = (id) => (CARRIED.has(id)
    ? { script: `/samples/${id}/sample.js`, wasm: `/samples/${id}/sample.wasm`, imports: `/samples/${id}/imports.json` }
    : null);

// Why Run is off where a project needs a compile and no account is signed in: the app compiles nothing of its user's own
// without one.
export const COMPILE_OFF = Object.freeze({
    learn: 'Sign in to compile your own C++ and Rust. The step runs as it is.',
    playground: 'Sign in to compile your own C++ and Rust. The samples run as they are.',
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

export const ABOUT = `${APP_NAME} is an educational developer tool for learning to build with C++, Rust and JavaScript.`;
// The session protocols the app takes: LEAST_PROTOCOL and MOST_PROTOCOL in extensions/preview/native/preview.h.
export const PROTOCOLS = Object.freeze({ least: 1, most: 1 });
export const protocolLine = ({ least, most }) => (least === most ? `Preview protocol ${least}` : `Preview protocols ${least} to ${most}`);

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
