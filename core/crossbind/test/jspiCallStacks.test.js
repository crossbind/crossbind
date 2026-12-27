import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { callStacks, oneStack } from '@crossbind/extension-wasm/glue/callStacks.js';

const BASE = 4096;
const SIZE = 1024;
const [RUNNING, ERRNO, CAUGHT, HELD, NUMBER] = [1, 2, 3, 4, 5];
const THREAD = 42;
const FRAME = 256;
// What a lock holds while its owner has it and another waits.
const locked = (owner) => owner | 0x80000000;
const FILE_LOCKED = 0x40000000;

const later = (ms, value) => new Promise((resolve) => { setTimeout(resolve, ms, value); });

// C++ as JSPI runs it: an async function is a call, and `await` is where it stands still. Its frames are on whatever
// stack the pointer names. An engine's own reaction to a promise comes after those already on it, as an await's does.
function makeModule({ stacks = Infinity, hasThreads = false } = {}) {
    const memory = new Uint32Array(1 << 16);
    const freed = [];
    const givenBack = [];
    let sp = BASE;
    let room = 8192;
    let left = stacks;
    const calls = callStacks({ stackSave: () => sp, stackRestore: (at) => { sp = at; }, words: () => memory });
    memory[NUMBER] = THREAD;
    calls.start({
        own: [RUNNING, ERRNO, CAUGHT, ...(hasThreads ? [NUMBER] : [])], thread: hasThreads ? NUMBER : 0, held: HELD, base: BASE, size: SIZE,
        newStack() {
            if (left-- < 1) return 0;
            room += SIZE;
            return room / 16;
        },
        endCall: (id) => freed.push(id), giveBack: (from) => givenBack.push(from),
    });
    const wait = calls.suspending((ms) => later(ms, ms));
    // A function with a frame of its own, filled with its mark: whether the frame and the pointer are still its own.
    const cpp = (body) => async (mark) => {
        const frame = sp -= FRAME;
        memory.fill(mark, frame / 4, (frame + FRAME) / 4);
        await body(mark);
        const isWhole = sp === frame && memory.subarray(frame / 4, (frame + FRAME) / 4).every((word) => word === mark);
        sp = frame + FRAME;
        return isWhole;
    };
    return { calls, memory, freed, givenBack, wait, cpp, stackPointer: () => sp, rest: (at) => { sp = at; } };
}

beforeEach(() => {
    vi.stubGlobal('WebAssembly', { promising: (fn) => fn, Suspending: class { constructor(fn) { return fn; } } });
});
afterEach(() => vi.unstubAllGlobals());

