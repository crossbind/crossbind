import { views } from './views.js';

const PAGE = 150;
const LIMIT = PAGE * 3;

function count(source) {
    const length = source?.length;
    if (!Number.isInteger(length) || length < 0 || length > 0x7fffffff) throw new RangeError('native-ui: invalid list length');
    return length;
}

// [first, end) is the slice held by the platform. Read only the missing
// edge. Custom renderers can follow the tail of an append-only source.
export function createWindow(source, start = 0) {
    return buildWindow(source, start);
}

function buildWindow(source, start, span = PAGE, offset = Math.floor(PAGE / 2)) {
    const length = count(source);
    const index = start === 'end' ? Math.max(0, length - 1) : start;
    if (!Number.isInteger(index) || index < 0 || index >= Math.max(1, length)) throw new RangeError('native-ui: invalid list index');
    let first = Math.max(0, Math.min(index - offset, length - span));
    let end = Math.min(length, first + span);
    let reading = false;
    function read(from, to) {
        const rows = source.rows(from, to);
        if (!Array.isArray(rows) || rows.length !== to - from) throw new TypeError('native-ui: invalid row batch');
        return rows;
    }
    const initial = { rows: read(first, end), first, more: first > 0, newer: end < length, target: index - first };

    function change(event) {
        if (!['older', 'newer', 'reading', 'live', 'arrived', 'sent'].includes(event))
            throw new TypeError('native-ui: invalid list event');
        if (event === 'reading') {
            reading = true;
            return;
        }
        if (event === 'arrived' && reading) return;
        const size = count(source);
        if (size < end) throw new RangeError('native-ui: reload after shrinking a list');
        const sent = event === 'sent';
        const older = event === 'older';
        const replace = sent && size - end > PAGE;
        const from = older ? Math.max(0, first - PAGE) : replace ? size - PAGE : end;
        const to = older ? first : Math.min(size, from + PAGE);
        const trim = replace ? 0 : Math.max(0, end - first + to - from - LIMIT);
        const rows = read(from, to);
        first = older || replace ? from : first + trim;
        end = older ? end - trim : to;
        const newer = end < size;
        const pin = sent || (!newer && (event === 'live' || event === 'arrived'));
        reading = !pin;
        if (from === to && !sent && !older && event !== 'newer') return;
        return { rows, first, more: first > 0, newer, older, replace, trim, pin, sent };
    }
    return { initial, change };
}

function text(value) {
    if (typeof value !== 'string' || !value.trim() || value.includes('\0')) throw new TypeError('native-ui: invalid list text');
    return value;
}

