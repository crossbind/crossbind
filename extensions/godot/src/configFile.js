// Godot's text config, as project.godot and export_presets.cfg are written: [section] lines, then key=value, where a value
// is Godot's own text of it. A string keeps its line breaks, and a value in brackets may span lines.
const ESCAPES = { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f' };
const OPEN = '([{';
const CLOSE = ')]}';

function stringAt(text, start) {
    let value = '';
    for (let at = start + 1; at < text.length; at += 1) {
        const char = text[at];
        if (char === '"') return { value, end: at + 1 };
        if (char !== '\\') {
            value += char;
            continue;
        }
        const next = text[at + 1];
        if (next === 'u' || next === 'U') {
            const size = next === 'u' ? 4 : 6;
            value += String.fromCodePoint(Number.parseInt(text.slice(at + 2, at + 2 + size), 16));
            at += 1 + size;
            continue;
        }
        value += ESCAPES[next] ?? next;
        at += 1;
    }
    throw new Error('crossbind: a Godot config file has a string with no end.');
}

// The text of one value, from where it starts to the line break that ends it outside quotes and brackets.
function valueAt(text, start) {
    let depth = 0;
    let at = start;
    while (at < text.length) {
        const char = text[at];
        if (char === '"') {
            at = stringAt(text, at).end;
            continue;
        }
        if (OPEN.includes(char)) depth += 1;
        if (CLOSE.includes(char)) depth -= 1;
        if (char === '\n' && depth <= 0) break;
        at += 1;
    }
    return { raw: text.slice(start, at).trim(), end: at };
}

const strings = (raw) => [...raw.matchAll(/"(?:[^"\\]|\\.)*"/g)].map((match) => stringAt(match[0], 0).value);

function valueOf(raw) {
    if (raw.startsWith('"') && stringAt(raw, 0).end === raw.length) return stringAt(raw, 0).value;
    if (raw === 'true' || raw === 'false') return raw === 'true';
    if (raw === 'null') return null;
    if (/^-?\d+(\.\d+)?(e-?\d+)?$/i.test(raw)) return Number(raw);
    if (raw.startsWith('PackedStringArray(')) return strings(raw);
    return raw;
}

const keyOf = (raw) => (raw.startsWith('"') ? stringAt(raw, 0).value : raw);

// { [section]: { [key]: value } }; what comes before the first section is under ''.
export function parseConfig(text) {
    const sections = { '': {} };
    let section = sections[''];
    let at = 0;
    while (at < text.length) {
        const lineEnd = text.indexOf('\n', at) === -1 ? text.length : text.indexOf('\n', at);
        const line = text.slice(at, lineEnd).trim();
        if (!line || line.startsWith(';') || line.startsWith('#')) {
            at = lineEnd + 1;
            continue;
        }
        if (line.startsWith('[')) {
            const name = line.slice(1, line.indexOf(']'));
            sections[name] ??= {};
            section = sections[name];
            at = lineEnd + 1;
            continue;
        }
        const equals = text.indexOf('=', at);
        if (equals === -1 || equals > lineEnd) throw new Error(`crossbind: a Godot config file has a line with no value: ${line}`);
        const { raw, end } = valueAt(text, equals + 1);
        section[keyOf(text.slice(at, equals).trim())] = valueOf(raw);
        at = end + 1;
    }
    return sections;
}
