// Linked with -sDYNAMIC_EXECUTION=0, embind's craftInvokerFunction keeps argsWired, invokerFuncArgs and
// destructors once per bound function, shared by all its calls. A call frees its arguments from there
// once it returns, or once its promise settles for an async (_JSPI) function, so a call started before
// then overwrites them and the earlier call frees the later call's arguments instead of its own, which
// leak: two pending calls of one _JSPI method, or a method called again from a JavaScript callback it
// runs. Emscripten 6.0.9 and 6.0.13 build it this way, as did upstream main on 2026-09-30; this rewrite
// declares the three inside the invoker, so each call gets its own.

// The release glue spells it on one line, the debug glue one statement per line with an argument
// count check first. Emscripten 6.0.10 and later hand the release invoker straight to createNamedFunction.
const SHARED = /var argsWired\s*=\s*new Array\(expectedArgCount\);\s*var invokerFuncArgs\s*=\s*\[\];\s*var destructors\s*=\s*\[\];\s*((?:var invokerFn\s*=\s*|return createNamedFunction\(humanName,\s*)function\s*\(\.\.\.args\)\s*\{)(\s*(?:checkArgCount\([^;]*\);\s*)?)destructors\.length\s*=\s*0;/g;
const PER_CALL = '$1$2var argsWired=new Array(expectedArgCount);var invokerFuncArgs=[];var destructors=[];';
const SEPARATED = /(?:var invokerFn\s*=\s*|return createNamedFunction\(humanName,\s*)function\s*\(\.\.\.args\)\s*\{\s*(?:checkArgCount\([^;]*\);\s*)?var argsWired\s*=/;

// Only the known release path can skip building the two argument arrays. Debug
// checks, Asyncify, receivers and calls with cleanup keep the regular invoker.
// Generate the three small bodies at build time, without dynamic code in the app.
const RELEASE_ENTRY = 'var returns=!argTypes[0].isVoid;var expectedArgCount=argCount-2;';
const RELEASE_BODY = 'return createNamedFunction(humanName,function(...args){var argsWired=new Array(expectedArgCount);'
    + 'var invokerFuncArgs=[];var destructors=[];var sp;if(useStackFrame)sp=stackSave();';
const SMALL_CALLS = 'if(argTypes[1]===null&&!isAsync&&!argsNeedStack&&!needsDestructorStack&&expectedArgCount<=2'
    + '&&(expectedArgCount<1||argTypes[2].destructorFunction===null)&&(expectedArgCount<2||argTypes[3].destructorFunction===null)){'
    + [0, 1, 2].map((count) => {
        // One destructor list per invocation, shared only between its conversions.
        // Keep the original function length (0), name and to/fromWireType receivers.
        const args = Array.from({ length: count }, (_, i) => `,argTypes[${i + 2}].toWireType(d,arguments[${i}])`);
        return `if(expectedArgCount===${count})return createNamedFunction(humanName,function(){`
            + (count ? 'var d=[];' : '') + `var v=cppInvokerFunc(cppTargetFunc${args.join('')});`
            + 'if(returns)return argTypes[0].fromWireType(v)})';
    }).join(';') + '}';

function specializeSmallCalls(text) {
    const start = text.indexOf('function craftInvokerFunction(humanName,argTypes,classType,cppInvokerFunc,cppTargetFunc,isAsync){');
    if (start < 0) return text;
    const entry = text.indexOf(RELEASE_ENTRY + RELEASE_BODY, start);
    if (entry < 0) return text;
    // JSPI uses Asyncify elsewhere in the module. Only specialize the two
    // known return paths, neither of which can unwind a synchronous call.
    const end = text.indexOf('})}', entry);
    if (end < 0) return text;
    const body = text.slice(start, end);
    if (!body.includes('var argsNeedStack=argsUseStackAlloc(argTypes);') || body.includes('Asyncify')
        || !(body.endsWith('fromWireType(rv)}(rv)') || body.endsWith('fromWireType(rv)}if(isAsync)return rv.then(onDone);return onDone(rv)'))) return text;
    const at = entry + RELEASE_ENTRY.length;
    return text.slice(0, at) + SMALL_CALLS + text.slice(at);
}

// Returns the rewritten glue and whether it still holds an invoker this rewrite does not recognise.
export function separateCallArguments(glue) {
    const text = specializeSmallCalls(glue.replace(SHARED, PER_CALL));
    return { text, missed: text.includes('argsWired') && !SEPARATED.test(text) };
}
