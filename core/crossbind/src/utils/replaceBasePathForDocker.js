import path from 'node:path';

export const DOCKER_BASE = '/tmp/crossbind/live';

// Whether dir is below the project's base, which a container sees at DOCKER_BASE; a package outside it is mounted apart.
export function isUnderBase(dir, basePath) {
    const relative = path.relative(basePath, path.resolve(dir));
    return !/^\.\.(?:[\\/]|$)/.test(relative) && !path.isAbsolute(relative);
}

// Match the longest host first, in one pass. An inserted container path may itself start with a host path.
export function containerPaths(mounts) {
    const windows = /^[A-Za-z]:[\\/]/.test(mounts[0].host);
    const key = host => windows ? host.replaceAll('\\', '/').toLowerCase() : host;
    const destinations = new Map(mounts.map(({ host, container }) => [key(host), container]));
    const hosts = [...destinations.keys()].sort((a, b) => b.length - a.length);
    if (!windows) {
        const roots = new RegExp(hosts.map(RegExp.escape).join('|'), 'g');
        return word => word.replace(roots, host => destinations.get(host));
    }
    // node:path and upath can use different separators even within a single argument.
    const roots = hosts.map(host => host.split('/').map(RegExp.escape).join('[\\\\/]'));
    // Allow spaces inside a folder, stopping before the next flag or drive in the same word.
    const suffix = /(?:[\\/](?:[^\\/:\s;"',]| (?!-|[a-z]:))*)*/;
    const paths = new RegExp('(' + roots.join('|') + ')(' + suffix.source + ')', 'gi');
    return word => word.replace(paths, (match, host, rest) => destinations.get(key(host)) + rest.replaceAll('\\', '/'));
}

function replacePaths(data, replace) {
    if (typeof data === 'string' || data instanceof String) {
        return replace(String(data));
    }
    if (Array.isArray(data)) {
        return data.map((d) => replacePaths(d, replace));
    }
    if (typeof data === 'object' && data !== null) {
        const newData = {};
        Object.entries(data).forEach(([key, value]) => {
            newData[key] = replacePaths(value, replace);
        });
        return newData;
    }
    return data;
}

export default function replaceBasePathForDocker(data, basePath) {
    if (!basePath) return data;
    return replacePaths(data, containerPaths([{ host: basePath, container: DOCKER_BASE }]));
}
