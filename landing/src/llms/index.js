import { formatPublishedAt } from '../changelog/format.js';
import { CHANGELOG_PAGE } from '../changelog/page.js';
import { changelogHref } from '../changelog/route.js';
import {
    AGENT_PROMPT, AGENT_PROMPT_PATH, BRAND, DISCUSSIONS_URL, REPO_URL, SITE, SITE_DESCRIPTION, SKILL_COMMAND, V1_DOCS_URL,
} from '../data.js';
import { DEMOS } from '../demos.js';
import { GUIDE_SECTIONS } from '../guide/nav.js';
import {
    DEFAULT_LANGUAGE, isTranslated, LANGUAGES, localizePath, msg, pathIn, sectionLabel, translate,
} from '../i18n/index.js';
import AGENT_PAGE from '../pages/agent.js';
import EXAMPLES_PAGE, { TEMPLATE_GROUPS } from '../pages/examples.js';
import EXTENSIONS_PAGE, { EXTENSION_PAGES } from '../pages/extensions.js';
import LICENSE_PAGE from '../pages/license.js';
import PACKAGES_PAGE, { PACKAGE_PAGES } from '../pages/packages.js';
import { TUTORIAL_PAGES } from '../pages/tutorial.js';
import { PORT_PAGES } from '../ports/pages.js';
import { RELEASE } from '../release.js';
import { API_DOCS_BASE, readApiDocs } from './apiDocs.js';
import {
    pageDocument, resolveLink, siteDocuments, translatedDocuments, twinPath, twinUrl,
} from './documents.js';
import { shiftHeadings } from './markdown.js';

// The facts an agent gets wrong most often, kept in front of both llms files.
const ESSENTIALS = [
    msg('Browser, Node.js and edge builds are WebAssembly with a target-specific JavaScript loader; React Native runs native iOS and Android libraries through JSI, and Expo needs a development build.'),
    msg('WASI is a separate C/C++ command target: no JavaScript host, no `initNative()`, a WASI runtime such as wasmtime 47+ required, and no Rust yet.'),
    msg('A prebuilt library skips compiling the upstream code; your own code, the generated bindings and the final link still go through the build toolchain, and `crossbind add` installs its platform variant for each target you build.'),
    msg('`crossbind.config.js` is build-time configuration and `initNative(opts)` is runtime configuration; await `initNative()`, and with `useWorker: true` await every call.'),
    msg("Browser multithreading (`runtime: 'mt'`) needs COOP/COEP headers in production; `useWorker` is an independent choice that crossbind's OPFS integration requires."),
];

const API_DOC_TITLES = {
    'init.md': 'Runtime initialization',
    'crossbind-config.md': 'Application configuration',
    'crossbind-build.md': 'Package build hooks',
    'build-state.md': 'Build state and targets',
    'filesystem.md': 'Filesystem',
    'threading.md': 'Threading',
    'cpp-binding-rules.md': 'C++ binding rules',
    'rust.md': 'Rust bindings',
    'conan.md': 'Conan packages',
    'wasi.md': 'WASI commands and HTTP components',
    'native.md': 'Native platforms',
    'swig-escape.md': 'Custom SWIG interfaces',
    'overrides.md': 'Build overrides',
    'performance.md': 'Performance',
    'troubleshooting.md': 'Troubleshooting',
    'lifecycle-and-types.md': 'Lifecycle and TypeScript',
};