export function imagePart(child) {
    const src = text(child.src).replace(/^\//, '');
    const radius = child.radius === undefined ? 0 : child.radius;
    if (src.length > 256 || !/^(?:[a-z0-9_-][a-z0-9_.-]*\/)*[a-z0-9_-][a-z0-9_.-]*\.(png|jpe?g)$/i.test(src)
        || !Number.isFinite(radius) || radius < 0 || radius > 24)
        throw new TypeError('native-ui: invalid list image');
    return { type: 'image', src, radius };
}

// Compile a shallow row into plain data. Never send the source object or
// callbacks over the bridge. Each column fits the list's fixed row height.
export function rowParts(row) {
    const children = row?.children;
    if (row?.type !== 'row' || !Array.isArray(children) || !children.length || children.length > 4)
        throw new TypeError('native-ui: expected a row with 1–4 children');
    let columns = 0, images = 0, badges = 0;
    const parts = Array.from(children, child => {
        if (child?.type === 'image') {
            if (++images > 1) throw new TypeError('native-ui: invalid list image');
            return imagePart(child);
        }
        if (child?.type === 'badge') {
            const value = child.value;
            if (++badges > 1 || (typeof value !== 'string' && (!Number.isSafeInteger(value) || value < 0)))
                throw new TypeError('native-ui: invalid list badge');
            return { type: 'badge', value: text(String(value)) };
        }
        const lines = child?.type === 'column' ? child.children : [child];
        if (++columns > 2 || !Array.isArray(lines) || !lines.length || lines.length > 2)
            throw new TypeError('native-ui: invalid list column');
        return { type: 'column', lines: Array.from(lines, line => {
            if (line?.type !== 'text' || (line.bold !== undefined && typeof line.bold !== 'boolean'))
                throw new TypeError('native-ui: invalid list text node');
            return { text: text(line.text), bold: line.bold ?? false };
        }) };
    });
    if (!columns) throw new TypeError('native-ui: list row needs text');
    return parts;
}

function sourceFor(items, renderItem) {
    const length = count(items);
    if (typeof items.at !== 'function') throw new TypeError('native-ui: expected items.at(index)');
    return {
        length,
        rows(from, to) {
            return Array.from({ length: to - from }, (_, offset) => {
                const index = from + offset;
                const row = items.at(index);
                const id = text(row?.id);
                if (renderItem) return { id, parts: rowParts(renderItem(row, index)) };
                return { id, title: text(row.title), subtitle: row.subtitle === undefined ? '' : text(row.subtitle) };
            });
        },
    };
}

function ids(rows) {
    const keys = rows.map(row => row.id);
    if (new Set(keys).size !== keys.length) throw new TypeError('native-ui: duplicate list id');
    return keys;
}

// Retain only the current native window. Compare compiled values, never
// user objects (which may be edited in place or computed lazily).
function rowPatch(previous, next, index) {
    if (next.parts) {
        if (JSON.stringify(previous.parts) === JSON.stringify(next.parts)) return;
        return { id: next.id, index, parts: next.parts };
    }
    if (previous.title === next.title && previous.subtitle === next.subtitle) return;
    const patch = { id: next.id, index };
    if (previous.title !== next.title) patch.title = next.title;
    if (previous.subtitle !== next.subtitle) patch.subtitle = next.subtitle;
    return patch;
}

export async function mountList(element, {
    label, items, renderItem, onSelect, actions = [], onAction, signal, origin, initialIndex = 0,
}) {
    text(label);
    if (renderItem !== undefined && typeof renderItem !== 'function') throw new TypeError('native-ui: invalid renderItem');
    if (onSelect !== undefined && typeof onSelect !== 'function') throw new TypeError('native-ui: invalid selection handler');
    if (!Array.isArray(actions) || actions.length > 3 || (actions.length && typeof onAction !== 'function'))
        throw new TypeError('native-ui: expected up to three actions and an onAction handler');
    const commands = Array.from(actions, action => ({ id: text(action?.id), title: text(action.title) }));
    const actionIds = ids(commands);
    let revision = 0;
    let source = sourceFor(items, renderItem);
    let model = createWindow(source, initialIndex);
    ids(model.initial.rows);
    let visible = model.initial.rows.slice();
    let first = model.initial.first;
    const props = { type: 'list', label, ...model.initial, revision, actions: commands };
    // Coalesce only synchronous edits in this revision. A structural change
    // flushes the old addresses before it sends a different window.
    let pending, inFlight;
    async function dispatch(command) {
        try {
            await view.update(command);
        } catch (error) {
            view.dispose();
            throw error;
        }
    }
    function sendRows(edits) {
        const rows = [];
        for (const [index, next] of edits) {
            const local = index - first;
            const patch = rowPatch(visible[local], next, index);
            if (patch) {
                rows.push(patch);
                visible[local] = next;
            }
        }
        // A matching row may be part of a still-unacknowledged window or edit.
        if (rows.length) inFlight = dispatch({ action: 'rows', revision, rows });
        return inFlight;
    }
    function flushRows() {
        if (!pending) return;
        const group = pending;
        pending = undefined;
        group.sent = sendRows(group.edits);
    }
    function enqueue(index, row) {
        if (!pending) {
            const group = { edits: new Map() };
            group.done = Promise.resolve().then(() => {
                if (pending === group) flushRows();
                return group.sent;
            });
            pending = group;
        }
        pending.edits.set(index, row);
        return pending.done;
    }
    function apply(delta, nextRows) {
        flushRows();
        visible = nextRows;
        first = delta.first;
        inFlight = dispatch({ action: 'window', ...delta, revision: ++revision });
        return inFlight;
    }
    async function reset(next, index, edit) {
        const updated = sourceFor(next, renderItem);
        if (edit?.type === 'update') {
            const at = edit.index;
            if (!Number.isInteger(at) || at < 0 || at >= source.length || updated.length !== source.length)
                throw new RangeError('native-ui: invalid list change');
            const local = at - first;
            const loaded = local >= 0 && local < visible.length;
            const rows = loaded ? updated.rows(at, at + 1) : null;
            if (loaded && rows[0].id !== visible[local].id) throw new Error('native-ui: update must preserve row id');
            // Pagination closes over this object. Keep its window and revision,
            // including any in-flight request for more rows.
            source.rows = updated.rows;
            items = next;
            if (loaded) return enqueue(at, rows[0]);
            return;
        }
        let replacement;
        if (edit) {
            const insert = edit.type === 'insert';
            const delta = insert ? 1 : -1;
            if ((!insert && edit.type !== 'remove') || !Number.isInteger(edit.index) || edit.index < 0
                || edit.index >= (insert ? updated.length : source.length) || updated.length !== source.length + delta)
                throw new RangeError('native-ui: invalid list change');
            // Preserve the current window and recompute index-dependent renderers.
            // When full, discard the edge furthest from an inserted record.
            const shift = edit.index < first ? delta
                : insert && visible.length === LIMIT && edit.index >= first + LIMIT / 2 && edit.index <= first + LIMIT ? 1 : 0;
            const start = Math.max(0, Math.min(first + shift, updated.length - 1));
            const span = Math.min(LIMIT, Math.max(PAGE, visible.length + (insert ? 1 : 0)));
            replacement = buildWindow(updated, start, span, 0);
        } else replacement = createWindow(updated, index);
        const nextKeys = ids(replacement.initial.rows);
        if (edit) {
            for (let i = 0; i < nextKeys.length; ++i) {
                const absolute = replacement.initial.first + i;
                if (edit.type === 'insert' && absolute === edit.index) continue;
                const previous = absolute < edit.index ? absolute : absolute + (edit.type === 'insert' ? -1 : 1);
                const key = visible[previous - first]?.id;
                if (key !== undefined && key !== nextKeys[i]) throw new Error('native-ui: expected a single list change');
            }
        }
        items = next;
        source = updated;
        model = replacement;
        return apply({ ...model.initial, older: false, trim: 0, replace: true, ...(edit && { edit }) }, model.initial.rows.slice());
    }
    function receive(event) {
        if (signal?.aborted || event.revision !== revision) return;
        if (event.kind === 'select' || event.kind === 'action') {
            if (!Number.isInteger(event.index) || visible[event.index - first]?.id !== event.id || event.id === undefined) return;
            if (event.kind === 'select') return onSelect?.(event.id, event.index);
            if (actionIds.includes(event.action)) return onAction(event.action, event.id, event.index);
            return;
        }
        if (event.kind !== 'older' && event.kind !== 'newer') return;
        const delta = model.change(event.kind);
        flushRows();
        const kept = delta.older ? visible.slice(0, visible.length - delta.trim) : visible.slice(delta.trim);
        const next = delta.older ? delta.rows.concat(kept) : kept.concat(delta.rows);
        ids(next);
        return apply({ ...delta, target: -1 }, next);
    }
    const mounting = views.mount('native-ui', element, {
        props, origin, signal,
        onMessage(event) {
            // A host can send the first event in the same turn as ready.
            return Promise.resolve().then(() => mounting).then(() => receive(event)).catch(error => {
                if (signal?.aborted || error?.name === 'AbortError') return;
                if (event.kind === 'older' || event.kind === 'newer') view.dispose();
                globalThis.reportError(error);
            });
        },
    });
    const view = await mounting;
    return {
        refresh: view.refresh,
        dispose() { ++revision; view.dispose(); },
        reload: (next = items) => reset(next, 0),
        applyChange: (next, change) => reset(next, 0, { type: change?.type, index: change?.index }),
        scrollTo: index => reset(items, index),
    };
}
