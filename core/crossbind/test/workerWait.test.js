import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import * as Comlink from 'comlink';
import { adoptModule, moduleRoot, setCoercionModule } from '../src/runtime/adapters/worker-comlink.js';
import { setExceptionDecodeModule } from '../src/runtime/adapters/exception-decode.js';

const later = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

// As the loader binds a function of a module linked with -sJSPI (glue/jspiLoader.js): it answers with a promise to a call
// made in crossbindWait, and at once to any other.
let mayWait;
let log;
function bound(fn) {
    return Object.assign(function call(...args) {
        if (!mayWait) return fn.apply(this, args);
        mayWait = false;
        return later(5).then(() => fn.apply(this, args));
    }, { argCount: fn.length });
}

class Handle {
    constructor(name) {
        this.$$ = { ptr: 1, count: { value: 1, owned: true } };
        this.name = name;
    }

    delete() {
        this.$$.ptr = undefined;
        this.$$.count.value -= 1;
        const end = () => { log.push(`${this.name} freed`); };
        if (!mayWait) return end();
        mayWait = false;
        log.push(`${this.name} closing`);
        deleted = later(5).then(end);
        return undefined;
    }

    isDeleted() {
        return !this.$$.ptr;
    }
}
let deleted;

class File extends Handle {}
File.prototype.read = bound(function read(other) {
    log.push(`${this.name} read${other ? ` with ${[other].flat().map(({ name }) => name)}` : ''}`);
    return this.isDeleted() ? 'gone' : this.name;
});
class VectorInt extends Handle {
    constructor(items = []) {
        super('vector');
        this.items = items;
    }
}
VectorInt.prototype.size = bound(function size() { return this.items.length; });
VectorInt.prototype.get = bound(function get(i) { return this.items[i]; });
VectorInt.prototype.push_back = bound(function add(item) { this.items.push(item); });
// embind's constructors hand out the promise of one that waits.
const constructorOf = (Class) => Object.assign(function make(...args) {
    if (!mayWait) return new Class(...args);
    mayWait = false;
    return later(5).then(() => new Class(...args));
}, { argCount: undefined });

let m;
let channel;
let remote;
beforeEach(() => {
    mayWait = false;
    log = [];
    deleted = undefined;
    const holder = new File('holder');
    holder.sizes = new VectorInt([4, 5]);
    holder.sizes.$$.count.owned = false;
    m = {
        crossbindWait(fn, call) {
            if (!('argCount' in fn) && fn !== Handle.prototype.delete) return call();
            mayWait = true;
            deleted = undefined;
            try {
                return call() ?? deleted;
            } finally {
                mayWait = false;
            }
        },
        File: constructorOf(File),
        VectorInt: constructorOf(VectorInt),
        openFile: bound((name) => new File(name)),
        numbers: bound(() => new VectorInt([1, 2])),
        holder,
        fail: bound(() => { throw new WebAssembly.Exception(new WebAssembly.Tag({ parameters: [] }), []); }),
        getExceptionMessage: () => ['std::runtime_error', 'no such file'],
        toArray: (vector) => Array.from({ length: vector.size() }, (_, i) => vector.get(i)),
    };
    setCoercionModule(m);
    setExceptionDecodeModule(m);
    channel = new MessageChannel();
    Comlink.expose(moduleRoot(m), channel.port1);
    remote = adoptModule(Comlink.wrap(channel.port2));
});
afterEach(() => {
    channel.port1.close();
    channel.port2.close();
    setCoercionModule(null);
    setExceptionDecodeModule(null);
});

// What the page's collector tells the worker of handles nothing reaches any more. The latest have the highest numbers.
const idOf = (name) => Array.from({ length: 500 }, (_, i) => 500 - i).find((id) => m.__crossbindHandles[id]?.name === name);
const collect = (...names) => remote.__crossbindRelease(names.map(idOf));

describe('a call the page makes to C++ that waits', () => {
    test('answers when C++ has ended', async () => {
        const file = await remote.openFile('a');

        expect(await file.read()).toBe('a');
        expect(await remote.numbers()).toEqual([1, 2]);
    });

    test('to a constructor gives an object, a vector too', async () => {
        const file = await new remote.File('made');
        const vector = await new remote.VectorInt([1, 2, 3]);

        expect(await file.read()).toBe('made');
        await vector.push_back(4);
        expect(await vector.size()).toBe(4);
        expect(await remote.toArray(vector)).toEqual([1, 2, 3, 4]);
    });

    test('names the C++ exception it ended with', async () => {
        await expect(remote.fail()).rejects.toThrow('std::runtime_error: no such file');
    });

    test('leaves what the worker reads by itself as it was', async () => {
        expect(await remote.holder.sizes).toEqual([4, 5]);
    });
});

describe('an object the page lets go of', () => {
    test('stays while a call on it waits', async () => {
        const file = await remote.openFile('b');

        const read = file.read();
        await collect('b');

        expect(await read).toBe('b');
        await vi.waitFor(() => expect(log).toEqual(['b read', 'b closing', 'b freed']));
    });

    test('stays while a call it was given to waits, in an array too', async () => {
        const [a, b, c] = await Promise.all(['a', 'b', 'c'].map((name) => remote.openFile(name)));

        const reads = [a.read(b), a.read([c])];
        await collect('b', 'c');

        expect(await Promise.all(reads)).toEqual(['a', 'a']);
        await vi.waitFor(() => expect(log).toHaveLength(6));
        const about = (name) => log.filter((line) => line.startsWith(name) || line.endsWith(name));
        expect(about('b')).toEqual(['a read with b', 'b closing', 'b freed']);
        expect(about('c')).toEqual(['a read with c', 'c closing', 'c freed']);
    });

    test('is freed before the one it lives in, when its end waits', async () => {
        await remote.openFile('inner');
        m.__crossbindHandles[idOf('inner')].$$.count.owner = new File('outer');

        await collect('inner');

        expect(log).toEqual(['inner closing', 'inner freed', 'outer closing', 'outer freed']);
    });

    test('a delete answers when the destructor has ended', async () => {
        const file = await remote.openFile('d');

        await file.delete();

        expect(log).toEqual(['d closing', 'd freed']);
    });
});