const REFERENCE_DOCUMENTS = [
    ['init.md', '`initNative(opts)` - the runtime entry point and the module helpers it returns.'],
    ['crossbind-config.md', '`crossbind.config.js` field by field: dependencies, paths, targets, runtime flags.'],
    ['crossbind-build.md', '`crossbind.build.js` lifecycle hooks for package authors.'],
    ['build-state.md', 'the `state` and `target` shapes hooks receive, and the inventory of built-in build targets.'],
    ['filesystem.md', 'OPFS, memfs, node-fs and edge filesystems, and the `useWorker` requirement.'],
    ['threading.md', "`runtime: 'st' | 'mt'`, `useWorker`, COOP/COEP and edge-runtime limits."],
    ['cpp-binding-rules.md', 'what the auto-binder accepts and the wrapper pattern for the rest.'],
    ['rust.md', '`cargo({ … })` and `cargo:` crate imports, app-local `.rs` sources, `rust({ crate })` packages and `crossbind.cargo.lock`.'],
    ['conan.md', '`conan:` imports of C and C++ packages from ConanCenter, `conan({ … })` and `conan.lock`.'],
    ['wasi.md', "`platform: 'wasi'` command builds, `-wasi` prebuilts and `-standalone-wasi` tool packages."],
    ['native.md', 'desktop platforms beyond Node.js addons: native executables and the prebuilt archives in your own C or C++ build.'],
    ['swig-escape.md', 'hand-written SWIG `.i` files when generation is not enough.'],
    ['overrides.md', 'every override mechanism, ordered from least to most invasive.'],
    ['performance.md', 'the default Emscripten and CMake flags, and what is safe to change.'],
    ['troubleshooting.md', 'common errors mapped to the right override.'],
    ['lifecycle-and-types.md', 'what the garbage collector frees and when to call `delete()`, and TypeScript notes.'],
];

const SKILL_URL = `${REPO_URL}/blob/main/agents/skills/crossbind/SKILL.md`;
const apiDocUrl = (file) => `${SITE}${API_DOCS_BASE}/${file}`;
// A language's own copy of a site-wide file: /llms.txt, /tr/llms.txt.
const filePath = (lang, file) => `${lang === DEFAULT_LANGUAGE ? '' : `/${lang}`}/${file}`;
// The language a page is read in: the asked one where the page is translated into it, else English.
const shownIn = (lang, page) => (isTranslated(lang, page.href) ? lang : DEFAULT_LANGUAGE);

function releaseLine(lang) {
    const scaffolder = RELEASE.companions['create-crossbind'];
    return [
        translate(lang, 'Documentation snapshot of {date}: {brand} {version} ({channel} channel, npm dist-tag `{tag}`), published {published} ([changelog]({url})); scaffolder create-crossbind {scaffolder}.', {
            date: formatPublishedAt(RELEASE.resolvedAt, lang),
            brand: BRAND,
            version: RELEASE.version,
            channel: RELEASE.channel,
            tag: RELEASE.distTag,
            published: formatPublishedAt(RELEASE.publishedAt, lang),
            url: resolveLink(localizePath(lang, changelogHref(RELEASE.version))),
            scaffolder: scaffolder.version,
        }),
        ...(RELEASE.distTagSuffix
            ? [translate(lang, 'Install every {brand} package, libraries included, with the `{suffix}` suffix; the default npm tag is older.', { brand: BRAND, suffix: RELEASE.distTagSuffix })]
            : []),
        translate(lang, 'Packages are versioned independently: pin exact versions and keep the lockfile for a setup you can reproduce.'),
    ].join(' ');
}

// A page's line: its title and description in the language, linking its twin there.
function entry(source, lang) {
    const doc = pageDocument(source, shownIn(lang, source));
    return `- [${doc.title}](${doc.url}): ${doc.description}`;
}

const exampleEntries = (lang) => TEMPLATE_GROUPS.flatMap((group) => group.templates.map((template) => {
    const demo = DEMOS.get(template.key);
    const live = demo ? `; ${translate(lang, 'live at {url}', { url: `${SITE}${localizePath(lang, demo.href)}` })}` : '';
    return `- [${translate(lang, template.title)}](${template.source}): \`${template.command}\`${live}`;
}));

