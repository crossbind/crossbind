import { readFileSync } from 'node:fs';

// An opt-in swigPreamble for a header which already binds pointers.
// Include the helper itself in SWIG's input so its contents enter the cache key.
export function bufferOutputPreamble() {
    return [
        '%insert("wrapper") %{',
        readFileSync(new URL('./bufferOutput.hpp', import.meta.url), 'utf8'),
        '%}',
    ];
}
