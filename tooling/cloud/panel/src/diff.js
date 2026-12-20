// What changed between two texts, line by line: { kind: 'same' | 'drop' | 'add', line, text }. A dropped line has its
// number in the first text, the others theirs in the second.
const AROUND = 3;
// The table of the longest common lines grows with both lengths; past this, the changed part is shown as replaced whole.
const MOST_CELLS = 4_000_000;

const commonStart = (a, b) => {
    const end = Math.min(a.length, b.length);
    const at = a.slice(0, end).findIndex((line, i) => line !== b[i]);
    return at === -1 ? end : at;
};

function middleRows(a, b) {
    const replaced = () => [...a.map((text, i) => ({ kind: 'drop', i, text })), ...b.map((text, j) => ({ kind: 'add', j, text }))];
    if (a.length * b.length > MOST_CELLS) return replaced();
    const width = b.length + 1;
    const longest = new Uint16Array((a.length + 1) * width);
    for (let i = a.length - 1; i >= 0; i -= 1) {
        for (let j = b.length - 1; j >= 0; j -= 1) {
            longest[i * width + j] = a[i] === b[j] ? longest[(i + 1) * width + j + 1] + 1 : Math.max(longest[(i + 1) * width + j], longest[i * width + j + 1]);
        }
    }
    const rows = [];
    let i = 0;
    let j = 0;
    while (i < a.length || j < b.length) {
        if (i < a.length && j < b.length && a[i] === b[j]) {
            rows.push({ kind: 'same', j, text: b[j] });
            i += 1;
            j += 1;
        } else if (j === b.length || (i < a.length && longest[(i + 1) * width + j] >= longest[i * width + j + 1])) {
            rows.push({ kind: 'drop', i, text: a[i] });
            i += 1;
        } else {
            rows.push({ kind: 'add', j, text: b[j] });
            j += 1;
        }
    }
    return rows;
}

// An empty text, a file that was not there or is gone, has no lines.
const linesOf = (text) => (text === '' ? [] : text.split('\n'));

export function lineDiff(before, after) {
    const a = linesOf(before);
    const b = linesOf(after);
    const head = commonStart(a, b);
    const tail = commonStart(a.slice(head).reverse(), b.slice(head).reverse());
    const same = (from, to) => b.slice(from, to).map((text, i) => ({ kind: 'same', line: from + i + 1, text }));
    const middle = middleRows(a.slice(head, a.length - tail), b.slice(head, b.length - tail))
        .map(({ kind, i, j, text }) => ({ kind, line: head + (kind === 'drop' ? i : j) + 1, text }));
    return [...same(0, head), ...middle, ...same(b.length - tail, b.length)];
}

// The changed lines with three around each, and { kind: 'gap', line, count } for a run of lines left out.
export function changesOf(before, after) {
    if (before === after) return [];
    const rows = lineDiff(before, after);
    const changed = rows.flatMap(({ kind }, i) => (kind === 'same' ? [] : [i]));
    const shown = new Set(changed.flatMap((i) => Array.from({ length: 2 * AROUND + 1 }, (_, k) => i - AROUND + k)));
    return rows.reduce((out, row, i) => {
        if (shown.has(i)) return [...out, row];
        const last = out.at(-1);
        if (last?.kind !== 'gap') return [...out, { kind: 'gap', line: row.line, count: 1 }];
        return [...out.slice(0, -1), { ...last, count: last.count + 1 }];
    }, []);
}
