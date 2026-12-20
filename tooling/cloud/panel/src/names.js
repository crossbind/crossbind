// `Take five`, or `Take five 2` where the workspace has one.
export function freeName(name, taken) {
    const used = new Set(taken);
    const numbers = Array.from({ length: taken.length + 1 }, (_, i) => `${name}${i ? ` ${i + 1}` : ''}`);
    return numbers.find((one) => !used.has(one));
}
