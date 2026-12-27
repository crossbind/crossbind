import { describe, expect, test } from 'vitest';
import { cleanUpFailedCalls } from '@crossbind/extension-wasm/glue/embindFailedCalls.js';

// embind__requireFunction and craftInvokerFunction as emscripten 6.0.13 writes them into a release and a debug loader.
const RELEASE = 'var embind__requireFunction=(signature,rawFunction)=>{signature=AsciiToString(signature);var fp=function(){'
    + 'var rtn=getWasmTableEntry(rawFunction);return rtn}();'
    + 'if(typeof fp!=="function")throwBindingError(`unknown function pointer with signature ${signature}: ${rawFunction}`);return fp};'
    + 'function craftInvokerFunction(humanName,argTypes,classType,cppInvokerFunc,cppTargetFunc,isAsync){var expectedArgCount=argTypes.length-2;'
    + 'var useStackFrame=false;var needsDestructorStack=false;return createNamedFunction(humanName,function(...args){'
    + 'var argsWired=new Array(expectedArgCount);var invokerFuncArgs=[];var destructors=[];var sp;if(useStackFrame)sp=stackSave();var thisWired;var rv;'
    + 'try{invokerFuncArgs.length=1;invokerFuncArgs[0]=cppTargetFunc;'
    + 'for(var i=0;i<expectedArgCount;++i){var argType=argTypes[i+2];argsWired[i]=argType.toWireType(destructors,args[i]);invokerFuncArgs.push(argsWired[i]);}'
    + 'rv=cppInvokerFunc(...invokerFuncArgs);}finally{if(useStackFrame)stackRestore(sp);}'
    + 'function onDone(rv){for(var i=2;i<argTypes.length;i++)argTypes[i].destructorFunction(argsWired[i-2]);return argTypes[0].fromWireType(rv)}'
    + 'if(isAsync)return rv.then(onDone);return onDone(rv)})}';
const DEBUG = `
var embind__requireFunction = (signature, rawFunction) => {
      signature = AsciiToString(signature);
      function makeDynCaller() {
        var rtn = getWasmTableEntry(rawFunction);
        return rtn;
      }
      var fp = makeDynCaller();
      if (typeof fp !== 'function') {
          throwBindingError(\`unknown function pointer with signature \${signature}: \${rawFunction}\`);
      }
      return fp;
    };
  function craftInvokerFunction(humanName, argTypes, classType, cppInvokerFunc, cppTargetFunc, /** boolean= */ isAsync) {
      var expectedArgCount = argTypes.length - 2;
      var useStackFrame = false;
      var invokerFn = function(...args) {
        var argsWired = new Array(expectedArgCount);
        var invokerFuncArgs = [];
        var destructors = [];
        var sp;
        var rv;
        try {
          invokerFuncArgs.length = 1;
          invokerFuncArgs[0] = cppTargetFunc;
          for (var i = 0; i < expectedArgCount; ++i) {
            var argType = argTypes[i + 2];
            argsWired[i] = argType.toWireType(destructors, args[i]);
            invokerFuncArgs.push(argsWired[i]);
          }
          rv = cppInvokerFunc(...invokerFuncArgs);
        } finally {
          if (useStackFrame) {
            stackRestore(sp);
          }
        }
        function onDone(rv) {
          for (var i = 2; i < argTypes.length; i++) {
            argTypes[i].destructorFunction(argsWired[i - 2]);
          }
          return argTypes[0].fromWireType(rv);
        }
        if (isAsync) {
          return rv.then(onDone);
        }
        return onDone(rv);
      };
      return createNamedFunction(humanName, invokerFn);
    }
`;
const waits = (glue) => glue.replace(/\(signature, ?rawFunction\)/, '(signature,rawFunction,isAsync=false)');
const LOADERS = [['release', RELEASE], ['debug', DEBUG]];

const STACK_TOP = 1000;
const FRAME = 208;

