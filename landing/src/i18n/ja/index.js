import { HERO_LEDE } from '../../data.js';
import agent from './agent.js';
import appUi from './app-ui/index.js';
import apps from './apps.js';
import changelog from './changelog.js';
import releaseNotes from '../../../generated/changelog-ja.js';
import examples from './examples.js';
import extensions from './extensions/index.js';
import guide, { sections } from './guide/index.js';
import integrations from './integrations.js';
import license from './license.js';
import packagePages from './package-pages.js';
import packages from './packages.js';
import playground from './playground.js';
import playgroundPackages from './playground-packages.js';
import playgroundService from './playground-service.js';
import portFrame from './ports/frame.js';
import ports from './ports/index.js';
import portSummaries from './ports/summaries.js';
import privacy from './privacy.js';
import samples from './samples.js';
import support from './support.js';
import terms from './terms.js';
import tutorial from './tutorial/index.js';
import uiSource from './ui.js';

// Newlines mark the lede's BudouX phrase boundaries. The share image and other plain-text consumers read whole sentences.
const heroLedePhrases = HERO_LEDE.map((key) => uiSource[key].split('\n'));
const ui = { ...uiSource, ...Object.fromEntries(HERO_LEDE.map((key, i) => [key, heroLedePhrases[i].join('')])) };

// Each page in Japanese by its path, with its catalog; a page is listed once every string on it is in Japanese. A path
// ending in /* stands for that page and every page under it, which share the catalog: /packages/ and each package's.
const pageCatalogs = {
    ...guide, ...tutorial, '/playground/': playground, '/integrations/': integrations, '/examples/': examples, ...extensions,
    '/ports/': portFrame, ...ports, '/changelog/': changelog, '/packages/*': packagePages,
    '/agent/': agent, '/support/': support, '/privacy/': privacy, '/terms/': terms, '/license/': license,
};

// test/i18n.test.mjs holds the strings and the lists together, and GLOSSARY.md holds the words. `messages` is every
// catalog in one: each page's, the frame's and the playground's controls (ui.js), what the packages say of themselves
// (packages.js for the extensions, playground-packages.js for the playground's), the playground samples' and the demo
// apps' titles (samples.js, apps.js), what the demo apps say (app-ui/) and what the playground service answers with
// (playground-service.js).
export default {
    pages: ['/', ...Object.keys(pageCatalogs)],
    messages: Object.assign({}, ...Object.values(pageCatalogs), packages, playgroundPackages, samples, apps, appUi, playgroundService, portSummaries, ui),
    sections,
    ui,
    heroLedePhrases,
    guide,
    pageCatalogs,
    packages,
    playgroundPackages,
    samples,
    apps,
    appUi,
    playgroundService,
    portSummaries,
    // Each release's note in Japanese, by version: { translates, blocks } (scripts/site/prepare-site.mjs).
    releaseNotes,
};
