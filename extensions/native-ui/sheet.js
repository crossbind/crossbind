import { invoke } from '@crossbind/core-app-page';

let sequence = 0;

function changes(patch, fields) {
    if (patch === undefined) return {};
    if (!patch || typeof patch !== 'object' || Array.isArray(patch)) throw new TypeError('native-ui: invalid sheet changes');
    const { values = {}, hidden } = patch;
    if (!values || typeof values !== 'object' || Array.isArray(values)) throw new TypeError('native-ui: invalid sheet values');
    const edits = Object.entries(values).map(([id, value]) => {
        const field = fields.get(id);
        if (!field || typeof value !== typeof field.value || (typeof value === 'string' && value.includes('\0')))
            throw new TypeError('native-ui: invalid sheet value for ' + id);
        return { id, value };
    });
    if (hidden === undefined) return { edits };
    if (!Array.isArray(hidden) || new Set(hidden).size !== hidden.length || !Array.from(hidden).every(id => fields.has(id)))
        throw new TypeError('native-ui: invalid hidden fields');
    return { edits, hidden: [...hidden] };
}

// Each native edit supersedes the previous callback. Only the current
// presentation can accept a reply, even if a previous callback ignored abort.
export async function reactiveSheet(options, { signal, onChange, validate }) {
    signal?.throwIfAborted();
    const fields = new Map(options.content.filter(part => ['input', 'toggle'].includes(part.type)).map(part => [part.id, part]));
    const id = 'sheet-' + ++sequence;
    const lifetime = new AbortController();
    let active;
    const abort = () => {
        lifetime.abort(signal.reason);
        active?.abort(signal.reason);
    };
    signal?.addEventListener('abort', abort, { once: true });

    async function respond({ kind, revision, values, field, action }) {
        if (lifetime.signal.aborted) return;
        active?.abort();
        const task = new AbortController();
        active = task;
        try {
            let reply;
            if (kind === 'change') {
                reply = changes(await onChange(values, field, task.signal), fields);
            } else if (kind === 'validate') {
                const error = await validate({ action, values }, task.signal);
                if (error != null && (typeof error !== 'string' || !error.trim() || error.includes('\0')))
                    throw new TypeError('native-ui: expected a validation message or null');
                reply = error == null ? {} : { error };
            } else throw new TypeError('native-ui: invalid sheet event');
            if (!task.signal.aborted) {
                await invoke('native-ui.update', { type: 'sheet', id, kind, revision, ...reply }, { signal: task.signal });
            }
        } catch (error) {
            if (!task.signal.aborted) lifetime.abort(error);
        }
    }

    try {
        return await invoke('native-ui.sheet', {
            ...options, id, observe: !!onChange, validate: !!validate,
        }, { signal: lifetime.signal, onMessage: respond });
    } finally {
        signal?.removeEventListener('abort', abort);
        lifetime.abort();
        active?.abort();
    }
}
