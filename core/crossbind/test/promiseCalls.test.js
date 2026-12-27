import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { createInitCrossbind } from '../src/runtime/core.js';

const later = (ms, value) => new Promise((resolve) => { setTimeout(resolve, ms, value); });

// As the loader binds a function of a module linked with -sJSPI (glue/jspiLoader.js): it answers with a promise to a call
// made in crossbindWait, and at once to any other.
let mayWait;
let freed;
let ending;
function bound(fn) {
    return Object.assign(function call(...args) {
        if (!mayWait) return fn.apply(this, args);
        mayWait = false;
        const answer = fn.apply(this, args);
        return later(1, answer);
    }, { argCount: fn.length });
}
const waitIn = (ClassHandle) => (fn, call) => {
    if (!('argCount' in fn || 'overloadTable' in fn || fn === ClassHandle.prototype.delete)) return call();
    mayWait = true;
    ending = undefined;
    try {
        return call() ?? ending;
    } finally {
        mayWait = false;
    }
};

function moduleWith({ hasJspi = true, ...own } = {}) {
    class ClassHandle {
        isDeleted() { return Boolean(this.isGone); }

        delete() {
            this.isGone = true;
            const end = () => { freed.push(this.name ?? this.constructor.name); };
            if (!mayWait) return end();
            mayWait = false;
            ending = later(1).then(end);
            return undefined;
        }
    }

    class Box extends ClassHandle {
        constructor(name) {
            super();
            if (typeof name !== 'string') throw new TypeError('Cannot pass non-string to std::string');
            this.name = name;
        }
    }
    Box.prototype.area = bound(function area() { return this.name.length; });
    Box.prototype.fail = bound(() => { throw new Error('no area'); });
    Box.of = bound((name) => new Box(name));
    class VectorInt extends ClassHandle {
        constructor() {
            super();
            this.items = [];
        }
    }
    Object.assign(VectorInt.prototype, {
        size: bound(function size() { return this.items.length; }),
        get: bound(function get(i) { return this.items[i]; }),
        push_back: bound(function add(item) { this.items.push(item); }),
        [Symbol.iterator]: function iterate() {
            const size = this.size();
            let i = -1;
            return { next: () => { i += 1; return i < size ? { value: this.get(i), done: false } : { done: true }; } };
        },
    });
    // embind's constructors are functions, and hand out the promise of one that waits.
    const constructorOf = (Class) => Object.assign(function make(...args) {
        const made = new Class(...args);
        if (!mayWait) return made;
        mayWait = false;
        return later(1, made);
    }, { ...Class, prototype: Class.prototype, argCount: undefined });
    const functions = {
        add: bound((a, b) => a + b),
        sum: bound((values) => {
            if (!(values instanceof VectorInt)) throw new Error('Cannot pass "1,2" as a VectorInt');
            return values.items.reduce((all, one) => all + one, 0);
        }),
    };
    return (m) => Object.assign(m, functions, {
        Box: constructorOf(Box), VectorInt: constructorOf(VectorInt), ...own,
        ...(hasJspi !== null && { crossbindWait: hasJspi ? waitIn(ClassHandle) : (fn, call) => call() }),
    });
}

const start = (options, config = {}) => createInitCrossbind({
    Module: async (m) => moduleWith(options)(m), systemConfig: { paths: {} }, adapter: {},
})(config);

beforeEach(() => {
    mayWait = false;
    freed = [];
});
afterEach(() => { delete globalThis.Crossbind; });

describe.each([['where the engine has JSPI', true], ['where it has none', false]])('a module whose C++ can wait, %s', (_, hasJspi) => {
    test('a function, a static function, a method and a constructor answer with a promise', async () => {
        const m = await start({ hasJspi });

        const [sum, box, made] = [m.add(1, 2), m.Box.of('abc'), new m.Box('ab')];

        expect([sum, box, made].every((answer) => answer instanceof Promise)).toBe(true);
        expect(await sum).toBe(3);
        expect((await box).area()).toBeInstanceOf(Promise);
        expect(await (await box).area()).toBe(3);
        expect(await made).toBeInstanceOf(m.Box);
        expect(await (await made).area()).toBe(2);
    });

    test('what goes wrong comes with the promise, a wrong argument too', async () => {
        const m = await start({ hasJspi });
        const box = await new m.Box('a');

        await expect(box.fail()).rejects.toThrow('no area');
        await expect(m.sum('x')).rejects.toThrow('as a VectorInt');
        await expect(new m.Box(1)).rejects.toThrow('non-string');
    });

    test('a plain array becomes a vector, which goes once the call is over', async () => {
        const m = await start({ hasJspi });

        expect(await m.sum([1, 2, 3])).toBe(6);
        expect(freed).toEqual(['VectorInt']);
    });

    test('delete() is over once its destructor is, and await using waits for it', async () => {
        const m = await start({ hasJspi });
        const [one, two] = [await new m.Box('one'), await new m.Box('two')];

        await one.delete();
        expect(freed).toEqual(['one']);
        await two[Symbol.asyncDispose]();
        expect(freed).toEqual(['one', 'two']);
    });

    test('toVector and toArray answer with a promise, a vector is iterated at once', async () => {
        const m = await start({ hasJspi });

        const vector = m.toVector(m.VectorInt, [1, 2]);
        expect(vector).toBeInstanceOf(Promise);
        const array = m.toArray(await vector);
        expect(array).toBeInstanceOf(Promise);
        expect(await array).toEqual([1, 2]);
        expect([...await m.toVector('VectorInt', [3, 4])]).toEqual([3, 4]);
    });

    test('C++ that calls a function of C++ through JavaScript gets its answer, what that calls a promise', async () => {
        let inner;
        const m = await start({ hasJspi, ask: bound(() => { inner = m.add(1, 1); return 5; }) });

        expect(m.crossbindAtOnce(() => m.add(1, 2))).toBe(3);
        expect(m.crossbindAtOnce(() => m.ask())).toBe(5);
        expect(await inner).toBe(2);
    });

    test('the pointer helpers answer at once, for a callback that has to read its pointers before it returns', async () => {
        const read = bound(() => 'text');
        const withPointers = await start({ hasJspi, NativePointer: class {}, readCString: read, __crossbindCopy: bound(() => 1) });
        const without = await start({ hasJspi, readCString: read });

        expect([withPointers.readCString(), withPointers.__crossbindCopy()]).toEqual(['text', 1]);
        expect(without.readCString()).toBeInstanceOf(Promise);
    });

    test('onRuntimeInitialized gets the module initNative gives', async () => {
        const onRuntimeInitialized = vi.fn();
        const m = await start({ hasJspi }, { onRuntimeInitialized });

        expect(onRuntimeInitialized).toHaveBeenCalledExactlyOnceWith(m);
        expect(onRuntimeInitialized.mock.calls[0][0].add(1, 2)).toBeInstanceOf(Promise);
    });
});

test('a module whose C++ cannot wait answers at once', async () => {
    const m = await start({ hasJspi: null });
    const box = new m.Box('abc');

    expect([m.add(1, 2), box.area(), m.sum([1, 2])]).toEqual([3, 3, 3]);
    expect(m.toArray(m.toVector('VectorInt', [1]))).toEqual([1]);
    expect(() => box.fail()).toThrow('no area');
    box.delete();
    expect(freed).toEqual(['VectorInt', 'abc']);
    expect(box[Symbol.asyncDispose]).toBeUndefined();
    expect(m.crossbindAtOnce).toBeUndefined();
});
