import { runConformance } from '@crossbind/conformance/spec/run.mjs';
// The hooks a build writes beside its output (node --import ./dist/node/wasm.register.mjs, or napi.register.mjs) serve
// this import, and the build binds what it names, as a bundler does.
import {
    initNative, add, mul, square, answer,
} from './native/math.toy';

await initNative();
const { lines, summary } = await runConformance({
    language: {
        add, mul, square, answer,
    },
});
lines.forEach((line) => console.log(line));
console.log(summary);
