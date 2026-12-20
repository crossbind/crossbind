// The panel's addresses, which the Worker answers (worker/panel.js) and the client draws. A segment after a colon is a
// name of the route's parameter.
const ROUTES = Object.entries({
    projects: '/',
    new: '/new',
    project: '/p/:project',
    versions: '/p/:project/versions',
    version: '/p/:project/versions/:version',
    publish: '/p/:project/publish',
    builds: '/p/:project/builds',
    build: '/p/:project/builds/:build',
    previews: '/p/:project/previews',
    ci: '/p/:project/ci',
    projectSettings: '/p/:project/settings',
    usage: '/usage',
    workspaceUsage: '/usage/:account',
    members: '/members',
    join: '/join',
    settings: '/settings',
    operations: '/operations',
}).map(([name, path]) => ({ name, path, segments: path.split('/') }));
const VALUE = /^[\w-]{1,128}$/;
// A version is its number, r1 the first.
const VALUES = { ':version': /^[1-9]\d{0,8}$/ };

const read = (segments, parts) => segments.every((segment, i) => (segment.startsWith(':') ? (VALUES[segment] ?? VALUE).test(parts[i]) : segment === parts[i]));

// The route of an address and its parameters, or null: `/p/x/versions` is { name: 'versions', project: 'x' }.
export function matchRoute(pathname) {
    const parts = pathname.split('/');
    const route = ROUTES.find(({ segments }) => segments.length === parts.length && read(segments, parts));
    if (!route) return null;
    if (route.name === 'workspaceUsage') return { name: 'usage', account: parts[2] };
    return Object.fromEntries([['name', route.name], ...route.segments.map((segment, i) => [segment, parts[i]]).filter(([segment]) => segment.startsWith(':')).map(([segment, value]) => [segment.slice(1), value])]);
}

export function pathTo(name, params = {}) {
    const { path } = ROUTES.find((route) => route.name === name);
    return path.replace(/:(\w+)/g, (_, key) => params[key]);
}

export const usagePath = (account) => pathTo('workspaceUsage', { account });
