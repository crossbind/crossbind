import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { letCallsWait } from '@crossbind/extension-wasm/glue/jspiLoader.js';
import { separateCallArguments } from '@crossbind/extension-wasm/glue/embindCallArguments.js';

// What Emscripten 6.0.13 writes into a loader linked with -sJSPI -sDYNAMIC_EXECUTION=0, a release one and a debug one
// (its comments and blank lines dropped), and what releaseOwnedHandles puts in for a constructor.
const OWN_HANDLE = 'function crossbindOwnHandle(handle){handle.isOwned=true;return handle}';
const RELEASE = 'function assignWasmExports(wasmExports){_malloc=wasmExports["malloc"];__emscripten_stack_restore=wasmExports["_emscripten_stack_restore"]}'
    + 'var getWasmTableEntry=funcPtr=>{var func=wasmTableMirror[funcPtr];if(!func){wasmTableMirror[funcPtr]=func=wasmTable.get(funcPtr);'
    + 'if(Asyncify.isAsyncExport(func))wasmTableMirror[funcPtr]=func=Asyncify.makeAsyncFunction(func)}return func};'
    + 'var embind__requireFunction=(signature,rawFunction,isAsync=false)=>{signature=AsciiToString(signature);var fp=function(){'
    + 'var rtn=getWasmTableEntry(rawFunction);if(isAsync)rtn=WebAssembly.promising(rtn);return rtn}();'
    + 'if(typeof fp!=="function")throwBindingError(`unknown function pointer with signature ${signature}: ${rawFunction}`);return fp};'
    + 'var runDestructor=$$=>{if($$.smartPtr)$$.smartPtrType.rawDestructor($$.smartPtr);else $$.ptrType.registeredClass.rawDestructor($$.ptr)};'
    + 'var createNamedFunction=(name,func)=>Object.defineProperty(func,"name",{value:name});'
    + 'function craftInvokerFunction(humanName,argTypes,classType,cppInvokerFunc,cppTargetFunc,isAsync){var argCount=argTypes.length;'
    + 'if(argCount<2)throwBindingError("argTypes array size mismatch! Must at least get return value and receiver (this) types!");'
    + 'var isClassMethodFunc=argTypes[1]!==null&&classType!==null;var needsDestructorStack=usesDestructorStack(argTypes);'
    + 'var argsNeedStack=argsUseStackAlloc(argTypes);var useStackFrame=argsNeedStack&&!isAsync&&!needsDestructorStack;'
    + 'if(argsNeedStack&&!useStackFrame)needsDestructorStack=true;var returns=!argTypes[0].isVoid;var expectedArgCount=argCount-2;'
    + 'var argsWired=new Array(expectedArgCount);var invokerFuncArgs=[];var destructors=[];'
    + 'return createNamedFunction(humanName,function(...args){destructors.length=0;var sp;if(useStackFrame)sp=stackSave();var thisWired;var rv;'
    + 'try{invokerFuncArgs.length=isClassMethodFunc?2:1;invokerFuncArgs[0]=cppTargetFunc;'
    + 'if(isClassMethodFunc){thisWired=argTypes[1].toWireType(destructors,this);invokerFuncArgs[1]=thisWired}'
    + 'for(var i=0;i<expectedArgCount;++i){var argType=argTypes[i+2];'
    + 'argsWired[i]=argType.toWireType(useStackFrame&&argType.argStackAlloc?null:destructors,args[i]);invokerFuncArgs.push(argsWired[i])}'
    + 'rv=cppInvokerFunc(...invokerFuncArgs)}finally{if(useStackFrame)stackRestore(sp)}'
    + 'function onDone(rv){if(needsDestructorStack)runDestructors(destructors);'
    + 'else for(var i=isClassMethodFunc?1:2;i<argTypes.length;i++){var param=i===1?thisWired:argsWired[i-2];'
    + 'if(argTypes[i].destructorFunction!==null)argTypes[i].destructorFunction(param)}'
    + 'if(returns)return argTypes[0].fromWireType(rv)}if(isAsync)return rv.then(onDone);return onDone(rv)})}'
    + 'var _emscripten_has_asyncify=()=>2;'
    + 'var Asyncify={instrumentWasmImports(imports){var importPattern=/^(invoke_.*|__asyncjs__.*)$/;'
    + 'for(let[x,original]of Object.entries(imports))if(typeof original==="function"){'
    + 'let isAsyncifyImport=original.isAsync||importPattern.test(x);if(isAsyncifyImport)imports[x]=original=new WebAssembly.Suspending(original)}},'
    + 'isAsyncExport(func){return false},makeAsyncFunction(original){return WebAssembly.promising(original)}};';
