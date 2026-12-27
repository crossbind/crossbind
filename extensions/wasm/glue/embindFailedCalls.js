// A C++ exception that leaves a call for JavaScript skips what ends the call: the C stack stays as far down as the C++
// that threw had it, until none is left, and the arguments embind made in the module's memory, a string for one, are
// never freed. This rewrite does both when a call throws. A call that waits has a stack of its own (callStacks.js), so
// only its arguments are left to free.

// The release loader spells each on one line, the debug loader with spaces and braces.
const BOUND = /(unknown function pointer with signature[^;]*;\s*\}?\s*)return fp\b/;
const CAN_WAIT = /embind__requireFunction\s*=\s*\(signature,\s*rawFunction,\s*isAsync/;
const KEEPS_STACK = 'function(...args){var sp=stackSave();try{return fp(...args)}catch(error){stackRestore(sp);throw error}}';
const CALL = /(rv\s*=\s*cppInvokerFunc\(\.\.\.invokerFuncArgs\);?\s*\})(\s*finally\b)/;
const ANSWER = /return rv\.then\(onDone\)/;
const FREE = '{runDestructors(destructors);throw error}';

// Returns the rewritten glue and whether it calls C++ in a way this rewrite does not recognise.
export function cleanUpFailedCalls(glue) {
    if (!/embind__requireFunction\s*=/.test(glue)) return { text: glue, missed: false };
    if (!BOUND.test(glue) || !CALL.test(glue)) return { text: glue, missed: true };
    const kept = CAN_WAIT.test(glue) ? `isAsync?fp:${KEEPS_STACK}` : KEEPS_STACK;
    const text = glue
        .replace(BOUND, (_, check) => `${check}return ${kept}`)
        .replace(CALL, (_, call, end) => `${call}catch(error)${FREE}${end}`)
        .replace(ANSWER, () => `return rv.then(onDone,error=>${FREE})`);
    return { text, missed: false };
}