describe('callStacks', () => {
    test('calls that wait at the same time each find their stack as they left it', async () => {
        const { calls, cpp, wait, stackPointer } = makeModule();
        const work = calls.promising(cpp(async (ms) => { await wait(ms); await wait(1); await wait(ms); }));

        const results = await Promise.all([30, 10, 20, 1].map((ms) => work(ms)));
        await later(1);

        expect(results).toEqual([true, true, true, true]);
        expect(stackPointer()).toBe(BASE);
    });

    test('the first runs on the stack of the module, one beside it on a stack it gives back', async () => {
        const { calls, freed, wait } = makeModule();
        const ids = [];
        const work = calls.promising(async (ms) => { ids.push(calls.canWait()); await wait(ms); });

        await work(1);
        expect(freed).toEqual([]);

        await Promise.all([work(5), work(1)]);
        await later(1);
        expect(freed).toHaveLength(1);
        expect(ids).toEqual([true, true, true]);
    });

    test('each has its own exceptions, errno and name', async () => {
        const { calls, memory, wait } = makeModule();
        const seen = [];
        const work = calls.promising(async (ms) => {
            const id = memory[RUNNING];
            memory[ERRNO] = ms;
            memory[CAUGHT] = ms * 2;
            await wait(ms);
            seen.push([memory[RUNNING] === id && id > 0, memory[ERRNO], memory[CAUGHT]]);
        });

        await Promise.all([work(9), work(3)]);
        await later(1);

        expect(seen).toEqual([[true, 3, 6], [true, 9, 18]]);
        expect([...memory.subarray(RUNNING, CAUGHT + 1)]).toEqual([0, 0, 0]);
    });

    test('a call made meanwhile leaves the frames of the ones that wait alone', async () => {
        const { calls, memory, cpp, wait, stackPointer } = makeModule();
        const work = calls.promising(cpp(async (ms) => { await wait(ms); await wait(ms); }));
        const plain = () => {
            expect([memory[RUNNING], calls.canWait()]).toEqual([0, false]);
            memory.fill(77, (stackPointer() - 512) / 4, stackPointer() / 4);
        };

        const pending = [work(4), work(6), work(8)];
        plain();
        for (let i = 0; i < 6; i += 1) {
            await later(2);
            plain();
        }

        expect(await Promise.all(pending)).toEqual([true, true, true]);
    });

    test('a call that starts inside another gives it back as it was', async () => {
        const { calls, memory, cpp, wait } = makeModule();
        let inner;
        const work = calls.promising(cpp(async (ms) => {
            const id = memory[RUNNING];
            if (ms === 1) inner = work(5);
            expect(memory[RUNNING]).toBe(id);
            await wait(ms);
        }));

        expect(await work(1)).toBe(true);
        expect(await inner).toBe(true);
    });

    test('a call that fails after a wait ends as any other', async () => {
        const { calls, freed, wait, stackPointer } = makeModule();
        const work = calls.promising(async (ms) => { await wait(ms); throw new Error(`after ${ms}`); });

        const results = await Promise.allSettled([work(4), work(2)]);
        await later(1);

        expect(results.map(({ reason }) => reason.message)).toEqual(['after 4', 'after 2']);
        expect([freed.length, stackPointer()]).toEqual([1, BASE]);
    });

    test('starts no more than there is room for, and the next when one ends', async () => {
        const { calls, wait } = makeModule();
        let running = 0;
        let most = 0;
        const work = calls.promising(async () => {
            most = Math.max(most, running += 1);
            await wait(1);
            running -= 1;
            return true;
        });
        calls.start({ own: [RUNNING, ERRNO, CAUGHT], held: HELD, base: BASE, size: 1024 * 1024, newStack: () => 4096, endCall() {} });

        const results = await Promise.all(Array.from({ length: 40 }, () => work()));

        expect(results.every(Boolean)).toBe(true);
        expect(most).toBe(16);
    });

    test('one that gets no memory for its stack fails, the others go on', async () => {
        const { calls, cpp, wait } = makeModule({ stacks: 1 });
        const work = calls.promising(cpp((ms) => wait(ms)));

        const [first, second, third] = await Promise.allSettled([work(3), work(2), work(1)]);

        expect([first.value, second.value]).toEqual([true, true]);
        expect(third.reason.message).toMatch(/no memory/);
        expect(await work(1)).toBe(true);
    });

    test('locks a call left behind are passed on when it ends, also from the stack of the module', async () => {
        const { calls, memory, freed } = makeModule();
        const work = calls.promising(async () => { memory[HELD] = 1; });

        await work();

        expect(freed).toEqual([BASE / 16]);
    });

    test('goes on in time where a page has replaced what promises do, as Angular\'s zone.js does', async () => {
        const { calls, cpp, wait } = makeModule();
        const work = calls.promising(cpp(async (ms) => { await wait(ms); await wait(ms); }));
        const then = Promise.prototype.then;
        Promise.prototype.then = function late(...reactions) {
            return new Promise((resolve, reject) => { then.call(this, resolve, reject); })[Symbol.for('then')](...reactions);
        };
        Object.defineProperty(Promise.prototype, Symbol.for('then'), { value: then, configurable: true });
        try {
            const results = await Promise.all([work(4), work(2), work(3)]);
            expect(results).toEqual([true, true, true]);
        } finally {
            Promise.prototype.then = then;
            delete Promise.prototype[Symbol.for('then')];
        }
    });

    test('a module that rests below its start, as after a main that never returned, keeps what lies above', async () => {
        const { calls, cpp, wait, stackPointer, rest } = makeModule();
        rest(BASE - 64);
        const work = calls.promising(cpp(async (ms) => { await wait(ms); await wait(ms); }));

        const pending = [work(2), work(4)];
        for (let i = 0; i < 8; i += 1) {
            expect(stackPointer()).toBe(BASE - 64);
            await later(1);
        }

        expect(await Promise.all(pending)).toEqual([true, true]);
        await later(1);
        expect(stackPointer()).toBe(BASE - 64);
    });

    test('C++ that has to wait where it cannot says what to do, and starts nothing', () => {
        const { calls } = makeModule();
        const start = vi.fn();

        expect(calls.suspending(start)).toThrow(/cannot wait. A function, a method, new and delete\(\) can/);
        expect(start).not.toHaveBeenCalled();
    });

    test('C++ that JavaScript calls inside a call cannot wait, the call itself can again after it', async () => {
        const { calls } = makeModule();
        const inner = calls.entry(() => calls.canWait());
        const breaks = calls.entry(() => { throw new Error('from C++'); });
        const seen = [];
        const work = calls.promising(async () => {
            seen.push(calls.canWait(), inner());
            expect(breaks).toThrow('from C++');
            seen.push(calls.canWait());
        });

        await work();

        expect(seen).toEqual([true, false, true]);
    });

    test('an engine that refuses first, and a lock that cannot be waited for, are heard with the same words', () => {
        const { calls } = makeModule();
        const refusal = Object.assign(new Error('trying to suspend JS frames'), { name: 'SuspendError' });

        expect(calls.entry(() => { throw refusal; })).toThrow(expect.objectContaining({ message: expect.stringContaining('this call cannot wait'), cause: refusal }));
        expect(calls.entry(() => { throw new TypeError('its own'); })).toThrow(new TypeError('its own'));
        expect(() => calls.refuse()).toThrow('this call cannot wait');
        expect(() => oneStack(false).refuse()).toThrow('no JSPI');
    });

    test('C++ that an error ends gives back the locks it took and left, not those from before', () => {
        const { calls, memory, givenBack } = makeModule();
        memory[HELD] = 3;
        const takeTwo = calls.entry((error) => {
            memory[HELD] += 2;
            if (error) throw error;
        });

        takeTwo();
        expect(givenBack).toEqual([]);
        expect(() => takeTwo(new Error('its own'))).toThrow('its own');
        expect(givenBack).toEqual([5]);
    });

    test('the engine gets the function of C++ itself to wait in, and JavaScript every export through its door', () => {
        const given = vi.fn((fn) => fn);
        vi.stubGlobal('WebAssembly', { promising: given, Suspending: WebAssembly.Suspending });
        const { calls } = makeModule();
        const fn = () => 1;
        const all = { malloc: fn, _emscripten_stack_restore: fn, crossbind_new_stack: fn, memory: {} };

        calls.promising(calls.entry(fn));
        const doors = calls.entries(all);

        expect(given).toHaveBeenCalledWith(fn);
        expect(Object.keys(doors)).toEqual(Object.keys(all));
        expect([doors.malloc === fn, doors.crossbind_new_stack === fn, doors._emscripten_stack_restore === fn, doors.memory === all.memory])
            .toEqual([false, false, true, true]);
        expect(calls.entry(null)).toBe(null);
    });
});