const DEBUG = `
function assignWasmExports(wasmExports) {
  _malloc = createExportWrapper('malloc', wasmExports['malloc'], 1);
  __emscripten_stack_restore = wasmExports['_emscripten_stack_restore'];
}
var getWasmTableEntry = (funcPtr) => {
      var func = wasmTableMirror[funcPtr];
      if (!func) {
        /** @suppress {checkTypes} */
        wasmTableMirror[funcPtr] = func = wasmTable.get(funcPtr);
        if (Asyncify.isAsyncExport(func)) {
          wasmTableMirror[funcPtr] = func = Asyncify.makeAsyncFunction(func);
        }
      }
      return func;
    };
var embind__requireFunction = (signature, rawFunction, isAsync = false) => {
      signature = AsciiToString(signature);
      function makeDynCaller() {
        var rtn = getWasmTableEntry(rawFunction);
        if (isAsync) {
          rtn = WebAssembly.promising(rtn);
        }
        return rtn;
      }
      var fp = makeDynCaller();
      if (typeof fp !== 'function') {
          throwBindingError(\`unknown function pointer with signature \${signature}: \${rawFunction}\`);
      }
      return fp;
    };
  var runDestructor = ($$) => {
      if ($$.smartPtr) {
        $$.smartPtrType.rawDestructor($$.smartPtr);
      } else {
        $$.ptrType.registeredClass.rawDestructor($$.ptr);
      }
    };
  var createNamedFunction = (name, func) => Object.defineProperty(func, 'name', { value: name });
  function craftInvokerFunction(humanName, argTypes, classType, cppInvokerFunc, cppTargetFunc, /** boolean= */ isAsync) {
      var argCount = argTypes.length;
      if (argCount < 2) {
        throwBindingError('argTypes array size mismatch! Must at least get return value and receiver (this) types!');
      }
      var isClassMethodFunc = (argTypes[1] !== null && classType !== null);
      var needsDestructorStack = usesDestructorStack(argTypes);
      var argsNeedStack = argsUseStackAlloc(argTypes);
      var useStackFrame = argsNeedStack && !isAsync && !needsDestructorStack;
      if (argsNeedStack && !useStackFrame) {
        needsDestructorStack = true;
      }
      var returns = !argTypes[0].isVoid;
      var expectedArgCount = argCount - 2;
      var minArgs = getRequiredArgCount(argTypes);
      var argsWired = new Array(expectedArgCount);
      var invokerFuncArgs = [];
      var destructors = [];
      var invokerFn = function(...args) {
        checkArgCount(args.length, minArgs, expectedArgCount, humanName, throwBindingError);
        destructors.length = 0;
        var sp;
        if (useStackFrame) {
          sp = stackSave();
        }
        var thisWired;
        var rv;
        try {
          invokerFuncArgs.length = isClassMethodFunc ? 2 : 1;
          invokerFuncArgs[0] = cppTargetFunc;
          if (isClassMethodFunc) {
            thisWired = argTypes[1].toWireType(destructors, this);
            invokerFuncArgs[1] = thisWired;
          }
          for (var i = 0; i < expectedArgCount; ++i) {
            var argType = argTypes[i + 2];
            argsWired[i] = argType.toWireType(useStackFrame && argType.argStackAlloc ? null : destructors, args[i]);
            invokerFuncArgs.push(argsWired[i]);
          }
          rv = cppInvokerFunc(...invokerFuncArgs);
        } finally {
          if (useStackFrame) {
            stackRestore(sp);
          }
        }
        function onDone(rv) {
          if (needsDestructorStack) {
            runDestructors(destructors);
          } else {
            for (var i = isClassMethodFunc ? 1 : 2; i < argTypes.length; i++) {
              var param = i === 1 ? thisWired : argsWired[i - 2];
              if (argTypes[i].destructorFunction !== null) {
                argTypes[i].destructorFunction(param);
              }
            }
          }
          if (returns) {
            return argTypes[0].fromWireType(rv);
          }
        }
        if (isAsync) {
          return rv.then(onDone);
        }
        return onDone(rv);
      };
      return createNamedFunction(humanName, invokerFn);
    }
var _emscripten_has_asyncify = () => 2;
var Asyncify = {
  instrumentWasmImports(imports) {
        assert('Suspending' in WebAssembly, 'JSPI not supported by current environment. Perhaps it needs to be enabled via flags?');
        var importPattern = /^(invoke_.*|__asyncjs__.*)$/;
        for (let [x, original] of Object.entries(imports)) {
          if (typeof original === 'function') {
            let isAsyncifyImport = original.isAsync || importPattern.test(x);
            if (isAsyncifyImport) {
              imports[x] = original = new WebAssembly.Suspending(original);
            }
          }
        }
      },
  isAsyncExport(func) {
        return false;
      },
  makeAsyncFunction(original) {
        return WebAssembly.promising(original);
      },
  };
`;

