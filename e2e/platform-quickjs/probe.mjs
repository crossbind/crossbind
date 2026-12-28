import { add, hold, read } from 'probe';

function check(ok) {
    if (!ok) throw new Error('probe assertion failed');
}

function rejects(call, error) {
    try {
        call();
    } catch (cause) {
        if (cause instanceof error) return;
        throw cause;
    }
    throw new Error('missing ' + error.name);
}

check(!('kept' in globalThis));
check(add(-5, 47) === 42 && add(2147483647, 1) === 2147483648);
rejects(() => add(1n, 2), TypeError);
rejects(() => add('1', 2), TypeError);
for (const number of [NaN, Infinity, 0.5, 2147483648, -2147483649]) rejects(() => add(number, 1), RangeError);
rejects(() => hold(new Uint8Array(1)), TypeError);
rejects(() => read({}), TypeError);
check(read(hold('')) === '');

// Only the globally reachable value may survive the host's first cycle collection.
globalThis.kept = hold('İzmir\0🌊');
check(read(globalThis.kept) === 'İzmir\0🌊');
function cycle() {
    const value = hold('other');
    value.self = value;
    check(read(value) === 'other');
}
cycle();
