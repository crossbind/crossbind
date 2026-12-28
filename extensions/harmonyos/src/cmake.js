import { readFileSync } from 'node:fs';

// Keep names and paths literal in the generated project, including in a directory
// that is later moved to another user's machine.
function source(file) {
    if (typeof file !== 'string' || !file.split('/').every(part => /^\w[\w.-]*$/.test(part))) {
        throw new Error('Invalid HarmonyOS native source path: ' + file);
    }
    return '"sources/' + file + '"';
}

export function cmake({ modules }) {
    const lines = [readFileSync(new URL('module.cmake', import.meta.url), 'utf8').trimEnd()];
    for (const [name, { bridge, cpp = [], rust }] of Object.entries(modules)) {
        if (!/^[A-Za-z_]\w*$/.test(name)) throw new Error('Invalid HarmonyOS module name: ' + name);
        const files = [bridge, ...cpp].map(source).join(' ');
        lines.push('', 'add_library(cb_' + name + ' SHARED ' + files + ')', 'crossbind_module(' + name + ')');
        if (rust) lines.push('crossbind_rust(' + name + ' ' + source(rust) + ')');
    }
    return lines.join('\n') + '\n';
}
