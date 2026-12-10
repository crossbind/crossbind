import { LANGUAGES, pathIn } from './i18n/index.js';
import { twinPath } from './llms/twin.js';
import { REFERENCE_SECTIONS } from './reference/nav.js';

// A reference group's address opens the group's first page, as /reference/config/ opens crossbind.config.js. The
// CLI's overview is at its group's own address.
const GROUP_ROOTS = REFERENCE_SECTIONS.map(({ pages: [first] }) => [first.href.replace(/[^/]+\/$/, ''), first.href]).filter(
    ([root]) => root !== '/reference/',
);

// Pages that moved, by their old address: the guide's slugs that changed and its four pages that became the
// reference's (Dec 2026), the reference's own address, which opens its first page, and its groups'. The build writes
// their rules into _redirects in every language: the address with its slash and without, and its Markdown twin.
export const MOVED_PAGES = Object.freeze({
    '/guide/bindings/': '/guide/cpp/',
    '/guide/libraries/': '/guide/prebuilt-libraries/',
    '/guide/extensions/': '/guide/using-extensions/',
    '/guide/publishing/': '/guide/publishing-a-library/',
    '/guide/filesystem/': '/guide/files/',
    '/guide/assets/': '/guide/data-files/',
    '/guide/threading/': '/guide/threads/',
    '/guide/architecture/': '/guide/how-it-works/',
    '/guide/bundler-plugins/': '/reference/extension-options/tools/',
    '/guide/configuration/': '/reference/config/crossbind-config/',
    '/guide/runtime-api/': '/reference/js/init-native/',
    '/guide/cli/': '/reference/cli/',
    '/reference/': '/reference/cli/',
    ...Object.fromEntries(GROUP_ROOTS),
});

// The repository's reference documents, docs/api, which the site served in English as /api/<file>.md until the guide
// and the reference took them in (Dec 2026). Each leads to the Markdown of the page that holds most of it; anchors
// cannot follow.
export const MOVED_API_DOCUMENTS = Object.freeze({
    'README.md': '/guide/',
    'app.md': '/guide/apps/',
    'build-state.md': '/reference/config/build-state/',
    'conan.md': '/guide/conan/',
    'cpp-binding-rules.md': '/reference/bindings/cpp/',
    'crossbind-build.md': '/reference/config/crossbind-build/',
    'crossbind-config.md': '/reference/config/crossbind-config/',
    'extensions.md': '/reference/extension-api/descriptor/',
    'filesystem.md': '/guide/files/',
    'init.md': '/reference/js/init-native/',
    'lifecycle-and-types.md': '/guide/object-lifetime/',
    'native.md': '/guide/prebuilt-libraries/',
    'overrides.md': '/reference/config/overrides/',
    'performance.md': '/guide/performance/',
    'remote-runner.md': '/guide/remote-builds/',
    'rust.md': '/guide/rust/',
    'swig-escape.md': '/guide/custom-bindings/',
    'threading.md': '/guide/threads/',
    'troubleshooting.md': '/guide/troubleshooting/',
    'wasi.md': '/guide/executables/',
});

// Where the generated rules go in public/_redirects: above its first rule with a splat, from which Cloudflare counts
// every rule as dynamic.
export const SPLATS_MARK = '# Splats, after every exact address';

export function movedPageRules() {
    return Object.entries(MOVED_PAGES).flatMap(([from, to]) => LANGUAGES.flatMap(({ code }) => {
        const [old, now] = [pathIn(code, from), pathIn(code, to)];
        return [`${old.slice(0, -1)} ${now} 301`, `${old} ${now} 301`, `${twinPath(old)} ${twinPath(now)} 301`];
    }));
}

export const movedDocumentRules = () => Object.entries(MOVED_API_DOCUMENTS).map(([file, to]) => `/api/${file} ${twinPath(to)} 301`);

// public/_redirects as the build writes it to dist/: with the moved pages' and documents' rules above its splats.
export function withMovedPages(redirects) {
    const at = redirects.indexOf(SPLATS_MARK);
    if (at < 0) throw new Error(`public/_redirects has no "${SPLATS_MARK}" line to write the moved pages' rules above.`);
    const block = [
        '# Pages that moved, in every language, and the documents /api/ served (src/moved-pages.js; written by the build)',
        ...movedPageRules(),
        ...movedDocumentRules(),
    ];
    return `${redirects.slice(0, at)}${block.join('\n')}\n\n${redirects.slice(at)}`;
}
