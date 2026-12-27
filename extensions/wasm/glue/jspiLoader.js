// Linked with -sJSPI, C++ can wait for a promise in a call that is made for it. This puts every such call and wait of the
// loader through one of the functions of callStacks.js, which this holds as text.
import { callStacks, oneStack } from './callStacks.js';

// The release loader spells each on one line, the debug loader with spaces, comments and braces.
const EDITS = [
    [/new WebAssembly\.Suspending\(/g, () => 'crossbindCalls.suspending('],
    [/WebAssembly\.promising\(/g, () => 'crossbindCalls.promising('],
    // A handle that is collected frees its object, so a call holds the ones it was made with until it ends.
    [/return rv\.then\(onDone\)/g, () => 'return rv.then(value=>onDone.call(this,value,args))'],
    // Where JavaScript goes into C++: its exports, and its functions by their number.
    [/function assignWasmExports\(wasmExports\)\s*\{/g, (found) => `${found}wasmExports=crossbindCalls.entries(wasmExports);`],
    [/(\bfunc\s*=\s*)(wasmTable\.get\((?:BigInt\(funcPtr\)|funcPtr)\))/g, (_, start, fn) => `${start}crossbindCalls.entry(${fn})`],
    // embind binds a function to wait or not to; these make the one that waits when a call first needs it.
    [/var embind__requireFunction\s*=/g, () => 'var embind__requireFunction=(signature,rawFunction,isAsync)=>{'
        + 'var fn=crossbindRequireFunction(signature,rawFunction,isAsync);'
        + 'crossbindCalls.keepTwin(fn,()=>crossbindRequireFunction(signature,rawFunction,true));return fn};var crossbindRequireFunction='],
    [/function craftInvokerFunction\s*\(/g, () => 'function craftInvokerFunction(humanName,argTypes,classType,cppInvokerFunc,cppTargetFunc,isAsync){'
        + 'var plain=crossbindCraftInvoker(humanName,argTypes,classType,cppInvokerFunc,cppTargetFunc,isAsync);var twin=isAsync&&plain;'
        + 'var waiting=()=>twin||=crossbindCraftInvoker(humanName,argTypes,classType,crossbindCalls.twinOf(cppInvokerFunc),cppTargetFunc,true);'
        + 'return createNamedFunction(humanName,function(...args){return crossbindCalls.invoke(this,args,plain,waiting)})}function crossbindCraftInvoker('],
    [/(\$\$\.smartPtrType\.rawDestructor)\(/g, (_, destructor) => `crossbindCalls.destroy(${destructor},`],
    [/(\$\$\.ptrType\.registeredClass\.rawDestructor)\(/g, (_, destructor) => `crossbindCalls.destroy(${destructor},`],
    [/function crossbindOwnHandle\(handle\)\{/g, (found) => `${found}if(handle instanceof Promise)return handle.then(crossbindOwnHandle);`],
];
// A thread starts once its page's own is free, which a call that waits leaves it: so several at once can have more
// threads than the loader keeps ready.
const POOL = [/getNewWorker\(\)\s*\{/g, (found) => `${found}if(!PThread.unusedWorkers.length&&crossbindCalls.canWait())`
    + 'PThread.loadWasmModuleToWorker(PThread.allocateUnusedWorker());'];
// C++ that calls a function of C++ through JavaScript, and embind that makes the C++ part of a JavaScript object, use its
// answer at once, where every other call gives a promise (runtime/adapters/promise-calls.js).
const AT_ONCE = [
    [/Emval\.toValue\(handle\)\.apply\(null,\s*argN\)/g, (found) => `crossbindCalled(Emval.toValue(handle),()=>${found})`],
    [/Reflect\.construct\(Emval\.toValue\(handle\),\s*argN\)/g, (found) => `crossbindCalled(Emval.toValue(handle),()=>${found})`],
    [/(Emval\.toValue\(handle\)\[getStringOrSymbol\(methodName\)\])\(\.\.\.argN\)/g, (found, fn) => `crossbindCalled(${fn},()=>${found})`],
];
const PARTS = [
    ['methodCaller<', AT_ONCE],
    ['wrapperPrototype', [[/baseConstructor\[["']implement["']\]\(this,\s*\.\.\.args\)/g, (found) => `crossbindCalled(baseConstructor["implement"],()=>${found})`]]],
];
// crossbind's runtime lets the calls that a page makes wait. embind's own functions alone: JavaScript that calls one inside
// uses its answer at once.
const callsOf = (hasThreads) => `var crossbindCalls="Suspending"in WebAssembly${hasThreads ? '&&!ENVIRONMENT_IS_PTHREAD' : ''}?(${callStacks})(`
    + '{stackSave:()=>stackSave(),stackRestore:at=>stackRestore(at),words:()=>HEAPU32}'
    + `):(${oneStack})("Suspending"in WebAssembly);`
    + 'var crossbindIsBound=fn=>typeof fn==="function"&&("argCount"in fn||"overloadTable"in fn);'
    + 'var crossbindCalled=(fn,call)=>Module["crossbindAtOnce"]&&crossbindIsBound(fn)?Module["crossbindAtOnce"](call):call();'
    + 'Module["crossbindWait"]=(fn,call)=>crossbindIsBound(fn)||fn===ClassHandle.prototype["delete"]?crossbindCalls.letWait(call):call();';
// Not every loader has these: one for C that asks, and the debug loader's refusal of an engine without JSPI.
const SOMETIMES = [
    [/(\b_emscripten_has_asyncify\s*=\s*\(\)\s*=>\s*)2/g, (_, start) => `${start}(crossbindCalls.isSupported?2:0)`],
    [/assert\(["']Suspending["'] in WebAssembly,[^;]*;/g, () => ''],
];

export function letCallsWait(glue, { hasThreads }) {
    const parts = PARTS.filter(([part]) => glue.includes(part)).flatMap(([, edits]) => edits);
    const edits = [...EDITS, ...parts, ...(hasThreads ? [POOL] : []), [/var Asyncify\s*=/g, (found) => callsOf(hasThreads) + found]];
    const replaced = edits.reduce((text, [pattern, by]) => {
        if (text.search(pattern) < 0) {
            throw new Error(`crossbind: Emscripten wrote a loader that crossbind cannot let wait (it has no ${pattern.source}). `
                + 'Build with the Emscripten of crossbind\'s own image, or take -sJSPI out of linkFlags.');
        }
        return text.replace(pattern, by);
    }, glue);
    return SOMETIMES.reduce((text, [pattern, by]) => text.replace(pattern, by), replaced);
}
