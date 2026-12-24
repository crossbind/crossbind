import { fill } from '../i18n/index.js';
import { p } from './page.js';
import { CALLS, WEB, microseconds } from './results.js';

// What the comparisons measured in a web page share.
export const MEASURED = ['bundleSize', 'calls', 'build'];
export const WEB_NOTE = 'Bundle size is the page\'s JavaScript and WebAssembly, compressed with gzip. crossbind\'s includes a web worker, and a file system for the native code.';

const callInWorker = (tool) => microseconds(WEB.median(tool, 'workerCalls') * 1000 / CALLS);
export const aboutWorker = (tool) => p(fill(
    'By default crossbind runs native code in a web worker, so a long call never freezes the page. Each call then returns a promise and takes about {time}. The table was measured with `useWorker: false`, which runs it on the page\'s own thread.',
    { time: callInWorker(tool) },
    ['time'],
));