// The threads a loader keeps ready, in a build that has them.
const POOL = 'var PThread={unusedWorkers:[],loaded:[],loadWasmModuleToWorker(worker){PThread.loaded.push(worker)},'
    + 'allocateUnusedWorker(){var worker={};PThread.unusedWorkers.push(worker);return worker},'
    + 'getNewWorker(){if(PThread.unusedWorkers.length==0)return;return PThread.unusedWorkers.pop()}};';

const later = (ms, value) => new Promise((resolve) => { setTimeout(resolve, ms, value); });

// The parts of a loader around these, with a table of JavaScript functions in the place of C++'s.
const AROUND = `
var HEAPU32=new Uint32Array(1024),sp=1024;var stackSave=()=>sp;var stackRestore=at=>{sp=at};
var AsciiToString=text=>text;var wasmTableMirror=[],wasmTable={get:at=>table[at]};var _malloc,__emscripten_stack_restore,createExportWrapper=(name,fn)=>fn;var assert=(is,why)=>{if(!is)throw new Error(why)};
var throwBindingError=why=>{throw new Error(why)};var usesDestructorStack=()=>false;var argsUseStackAlloc=()=>false;
var getRequiredArgCount=types=>types.length-2;var checkArgCount=(got,least,most,name)=>{if(got<least||got>most)throwBindingError(name+" got "+got)};
function ClassHandle(){}ClassHandle.prototype["delete"]=function(){runDestructor(this.$$)};
`;
const NAMES = 'assignWasmExports,exported:()=>[_malloc,__emscripten_stack_restore],Asyncify,ClassHandle,embind__requireFunction,craftInvokerFunction,crossbindOwnHandle,runDestructor,_emscripten_has_asyncify,'
    + 'PThread:typeof PThread==="undefined"?null:PThread,start:how=>typeof crossbindCalls.start==="function"&&crossbindCalls.start(how)';

function load(glue, table, { hasThreads = false, isThread = false } = {}) {
    const Module = {};
    const text = letCallsWait(separateCallArguments(OWN_HANDLE + glue).text + (hasThreads ? POOL : ''), { hasThreads });
    const loader = new Function('Module', 'table', 'ENVIRONMENT_IS_PTHREAD', `${AROUND}${text};return{${NAMES}}`)(Module, table, isThread);
    loader.start({ own: [1, 2], thread: 0, held: 3, base: 1024, size: 65536, newStack: () => 4096, endCall() {}, giveBack() {} });
    const type = { toWireType: (_, value) => value, fromWireType: (value) => value, destructorFunction: null };
    // A free function as embind binds it.
    const bind = (at, argCount, isAsync = false) => Object.assign(loader.craftInvokerFunction(`fn${at}`, [type, null, ...Array(argCount).fill(type)],
        null, loader.embind__requireFunction('sig', at, isAsync), 0, isAsync), { argCount });
    return { ...loader, Module, bind };
}

// A debug loader with threads is printed again, with quotes of the other kind.
const DEBUG_WITH_THREADS = DEBUG.replace("'Suspending' in", '"Suspending" in');