describe('with threads', () => {
    test('a lock knows each call by a number of its own, those on the stack of the module by one', async () => {
        const { calls, memory, wait } = makeModule({ hasThreads: true });
        const seen = [];
        const work = calls.promising(async (ms) => {
            const number = memory[NUMBER];
            await wait(ms);
            seen.push([ms, number, memory[NUMBER] === number]);
        });

        await Promise.all([work(9), work(5), work(1)]);
        await later(1);
        await work(1);

        const numbers = seen.map(([, number]) => number);
        expect(seen.map(([ms, , isSame]) => [ms, isSame])).toEqual([[1, true], [5, true], [9, true], [1, true]]);
        expect([numbers[3], memory[NUMBER]]).toEqual([numbers[2], THREAD]);
        expect(new Set(numbers).size).toBe(3);
        numbers.forEach((number) => {
            expect(number).toBeGreaterThanOrEqual(2 ** 29);
            expect(number).toBeLessThan(2 ** 30);
        });
    });

    test('a call blocks the thread for a moment while it is alone, not beside others, and for a lock of another thread always', async () => {
        const { calls, wait } = makeModule({ hasThreads: true });
        const seen = [];
        const look = () => seen.push([0, THREAD + 1, locked(THREAD), locked(THREAD + 1), (THREAD + 1) | FILE_LOCKED].map(calls.blocksFor));
        const work = calls.promising(async (ms) => {
            look();
            await wait(ms);
            look();
        });
        const [alone, beside] = [10, 0].map((ms) => [ms, ms, ms, Infinity, Infinity]);

        await work(1);
        await later(1);
        expect(seen.splice(0)).toEqual([alone, alone]);

        await Promise.all([work(1), work(5)]);
        expect(seen).toEqual([alone, beside, beside, alone]);
    });

    test('C++ that cannot wait blocks for a lock of another thread, not for one of a call that waits', async () => {
        const { calls, memory, wait } = makeModule({ hasThreads: true });
        const owners = [];
        const work = calls.promising(async (ms) => { owners.push(memory[NUMBER]); await wait(ms); });

        const pending = [work(3), work(2)];
        expect([...owners.map(locked), owners[0] | FILE_LOCKED].map(calls.blocksFor)).toEqual([0, 0, 0]);
        expect([locked(THREAD), locked(7), owners[0], 0].map(calls.blocksFor)).toEqual(Array(4).fill(Infinity));
        await Promise.all(pending);
        await later(1);

        expect(owners.map(locked).map(calls.blocksFor)).toEqual([Infinity, Infinity]);
    });
});

