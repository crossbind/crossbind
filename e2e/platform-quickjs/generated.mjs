import { cppText, cppTotal, cppXor, cppReverse, rustText, rustTotal, rustRepeat, rustXor, rustReverse } from 'native';
import { CppCounter, cppLiveCounters, RustCounter, rustLiveCounters } from 'native';
import { CppStepCounter, cppLiveSteps, cppScan, rustScan, cppReverseLabels, rustReverseLabels } from 'native';

function check(ok) {
    if (!ok) throw new Error('generated binding assertion failed');
}

function rejects(call, message) {
    try {
        call();
    } catch (error) {
        if (error.message.includes(message)) return;
        throw error;
    }
    throw new Error('Expected ' + message);
}

check(!('seen' in globalThis));
globalThis.seen = true;

function makeCycles(Counter, ...args) {
    for (let i = 0; i < 32; ++i) {
        const counter = new Counter(i, ...args);
        counter.cycle = counter;
        if (i % 2 === 0) counter.dispose();
    }
}

function checkArray(actual, expected) {
    check(Array.isArray(actual) && actual.length === expected.length && expected.every((item, i) => actual[i] === item));
}

function withGetter(get) {
    return Object.defineProperty([], '0', { get });
}

for (const [scan, reverse, language] of [[cppScan, cppReverseLabels, 'C++'], [rustScan, rustReverseLabels, 'Rust']]) {
    checkArray(scan([]), []);
    checkArray(reverse([]), []);
    const numbers = [-2, 44, 0, -42];
    const sums = scan(numbers);
    numbers.fill(10);
    checkArray(sums, [-2, 42, 42, 0]);
    const labels = ['', 'İzmir\0🌊', 'end'];
    const reversed = reverse(labels);
    labels.length = 0;
    globalThis.collectGarbage();
    checkArray(reversed, ['end', 'İzmir\0🌊', '']);
    rejects(() => scan([2147483647, 1]), language + ' overflow');
    rejects(() => scan([1, 2.5]), '32-bit');
    rejects(() => scan([1, 'x']), 'number');
    rejects(() => scan([[1]]), 'number');
    rejects(() => scan(new Int32Array(2)), 'Array');
    rejects(() => scan(new Array(100000000)), 'dense');
    rejects(() => reverse(['a', null]), 'string');
    rejects(() => reverse(withGetter(() => { throw new Error('reading element'); })), 'reading element');
}
checkArray(rustScan(cppScan([3, 4])), [3, 10]);
checkArray(cppReverseLabels(rustReverseLabels(['a', 'b'])), ['a', 'b']);

check(cppLiveCounters() === 0 && cppLiveSteps() === 0);
check(Object.getPrototypeOf(CppStepCounter) === CppCounter);
check(Object.getPrototypeOf(CppStepCounter.prototype) === CppCounter.prototype);
rejects(() => new CppStepCounter(1, 0), 'invalid step');
check(cppLiveCounters() === 0 && cppLiveSteps() === 0);
const step = new CppStepCounter(10, 5);
check(step instanceof CppCounter && step instanceof CppStepCounter);
check(step.advance() === 15 && step.add(5) === 20 && step.apply([1, 2]) === 23);
check(CppCounter.prototype.currentValue.call(step) === 23);
rejects(() => step.apply([1, 2147483647]), 'overflow');
check(step.currentValue() === 23);
const base = new CppCounter(1);
rejects(() => CppStepCounter.prototype.advance.call(base), 'receiver');
rejects(() => CppStepCounter.prototype.dispose.call(base), 'receiver');
base.dispose();
CppCounter.prototype.dispose.call(step);
step.dispose();
rejects(() => step.advance(), 'disposed');
rejects(() => step.add(1), 'disposed');
const reentrant = new CppStepCounter(1, 5);
rejects(() => reentrant.apply(withGetter(() => { reentrant.dispose(); return 3; })), 'disposed');
makeCycles(CppStepCounter, 2);
globalThis.collectGarbage();
check(cppLiveCounters() === 0 && cppLiveSteps() === 0);

const finishing = new RustCounter(40);
rejects(() => finishing.finish([1, 'bad']), 'number');
rejects(() => finishing.finish(withGetter(() => { throw new Error('before move'); })), 'before move');
check(finishing.currentValue() === 40 && rustLiveCounters() === 1);
check(finishing.finish([1, 1]) === 42 && rustLiveCounters() === 0);
rejects(() => finishing.finish([]), 'disposed');
rejects(() => finishing.currentValue(), 'disposed');
finishing.dispose();
const failing = new RustCounter(1);
rejects(() => failing.finish([2147483647]), 'Rust overflow');
rejects(() => failing.add(1), 'disposed');
failing.dispose();
const nested = new RustCounter(39);
rejects(() => nested.finish(withGetter(() => { check(nested.finish([3]) === 42); return 0; })), 'disposed');
nested.dispose();
globalThis.collectGarbage();
check(rustLiveCounters() === 0);

