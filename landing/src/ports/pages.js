import LIBRARY_EXAMPLES from '../../generated/library-examples.js';
import { libraryHref } from '../data.js';
import { guideHref } from '../guide/nav.js';
import { fill, msg } from '../i18n/index.js';
import {
    PORTS, publishedLibraryTargets, publishedTarget, TARGET_LABELS, WASI_TOOL_PORTS,
} from './catalog.js';
import { installTabs } from './platforms.js';
import { platformsOfTargets } from '../extensions/registry.js';
import { RELEASE } from '../release.js';

// Each library's page at /extensions/<family>/ and its row on /extensions/ (pages/extensions.js). Every fact comes from
// the generated catalog and the checked usage examples; the prose here only frames them. Must stay importable from
// Node with no JSX.

export const PORTS_BASE = '/extensions';
export const portHref = libraryHref;

// The id the checked command-line program keeps on the page; the ports' READMEs link to it.
const PROGRAM_ID = 'wasi-program';

const examplesOf = (port) => LIBRARY_EXAMPLES[port.family] ?? null;

// The first header of the library a checked JavaScript only example imports, with one name it takes
// from it, so the install tabs show an import the site build has run.
function headerImportOf(library) {
    for (const example of library?.examples ?? []) {
        if (!example.direct || example.direct.impossible) continue;
        const match = example.direct.usage.match(/import\s*\{([^}]*)\}\s*from\s*'(@crossbind\/extension-[^']+\.h)'/);
        const name = match?.[1].split(',').map((part) => part.trim().split(/\s+/)[0]).find((part) => part && part !== 'initNative');
        if (name) return { header: match[2], name };
    }
    return null;
}

function installBlocks(port) {
    const library = examplesOf(port);
    const tabs = installTabs(port, { programId: library?.wasi ? PROGRAM_ID : null, headerImport: headerImportOf(library) });
    if (!tabs.length || !port.published) return [];
    return [{ type: 'h2', id: 'install', text: msg('Install') }, { type: 'tabs', tabs }];
}

// What the examples are, by whether the library has JavaScript only examples and a WASI program.
function examplesIntro(port, direct, program) {
    if (direct && program) {
        return fill("Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.", { name: port.name });
    }
    if (direct) {
        return fill("Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.", { name: port.name });
    }
    if (program) return msg('Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.');
    return msg('Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.');
}

// The checked examples, folded so their titles read as a list of tasks: the JavaScript ones, the
// setup their JavaScript only versions need, and last a whole C++ program built for WASI.
function examplesBlocks(port) {
    const library = examplesOf(port);
    if (!library) return [];
    const { direct, wasi: program } = library;
    return [
        { type: 'h2', id: 'examples', text: msg('Examples') },
        { type: 'p', text: examplesIntro(port, direct, program) },
        ...library.examples.map((example) => ({ type: 'example', demo: library.demo, example, runnable: true, direct, open: false })),
        ...(direct?.config?.length
            ? [
                  {
                      type: 'details',
                      summary: msg('Setup for the JavaScript only examples'),
                      blocks: [
                          { type: 'p', text: msg('Imported straight from JavaScript, the headers need this configuration today; its comments say why.') },
                          ...direct.config.map(({ file, code }) => ({ type: 'code', file, code })),
                      ],
                  },
              ]
            : []),
        ...(program
            ? [
                  {
                      type: 'details',
                      id: PROGRAM_ID,
                      summary: program.title,
                      blocks: [
                          { type: 'p', text: program.summary },
                          { type: 'code', file: 'crossbind.config.js', code: program.config },
                          { type: 'code', file: program.sourceFile, code: program.source },
                          { type: 'code', file: 'shell', code: program.commands.join('\n') },
                          { type: 'code', file: 'output', code: program.expected.join('\n') },
                      ],
                  },
              ]
            : []),
    ];
}

function detailPage(port) {
    const targets = publishedLibraryTargets(port).map((target) => TARGET_LABELS[target.target]);
    return {
        kind: 'port',
        slug: port.family,
        title: port.name,
        description: fill('{summary}. Prebuilt for {targets}.', { summary: port.summary, targets: targets.length ? targets : [msg('no published target yet')] }, ['summary', 'targets']),
        lede: fill('{summary}.', { summary: port.summary }, ['summary']),
        section: 'Extensions',
        path: `${PORTS_BASE}/${port.family}`,
        href: portHref(port.family),
        port,
        links: [
            { label: 'npm', href: `https://www.npmjs.com/package/${port.npm}` },
            { label: msg('Build recipe'), href: port.repositoryUrl },
            { label: msg('Upstream source'), href: port.upstreamSource },
        ],
        // `apps` marks where the page puts the live apps; nothing renders the block itself.
        blocks: [...installBlocks(port), { type: 'apps' }, ...examplesBlocks(port)],
    };
}

export const PORT_PAGES = PORTS.map(detailPage);

// The targets every library is published for, named the way the Libraries heading's line reads.
const SHIPPED_FOR = [
    ['wasm', msg('Web and Node.js')], ['android', msg('Android')], ['ios', msg('iOS')], ['darwin', msg('macOS')],
    ['linux', msg('Linux')], ['linuxmusl', msg('Linux (musl)')], ['win32', msg('Windows')], ['wasi', msg('WASI')],
];
const shippedEverywhere = SHIPPED_FOR.filter(([target]) => PORTS.filter(({ published }) => published).every((port) => publishedTarget(port, target))).map(([, label]) => label);

// "… and shipped for Web and Node.js, Android and iOS": what the release ships every library for, if anything, under
// the Libraries heading of /extensions/.
function librariesIntro(shipped) {
    if (shipped.length > 1) {
        return fill('Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.', { targets: shipped.slice(0, -1), last: shipped.at(-1) }, ['targets', 'last']);
    }
    if (shipped.length === 1) return fill('Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.', { last: shipped[0] }, ['last']);
    return msg('Prebuilt C and C++ libraries, each compiled from its pinned upstream source.');
}

export const LIBRARIES_INTRO = librariesIntro(shippedEverywhere);

// A library's row on /extensions/, under its category: what a reader picks a library by, the platforms of the targets
// npm serves and the line that adds it, where npm serves it.
export const LIBRARY_ROWS = PORTS.map((port) => ({
    kind: 'library',
    role: 'library',
    id: port.family,
    category: port.category,
    keywords: port.keywords,
    name: port.name,
    package: port.npm,
    summary: port.summary,
    version: port.nativeVersion,
    license: port.license,
    platforms: platformsOfTargets(port.targets.filter(({ published }) => published).map(({ target }) => target)),
    install: port.published ? `npx crossbind add ${port.npm}${RELEASE.distTagSuffix}` : null,
    href: portHref(port.family),
}));

// The closing line of /extensions/ on the libraries that ship command-line tools, where any do.
export const WASI_TOOLS_BLOCKS = WASI_TOOL_PORTS.length
    ? [{ type: 'p', text: fill('{count} of the libraries also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).', { count: WASI_TOOL_PORTS.length, href: guideHref('executables') }) }]
    : [];