// /llms.txt, and /tr/llms.txt in each other language: the index. A title, the home page's summary, the facts an agent
// needs before it reads anything else, then one link per page with the page's own description. A home page's Markdown
// twin is its language's index.
export function renderLlmsIndex(lang = DEFAULT_LANGUAGE) {
    const t = (text, values) => translate(lang, text, values);
    const fullUrl = `${SITE}${filePath(lang, 'llms-full.txt')}`;
    const entries = (pages) => pages.map((page) => entry(page, lang));
    return [
        `# ${BRAND}`,
        '',
        `> ${t(SITE_DESCRIPTION)}`,
        '',
        releaseLine(lang),
        '',
        t('Every page below is also served as Markdown at its own address plus `.md`, and at the address itself to a client that asks for `text/markdown`. [llms-full.txt]({url}) is all of them in one file.', { url: fullUrl }),
        '',
        ...ESSENTIALS.map((item) => `- ${t(item)}`),
        '',
        `## ${t('Guide')}`,
        ...GUIDE_SECTIONS.flatMap((section) => ['', `### ${sectionLabel(lang, section.label)}`, '', ...entries(section.pages)]),
        '',
        `## ${t('Tutorial')}`,
        '',
        ...entries(TUTORIAL_PAGES),
        '',
        `## ${t('API reference')}`,
        '',
        ...(lang === DEFAULT_LANGUAGE ? [] : [t('The API reference documents are in English.'), '']),
        ...REFERENCE_DOCUMENTS.map(([file, summary]) => `- [${file}](${apiDocUrl(file)}): ${summary}`),
        '',
        `## ${t('Extensions')}`,
        '',
        ...entries([EXTENSIONS_PAGE, ...PORT_PAGES, ...EXTENSION_PAGES]),
        '',
        `## ${t('Examples')}`,
        '',
        ...entries([EXAMPLES_PAGE]),
        ...exampleEntries(lang),
        '',
        `## ${t('Agents')}`,
        '',
        ...entries([AGENT_PAGE]),
        `- [SKILL.md](${SKILL_URL}): ${t("the skill's entry point: routing, product-fit and safety rules.")}`,
        `- ${t('Install the skill: {command}', { command: `\`${SKILL_COMMAND}\`` })}`,
        `- [${t('Setup instructions')}](${SITE}${AGENT_PROMPT_PATH}): ${t('install the skill, then add {brand} to the project in the current directory and verify one call.', { brand: BRAND })}`,
        '',
        `## ${t('Changelog')}`,
        '',
        ...entries([CHANGELOG_PAGE]),
        `- [${t('Release notes for {version}', { version: RELEASE.version })}](${resolveLink(localizePath(lang, changelogHref(RELEASE.version)))})`,
        '',
        `## ${t('Packages')}`,
        '',
        ...entries([PACKAGES_PAGE, ...PACKAGE_PAGES]),
        '',
        `## ${t('This index in each language')}`,
        '',
        ...LANGUAGES.map(({ code, name }) => `- [${name}](${SITE}${filePath(code, 'llms.txt')})`),
        '',
        `## ${t('Optional')}`,
        '',
        `- [llms-full.txt](${fullUrl}): ${t('every page in this index as one Markdown file')}`,
        `- [${t('Sitemap')}](${SITE}/sitemap.xml)`,
        `- [GitHub](${REPO_URL}): ${t('source, issues and releases')}`,
        `- [${t('Discussions')}](${DISCUSSIONS_URL})`,
        `- [${t('MIT license')}](${twinUrl(pathIn(shownIn(lang, LICENSE_PAGE), LICENSE_PAGE.path))})`,
        `- [${t('cpp.js 1.x documentation')}](${V1_DOCS_URL}): ${t('the frozen documentation of the previous major')}`,
        '',
    ].join('\n');
}

// One document: a page becomes a prefixed H2 section with its own headings moved down a level.
const section = (doc, title) => ({ title, url: doc.url, markdown: shiftHeadings(doc.markdown.trimEnd(), title) });

// A reference document opens with its own H1; its canonical URL goes right under it.
function withPageLine({ url, markdown }) {
    const [heading, ...rest] = markdown.split('\n');
    return { url, markdown: `${heading}\n\nPage: ${url}\n${rest.join('\n')}` };
}