describe('a call the page waits for anyway', () => {
    const bound = (calls) => {
        const plain = vi.fn(() => 'plain');
        const waiting = vi.fn(async () => 'waited');
        return { plain, waiting, fn: (...args) => calls.invoke('self', args, plain, () => waiting) };
    };

    test('may wait, any other may not', async () => {
        const { calls } = makeModule();
        const { fn, plain, waiting } = bound(calls);

        expect(fn(1)).toBe('plain');
        expect(await calls.letWait(() => fn(2))).toBe('waited');
        expect(fn(3)).toBe('plain');
        expect(plain.mock.calls).toEqual([[1], [3]]);
        expect(waiting.mock.calls).toEqual([[2]]);
        expect(waiting.mock.contexts).toEqual(['self']);
    });

    test('hands its leave to nothing JavaScript calls inside it, nor to the call after one that threw', () => {
        const { calls } = makeModule();
        const { fn } = bound(calls);
        const outer = (...args) => calls.invoke(null, args, null, () => () => fn());

        expect(calls.letWait(() => outer())).toBe('plain');
        expect(() => calls.letWait(() => { throw new Error('wrong argument'); })).toThrow('wrong argument');
        expect(fn()).toBe('plain');
    });

    test('a delete answers once its destructor has ended', async () => {
        const { calls } = makeModule();
        const destroyed = [];
        const destructor = (at) => { destroyed.push(at); };
        calls.keepTwin(destructor, () => async (at) => { await later(1); destroyed.push(-at); });

        expect(calls.letWait(() => calls.destroy(destructor, 5))).toBeInstanceOf(Promise);
        await later(3);
        calls.destroy(destructor, 7);

        expect(destroyed).toEqual([-5, 7]);
    });
});

describe('oneStack', () => {
    test('without JSPI runs what never has to wait and says why the rest cannot', async () => {
        const calls = oneStack(false);

        expect(await calls.promising((a, b) => a + b)(1, 2)).toBe(3);
        await expect(calls.promising(() => { throw new Error('from C++'); })()).rejects.toThrow('from C++');
        expect(calls.suspending((a) => a)(4)).toBe(4);
        expect(() => calls.suspending(async () => { throw new Error('unheard'); })()).toThrow(/no JSPI/);
    });

    test('on a thread beside, whose one call it is, leaves the wait to the engine', () => {
        const promising = vi.fn((fn) => fn);
        const Suspending = vi.fn(function Suspending(fn) { this.fn = fn; });
        vi.stubGlobal('WebAssembly', { promising, Suspending });
        const calls = oneStack(true);
        const fn = () => 5;

        expect(calls.promising(calls.entry(fn))).toBe(fn);
        expect(calls.suspending(fn)).toEqual({ fn });
        expect([calls.isSupported, calls.canWait(), calls.blocksFor(1), calls.letWait(fn)]).toEqual([true, false, Infinity, 5]);
        expect(calls.invoke(null, [], fn)).toBe(5);
    });
});
