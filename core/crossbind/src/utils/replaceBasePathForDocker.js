import path from 'node:path';

export const DOCKER_BASE = '/tmp/crossbind/live';

// Whether a container, which sees the project's base alone, sees dir.
export function isUnderBase(dir, basePath) {
    const relative = path.relative(basePath, path.resolve(dir));
    return !/^\.\.(?:[\\/]|$)/.test(relative) && !path.isAbsolute(relative);
}

// node:path writes a Windows path with backslashes and upath with forward slashes, so a Windows base matches either,
// case-insensitively as Windows compares paths, and the rest of the path turns to the container's forward slashes.
function replaceInString(text, basePath) {
    if (!/^[A-Za-z]:\//.test(basePath)) return text.replaceAll(basePath, DOCKER_BASE);
    const base = basePath.split('/').map((part) => RegExp.escape(part)).join('[\\\\/]');
    return text.replace(new RegExp(`${base}((?:[\\\\/][^\\\\/\\s;:"',]*)*)`, 'gi'), (match, rest) => `${DOCKER_BASE}${rest.replaceAll('\\', '/')}`);
}

export default function replaceBasePathForDocker(data, basePath) {
    if (typeof data === 'string' || data instanceof String) {
        return replaceInString(String(data), basePath);
    }
    if (Array.isArray(data)) {
        return data.map((d) => replaceBasePathForDocker(d, basePath));
    }
    if (typeof data === 'object' && data !== null) {
        const newData = {};
        Object.entries(data).forEach(([key, value]) => {
            newData[key] = replaceBasePathForDocker(value, basePath);
        });
        return newData;
    }
    return data;
}