describe.each([['release', RELEASE], ['debug', DEBUG], ['debug, printed again', DEBUG_WITH_THREADS]])('the %s loader', (_, glue) => {
    describe('where the engine has JSPI', () => {
        beforeEach(() => {
            vi.stubGlobal('WebAssembly', {
                promising: (fn) => async (...args) => fn(...args),
                Suspending: class { constructor(fn) { return fn; } },
            });
        });
        afterEach(() => vi.unstubAllGlobals());

        test('a function answers at once, and with a promise to a call that is let wait', async () => {
            const { bind, Module } = load(glue, [(_context, a, b) => a + b]);
            const add = bind(0, 2);

            expect(add(1, 2)).toBe(3);
            const answer = Module.crossbindWait(add, () => add(1, 2));
            expect(answer).toBeInstanceOf(Promise);
            expect(await answer).toBe(3);
            expect(add(1, 2)).toBe(3);
        });

        test('a helper of JavaScript that calls one gets its answer at once', () => {
            const { bind, Module } = load(glue, [() => 5]);
            const size = bind(0, 0);
            const helper = () => size() + 1;

            expect(Module.crossbindWait(helper, helper)).toBe(6);
        });

        test('an async function answers with a promise, let wait or not', async () => {
            const { bind, Module } = load(glue, [(_context, a) => a]);
            const run = bind(0, 1, true);

            expect(await run(4)).toBe(4);
            expect(await Module.crossbindWait(run, () => run(5))).toBe(5);
        });

        test('a wrong argument throws where the call is made', () => {
            const { bind, Module } = load(glue, [() => 0]);
            const loose = bind(0, 0);
            const broken = Object.assign(() => { throw new TypeError('wrong'); }, { argCount: 0 });

            expect(() => Module.crossbindWait(broken, broken)).toThrow('wrong');
            expect(loose()).toBe(0);
        });

        test('an object of a constructor that waited is owned as any other', async () => {
            const { crossbindOwnHandle } = load(glue, []);

            expect(crossbindOwnHandle({})).toEqual({ isOwned: true });
            expect(await crossbindOwnHandle(later(1, { id: 1 }))).toEqual({ id: 1, isOwned: true });
        });

        test('a delete is over once its destructor is', async () => {
            const destroyed = [];
            const { embind__requireFunction: bound, ClassHandle, Module } = load(glue, [(at) => { destroyed.push(at); }]);
            const make = ($$) => Object.assign(new ClassHandle(), { $$ });
            const raw = make({ ptr: 7, ptrType: { registeredClass: { rawDestructor: bound('vi', 0) } } });
            const smart = make({ smartPtr: 8, smartPtrType: { rawDestructor: bound('vi', 0) } });

            raw.delete();
            expect(destroyed).toEqual([7]);
            await Module.crossbindWait(smart.delete, () => smart.delete());
            expect(destroyed).toEqual([7, 8]);
        });

        test('an import that waits is one the engine suspends for', async () => {
            const { Asyncify, _emscripten_has_asyncify: hasAsyncify } = load(glue, []);
            const imports = { __asyncjs__wait: () => later(1), plain: () => 1 };
            const { plain } = imports;

            Asyncify.instrumentWasmImports(imports);

            expect(imports.plain).toBe(plain);
            expect(() => imports.__asyncjs__wait()).toThrow(/cannot wait/);
            expect(hasAsyncify()).toBe(2);
        });

        test('with threads too, but on a thread beside, which runs its one call', async () => {
            const page = load(glue, [(_context, a) => a], { hasThreads: true });
            const beside = load(glue, [(_context, a) => a], { hasThreads: true, isThread: true });
            const [run, own] = [page, beside].map(({ bind }) => bind(0, 1));

            expect(await page.Module.crossbindWait(run, () => run(1))).toBe(1);
            expect([run(2), own(3), beside.Module.crossbindWait(own, () => own(4))]).toEqual([2, 3, 4]);
        });

        test('a call that waits gets a thread also when none is ready, C++ that cannot wait does not', async () => {
            const { PThread, bind, Module } = load(glue, [() => PThread.getNewWorker()], { hasThreads: true });
            const start = bind(0, 0);
            const startInCall = () => Module.crossbindWait(start, () => start());

            expect(start()).toBeUndefined();
            const worker = await startInCall();
            expect(PThread.loaded).toEqual([worker]);
            PThread.unusedWorkers.push(worker);
            expect(await startInCall()).toBe(worker);
            expect(PThread.loaded).toEqual([worker]);
        });

        test('C++ that JavaScript calls inside a call that waits cannot wait', async () => {
            const imports = { __asyncjs__wait: () => later(1) };
            const { Asyncify, assignWasmExports, exported, bind, Module } = load(glue, [() => imports.__asyncjs__wait(), async () => {
                const [malloc] = exported();
                expect(malloc).toThrow(/cannot wait/);
                expect(() => inner()).toThrow(/cannot wait/);
                await imports.__asyncjs__wait();
                return 7;
            }]);
            Asyncify.instrumentWasmImports(imports);
            assignWasmExports({ malloc: () => imports.__asyncjs__wait(), _emscripten_stack_restore: later });
            const [inner, outer] = [bind(0, 0), bind(1, 0)];

            expect(await Module.crossbindWait(outer, () => outer())).toBe(7);
            expect(exported()[1]).toBe(later);
        });
    });

    describe.each([false, true])('where it has none, threads: %s', (hasThreads) => {
        beforeEach(() => vi.stubGlobal('WebAssembly', {}));
        afterEach(() => vi.unstubAllGlobals());

        test('what never waits runs, and what has to says why it cannot', async () => {
            const { bind, Asyncify, Module, _emscripten_has_asyncify: hasAsyncify } = load(glue, [(_context, a) => a * 2], { hasThreads });
            const imports = { __asyncjs__wait: () => later(1) };
            Asyncify.instrumentWasmImports(imports);

            expect(bind(0, 1)(2)).toBe(4);
            expect(await bind(0, 1, true)(3)).toBe(6);
            expect(() => imports.__asyncjs__wait()).toThrow(/no JSPI/);
            const double = bind(0, 1);
            expect(Module.crossbindWait(double, () => double(5))).toBe(10);
            expect(hasAsyncify()).toBe(0);
        });
    });
});

