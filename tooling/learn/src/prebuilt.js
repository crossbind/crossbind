import { servesProject } from './project.js';
import { ENGLISH } from './text.js';

// A sample's module built ahead of time, where the caller keeps it: { script, wasm, imports }, the addresses of its
// loader, its wasm and its import list. A sample with none compiles like any other code.

// A module built before the samples imported their natives has no import list, so its sample compiles instead.
export const hasPrebuilt = (prebuilt) => Boolean(prebuilt?.imports);

// The sample's prebuilt module stands in for a compile while it serves the project (project.js).
export const canRunPrebuilt = (prebuilt, project, original) => servesProject(project, original) && hasPrebuilt(prebuilt);

async function fetchOk(url, t) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(t('The prebuilt sample did not load ({status}).', { status: response.status }));
    return response;
}

// The loader, the wasm and the import list as the playground compiler answers with them, but the wasm's bytes as they
// are, where a compile's come as base64: text, bytes and parsed JSON.
export async function loadPrebuilt({ script, wasm, imports }, { t } = ENGLISH) {
    const [js, bytes, list] = await Promise.all([
        fetchOk(script, t).then((response) => response.text()),
        fetchOk(wasm, t).then((response) => response.arrayBuffer()),
        fetchOk(imports, t).then((response) => response.json()),
    ]);
    return { js, wasm: new Uint8Array(bytes), imports: list };
}
