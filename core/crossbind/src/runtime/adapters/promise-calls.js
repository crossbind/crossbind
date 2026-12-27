// In a module linked with -sJSPI the C++ of a call can wait, so every call to C++ gives a promise outside a worker too, as
// one through the worker does. Its answer comes at once only to what needs it so: crossbind's own helpers, and C++ that
// calls a function of C++ through JavaScript.
import { classesOf, wrapMethods } from './exception-decode.js';

// They never wait, and a callback has to read its pointers before it returns.
const POINTER_HELPERS = new Set(['cstring', 'readCString', 'allocString', 'readString', 'allocBuffer', 'allocPointer', 'readBuffer', 'writeBuffer',
    'readBytes', 'writeBytes', 'readNumberAt', 'writeNumberAt', 'readPointerAt', 'writePointerAt', 'releaseCallback']);

let isAtOnce = false;
function runWith(value, run) {
    const before = isAtOnce;
    isAtOnce = value;
    try {
        return run();
    } finally {
        isAtOnce = before;
    }
}

// The calls `run` makes itself, not those C++ makes in them, answer at once.
export const atOnce = (run) => runWith(true, run);

const later = async (call, how) => call(how);

export function answerWithPromises(m) {
    const waiting = {
        apply: (fn, self, args) => m.crossbindWait(fn, () => Reflect.apply(fn, self, args)),
        construct: (Class, args, newTarget) => m.crossbindWait(Class, () => Reflect.construct(Class, args, newTarget)),
    };
    // `call` makes the call the way it is given, as often as it has to.
    const answer = (call) => (isAtOnce ? runWith(false, () => call(Reflect)) : later(call, waiting));

    m.crossbindAtOnce = atOnce;
    wrapMethods(m, (method) => function called(...args) { return answer((how) => how.apply(method, this, args)); });

    const classes = classesOf(m).map((Class) => Class.prototype).filter((proto) => typeof proto?.isDeleted === 'function');
    classes.filter((proto) => Object.hasOwn(proto, Symbol.iterator)).forEach((proto) => {
        const iterate = proto[Symbol.iterator];
        proto[Symbol.iterator] = function values() { return atOnce(() => Array.from({ [Symbol.iterator]: () => iterate.call(this) })).values(); };
    });
    let handle = classes[0];
    while (handle && !Object.hasOwn(handle, 'isDeleted')) handle = Object.getPrototypeOf(handle);
    if (handle) {
        const free = handle.delete;
        handle.delete = function remove() {
            return answer((how) => (how === Reflect ? free.call(this) : m.crossbindWait(handle.delete, () => free.call(this))));
        };
        if (Symbol.asyncDispose) handle[Symbol.asyncDispose] = handle.delete;
    }

    const isHelper = (name) => name.startsWith('__crossbind') || (POINTER_HELPERS.has(name) && 'NativePointer' in m);
    return {
        answer,
        has: (name, member) => name === 'toArray' || name === 'toVector' || (('argCount' in member || 'overloadTable' in member) && !isHelper(name)),
    };
}
