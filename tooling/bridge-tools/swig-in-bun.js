// The SWIG of a Bun that started without Memory64, run by index.js in a Bun that has it: the arguments come as JSON, and
// the answer goes out as JSON on stdout, which SWIG itself does not write to.
import { swig } from './index.js';

const { args, cwd } = JSON.parse(process.argv[2]);
let answer;
try {
    answer = swig(args, { cwd });
} catch (error) {
    // A crash carries SWIG's output so far; any other error is crossbind's own.
    answer = typeof error.output === 'string' ? { crash: error.cause?.message ?? error.message, output: error.output } : { failure: error.message };
}
process.stdout.write(JSON.stringify(answer));