// A module whose C++ takes a frame of the stack and gives it back when it returns, not when it throws.
function load(glue, cpp) {
    const freed = [];
    let next = 1;
    const memory = { sp: STACK_TOP };
    const table = (...args) => {
        const sp = memory.sp;
        memory.sp -= FRAME;
        const result = cpp(...args);
        memory.sp = sp;
        return result;
    };
    const { text, missed } = cleanUpFailedCalls(glue);
    const names = ['AsciiToString', 'getWasmTableEntry', 'throwBindingError', 'createNamedFunction', 'stackSave', 'stackRestore', 'runDestructors'];
    const { bind, craft } = new Function(...names, `${text};return {bind:embind__requireFunction,craft:craftInvokerFunction}`)(
        (value) => value, () => table, (message) => { throw new Error(message); }, (name, fn) => fn,
        () => memory.sp, (sp) => { memory.sp = sp; },
        (destructors) => {
            while (destructors.length) {
                const pointer = destructors.pop();
                destructors.pop()(pointer);
            }
        },
    );
    const free = (pointer) => freed.push(pointer);
    const string = {
        toWireType(destructors, value) {
            if (typeof value !== 'string') throw new TypeError('a string');
            destructors.push(free, next);
            return next++;
        },
        destructorFunction: free,
    };
    const call = (count, isAsync) => craft('f', [{ fromWireType: (value) => value }, null, ...Array(count).fill(string)], null, bind('sig', 1, isAsync), 0, isAsync);
    return { call, bind, memory, freed, missed, table };
}

describe('cleanUpFailedCalls', () => {
    test.each(LOADERS)('in a %s loader, a call whose C++ throws gives its stack back and frees its arguments', (_, glue) => {
        const { call, memory, freed, missed } = load(glue, () => { throw new Error('no'); });

        expect(() => call(2)('a', 'b')).toThrow('no');

        expect(missed).toBe(false);
        expect(memory.sp).toBe(STACK_TOP);
        expect(freed.sort()).toEqual([1, 2]);
    });

    test.each(LOADERS)('in a %s loader, a call that returns frees each argument once', (_, glue) => {
        const { call, memory, freed } = load(glue, (target, a, b) => a + b);

        expect(call(2)('a', 'b')).toBe(3);

        expect(memory.sp).toBe(STACK_TOP);
        expect(freed.sort()).toEqual([1, 2]);
    });

    test.each(LOADERS)('in a %s loader, an argument that cannot be converted leaves the ones before it freed', (_, glue) => {
        const { call, freed } = load(glue, () => 0);

        expect(() => call(2)('a', 7)).toThrow('a string');

        expect(freed).toEqual([1]);
    });

    test.each(LOADERS)('in a %s loader, a call that fails inside another leaves the outer one its stack', (_, glue) => {
        let inner;
        let seen;
        const { call, memory } = load(glue, (target, a) => {
            if (a === undefined) throw new Error('inner');
            const mine = memory.sp;
            try { inner(); } catch { /* C++ catches it. */ }
            seen = memory.sp === mine;
            return 1;
        });
        inner = call(0);

        call(1)('a');

        expect(seen).toBe(true);
        expect(memory.sp).toBe(STACK_TOP);
    });

    test.each(LOADERS)('in a %s loader linked with -sJSPI, only a function that cannot wait gives its stack back itself', async (_, glue) => {
        const { bind, call, memory, freed, table } = load(waits(glue), () => { throw new Error('no'); });
        const failing = load(waits(glue), () => Promise.reject(new Error('later')));

        expect(bind('sig', 1, true)).toBe(table);
        expect(() => call(1)('a')).toThrow('no');
        await expect(failing.call(2, true)('a', 'b')).rejects.toThrow('later');

        expect(memory.sp).toBe(STACK_TOP);
        expect(freed).toEqual([1]);
        expect(failing.freed.sort()).toEqual([1, 2]);
    });

    test('reports a loader that calls C++ another way, and ignores one without embind', () => {
        expect(cleanUpFailedCalls(RELEASE.replace('return fp}', 'return(fp)}')).missed).toBe(true);
        expect(cleanUpFailedCalls(RELEASE.replace('rv=cppInvokerFunc(', 'rv=0,cppInvokerFunc(')).missed).toBe(true);
        expect(cleanUpFailedCalls('var unrelated=1;')).toEqual({ text: 'var unrelated=1;', missed: false });
    });
});
