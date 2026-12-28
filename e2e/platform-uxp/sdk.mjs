import { statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

function requireHeaders(directories, names, hint) {
    const missing = names.filter(header => !directories.some(dir => {
        const file = statSync(join(dir, header), { throwIfNoEntry: false });
        return file?.isFile() && file.size > 0;
    }));
    if (missing.length) {
        throw new Error(`Missing or empty ${missing.join(', ')} in ${directories.join(' or ')}. ${hint}`);
    }
    return directories.flatMap(dir => ['-I', dir]);
}

export function sdkIncludes(root) {
    const hint = 'Set UXP_HYBRID_SDK to the extracted Adobe UXP Hybrid Plugin SDK root containing src/api and src/utilities.';
    if (!root?.trim()) throw new Error(hint);
    const directories = ['api', 'utilities'].map(dir => resolve(root, 'src', dir));
    return requireHeaders(directories, ['UxpAddon.h', 'UxpAddonTypes.h', 'UxpAddonShared.h'], hint);
}

export function nodeIncludes(root) {
    const directory = resolve(root || join(dirname(process.execPath), '../include/node'));
    const headers = ['node_api.h', 'node_api_types.h', 'js_native_api.h', 'js_native_api_types.h'];
    return ['-DCROSSBIND_NODE_CHECK', ...requireHeaders([directory], headers,
        'Set NODE_INCLUDE_DIR to the include/node directory for Node.js ' + process.version + '.')];
}
