import TEMPLATE_MANIFEST from '../../../tooling/create-app/src/manifest.json' with { type: 'json' };
import packagesCatalog from '../../generated/packages-catalog.js';
import { mobileSummaries } from '../extensions/mobile.js';
import { APP_LIST, appHref } from '../apps/appList.js';
import { libraryHref, REPO_URL } from '../data.js';
import { fill, msg } from '../i18n/index.js';
import { isLive } from '../live/runtime.js';
import { CATEGORY_LABELS, PORTS } from '../ports/catalog.js';
import { RELEASE } from '../release.js';

// /examples/: every library app with a picture of what it shows, by the catalog's categories, then a start for every
// create-crossbind template and OpenXR example, and each app's own page. The templates come
// from create-crossbind's own manifest, the apps from apps/appList.js, their categories and libraries from the ports
// catalog, and the pictures from the apps themselves (scripts/site/capture-app-previews.mjs). ExamplesPage.jsx lays
// it out; the blocks below are what search and llms.txt read.

const portOf = (family) => PORTS.find((port) => port.family === family);
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const groupApps = (apps) => Object.entries(CATEGORY_LABELS)
    .map(([category, label]) => ({
        id: slug(label),
        label,
        apps: apps.filter((app) => portOf(app.family)?.category === category).map((app) => ({
            ...app,
            library: portOf(app.family).name,
            href: appHref(app.id),
        })),
    }))
    .filter((group) => group.apps.length > 0);

// Each app's own page: ExamplePage.jsx runs it, against the module `demo` names.
export const examplePages = (apps) => apps.map((app) => {
    const { name, nativeVersion } = portOf(app.family);
    const library = { library: name, version: nativeVersion };
    return {
        kind: 'example',
        slug: app.id,
        title: app.title,
        description: fill('An app on {library} {version}, compiled to WebAssembly by crossbind, that runs in your browser.', library),
        lede: fill('Runs [{library} {version}]({href}) in your browser, compiled to WebAssembly by crossbind. Nothing is uploaded.', { ...library, href: libraryHref(app.family) }),
        section: 'Examples',
        path: `/examples/${app.id}`,
        href: appHref(app.id),
        demo: `lib-${app.family}`,
        blocks: [],
    };
});

// An app is listed, and has its page, where its library's module was built into the site.
const LIVE_APPS = APP_LIST.filter((app) => isLive(`lib-${app.family}`));
export const APP_GROUPS = groupApps(LIVE_APPS);
export const APP_COUNT = LIVE_APPS.length;
export const LIBRARY_COUNT = new Set(LIVE_APPS.map((app) => app.family)).size;
export const EXAMPLE_PAGES = examplePages(LIVE_APPS);

// create-crossbind's groups, named as a reader looks for them.
const GROUP_LABELS = [
    ['Web', msg('Web')], ['Backend', msg('Node.js')], ['Mobile', msg('Mobile')], ['Desktop', msg('Desktop')], ['Cloud', msg('Edge')],
    ['Native', msg('Executable')], ['Library', msg('Library')], ['Extension', msg('Extension')],
];
// The folder a command scaffolds, whose name a library's and an extension's package take.
const TEMPLATE_DIRS = { lib: 'my-lib', extension: 'my-extension' };
const CREATOR_REF = `create-crossbind@${RELEASE.companions['create-crossbind'].version}`;
const quoted = (word) => (/\s/.test(word) ? `"${word}"` : word);

// Until the generator and all the services ship, show how to run the app in the repository.
export function servicesPublished(catalog = packagesCatalog) {
    const published = new Set(catalog.packages.filter(pkg => pkg.version).map(pkg => pkg.name));
    return catalog.creatorTemplates.includes('mobile-services')
        && ['app', ...Object.keys(mobileSummaries)].every(name => published.has('@crossbind/extension-' + name));
}

export const TEMPLATE_GROUPS = GROUP_LABELS.map(([group, label]) => ({
    id: slug(label),
    label,
    templates: TEMPLATE_MANIFEST.filter((template) => template.group === group).map((template) => {
        const workspace = (template.key === 'mobile-services' && !servicesPublished())
            || (template.key === 'web-threejs-vr' && !packagesCatalog.creatorTemplates.includes(template.key));
        const name = [template.framework === label ? null : template.framework, template.label].filter(Boolean).join(' · ');
        return {
            key: template.key,
            label: name,
            title: name === label ? name : `${label} · ${name}`,
            command: `npm create crossbind${RELEASE.distTagSuffix} -- ${TEMPLATE_DIRS[template.kind] ?? 'my-app'} ${[template.group, template.framework, template.label].filter(Boolean).map(quoted).join(' ')}`,
            source: `${REPO_URL}/tree/${workspace ? 'main' : CREATOR_REF}/${template.source}`,
            workspace,
        };
    }),
})).filter((group) => group.templates.length > 0);

// The two native OpenXR projects build from the checkout.
const openxr = (key, label) => ({
    key, label, title: `OpenXR · ${label}`, workspace: true, source: `${REPO_URL}/tree/main/examples/${key}`,
});
export const PROJECT_GROUPS = [...TEMPLATE_GROUPS, {
    id: 'openxr',
    label: msg('OpenXR'),
    templates: [
        openxr('app-openxr', 'Signal lights'),
        openxr('godot-openxr', 'Pulse (Godot)'),
    ],
}];

const WORKSPACE_SCRIPTS = {
    'mobile-services': ['ios', 'android'],
    'web-threejs-vr': ['dev'],
    'app-openxr': ['build:android', 'build:windows'],
    'godot-openxr': ['build:android', 'build:windows', 'build:linux'],
};

export function commandsFor(template) {
    if (!template.workspace) return [template.command];
    return WORKSPACE_SCRIPTS[template.key].map(script => `pnpm --dir examples/${template.key} run ${script}`);
}

// The template the page opens on: the most common start.
export const DEFAULT_TEMPLATE = 'web-react-vite';

const mobileServices = TEMPLATE_GROUPS.find(group => group.id === 'mobile').templates.find(entry => entry.key === 'mobile-services');
export const serviceTemplateFor = name => Object.hasOwn(mobileSummaries, name) ? mobileServices : undefined;

// How many apps are live is the site build's, so the sentences that count them are templates.
const counts = { apps: APP_COUNT, libraries: LIBRARY_COUNT };
const lede = fill('{apps} apps on {libraries} open-source libraries, from GDAL and OpenSSL to SQLite, compiled to WebAssembly by crossbind. Open one with your own files, and read the C++ and JavaScript behind it.', counts);

export default {
    kind: 'examples',
    slug: 'examples',
    title: 'Examples',
    description: fill('{apps} apps on {libraries} open-source C and C++ libraries running in the browser, each with its code, and a start for every create-crossbind template: web, Node.js, mobile, desktop, edge, executables, libraries and app extensions.', counts),
    lede,
    section: 'Examples',
    path: '/examples',
    href: '/examples/',
    blocks: [
        ...APP_GROUPS.flatMap((group) => [
            { type: 'h2', id: group.id, text: group.label },
            { type: 'ul', items: group.apps.map(({ title, id, library }) => fill('[{title}](/examples/{id}/), with {library}', { title, id, library }, ['title'])) },
        ]),
        { type: 'h2', id: 'start', text: 'Start a project' },
        {
            type: 'ul',
            items: PROJECT_GROUPS.flatMap((group) => group.templates.flatMap((entry) =>
                commandsFor(entry).map((command) => fill('{title}: `{command}` ([source]({source}))', { title: entry.title, command, source: entry.source }, ['title'])))),
        },
    ],
};