// /llms-full.txt, and /tr/llms-full.txt in each other language: every document in reading order, separated by rules,
// with a table of contents. The reference documents are docs/api's, in English.
export function renderLlmsFull(lang = DEFAULT_LANGUAGE) {
    const t = (text, values) => translate(lang, text, values);
    const apiDocs = new Map(readApiDocs().map((doc) => [doc.file, doc]));
    const docOf = (item) => pageDocument(item, shownIn(lang, item));
    const named = (item, title) => section(docOf(item), title);
    const prefixed = (item, template) => {
        const doc = docOf(item);
        return section(doc, t(template, { title: doc.title }));
    };

    const sections = [
        ...GUIDE_SECTIONS.flatMap((group) => group.pages).map((item) => prefixed(item, msg('Guide: {title}'))),
        ...TUTORIAL_PAGES.map((item) => prefixed(item, msg('Tutorial: {title}'))),
        ...REFERENCE_DOCUMENTS.flatMap(([file]) => (apiDocs.has(file)
            ? [section(withPageLine(apiDocs.get(file)), t('API: {title}', { title: API_DOC_TITLES[file] ?? file }))]
            : [])),
        named(EXTENSIONS_PAGE, t('Extensions')),
        ...PORT_PAGES.map((item) => prefixed(item, msg('Library: {title}'))),
        ...EXTENSION_PAGES.map((item) => prefixed(item, msg('Extension: {title}'))),
        named(EXAMPLES_PAGE, t('Examples')),
        named(AGENT_PAGE, t('Coding agents')),
        named(CHANGELOG_PAGE, t('Release history')),
        named(PACKAGES_PAGE, t('Packages')),
        ...PACKAGE_PAGES.map((item) => prefixed(item, msg('Package: {title}'))),
    ];

    const header = [
        `# ${t('{brand}: complete documentation', { brand: BRAND })}`,
        '',
        `> ${t(SITE_DESCRIPTION)}`,
        '',
        releaseLine(lang),
        '',
        t('This file combines every page of {site} in reading order: the guide, the tutorial, the API reference documents, the libraries and extensions, the examples, agent setup, the release history and the packages. Each section starts with a `Page:` line naming its address, where the same content is served as Markdown. Use [llms.txt]({url}) to pick a page first; load this file when a task needs the whole picture.', { site: SITE, url: `${SITE}${filePath(lang, 'llms.txt')}` }),
        ...(lang === DEFAULT_LANGUAGE ? [] : ['', t('The API reference documents are in English.')]),
        '',
        `## ${t('Essential distinctions')}`,
        '',
        ...ESSENTIALS.map((item) => `- ${t(item)}`),
        '',
        `## ${t('Contents')}`,
        '',
        ...sections.map((doc) => `- [${doc.title}](${doc.url})`),
    ].join('\n');

    return `${[header, ...sections.map((doc) => doc.markdown)].join('\n\n---\n\n')}\n`;
}

// The index and the whole documentation in one file, in every language. Awaits loadLanguages().
export const llmsFiles = () => LANGUAGES.flatMap(({ code }) => [
    { path: filePath(code, 'llms.txt'), markdown: renderLlmsIndex(code) },
    { path: filePath(code, 'llms-full.txt'), markdown: renderLlmsFull(code) },
]);

// Every Markdown twin the build writes next to the HTML pages, as dist-relative paths, in every language, a home
// page's its language's index: awaits loadLanguages().
export function markdownPages() {
    return [
        ...LANGUAGES.map(({ code }) => ({ path: twinPath(pathIn(code, '/')), markdown: renderLlmsIndex(code) })),
        ...siteDocuments(),
        ...translatedDocuments(),
        ...readApiDocs(),
        // What the home page's one line sends an agent to.
        { path: AGENT_PROMPT_PATH, markdown: AGENT_PROMPT },
    ].map(({ path, markdown }) => ({ path, markdown }));
}