// How a loader calls what C++ names through emscripten::val, and makes the C++ part of an object of a JavaScript class.
const VALUES = {
    release: 'var called=`methodCaller<${0}>`;var invoke=(kind,handle,methodName,argN)=>{var rv;switch(kind){case 0:rv=Emval.toValue(handle).apply(null,argN);break;'
        + 'case 2:rv=Reflect.construct(Emval.toValue(handle),argN);break;case 1:rv=Emval.toValue(handle)[getStringOrSymbol(methodName)](...argN);break}return rv};'
        + 'var wrapperPrototype={__construct(...args){var inner=baseConstructor["implement"](this,...args);return inner}};',
    debug: `var called = \`methodCaller<\${0}>\`;
var invoke = (kind, handle, methodName, argN) => {
  switch (kind) {
    case 0: return Emval.toValue(handle).apply(null, argN);
    case 2: return Reflect.construct(Emval.toValue(handle), argN);
    case 1: return Emval.toValue(handle)[getStringOrSymbol(methodName)](...argN);
  }
};
var wrapperPrototype = { __construct(...args) {
  var inner = baseConstructor['implement'](this, ...args);
  return inner;
} };`,
};

test.each([['release', RELEASE], ['debug', DEBUG]])('C++ that calls a function of C++ through JavaScript asks for its answer at once, the %s loader', (name, glue) => {
    const text = letCallsWait(OWN_HANDLE + glue + VALUES[name], { hasThreads: false });
    const atOnce = vi.fn((call) => `at once: ${call()}`);
    const Module = { crossbindAtOnce: atOnce };
    const bound = Object.assign((x) => x + 1, { argCount: 1 });
    const Bound = Object.assign(function Made(x) { return new String(x); }, { argCount: undefined });
    const { invoke, wrapperPrototype } = new Function('Module', 'table', 'Emval', 'getStringOrSymbol', 'baseConstructor', 'ENVIRONMENT_IS_PTHREAD',
        `${AROUND}${text};return{invoke,wrapperPrototype}`)(Module, [], { toValue: (value) => value }, (value) => value, { implement: Object.assign((_self, x) => x, { argCount: 1 }) });

    expect([invoke(0, bound, null, [1]), invoke(1, { bound }, 'bound', [2]), invoke(2, Bound, null, [3])]).toEqual(['at once: 2', 'at once: 3', 'at once: 3']);
    expect(wrapperPrototype.__construct(4)).toBe('at once: 4');
    atOnce.mockClear();
    expect([invoke(0, (x) => x, null, [1]), invoke(1, { plain: (x) => x }, 'plain', [2])]).toEqual([1, 2]);
    expect(atOnce).not.toHaveBeenCalled();
    delete Module.crossbindAtOnce;
    expect(invoke(0, bound, null, [1])).toBe(2);
});

test('a loader it does not know fails the build and says what to do', () => {
    const changed = RELEASE.replace('return rv.then(onDone)', 'return rv.finally(onDone)');

    expect(() => letCallsWait(OWN_HANDLE + changed, { hasThreads: false })).toThrow(/Emscripten.*-sJSPI/s);
    expect(() => letCallsWait(OWN_HANDLE + changed, { hasThreads: true })).toThrow(/Emscripten.*-sJSPI/s);
});
