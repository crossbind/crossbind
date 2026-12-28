import { statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

function headers(directories, names, hint) {
    const paths = names.map(name => directories.map(dir => join(dir, name)).find(file => {
        const stat = statSync(file, { throwIfNoEntry: false });
        return stat?.isFile() && stat.size > 0;
    }));
    const missing = names.filter((_, index) => !paths[index]);
    if (missing.length) {
        throw new Error(`Missing or empty ${missing.join(', ')} in ${directories.join(' or ')}. ${hint}`);
    }
    return { paths, flags: directories.flatMap(dir => ['-I', dir]) };
}

function adobe(root) {
    const hint = 'Set UXP_HYBRID_SDK to the extracted Adobe UXP Hybrid Plugin SDK root containing src/api and src/utilities.';
    if (typeof root !== 'string' || !root.trim()) throw new Error(hint);
    const directories = ['api', 'utilities'].map(dir => resolve(root, 'src', dir));
    return headers(directories, ['UxpAddon.h', 'UxpAddonTypes.h', 'UxpAddonShared.h'], hint);
}

function host(root) {
    const directory = resolve(root || join(dirname(process.execPath), '../include/node'));
    const names = ['node_api.h', 'node_api_types.h', 'js_native_api.h', 'js_native_api_types.h'];
    const result = headers([directory], names, 'Set NODE_INCLUDE_DIR to the include/node directory for Node.js ' + process.version + '.');
    result.flags.unshift('-DCROSSBIND_NODE_CHECK');
    return result;
}

export const sdkIncludes = root => adobe(root).flags;
export const nodeIncludes = root => host(root).flags;
export const nativeHeaders = options => options.node ? host(options.include) : adobe(options.sdk);