for (const [Counter, Other, live, language] of [
    [CppCounter, RustCounter, cppLiveCounters, 'C++'], [RustCounter, CppCounter, rustLiveCounters, 'Rust'],
]) {
    // Both contexts run in one runtime. Neither the prototype nor the previous context's objects may leak.
    check(live() === 0 && !Counter.prototype.seen);
    Counter.prototype.seen = true;
    rejects(() => Counter(1), 'called with new');
    rejects(() => new Counter(), '1 arguments');
    rejects(() => new Counter(null), 'number');
    rejects(() => new Counter(-1), language + ' invalid initial value');
    const target = new Proxy(function () {}, { get() { throw new Error('prototype failed'); } });
    rejects(() => Reflect.construct(Counter, [1], target), 'prototype failed');
    check(live() === 0);

    class Derived extends Counter {}
    const first = new Counter(7);
    const second = new Derived(40);
    check(second instanceof Derived && second instanceof Counter && live() === 2);
    const add = first.add;
    check(add.call(second, 2) === 42 && first.currentValue() === 7);
    rejects(() => add(1), 'receiver');
    rejects(() => add.call(Object.create(Counter.prototype), 1), 'receiver');
    rejects(() => Other.prototype.add.call(first, 1), 'receiver');
    rejects(() => Other.prototype.dispose.call(first), 'receiver');
    rejects(() => first.add(2147483647), language + ' overflow');
    rejects(() => first.dispose(1), '0 arguments');
    check(first.currentValue() === 7 && live() === 2);
    first.dispose();
    first.dispose();
    rejects(() => first.currentValue(), 'disposed');
    rejects(() => first.add(1), 'disposed');
    check(live() === 1);
    makeCycles(Counter);
    globalThis.collectGarbage();
    check(live() === 1 && second.currentValue() === 42);
    // Keep an undisposed object rooted until this context shuts down.
    globalThis[language] = second;
}

for (const total of [cppTotal, rustTotal]) {
    check(total(-5, 47) === 42);
    rejects(() => total(1), '2 arguments');
    rejects(() => total(1n, 2), 'number');
    for (const n of [NaN, Infinity, 0.5, 2147483648]) rejects(() => total(n, 2), '32-bit');
}
rejects(() => cppTotal(2147483647, 1), 'C++ overflow');
rejects(() => rustTotal(2147483647, 1), 'Rust overflow');
rejects(() => cppText(''), 'C++ empty input');
rejects(() => rustText(null), 'string');
rejects(() => rustRepeat('text', 5), 'Rust invalid count');
check(rustText('') === 'Rust ');
check(rustRepeat('text', 0) === '');

function checkBytes(result, expected) {
    check(result instanceof Uint8Array);
    check(result.byteOffset === 0 && result.buffer.byteLength === expected.length);
    check(result.length === expected.length && result.every((byte, i) => byte === expected[i]));
}

for (const [xor, reverse, language] of [[cppXor, cppReverse, 'C++'], [rustXor, rustReverse, 'Rust']]) {
    const backing = new Uint8Array([11, 0, 255, 128, 1, 22]);
    const view = backing.subarray(1, 5);
    const reversed = reverse(view);
    const masked = xor(view, 255);
    checkBytes(backing, [11, 0, 255, 128, 1, 22]);
    checkBytes(reversed, [1, 128, 255, 0]);
    checkBytes(masked, [255, 0, 127, 254]);
    check(reversed.buffer !== backing.buffer && masked.buffer !== backing.buffer && reversed.buffer !== masked.buffer);
    reversed[0] = 50;
    check(view[3] === 1);
    view.fill(0);
    backing.buffer.transfer();
    globalThis.collectGarbage();
    checkBytes(reversed, [50, 128, 255, 0]);
    checkBytes(masked, [255, 0, 127, 254]);
    rejects(() => reverse(view), 'detached');
    const resized = new ArrayBuffer(4, { maxByteLength: 8 });
    const clipped = new Uint8Array(resized, 1, 3);
    resized.resize(2);
    rejects(() => reverse(clipped), 'resized');
    checkBytes(reverse(new Uint8Array()), []);
    checkBytes(xor(masked.subarray(masked.length), 1), []);
    rejects(() => xor(masked, -1), language + ' invalid mask');
    rejects(() => xor(masked, 256), language + ' invalid mask');
    rejects(() => xor(masked, null), 'number');
    for (const input of [null, 'text', [1], masked.buffer, new DataView(masked.buffer), new Int8Array(2),
        new Uint8ClampedArray(2), new Uint16Array(2), Object.create(Uint8Array.prototype)]) {
        rejects(() => reverse(input), 'Uint8Array');
    }
}

const survivor = rustReverse(cppReverse(new Uint8Array([0, 128, 255])));
for (let i = 0; i < 256; ++i) {
    const text = 'İzmir\0🌊' + i;
    check(rustRepeat(rustText(cppText(text)), 2) === ('Rust C++ ' + text).repeat(2));
    const input = new Uint8Array([0, 128, 255, i]);
    checkBytes(rustXor(cppXor(input, i), i), input);
    checkBytes(cppReverse(rustReverse(input)), input);
    if (i % 16 === 0) globalThis.collectGarbage();
}
globalThis.collectGarbage();
checkBytes(survivor, [0, 128, 255]);
