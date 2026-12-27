// How a loader linked with -sJSPI makes the calls whose C++ can wait for a promise. The loader holds one of these
// functions as text, so each uses nothing from outside itself.

// JSPI sets a waiting call's wasm frames aside, but its C stack frames stay on the one stack every call of the module
// shares: a call that goes on after a later one has started returns over frames that one still uses. Here the first
// call runs on the module's own stack and each one that starts beside it on a stack of its own, with its own C++
// exceptions, errno, locks and pthread values (calls.cpp), as a thread has. In a build with threads all of them run on
// one thread still, the page's.
//
// A promise runs its reactions in the order they were added. Ours is added before the engine's, so a call's stack is
// back right before its C++ goes on, and nothing runs in between.
export function callStacks({ stackSave, stackRestore, words }) {
    const MOST_BYTES = 16 * 1024 * 1024;
    const LEAST_CALLS = 16;
    const STEP = 16; // A stack starts at a multiple of it, and that start, in these steps, names the call.
    const BESIDE = 2 ** 29; // More than any thread's number, less than the bits a lock keeps beside one.
    const MOMENT = 10; // ms
    const CANNOT_WAIT = 'crossbind: C++ has to wait here, and this call cannot wait. A function, a method, new and delete() can. '
        + 'A property, m.FS, using without await and C++ that other C++ calls through JavaScript cannot.';
    // The engine waits for native promises only, and a page can have replaced the global one.
    const NativePromise = (async () => {})().constructor;

    let module;
    let limit;
    let rest; // Where the stack pointer is while no C++ runs and the first call is not waiting.
    let thread; // The number a lock knows this thread by.
    let active = 0;
    const waiting = new Set(); // The calls that wait, by their numbers.
    let first = null; // The call on the module's own stack.
    let current = null; // The call whose C++ runs now, null for one that cannot wait.
    const line = [];

    const save = () => ({ call: current, stack: stackSave(), values: module.own.map((at) => words()[at]) });
    const goOn = ({ call, stack, values }) => {
        current = call;
        stackRestore(stack);
        module.own.forEach((at, i) => { words()[at] = values[i]; });
    };
    // What a call starts with: its name, no errno, no exceptions and, with threads, a number of its own.
    const valuesOf = (id) => module.own.map((at, i) => {
        if (i === 0) return id;
        if (at !== module.thread) return 0;
        return id ? BESIDE + (id % BESIDE) : thread;
    });
    const idle = () => ({ call: null, stack: first ? first.stack : rest, values: valuesOf(0) });

    function leave() {
        const next = line.shift();
        if (next) next();
        else active -= 1;
    }

    function end(call, caller) {
        const isBeside = call !== first;
        if (!isBeside) first = null;
        call.waits = -1;
        const next = caller ?? idle();
        if (isBeside || words()[module.held]) {
            goOn({ call: null, stack: next.stack, values: valuesOf(call.id) });
            module.endCall(call.id);
        }
        goOn(next);
        leave();
    }

    function run(fn, args) {
        const caller = save();
        const isFirst = !first && caller.stack === module.base;
        const id = isFirst ? module.base / STEP : module.newStack();
        if (!id) {
            leave();
            return NativePromise.reject(new Error('crossbind: there is no memory for the stack of one more call that waits.'));
        }
        const call = { id, stack: id * STEP, waits: 0 };
        if (isFirst) first = call;
        goOn({ call, stack: call.stack, values: valuesOf(id) });
        let result;
        try {
            result = fn(...args);
        } finally {
            if (call.waits) goOn(isFirst ? { ...caller, stack: call.stack } : caller);
            else end(call, caller);
        }
        if (call.waits > 0) result.then(() => end(call), () => end(call));
        return result;
    }

    const promising = (fn) => {
        const start = WebAssembly.promising(doors.get(fn) ?? fn);
        return (...args) => {
            if (active >= limit) return new NativePromise((resolve) => { line.push(resolve); }).then(() => run(start, args));
            active += 1;
            return run(start, args);
        };
    };

    // An await, as a page can have replaced a promise's then with one that comes later.
    async function resume(answer, isStillWaiting, state, number) {
        try {
            await answer;
        } catch { /* C++ gets it. */ }
        waiting.delete(number);
        if (!isStillWaiting()) return;
        if (!first && !current) rest = stackSave();
        goOn(state);
    }

    const refuse = (cause) => { throw new Error(CANNOT_WAIT, { cause }); };

    const suspending = (fn) => new WebAssembly.Suspending((...args) => {
        const call = current;
        if (!call) refuse();
        // Any answer makes the engine wait, a promise or not.
        const answer = NativePromise.resolve(fn(...args));
        const state = save();
        const wait = call.waits += 1;
        const number = words()[module.thread];
        call.stack = state.stack;
        waiting.add(number);
        resume(answer, () => call.waits === wait, state, number);
        goOn(idle());
        return answer;
    });

    // C++ that JavaScript calls cannot wait: the engine sets no frame of JavaScript aside. So JavaScript goes in through a
    // door, but for what only moves the stack pointer.
    const doors = new WeakMap();
    const entry = (fn) => {
        if (!fn) return fn;
        const door = (...args) => {
            const outer = current;
            const held = module && words()[module.held];
            current = null;
            try {
                return fn(...args);
            } catch (error) {
                // C++ built without exceptions, as the file system is, left its locks taken.
                module?.giveBack(held);
                if (error?.name === 'SuspendError') refuse(error);
                throw error;
            } finally {
                current = outer;
            }
        };
        doors.set(door, fn);
        return door;
    };
    const entries = (all) => Object.fromEntries(Object.entries(all)
        .map(([name, value]) => [name, typeof value === 'function' && !name.includes('_stack_') ? entry(value) : value]));

    // The page waits for every answer, so a call it makes may wait inside C++ too: crossbind's runtime makes it in letWait,
    // and the first bound function in it, or the destructor of a delete(), takes the leave.
    let mayWait = false;
    let deleted;
    const twins = new WeakMap();
    const keepTwin = (fn, make) => { if (!twins.has(fn)) twins.set(fn, { make }); };
    const twinOf = (fn) => {
        const twin = twins.get(fn);
        return twin.fn ??= twin.make();
    };
    const letWait = (call) => {
        mayWait = true;
        deleted = undefined;
        try {
            return call() ?? deleted;
        } finally {
            mayWait = false;
        }
    };
    const invoke = (self, args, plain, makeWaiting) => {
        if (!mayWait) return plain.apply(self, args);
        mayWait = false;
        return makeWaiting().apply(self, args);
    };
    const destroy = (fn, at) => { deleted = invoke(null, [at], fn, () => twinOf(fn)); };

    return {
        isSupported: true,
        parked: new Map(),
        start(from) {
            module = from;
            rest = module.base;
            thread = words()[module.thread];
            limit = Math.max(LEAST_CALLS, Math.floor(MOST_BYTES / module.size));
        },
        canWait: () => current !== null,
        // For how many ms a wait while `value` stands may block the thread, which keeps all other calls out: one of them may
        // be what ends it. A lock that tells its owner has that number there, below two bits of its own: a thread beside
        // gives it back by itself.
        blocksFor(value) {
            const owner = value >>> 30 ? value & (2 ** 30 - 1) : 0;
            if (current ? owner > thread && owner < BESIDE : !waiting.has(owner)) return Infinity;
            return current && active < 2 ? MOMENT : 0;
        },
        refuse, entry, entries, promising, suspending, letWait, invoke, destroy, keepTwin, twinOf,
    };
}

// The same loader where a call needs no stack of its own: on a thread beside, which runs one, and where the engine has no
// JSPI. There what never has to wait runs, and what has to says why it cannot.
export function oneStack(isSupported) {
    const refuse = () => {
        throw new Error('crossbind: C++ has to wait here, and this browser or runtime cannot let it: it has no JSPI (WebAssembly.Suspending).');
    };
    const refusing = (fn) => (...args) => {
        const answer = fn(...args);
        if (typeof answer?.then !== 'function') return answer;
        answer.then(() => {}, () => {});
        return refuse();
    };
    return {
        isSupported,
        start() {},
        canWait: () => false,
        blocksFor: () => Infinity,
        refuse,
        entry: (fn) => fn,
        entries: (all) => all,
        promising: isSupported ? (fn) => WebAssembly.promising(fn) : (fn) => async (...args) => fn(...args),
        suspending: isSupported ? (fn) => new WebAssembly.Suspending(fn) : refusing,
        letWait: (call) => call(),
        invoke: (self, args, plain) => plain.apply(self, args),
        destroy: (fn, at) => { fn(at); },
        keepTwin() {},
    };
}
